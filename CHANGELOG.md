# 更新日志

本项目的所有显著变更都记录在此文件中。
格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循语义化版本。

## [0.1.0] - 2026-11-30

### 新增（Added）

- DSH 插件形态的本地化进销存（ERP）面板：
  - 基础资料：物料、往来单位、仓库、结算账户、计量单位、数据字典、经手人；
  - 期初建账向导：商品期初 / 往来期初 / 账户期初、试算平衡、期初日期；
  - 业务单据：采购订单、采购入库、采购退货、销售出库、销售退货、库存调拨、库存盘点，
    状态机（草稿 → 提交 → 审核 → 执行 → 关闭 / 冲回 / 作废）、下推（订单→入库、入库→退货、出库→退货）；
  - 记账引擎：移动加权平均 + 批次先进先出（FIFO）统一内核，批次台账与逐笔流水可勾稽；
  - 财务单据：收款、付款、转账、待核销，退货以负数行参与冲抵，核销可冲回；
  - 报表 R02–R14：进销存汇总、库存状况、库龄分析、收发存月报、采购/销售分析、
    应收应付账龄、毛利分析、库存周转、经营看板、批次三表，支持零依赖 xlsx 导出；
  - 系统：界面语言（中/英）、显示时区（UTC 存储）、本机口令（scrypt）与锁屏、
    会计期间结账、审计日志、数据备份（VACUUM INTO）。
- 数据层：Node 22 内置 `node:sqlite`，单文件库落 `~/.dsh-erp/data/erp.db`（可用配置覆盖），
  不依赖任何外部数据库或第三方 npm 包（`dependencies` 为空）。
- 前端：React 18 复用原单机版界面源码，构建为 `client.js`（React 运行时由宿主提供），
  中英双语界面 + 显示时区切换。
- 服务端：`server/index.js` 按 DSH 契约导出 `apply(ctx, config)`，经宿主 webServer 挂载
  `${routePrefix}/api/*` 与 `client.js`；`ctx.effect` 登记清理。
- `launcher.mjs`：引擎自检（建库 → 种子 → 建一张采购入库单并执行 → 勾稽断言）与
  独立 HTTP 伺服模式（仅监听 127.0.0.1，用于开发与验收测试）。

### 说明（Notes）

- 仓库中原 .NET/C# 后端（`jxc/`）自本版本起不再随插件分发；业务语义以其为参照重写为 Node 实现。
- 本版本不发布 npm，也不提市场索引 PR；由发布方按市场流程另行提交。

## [0.1.1] - 2026-12-01

### 修复（Fixed）

- 报表中心筛选控件全量可用：显隐映射对齐路由参数，补齐 仓库 / 分类 / 往来单位 / 关键字 / 周转目标 控件，引擎同步接入参数过滤（R05/R07/R08/R09/R10）。
- 新增「用户与角色」面板（/system/access）：用户增删改/停用启用/重置密码/角色分配，角色增删改与权限矩阵（拒绝 / 允许 / 可见）维护，引擎补齐相应用户 / 角色 / 权限写接口并写审计、递增 PermVersion。
- 列表打印：业务单据列表与财务列表「打印」改用列表去壳模式（printList）输出表格；财务单据详情「打印三联」补齐三联纸面（存根联 / 客户联 / 财务联）。
- 会计期间顺序校验：结账不能晚于当前期间、更早业务月份须逐月结账；反结账必须从最近的已结期间开始；期间管理提示文案同步更新。

[0.1.0]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.0
[0.1.1]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.1
## [0.1.2] - 2026-12-01

### 移除（Removed）

- 按需求方要求移除「用户与角色」功能：下线面板（/system/access）与引擎相应用户/角色/权限写接口（POST/PUT/DELETE）。
- 保留引擎既有只读接口（`/system/users`、`/system/roles`、`/system/permissions`）与角色权限裁决；角色与权限码仍随种子预置并持续生效。

[0.1.2]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.2
## [0.1.3] - 2026-12-01

### 修复（Fixed）

全功能数据验收（121 项断言）发现并修复 6 处引擎缺陷：

- `/auth/me` 固定 500（误用 `user.userId`，实为 `user.Id`）；
- 冲回回滚方向符号错误：反向回滚时数量被再次扣减（改为 `-Direction*Qty/Amount`）；
- 转账不计入账户当前余额（`accountDto` 汇总漏掉 Transfer 转出/转入）；
- 退货冲抵执行门槛反向（`-amount > remaining` 改为 `|amount| > -remaining`），「收款关联销售退货」全链路打通；
- 新建阶段允许挂退货源单参与核销（此前与「收款关联退货」需求矛盾）；
- 单据 CSV 导入缺少 `toNum` 引用导致 500；实体路由 `:id` 未限定数字，`/export` 等字面量被参数路由吞掉（404）。

### 新增（Added）

- `scripts/acceptance.mjs`：121 项全功能数据验收脚本（`npm run acceptance`，需开发伺服运行于 127.0.0.1:5090）。

[0.1.3]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.3
## [0.1.4] - 2026-12-01

### 修复（Fixed）— 真机宿主验收

在本机 DeepSeek Harness 0.2.2-rc.5（Node 24.21）实测装挂，修复 5 处真机才暴露的对接问题：

