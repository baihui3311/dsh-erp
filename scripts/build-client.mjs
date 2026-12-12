// 插件前端构建：Vite lib(CJS) + React 打包进产物（不依赖宿主 require）→ 包 __ModuleLoader__.load 壳 → 仓库根 client.js
import { readFile, writeFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url)) // 仓库根/scripts
const webRoot = path.join(root, '..', 'web')
const requireFromWeb = createRequire(path.join(webRoot, 'package.json'))
const viteMod = requireFromWeb('vite')
const build = viteMod.build ?? viteMod.default?.build
const reactMod = requireFromWeb('@vitejs/plugin-react')
const react = reactMod.default ?? reactMod
const pkg = requireFromWeb(path.join(root, '..', 'package.json'))

const outFile = path.join(root, '..', 'client.js')

await build({
  root: webRoot,
  base: './',
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    outDir: 'dist-plugin',
    emptyOutDir: true,
    lib: {
      entry: path.join(webRoot, 'src', 'plugin-entry.tsx'),
      formats: ['cjs'],
      fileName: () => 'client.cjs.js'
    },
    minify: false,
    rollupOptions: {
      // React 全家桶全部走宿主 require（新宿主用自己的 React 渲染插件槽位，
      // 插件必须与宿主共用同一份 React，否则 hooks 报 useState of null）
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      output: {
        exports: 'named'
      }
    }
  },
  logLevel: 'info',
  buildExtra: null
})

const code = await readFile(path.join(webRoot, 'dist-plugin', 'client.cjs.js'), 'utf8')
let css = ''
try {
  const { readdir } = await import('node:fs/promises')
  const cssName = (await readdir(path.join(webRoot, 'dist-plugin'))).find(f => f.endsWith('.css'))
  if (cssName) css = await readFile(path.join(webRoot, 'dist-plugin', cssName), 'utf8')
} catch { /* 构建未产出样式 */ }

const shell = `/*! dsh-plugin-m10-erp client v${pkg.version} - React from host require */
(function () {
  try {
    if (__CSS_PROVIDED__) {
      const st = document.createElement('style')
      st.textContent = __CSS_CONTENT__
      document.head.appendChild(st)
    }
  } catch (e) { /* 样式注入失败不影响逻辑 */ }
  try {
    var s = document.currentScript
    if (s && s.src) {
      var base = s.src.replace(/client\\.js.*$/, '').replace(/\\/$/, '')
    }
    // 兜底：新版宿主窗口可能拿不到 currentScript（加载方式变化），
    // API 前缀是本插件固定常量，直接兜底
    if (typeof globalThis.__DSH_API_BASE__ === 'undefined' || globalThis.__DSH_API_BASE__ === '') {
      globalThis.__DSH_API_BASE__ = base || '/api/m10-erp'
    }
  } catch (e) {
    if (typeof globalThis.__DSH_API_BASE__ === 'undefined' || globalThis.__DSH_API_BASE__ === '') {
      globalThis.__DSH_API_BASE__ = '/api/m10-erp'
    }
  }
  __ModuleLoader__.load({
    id: 'dsh-plugin-m10-erp',
    factory: function (hostRequire) {
      try { if (typeof globalThis.process === 'undefined') globalThis.process = { env: {} } } catch (e) {}
      // jsx-runtime 垫片：新版宿主不向插件 require 暴露 react/jsx-runtime，
      // 自动 JSX 产物（jsx/jsxs）用 createElement 兜底（React 本体走宿主 require）
      var jsxShim = null
      function getJsxRuntime() {
        try { var m = hostRequire('react/jsx-runtime'); if (m) return m } catch (e) {}
        try { var m2 = hostRequire('react/jsx-dev-runtime'); if (m2) return m2 } catch (e) {}
        if (!jsxShim) {
          var React = hostRequire('react')
          if (!React) throw new Error('dsh-erp: 宿主未提供 react')
          var toEl = function (type, props) {
            var kids = props && props.children !== undefined ? props.children : undefined
            var rest = {}
            for (var k in (props || {})) { if (k !== 'children') rest[k] = props[k] }
            return React.createElement(type, rest, kids)
          }
          jsxShim = {
            Fragment: React.Fragment,
            jsx: function (type, props) { return toEl(type, props) },
            jsxs: function (type, props) { return toEl(type, props) }
          }
        }
        return jsxShim
      }
      var localRequire = function (name) {
        if (name === 'react/jsx-runtime' || name === 'react/jsx-dev-runtime') return getJsxRuntime()
        if (name === 'react-dom/client') {
          var rd = hostRequire('react-dom')
          if (rd && rd.createRoot) return rd
          return { createRoot: function (el) { return { render: function (n) { rd.render(n, el) } } } }
        }
        return hostRequire(name)
      }
      var module = { exports: {} }
      ;(function (module, exports, require) {
${code}
      })(module, module.exports, localRequire)
      return module.exports
    }
  })
})()
`

await writeFile(outFile, shell
  .replace('__CSS_PROVIDED__', () => String(css.length > 0))
  .replace('__CSS_CONTENT__', () => JSON.stringify(css)), 'utf8')
await rm(path.join(webRoot, 'dist-plugin'), { recursive: true, force: true })
console.log('client.js written:', outFile)
