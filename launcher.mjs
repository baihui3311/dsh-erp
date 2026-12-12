#!/usr/bin/env node
// 引擎自检与开发伺服（全部使用 Node 内置模块，仅监听 127.0.0.1）
// 用法：
//   node launcher.mjs selfcheck            建临时库 → 种子 → 建采购入库单并执行 → 勾稽断言
//   node launcher.mjs serve [--port 5090]  独立 HTTP 伺服（面板测试页 + API 代理），开发/验收用
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import http from 'node:http'
import { createEngine } from './server/app.mjs'

const GREEN = s => `\u001b[32m${s}\u001b[0m`
const RED = s => `\u001b[31m${s}\u001b[0m`
let failed = 0
function check(name, cond, detail = '') {
  if (cond) console.log(`PASS ${name}`)
  else { failed++; console.log(`${RED('FAIL')} ${name}${detail ? ' · ' + detail : ''}`) }
}

async function selfcheck() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-erp-check-'))
  const engine = createEngine({ dataDir })
  try {
    const call = async (method, p, body, token, files) => {
      const [pathOnly, queryText] = p.split('?')
      return await engine.handle(method, pathOnly, {
        headers: {
          'content-type': body !== undefined && body !== null && !files ? 'application/json' : (files ? 'multipart/form-data; boundary=X' : ''),
          authorization: token ? `Bearer ${token}` : ''
        },
        body: body ?? null,
        query: new URLSearchParams(queryText ?? '')
      })
    }
    const unlock = await call('POST', '/session/unlock', { passcode: '' })
    check('解锁获取令牌', unlock.status === 200 && !!unlock.json?.token)
    const token = unlock.json.token

    const opening = await call('GET', '/opening', undefined, token)
    check('期初接口就绪', opening.status === 200 && Array.isArray(opening.json?.stocks))

    const mats = await call('GET', '/materials?size=1', undefined, token)
    const mat = mats.json.items[0]
    check('种子物料存在', !!mat, JSON.stringify(mats.json).slice(0, 80))
    const whs = await call('GET', '/warehouses', undefined, token)
    const wh = whs.json.items[0]
    const partners = await call('GET', '/partners?size=200', undefined, token)
    const supplier = partners.json.items.find(p => p.type === 1 || p.type === 3) ?? partners.json.items[0]

    const created = await call('POST', '/bills', {
      type: 1, billDate: new Date().toISOString().slice(0, 10), warehouseId: wh.id, partnerId: supplier?.id ?? null,
      lines: [{ materialId: mat.id, qty: 10, price: 5, batchNo: 'B1' }]
    }, token)
    check('建采购入库单(草稿)', created.status === 201 && created.json?.state === 0, JSON.stringify(created.json ?? created).slice(0, 120))
    const id = created.json.id
    check('提交', (await call('POST', `/bills/${id}/submit`, undefined, token)).status === 200)
    check('审核', (await call('POST', `/bills/${id}/approve`, undefined, token)).status === 200)
    const exec = await call('POST', `/bills/${id}/execute`, undefined, token)
    check('执行入账', exec.status === 200 && exec.json?.state === 3, JSON.stringify(exec.json ?? exec).slice(0, 160))

    const bal = await call('GET', `/stock/balances?warehouseId=${wh.id}&keyword=${encodeURIComponent(mat.code)}`, undefined, token)
    check('结存=入库数量', bal.json.items?.[0] && Number(bal.json.items[0].qty) === 10, JSON.stringify(bal.json).slice(0, 120))
    const ledger = await call('GET', '/stock/ledger?take=5', undefined, token)
    check('流水已生成', Array.isArray(ledger.json) && ledger.json.length >= 1)
    const summary = await call('GET', '/reports/inventory-summary', undefined, token)
    check('R02 报表渲染', summary.status === 200 && Array.isArray(summary.json.rows))
    const xlsx = await call('GET', '/reports/inventory-summary?format=xlsx', undefined, token)
    check('R02 xlsx 导出', xlsx.status === 200 && Buffer.isBuffer(xlsx.raw) && xlsx.raw.length > 500)

    const rev = await call('POST', `/bills/${id}/reverse`, undefined, token)
    check('反审核冲回', rev.status === 200 && rev.json?.state === 2, JSON.stringify(rev.json ?? rev).slice(0, 160))
    const bal2 = await call('GET', `/stock/balances?warehouseId=${wh.id}&keyword=${encodeURIComponent(mat.code)}`, undefined, token)
    const qtyAfter = bal2.json.items?.[0] ? Number(bal2.json.items[0].qty) : null
    check('冲回后结存归零', qtyAfter === 0 || qtyAfter === null, `qty=${qtyAfter}`)
  } finally {
    engine.close()
    try { fs.rmSync(dataDir, { recursive: true, force: true }) } catch { /* 进程占用时留给系统清理 */ }
  }
  console.log(failed === 0 ? GREEN(`selfcheck 全部通过`) : RED(`selfcheck ${failed} 项失败`))
  process.exit(failed === 0 ? 0 : 1)
}