- `cordis.patch.yml` 须为顶层 YAML 数组（`- insert: - {id, name}`），对齐宿主 loader 契约；
- cordis Effect 语义：async `apply` 的 resolve 值会被当作 Disposable 校验（非函数 → `Invalid effect`），成功须返回 void，失败以 `Error`（携带 ok/message）上抛；
- webServer 注册改为 `ctx.inject(['webServer'], cb)`（服务可能晚于插件就绪），且只挂 handler——route 同时携带 resource 时宿主把一切方法分派给 serveResource（仅 GET/HEAD，POST 405）；
- package.json 补 `exports`（`.` 主入口 + `./client` bundle）：缺失 `.` 导出会使宿主 client-modules 组合扫描解析不到包根，entry 被静默跳过；
- client bundle 的 API 基址改为惰性读取（模块顶层常量在 apply 设置基址前求值）。

### 验证

- 真机宿主内：侧栏出现「进销存 ERP」面板（工作台 KPI/卡片完整渲染），面板内完成 建采购入库单 → 提交 → 审核 → 执行 → 批次/结存核对（PI-202612-0001，批次 HOST-1）业务闭环；
- `npm run acceptance` 121 项、selfcheck、25 项 UI 回归、敏感扫描全绿。

[0.1.4]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.4
## [0.1.5] - 2026-12-01

### 修复（Fixed）

- 侧栏面板列表去掉双语拼接后缀与冗余文字，改为 M10 Logo 方块（黑底圆角白字）作为唯一图标入口；点击打开完整 ERP 面板。

[0.1.5]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.5
## [0.1.6] - 2026-12-01

### 修复（Fixed）

- 侧栏面板行 Logo 缩放到 16px（与宿主导航图标一致），补上「M10 ERP」文字，对齐宿主导航行规格。

[0.1.6]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.6
## [0.1.7] - 2026-12-03

### 修复（Fixed）

- 全局样式污染（P2，与 AI 模具管理 / AI 设备管理共存时触发）：`.fde-root` 全局规则收窄为
  `.fde-root:not(.m10w-app){display:flex;flex-direction:column}`，不再命中 M10W 系应用以
  `fde-root m10w-app m10w-personal` 为类名的横排布局根节点；同时移除 `min-height:100vh`——
  桌面端原生标题栏使面板可用高度小于 100vh，外层壳被撑高约 40px 导致导航列底部用户卡溢出裁切。
  ERP 自身根节点带内联 `height:100vh`，渲染不受影响。
- 本条为上游源码修复，取代 2026-12-03 修复报告中对安装副本的三处临时补丁；插件升级不再回退。

### 验证

- 重建 `client.js`（新选择器在位、旧规则 0 残留、`node --check` 通过）；
- 实机宿主注入 `fde-root m10w-app m10w-personal` 探针节点：`flex-direction:row`、`min-height:0`（规则不再命中）；
- ERP 面板自身保持 `display:flex / column`，工作台 KPI 正常渲染。

[0.1.7]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.7
## [0.1.8] - 2026-12-12

### 新增（Added）

- **AI 工作台**：54px 图标栏（默认隐藏左侧菜单，点左上角 LOGO 展开收缩，任何状态下点 AI 工作台图标回到首页板）；
  首页板含时段问候、新会话指令框（模糊指令直达模块与建单弹窗）、快捷操作胶囊与经营数据概览。
- **AI 查询（NL→SQL→只读执行）**：自然语言问题由大模型生成只读 SQL（库表结构自动注入提示词），
  只读连接执行并以数据窗体呈现；产出物支持 导出 HTML 报告 与 导出 Excel 工作簿；
  线程式对话任务界面（参考 DSH 会话页），支持多轮追加提问与「新建对话」重置。
- **模型配置**：右上角入口，双页签——外接大模型 API（接口地址/模型/API Key 逐行排布）
  与 DSH 共享模型（OpenAI 兼容网关地址 + 模型下拉）；服务端真实连通测试，API Key 只存不回显。
- **AI 系统设置**：对话记忆管理与知识库管理（增删改、持久化、窗口 3 倍放大）；
  每次查询自动读取注入提示词，查询后由模型自动提取记忆/知识入库（去重、限量、写审计，结果卡实时显示 +N）。
- **物料分类维护**：数据字典页新增「物料分类」页签（新增/编辑/删除，被物料引用时拦截），
  新建物料分类下拉实时联动。
- **基础资料删除体系**：补 账户档案 / 经手人 / 数据字典项 / 物料分类 删除接口（引用保护 + 审核拦截 + 审计）；
  删除统一两步确认弹窗（说明停用留痕规则），失败时界面提示具体原因（被引用 / 已审核）。

### 修复（Fixed）

- 数据字典 / 部门 / 物料分类接口字段名大小写错误导致界面整列为空（统一映射为小写驼峰）；
- 新建物料「基本单位不存在」：单位下拉显示值与状态值不一致（现预选第一个单位）；
- 业务单据草稿不可修改：新增 `PUT /bills/:id`、`PUT /finance-bills/:id`（仅草稿态、类型锁定、分录整体替换），
  详情抽屉补「编辑」入口；财务详情补 作废（草稿/已提交）与 反审核（已审核）按钮；
- AI 查询 SQL 提取健壮化：候选阶梯 + 引号感知截断 + prepare 试编译
  （修复模型在 SQL 后追加解释文字导致的语法错误）。

### 变更（Changed）

- 引擎路由分发 `engine.handle` 改为 async，支持服务端异步调用（AI 能力前置）；
  自检与 121 项验收回归全过。

### 验证

- `npm run selfcheck` 全过；`npm run acceptance` 121/121；
- 全模块数据级实测 84 项操作全过（8 个基础资料实体 × 增改删审、7 类单据全生命周期、财务三单与核销）；
- AI 查询 / 记忆 / 知识库 / 模型配置 / 对话重置 实机端到端验证通过。

[0.1.8]: https://github.com/baihui3311/dsh-erp/releases/tag/v0.1.8






