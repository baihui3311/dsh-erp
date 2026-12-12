/**
 * 发布前版本一致性断言（prepublishOnly）
 *
 * 本包特有风险：client.js 是 web/src 的构建产物，构建时由
 * scripts/build-client.mjs 把 package.json 的 version 注入第 1 行注释头。
 * 若「先构建、后升版」，client 的版本戳就会滞后（实测发布 0.1.8 时仍为 v0.1.7）。
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

function fail(msg) {
  console.error('\n\u2717 发布前校验失败：' + msg + '\n')
  process.exit(1)
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const pkgVersion = pkg.version
if (!pkgVersion) fail('package.json 缺少 version')

const clientSrc = readFileSync(join(root, 'client.js'), 'utf8')
const m = clientSrc.match(/^\/\*! dsh-plugin-m10-erp client v([0-9][^ ]*)/)
if (!m) fail('client.js 第 1 行未找到 `/*! dsh-plugin-m10-erp client vX.Y.Z` 版本戳')
const clientVersion = m[1]

if (pkgVersion !== clientVersion) {
  fail(
    'client.js 版本戳滞后：package.json = ' + pkgVersion + '，client.js = ' + clientVersion + '\n' +
      '  根因：先构建、后升版。修复任选其一：\n' +
      '    a) 重新构建：npm run build（需 web/node_modules）\n' +
      '    b) 直接改注释头：/*! dsh-plugin-m10-erp client v' + pkgVersion + ' \n' +
      '  本次发布已中止，未产生 registry 副作用。'
  )
}

// 本包 CHANGELOG 为**正序**（最旧在顶部）且标题带方括号 `## [x.y.z]`，
// 故不能用「取顶部版本」判断，改为：当前版本必须存在于条目列表中。
const changelog = readFileSync(join(root, 'CHANGELOG.md'), 'utf8')
const versions = [...changelog.matchAll(/^##\s+\[?(\d+\.\d+\.\d+)\]?/gm)].map((x) => x[1])
if (versions.length === 0) fail('CHANGELOG.md 未找到任何 `## [x.y.z]` 版本标题')
if (!versions.includes(pkgVersion)) {
  fail(
    'CHANGELOG 缺少当前版本条目：package.json = ' + pkgVersion +
      '，CHANGELOG 已有 = ' + versions.join(', ') + '\n' +
      '  修复：新增 `## [' + pkgVersion + '] - YYYY-MM-DD` 条目。'
  )
}

console.log(
  '\u2713 版本一致性通过：package.json = ' + pkgVersion +
    ' / client.js = ' + clientVersion + ' / CHANGELOG 含 ' + pkgVersion
)