async function serve(argv) {
  const portIdx = argv.indexOf('--port')
  const port = portIdx >= 0 ? Number(argv[portIdx + 1]) || 5090 : 5090
  const engine = createEngine(process.env.DSH_ERP_DATA_DIR ? {} : {})
  const { readFile } = await import('node:fs/promises')
  const { fileURLToPath } = await import('node:url')
  const here = path.dirname(fileURLToPath(import.meta.url))
  const clientJs = await readFile(path.join(here, 'client.js')).catch(() => Buffer.from(''))
  const reactPkg = path.join(here, 'web', 'node_modules', 'react', 'umd', 'react.production.min.js')
  const reactDomPkg = path.join(here, 'web', 'node_modules', 'react-dom', 'umd', 'react-dom.production.min.js')

  const page = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>dsh-erp 面板测试宿主</title>
<style>body{margin:0;font-family:system-ui}#sidebar{position:fixed;left:0;top:0;bottom:0;width:180px;background:#0f1115;color:#fff;padding:12px}
#main{margin-left:180px;padding:12px}</style></head><body>
<div id="sidebar">侧栏</div><div id="main">面板未挂载</div>
<script src="/vendor/react.js"><\/script>
<script src="/vendor/react-dom.js"><\/script>
<script>
window.__renderLog = [];
(function () {
  const _cr = window.ReactDOM.createRoot.bind(window.ReactDOM);
  window.ReactDOM.createRoot = (...a) => {
    const root = _cr(...a);
    const _r = root.render.bind(root);
    window.__renderLog.push('createRoot ' + (a[0] && (a[0].id || a[0].tagName)));
    root.render = (n) => {
      const t = n ? (typeof n.type === 'function' ? (n.type.name || n.type.toString().slice(0, 40)) : typeof n.type) : 'null';
      window.__renderLog.push('render ' + t);
      try { return _r(n) } catch (e) { window.__renderLog.push('RENDER ERR ' + e.message); throw e }
    };
    return root;
  };
})();
<\/script>
<script>
window.__require = name => name === 'react' ? window.React
  : name === 'react-dom' ? window.ReactDOM
  : name === 'react-dom/client' ? { createRoot: el => window.ReactDOM.createRoot(el) }
  : null
window.__mounted = []
window.__ModuleLoader__ = {
  load({ id, factory }) {
    const mod = factory(window.__require)
    window.__panel = { id, mod }
    return mod
  }
}
<\/script>
<script src="/dsh-erp/client.js"><\/script>
<script>
(async () => {
  const panel = window.__panel?.mod
  const out = { loaded: !!panel, hasApply: typeof panel?.apply === 'function', slots: [] }
  if (panel && typeof panel.apply === 'function') {
    await panel.apply({
      locale: { register: (ns, packs) => { out.localeNs = ns } },
      slots: { inject: (slot, def) => {
        out.slots.push(slot)
        if (slot === 'main') {
          const el = document.getElementById('main')
          const cleanup = def.mount ? def.mount(el) : null
          window.__unmount = cleanup || null
        }
        if (slot === 'sidebar.panellist') {
          const el = document.getElementById('sidebar')
          el.textContent = def.title || def.id
        }
      } }
    })
  }
  out.panelId = window.__panel?.id
  window.__hostReport = out
  document.title = 'panel-ok'
})()
<\/script></body></html>`

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${port}`)
    const send = (code, data, type = 'text/html; charset=utf-8') => {
      res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' })
      res.end(data)
    }
    try {
      if (url.pathname === '/') return send(200, page)
      if (url.pathname === '/dsh-erp/client.js') return send(200, clientJs, 'text/javascript; charset=utf-8')
      if (url.pathname === '/vendor/react.js') return send(200, await readFile(reactPkg), 'text/javascript')
      if (url.pathname === '/vendor/react-dom.js') return send(200, await readFile(reactDomPkg), 'text/javascript')
      if (url.pathname.startsWith('/dsh-erp/api/')) {
        const rawBody = ['POST', 'PUT', 'DELETE'].includes(req.method) ? await readBody(req) : null
        const r = await engine.handle(req.method, url.pathname.slice('/dsh-erp/api/v1'.length) || '/', {
          headers: req.headers, body: null, rawBody, query: url.searchParams
        })
        res.writeHead(r.status, {
          'Content-Type': r.raw ? (r.contentType ?? 'application/octet-stream') : 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*'
        })
        res.end(r.raw ?? (r.json === undefined || r.json === null ? '' : JSON.stringify(r.json)))
        return
      }
      send(404, 'not found')
    } catch (e) {
      send(500, String(e?.stack ?? e))
    }
  })
  server.listen(port, '127.0.0.1', () => {
    console.log(`dsh-erp 开发伺服已启动：http://127.0.0.1:${port}/  （数据目录：${engine.dataDir}）`)
  })
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', c => chunks.push(c))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

const cmd = process.argv[2] ?? 'selfcheck'
if (cmd === 'selfcheck') await selfcheck()
else if (cmd === 'serve') await serve(process.argv.slice(3))
else {
  console.log('用法：node launcher.mjs selfcheck | serve [--port 5090]')
  process.exit(2)
}
