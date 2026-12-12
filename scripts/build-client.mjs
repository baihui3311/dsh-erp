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

const shell = `/*! dsh-plugin-m10-erp client v${pkg.version} - React bundled (host-independent) */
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
      if (typeof globalThis.__DSH_API_BASE__ === 'undefined' || globalThis.__DSH_API_BASE__ === '') {
        globalThis.__DSH_API_BASE__ = base
      }
    }
  } catch (e) { /* 非浏览器环境忽略 */ }
  __ModuleLoader__.load({
    id: 'dsh-plugin-m10-erp',
    factory: function (require) {
      try { if (typeof globalThis.process === 'undefined') globalThis.process = { env: {} } } catch (e) {}
      var module = { exports: {} }
      ;(function (module, exports, require) {
${code}
      })(module, module.exports, require)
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
