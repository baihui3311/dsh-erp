/*! dsh-plugin-m10-erp client v0.1.10 - React bundled (host-independent) */
(function () {
  try {
    if (true) {
      const st = document.createElement('style')
      st.textContent = "/* DSH 1.0 令牌与应用样式（本地 Dsh* 组件层实现） */\n:root{\n  --fde-color-bg:#f2f3f5; --fde-color-surface:#ffffff; --fde-color-ink:#0f1115;\n  --fde-color-text:#171a1d; --fde-color-text-2:#5c6470; --fde-color-text-3:#8a919c;\n  --fde-color-border:#e4e7eb; --fde-color-line:rgba(126,134,142,.16);\n  --fde-color-primary:#2f6fed; --fde-color-primary-deep:#1d4fd7; --fde-color-primary-soft:#e8f0ff;\n  --fde-color-success:#0f9960; --fde-color-success-soft:#e6f5ee;\n  --fde-color-warning:#b25e09; --fde-color-warning-soft:#fdf1e3;\n  --fde-color-danger:#d64545; --fde-color-danger-soft:#fdeaea;\n  --fde-color-action:#17181c; --fde-color-control:#f2f3f5;\n  --fde-radius:16px; --fde-radius-sm:12px; --fde-radius-xs:8px;\n  --fde-font:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"PingFang SC\",\"Segoe UI\",\"Microsoft YaHei\",sans-serif;\n  --fde-mono:\"SF Mono\",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;\n  --fde-shadow:0 8px 24px rgba(15,17,21,.14),0 1px 2px rgba(15,17,21,.08);\n}\n*{box-sizing:border-box;margin:0;padding:0}\nbody{background:var(--fde-color-bg);color:var(--fde-color-text);font-family:var(--fde-font);font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased}\n.fde-root:not(.m10w-app){display:flex;flex-direction:column}\n.fde-num{font-variant-numeric:tabular-nums;letter-spacing:-.01em}\n.mono{font-family:var(--fde-mono)}\n.muted{color:var(--fde-color-text-2)}.faint{color:var(--fde-color-text-3)}\n.blue{color:var(--fde-color-primary)}.green{color:var(--fde-color-success)}.red{color:var(--fde-color-danger)}.amber{color:var(--fde-color-warning)}\n\n/* 布局 */\n.shell{display:flex;min-height:100vh}\n.side{width:192px;flex:none;background:var(--fde-color-surface);border-right:1px solid var(--fde-color-line);padding:14px 10px;display:flex;flex-direction:column;gap:2px}\n.side .brand{display:flex;align-items:center;gap:8px;padding:4px 8px 14px}\n.side .brand .mark{width:26px;height:26px;border-radius:6px;background:var(--fde-color-ink);color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center}\n.side .brand b{font-size:13.5px;display:block;line-height:1.2}\n.side .brand small{font-size:11.5px;color:var(--fde-color-text-3);font-weight:400}\n.side .grp{display:flex;align-items:center;gap:7px;width:100%;background:none;border:0;cursor:pointer;font:inherit;font-size:15px;font-weight:600;color:var(--fde-color-text);letter-spacing:.02em;padding:10px 8px 6px;text-align:left;border-radius:var(--fde-radius-xs)}\n.side .grp .ic{flex:none;width:16px;height:16px;display:grid;place-items:center;color:var(--fde-color-text-2)}\n.side .grp:hover{background:rgba(126,134,142,.08)}\n.side .grp .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.side .grp .cnt{font-size:11.5px;letter-spacing:0;color:var(--fde-color-text-3);background:rgba(126,134,142,.16);border-radius:999px;padding:1px 6px;font-variant-numeric:tabular-nums}\n.side .grp .chev{flex:none;opacity:.5;transition:transform .16s ease}\n.side .navgrp{display:flex;flex-direction:column;gap:2px}\n.side .navgrp.on .grp .chev{transform:rotate(90deg)}\n.side .navgrp a{padding-left:31px}\n.side .grp.hit::before{content:'';flex:none;width:5px;height:5px;border-radius:50%;background:var(--fde-color-primary)}\n.side-foot{padding:8px 6px;font-size:11px;color:var(--fde-color-text-3);font-variant-numeric:tabular-nums}\n.side a{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--fde-color-text);text-decoration:none;padding:8px 10px;border-radius:var(--fde-radius-xs);position:relative;min-height:38px;white-space:nowrap}\n.side a:hover{background:rgba(126,134,142,.1)}\n.side a.on{background:var(--fde-color-primary-soft);color:var(--fde-color-primary-deep);font-weight:600;box-shadow:inset 3px 0 0 var(--fde-color-primary)}\n.main{flex:1;min-width:0;display:flex;flex-direction:column}\n.topbar{height:52px;background:var(--fde-color-surface);border-bottom:1px solid var(--fde-color-line);display:flex;align-items:center;padding:0 20px;gap:10px;position:sticky;top:0;z-index:40}\n.topbar h1{font-size:16px;font-weight:600}\n.topbar .crumb{font-size:13px;color:var(--fde-color-text-3)}\n.topbar .tools{margin-left:auto;display:flex;gap:8px;align-items:center}\n.content{padding:16px 20px;flex:1}\n\n/* 按钮 32px / 12px 圆角 */\n.dsh-btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 16px;border-radius:var(--fde-radius-xs);font-size:14px;border:1px solid var(--fde-color-line);background:var(--fde-color-surface);color:var(--fde-color-text);cursor:pointer}\n.dsh-btn:hover{background:var(--fde-color-control)}\n.dsh-btn.pri{background:var(--fde-color-action);border-color:var(--fde-color-action);color:#fff;font-weight:600}\n.dsh-btn.pri:hover{background:#2c2e34}\n.dsh-btn.dg{color:var(--fde-color-danger);border-color:var(--fde-color-danger)}\n.dsh-btn.tx{border:0;background:none;color:var(--fde-color-primary)}\n.dsh-btn.sm{height:26px;padding:0 10px;font-size:13px}\n.dsh-btn:disabled{opacity:.5;cursor:not-allowed}\n\n/* 控件 */\n.dsh-input,.dsh-select{height:32px;padding:0 10px;border:1px solid #c9ced6;border-radius:var(--fde-radius-xs);background:var(--fde-color-surface);color:var(--fde-color-text);font-size:14px;font-family:var(--fde-font)}\n.dsh-input:focus,.dsh-select:focus{outline:2px solid var(--fde-color-primary-soft);border-color:var(--fde-color-primary)}\n.dsh-fld{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}\n.dsh-fld>label{font-size:13px;color:var(--fde-color-text-2)}\n.dsh-fld .req::after{content:\" *\";color:var(--fde-color-danger)}\n.dsh-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 16px}\n.dsh-grid.g2{grid-template-columns:repeat(2,1fr)}\n\n/* 卡片 / 分区 */\n.dsh-card{background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:var(--fde-radius-sm)}\n.dsh-card-h{display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid var(--fde-color-line)}\n.dsh-card-h h3{font-size:15px;font-weight:600}\n.dsh-card-h .x{margin-left:auto;display:flex;gap:8px;align-items:center}\n.dsh-card-b{padding:12px 16px}\n.dsh-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}\n.dsh-kpi{background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:var(--fde-radius-sm);padding:14px 16px}\n.dsh-kpi b{display:block;font-size:23px;font-weight:600;letter-spacing:-.01em}\n.dsh-kpi span{font-size:13px;color:var(--fde-color-text-3)}\n\n/* 筛选/工具栏 */\n.dsh-filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}\n.dsh-filters label{font-size:14px;color:var(--fde-color-text-2)}\n\n/* 表格 13px · 无斑马纹 · 发丝行线 */\n.dsh-tbl{width:100%;border-collapse:collapse;font-size:14px;background:var(--fde-color-surface)}\n.dsh-tbl th{background:#f9fafb;text-align:left;font-weight:500;color:var(--fde-color-text-2);padding:8px 12px;border-bottom:1px solid var(--fde-color-border);white-space:nowrap}\n.dsh-tbl td{padding:8px 12px;border-bottom:1px solid var(--fde-color-line);white-space:nowrap}\n.dsh-tbl tbody tr:last-child td{border-bottom:0}\n.dsh-tbl tbody tr.click{cursor:pointer}\n.dsh-tbl tbody tr.click:hover{background:#fafbfc}\n.dsh-tbl .num{text-align:right;font-variant-numeric:tabular-nums}\n.dsh-tbl .grp td{background:#f9fafb;font-weight:600;color:var(--fde-color-primary-deep)}\n.dsh-tbl tfoot td{background:#f9fafb;font-weight:600;border-top:1px solid var(--fde-color-border)}\n.dsh-tbl tr.row-sel{background:var(--fde-color-primary-soft)}\n.dsh-tbl tr.row-sel:hover{background:var(--fde-color-primary-soft)}\n.dsh-tbl .dsh-chk{width:14px;height:14px;accent-color:var(--fde-color-primary);cursor:pointer}\n.dsh-tbl th.chk,.dsh-tbl td.chk{width:34px;text-align:center}\n.dsh-tbl-wrap{overflow-x:auto;border:1px solid var(--fde-color-line);border-radius:var(--fde-radius-xs)}\n.dsh-empty,.dsh-loading{padding:28px;text-align:center;color:var(--fde-color-text-3);font-size:14px}\n.dsh-pg{display:flex;gap:12px;align-items:center;padding:10px 2px;font-size:13px;color:var(--fde-color-text-3)}\n.dsh-pg b{color:var(--fde-color-primary-deep)}\n.dsh-pg .lnk{color:var(--fde-color-primary);cursor:pointer;user-select:none}\n.dsh-pg .lnk.off{color:var(--fde-color-text-3);cursor:default}\n\n/* 状态胶囊（唯一胶囊） */\n.dsh-tag{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2px 10px;font-size:13px;font-weight:600}\n.dsh-tag i{width:6px;height:6px;border-radius:999px}\n.dsh-tag.g{background:#eef0f3;color:var(--fde-color-text-2)}.dsh-tag.g i{background:var(--fde-color-text-2)}\n.dsh-tag.b{background:var(--fde-color-primary-soft);color:var(--fde-color-primary-deep)}.dsh-tag.b i{background:var(--fde-color-primary)}\n.dsh-tag.n{background:var(--fde-color-success-soft);color:var(--fde-color-success)}.dsh-tag.n i{background:var(--fde-color-success)}\n.dsh-tag.a{background:var(--fde-color-warning-soft);color:var(--fde-color-warning)}.dsh-tag.a i{background:var(--fde-color-warning)}\n.dsh-tag.r{background:var(--fde-color-danger-soft);color:var(--fde-color-danger)}.dsh-tag.r i{background:var(--fde-color-danger)}\n\n/* 分段 */\n.dsh-seg{display:inline-flex;gap:2px;background:var(--fde-color-control);border-radius:var(--fde-radius-xs);padding:2px}\n.dsh-seg button{border:0;background:none;font-size:14px;color:var(--fde-color-text-2);padding:4px 14px;border-radius:6px;cursor:pointer;font-family:var(--fde-font)}\n.dsh-seg button.on{background:#fff;color:var(--fde-color-primary-deep);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.06)}\n\n/* 弹层（不 portal，须在 .fde-root 子树） */\n.dsh-mask{position:fixed;inset:0;background:rgba(15,17,21,.32);z-index:80;display:flex;align-items:center;justify-content:center}\n.dsh-mask.right{justify-content:flex-end;align-items:stretch}\n.dsh-dialog{background:var(--fde-color-surface);border-radius:var(--fde-radius-sm);box-shadow:var(--fde-shadow);width:520px;max-width:92vw;max-height:86vh;display:flex;flex-direction:column;overflow:hidden}\n.dsh-dialog.x3{width:min(1040px,92vw);height:min(960px,86vh)}\n.dsh-dialog.x3 .dsh-dbody{flex:1;overflow:auto}\n.dsh-dialog.fill{width:calc(100vw - 252px);max-width:none;height:calc(100vh - 132px);margin-left:60px}\n.dsh-dialog.fill .dsh-dbody{flex:1;overflow:auto}\n.dsh-dialog.w{width:720px}\n.dsh-dh{padding:12px 16px;border-bottom:1px solid var(--fde-color-line);display:flex;align-items:center;gap:8px}\n.dsh-dh b{font-size:15px}\n.dsh-dh small{color:var(--fde-color-text-3);font-size:13px}\n.dsh-dh .x{margin-left:auto;cursor:pointer;color:var(--fde-color-text-3);border:0;background:none;font-size:15px}\n.dsh-dbody{padding:16px;overflow:auto;flex:1}\n.dsh-dfoot{padding:12px 16px;border-top:1px solid var(--fde-color-line);display:flex;gap:8px;justify-content:flex-end}\n.dsh-drawer{width:720px;max-width:92vw;background:var(--fde-color-surface);display:flex;flex-direction:column;box-shadow:var(--fde-shadow)}\n\n/* 横幅 */\n.dsh-banner{border-radius:var(--fde-radius-xs);padding:10px 14px;font-size:14px;margin-bottom:12px;line-height:1.6}\n.dsh-banner.w{background:var(--fde-color-warning-soft);color:var(--fde-color-warning)}\n.dsh-banner.b{background:var(--fde-color-primary-soft);color:var(--fde-color-primary-deep)}\n.dsh-banner.r{background:var(--fde-color-danger-soft);color:var(--fde-color-danger)}\n.dsh-banner .code{opacity:.7;font-size:12px;font-family:var(--fde-mono);margin-left:6px}\n\n/* 图表占位/条形 */\n.dsh-chart{display:flex;align-items:flex-end;gap:8px;height:120px;border:1px solid var(--fde-color-line);border-radius:var(--fde-radius-xs);padding:10px 14px}\n.dsh-chart i{flex:1;background:var(--fde-color-primary);opacity:.72;border-radius:3px 3px 0 0}\n\n/* 打印纸张（独立于令牌：黑白框线） */\n.print-sheet{position:fixed;inset:0;background:#fff;z-index:200;overflow:auto;padding:24px}\n.print-copy{border:1px solid #999;margin:0 auto 24px;max-width:720px;padding:16px 20px;font-family:Georgia,\"SimSun\",serif;color:#111;page-break-after:always}\n.print-copy .lbl{font-size:11px;color:#555;border-left:3px solid #555;padding-left:8px;margin-bottom:6px}\n.print-copy h2{text-align:center;font-size:16px;letter-spacing:.2em}\n.print-copy .m{display:flex;justify-content:space-between;font-size:11px;margin:6px 0}\n.print-copy table{width:100%;border-collapse:collapse;font-size:11px;margin:8px 0}\n.print-copy th,.print-copy td{border:1px solid #999;padding:3px 6px;text-align:center}\n.print-copy .sg{display:flex;justify-content:flex-end;gap:18px;font-size:11px;margin-top:10px}\n.print-copy .pc-head{display:flex;align-items:baseline;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:8px}\n.print-copy .pc-head b{font-size:17px;letter-spacing:.14em}\n.print-copy .copy-tag{font-size:11px;border:1px solid #111;padding:1px 8px;letter-spacing:.2em}\n.print-copy .pc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 16px;font-size:12px;margin:8px 0}\n.print-copy .pc-grid .lab{color:#555}\n.print-copy .pc-grid .val{font-weight:600}\n.print-copy .pc-sign{display:flex;justify-content:space-between;font-size:12px;margin-top:16px}\n.dsh-f{font-size:13px;color:var(--fde-color-text-2)}\n\n\n/* ---- 打印：body class 切换模式（比 :has 兼容性更好） ---- */\n/* 三联套打：body.printing-sheet → 只打印 .print-sheet 纸 */\n@media print{\n  body.printing-sheet *{visibility:hidden}\n  body.printing-sheet .print-sheet,\n  body.printing-sheet .print-sheet *{visibility:visible}\n  body.printing-sheet .print-sheet{position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible;z-index:9999}\n  body.printing-sheet .print-copy{page-break-after:always}\n}\n/* 普通列表打印：body.printing-list → 隐藏壳层，只打印内容区 */\n@media print{\n  body.printing-list .side,\n  body.printing-list .topbar,\n  body.printing-list .dsh-filters,\n  body.printing-list .dsh-pg,\n  body.printing-list .no-print,\n  body.printing-list .dsh-dialog,\n  body.printing-list .dsh-mask,\n  body.printing-list .dsh-drawer,\n  body.printing-list .dsh-kpis{display:none!important}\n  body.printing-list{background:#fff}\n  body.printing-list .shell{display:block}\n  body.printing-list .content{padding:0}\n  body.printing-list .dsh-tbl th,\n  body.printing-list .dsh-tbl td{border:1px solid #999}\n  body.printing-list .content h2{font-size:16px}\n}\n\n/* 锁屏 */\n.lock{position:fixed;inset:0;z-index:300;background:linear-gradient(180deg,#0f1115,#1b1e24);color:#fff;display:grid;place-items:center;text-align:center}\n.lock .clock{font-size:56px;font-weight:600;letter-spacing:.02em}\n.lock .tz{font-size:13px;color:#9aa2ae;margin-top:6px}\n.lock .row{display:flex;gap:10px;justify-content:center;margin-top:24px}\n.lock input{height:36px;width:220px;padding:0 12px;border-radius:var(--fde-radius-xs);border:1px solid #3a3f46;background:#17191d;color:#fff;font-size:14px}\n.lock input:focus{outline:none;border-color:var(--fde-color-primary)}\n.lock .err{color:var(--fde-color-danger);font-size:12px;margin-top:10px;min-height:16px}\n\n/* toast */\n.toast{background:var(--fde-color-ink);color:#fff;font-size:13px;padding:10px 16px;border-radius:var(--fde-radius-xs);box-shadow:var(--fde-shadow);max-width:420px}\n\n/* 图标栏（仿 M10 AI 刀具管理）：默认隐藏菜单，LOGO 切换 */\n.rail{width:54px;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0;background:var(--fde-color-surface);border-right:1px solid var(--fde-color-line)}\n.rail-logo{width:30px;height:30px;border-radius:8px;background:var(--fde-color-ink);color:#fff;border:0;cursor:pointer;font-size:11px;font-weight:700;display:grid;place-items:center;letter-spacing:.02em;margin-bottom:6px}\n.rail-item{width:34px;height:34px;border-radius:8px;display:grid;place-items:center;color:var(--fde-color-text-2);text-decoration:none}\n.rail-item:hover{background:rgba(126,134,142,.12);color:var(--fde-color-text)}\n.rail-item.on{background:var(--fde-color-ink);color:#fff}\n\n/* AI 工作台板 */\n.ai-card{background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:var(--fde-radius);padding:26px;margin-bottom:16px;text-align:center}\n.ai-greet{font-size:26px;font-weight:700;margin:4px 0 4px}\n.ai-sub{color:var(--fde-color-text-3);font-size:13px;margin:0 0 18px}\n.ai-box{max-width:680px;margin:0 auto;text-align:left;position:relative}\n.ai-input{width:100%;box-sizing:border-box;height:64px;border:1px solid var(--fde-color-line);border-radius:12px;padding:14px;font-size:14px;font-family:inherit;outline:none;background:var(--fde-color-surface);color:var(--fde-color-text)}\n.ai-input:focus{border-color:var(--fde-color-primary)}\n.ai-matches{position:absolute;top:100%;left:0;right:0;margin-top:8px;border:1px solid var(--fde-color-line);border-radius:10px;overflow:hidden;background:var(--fde-color-surface);box-shadow:var(--fde-shadow);z-index:5}\n.ai-match{display:flex;justify-content:space-between;gap:10px;width:100%;padding:9px 12px;border:0;background:none;cursor:pointer;font-size:13.5px;color:var(--fde-color-text);text-align:left}\n.ai-match:hover{background:var(--fde-color-primary-soft)}\n.ai-match small{color:var(--fde-color-text-3)}\n.ai-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}\n.ai-chip{border:1px solid var(--fde-color-line);background:var(--fde-color-surface);border-radius:999px;padding:6px 14px;font-size:13px;cursor:pointer;color:var(--fde-color-text)}\n.ai-chip:hover{border-color:var(--fde-color-primary);color:var(--fde-color-primary)}\n.ai-overview{border:1px solid var(--fde-color-line);border-radius:var(--fde-radius);background:var(--fde-color-surface);padding:6px 10px}\n\n/* 历史对话下拉（右上角，浮层不挤压布局） */\n.ai-hist{position:absolute;top:calc(100% + 8px);right:0;width:360px;max-height:360px;overflow:auto;background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:12px;box-shadow:var(--fde-shadow);z-index:8;text-align:left}\n.ai-hist-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--fde-color-line);font-size:12.5px;font-weight:600;color:var(--fde-color-text-2)}\n.ai-hist-clear{border:0;background:none;cursor:pointer;font-size:12px;color:var(--fde-color-primary)}\n.ai-hist-empty{padding:18px 14px;font-size:13px;color:var(--fde-color-text-3);text-align:center}\n.ai-hist-item{display:flex;flex-direction:column;gap:2px;width:100%;padding:10px 14px;border:0;border-bottom:1px solid var(--fde-color-line);background:none;cursor:pointer;text-align:left}\n.ai-hist-item:last-child{border-bottom:0}\n.ai-hist-item:hover{background:var(--fde-color-primary-soft)}\n.ai-hist-q{font-size:13.5px;color:var(--fde-color-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ai-hist-item small{font-size:12px;color:var(--fde-color-text-3)}\n\n/* 历史对话弹窗列表 */\n.ai-hist-list{max-height:340px;overflow:auto;border:1px solid var(--fde-color-line);border-radius:10px}\n\n/* AI 对话任务界面（参考 DSH 会话页） */\n.ai-thread{display:flex;flex-direction:column;gap:14px}\n.ai-u{display:flex;justify-content:flex-end}\n.ai-u .bubble{max-width:70%;background:var(--fde-color-primary-soft);border:1px solid rgba(47,111,237,.25);border-radius:12px;padding:10px 14px;font-size:14px;white-space:pre-wrap}\n.ai-a{display:flex;gap:10px;align-items:flex-start}\n.ai-a .mark{flex:none;width:30px;height:30px;border-radius:8px;background:var(--fde-color-ink);color:#fff;display:grid;place-items:center;font-size:10px;font-weight:700}\n.ai-a .card{flex:1;min-width:0;background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:12px;padding:12px 14px}\n.ai-stage{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--fde-color-text-2);padding:3px 0}\n.ai-meta{font-size:12px;color:var(--fde-color-text-3);margin-top:8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.ai-follow{position:sticky;bottom:0;background:var(--fde-color-surface);border:1px solid var(--fde-color-line);border-radius:12px;padding:10px 12px;display:flex;gap:10px;margin-top:14px}\n.ai-sql{background:var(--fde-color-ink);color:#dde6f5;border-radius:8px;padding:10px;font-size:12.5px;overflow:auto;max-height:200px;white-space:pre-wrap;margin:8px 0 0}\n\n/* 弹窗标题栏可拖动 */\n.dsh-dialog .dsh-dh{cursor:move}\n.dsh-dialog .dsh-dh button,\n.dsh-dialog .dsh-dh .x{cursor:pointer}\n"
      document.head.appendChild(st)
    }
  } catch (e) { /* 样式注入失败不影响逻辑 */ }
  try {
    var s = document.currentScript
    if (s && s.src) {
      var base = s.src.replace(/client\.js.*$/, '').replace(/\/$/, '')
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
"use strict";
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
function _mergeNamespaces(n2, m2) {
  for (var i = 0; i < m2.length; i++) {
    const e = m2[i];
    if (typeof e !== "string" && !Array.isArray(e)) {
      for (const k2 in e) {
        if (k2 !== "default" && !(k2 in n2)) {
          const d = Object.getOwnPropertyDescriptor(e, k2);
          if (d) {
            Object.defineProperty(n2, k2, d.get ? d : {
              enumerable: true,
              get: () => e[k2]
            });
          }
        }
      }
    }
  }
  return Object.freeze(Object.defineProperty(n2, Symbol.toStringTag, { value: "Module" }));
}
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$1({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
const React$1 = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: React
}, [reactExports]);
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports2) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports2.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports2.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports2.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports2.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports2.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports2.unstable_now());
    }, b);
  }
  exports2.unstable_IdlePriority = 5;
  exports2.unstable_ImmediatePriority = 1;
  exports2.unstable_LowPriority = 4;
  exports2.unstable_NormalPriority = 3;
  exports2.unstable_Profiling = null;
  exports2.unstable_UserBlockingPriority = 2;
  exports2.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports2.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports2.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports2.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports2.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports2.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports2.unstable_pauseExecution = function() {
  };
  exports2.unstable_requestPaint = function() {
  };
  exports2.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports2.unstable_scheduleCallback = function(a, b, c) {
    var d = exports2.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports2.unstable_shouldYield = M2;
  exports2.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Nd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C;
    try {
      var c = eg;
      for (C = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh$1() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C;
  C = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh$1();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh$1(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh$1(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh$1(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C;
  try {
    if (ok.transition = null, C = 1, a) return a();
  } finally {
    C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh$1();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh$1();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C, e = ok.transition;
  try {
    ok.transition = null, C = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C;
    C = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C;
    try {
      ok.transition = null;
      C = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C;
};
Ic = function(a, b) {
  var c = C;
  try {
    return C = a, b();
  } finally {
    C = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
}
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _extends$2() {
  return _extends$2 = Object.assign ? Object.assign.bind() : function(n2) {
    for (var e = 1; e < arguments.length; e++) {
      var t2 = arguments[e];
      for (var r2 in t2) ({}).hasOwnProperty.call(t2, r2) && (n2[r2] = t2[r2]);
    }
    return n2;
  }, _extends$2.apply(null, arguments);
}
var Action;
(function(Action2) {
  Action2["Pop"] = "POP";
  Action2["Push"] = "PUSH";
  Action2["Replace"] = "REPLACE";
})(Action || (Action = {}));
const PopStateEventType = "popstate";
function createBrowserHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createBrowserLocation(window2, globalHistory) {
    let {
      pathname,
      search,
      hash
    } = window2.location;
    return createLocation(
      "",
      {
        pathname,
        search,
        hash
      },
      // state defaults to `null` because `window.history.state` does
      globalHistory.state && globalHistory.state.usr || null,
      globalHistory.state && globalHistory.state.key || "default"
    );
  }
  function createBrowserHref(window2, to) {
    return typeof to === "string" ? to : createPath(to);
  }
  return getUrlBasedHistory(createBrowserLocation, createBrowserHref, null, options);
}
function createHashHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createHashLocation(window2, globalHistory) {
    let {
      pathname = "/",
      search = "",
      hash = ""
    } = parsePath(window2.location.hash.substr(1));
    if (!pathname.startsWith("/") && !pathname.startsWith(".")) {
      pathname = "/" + pathname;
    }
    return createLocation(
      "",
      {
        pathname,
        search,
        hash
      },
      // state defaults to `null` because `window.history.state` does
      globalHistory.state && globalHistory.state.usr || null,
      globalHistory.state && globalHistory.state.key || "default"
    );
  }
  function createHashHref(window2, to) {
    let base = window2.document.querySelector("base");
    let href = "";
    if (base && base.getAttribute("href")) {
      let url = window2.location.href;
      let hashIndex = url.indexOf("#");
      href = hashIndex === -1 ? url : url.slice(0, hashIndex);
    }
    return href + "#" + (typeof to === "string" ? to : createPath(to));
  }
  function validateHashLocation(location, to) {
    warning(location.pathname.charAt(0) === "/", "relative pathnames are not supported in hash history.push(" + JSON.stringify(to) + ")");
  }
  return getUrlBasedHistory(createHashLocation, createHashHref, validateHashLocation, options);
}
function invariant(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}
function warning(cond, message) {
  if (!cond) {
    if (typeof console !== "undefined") console.warn(message);
    try {
      throw new Error(message);
    } catch (e) {
    }
  }
}
function createKey() {
  return Math.random().toString(36).substr(2, 8);
}
function getHistoryState(location, index) {
  return {
    usr: location.state,
    key: location.key,
    idx: index
  };
}
function createLocation(current, to, state, key) {
  if (state === void 0) {
    state = null;
  }
  let location = _extends$2({
    pathname: typeof current === "string" ? current : current.pathname,
    search: "",
    hash: ""
  }, typeof to === "string" ? parsePath(to) : to, {
    state,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: to && to.key || key || createKey()
  });
  return location;
}
function createPath(_ref) {
  let {
    pathname = "/",
    search = "",
    hash = ""
  } = _ref;
  if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : "?" + search;
  if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
  return pathname;
}
function parsePath(path) {
  let parsedPath = {};
  if (path) {
    let hashIndex = path.indexOf("#");
    if (hashIndex >= 0) {
      parsedPath.hash = path.substr(hashIndex);
      path = path.substr(0, hashIndex);
    }
    let searchIndex = path.indexOf("?");
    if (searchIndex >= 0) {
      parsedPath.search = path.substr(searchIndex);
      path = path.substr(0, searchIndex);
    }
    if (path) {
      parsedPath.pathname = path;
    }
  }
  return parsedPath;
}
function getUrlBasedHistory(getLocation, createHref, validateLocation, options) {
  if (options === void 0) {
    options = {};
  }
  let {
    window: window2 = document.defaultView,
    v5Compat = false
  } = options;
  let globalHistory = window2.history;
  let action = Action.Pop;
  let listener = null;
  let index = getIndex();
  if (index == null) {
    index = 0;
    globalHistory.replaceState(_extends$2({}, globalHistory.state, {
      idx: index
    }), "");
  }
  function getIndex() {
    let state = globalHistory.state || {
      idx: null
    };
    return state.idx;
  }
  function handlePop() {
    action = Action.Pop;
    let nextIndex = getIndex();
    let delta = nextIndex == null ? null : nextIndex - index;
    index = nextIndex;
    if (listener) {
      listener({
        action,
        location: history.location,
        delta
      });
    }
  }
  function push(to, state) {
    action = Action.Push;
    let location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex() + 1;
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    try {
      globalHistory.pushState(historyState, "", url);
    } catch (error) {
      if (error instanceof DOMException && error.name === "DataCloneError") {
        throw error;
      }
      window2.location.assign(url);
    }
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 1
      });
    }
  }
  function replace(to, state) {
    action = Action.Replace;
    let location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex();
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    globalHistory.replaceState(historyState, "", url);
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 0
      });
    }
  }
  function createURL(to) {
    let base = window2.location.origin !== "null" ? window2.location.origin : window2.location.href;
    let href = typeof to === "string" ? to : createPath(to);
    href = href.replace(/ $/, "%20");
    invariant(base, "No window.location.(origin|href) available to create URL for href: " + href);
    return new URL(href, base);
  }
  let history = {
    get action() {
      return action;
    },
    get location() {
      return getLocation(window2, globalHistory);
    },
    listen(fn) {
      if (listener) {
        throw new Error("A history only accepts one active listener");
      }
      window2.addEventListener(PopStateEventType, handlePop);
      listener = fn;
      return () => {
        window2.removeEventListener(PopStateEventType, handlePop);
        listener = null;
      };
    },
    createHref(to) {
      return createHref(window2, to);
    },
    createURL,
    encodeLocation(to) {
      let url = createURL(to);
      return {
        pathname: url.pathname,
        search: url.search,
        hash: url.hash
      };
    },
    push,
    replace,
    go(n2) {
      return globalHistory.go(n2);
    }
  };
  return history;
}
var ResultType;
(function(ResultType2) {
  ResultType2["data"] = "data";
  ResultType2["deferred"] = "deferred";
  ResultType2["redirect"] = "redirect";
  ResultType2["error"] = "error";
})(ResultType || (ResultType = {}));
function matchRoutes(routes, locationArg, basename) {
  if (basename === void 0) {
    basename = "/";
  }
  return matchRoutesImpl(routes, locationArg, basename);
}
function matchRoutesImpl(routes, locationArg, basename, allowPartial) {
  let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
  let pathname = stripBasename(location.pathname || "/", basename);
  if (pathname == null) {
    return null;
  }
  let branches = flattenRoutes(routes);
  rankRouteBranches(branches);
  let matches = null;
  let decoded = decodePath(pathname);
  for (let i = 0; matches == null && i < branches.length; ++i) {
    matches = matchRouteBranch(branches[i], decoded);
  }
  return matches;
}
function flattenRoutes(routes, branches, parentsMeta, parentPath) {
  if (branches === void 0) {
    branches = [];
  }
  if (parentsMeta === void 0) {
    parentsMeta = [];
  }
  if (parentPath === void 0) {
    parentPath = "";
  }
  let flattenRoute = (route, index, relativePath) => {
    let meta = {
      relativePath: relativePath === void 0 ? route.path || "" : relativePath,
      caseSensitive: route.caseSensitive === true,
      childrenIndex: index,
      route
    };
    if (meta.relativePath.startsWith("/")) {
      invariant(meta.relativePath.startsWith(parentPath), 'Absolute route path "' + meta.relativePath + '" nested under path ' + ('"' + parentPath + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes.");
      meta.relativePath = meta.relativePath.slice(parentPath.length);
    }
    let path = joinPaths([parentPath, meta.relativePath]);
    let routesMeta = parentsMeta.concat(meta);
    if (route.children && route.children.length > 0) {
      invariant(
        // Our types know better, but runtime JS may not!
        // @ts-expect-error
        route.index !== true,
        "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + path + '".')
      );
      flattenRoutes(route.children, branches, routesMeta, path);
    }
    if (route.path == null && !route.index) {
      return;
    }
    branches.push({
      path,
      score: computeScore(path, route.index),
      routesMeta
    });
  };
  routes.forEach((route, index) => {
    var _route$path;
    if (route.path === "" || !((_route$path = route.path) != null && _route$path.includes("?"))) {
      flattenRoute(route, index);
    } else {
      for (let exploded of explodeOptionalSegments(route.path)) {
        flattenRoute(route, index, exploded);
      }
    }
  });
  return branches;
}
function explodeOptionalSegments(path) {
  let segments = path.split("/");
  if (segments.length === 0) return [];
  let [first, ...rest] = segments;
  let isOptional = first.endsWith("?");
  let required = first.replace(/\?$/, "");
  if (rest.length === 0) {
    return isOptional ? [required, ""] : [required];
  }
  let restExploded = explodeOptionalSegments(rest.join("/"));
  let result = [];
  result.push(...restExploded.map((subpath) => subpath === "" ? required : [required, subpath].join("/")));
  if (isOptional) {
    result.push(...restExploded);
  }
  return result.map((exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded);
}
function rankRouteBranches(branches) {
  branches.sort((a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(a.routesMeta.map((meta) => meta.childrenIndex), b.routesMeta.map((meta) => meta.childrenIndex)));
}
const paramRe = /^:[\w-]+$/;
const dynamicSegmentValue = 3;
const indexRouteValue = 2;
const emptySegmentValue = 1;
const staticSegmentValue = 10;
const splatPenalty = -2;
const isSplat = (s) => s === "*";
function computeScore(path, index) {
  let segments = path.split("/");
  let initialScore = segments.length;
  if (segments.some(isSplat)) {
    initialScore += splatPenalty;
  }
  if (index) {
    initialScore += indexRouteValue;
  }
  return segments.filter((s) => !isSplat(s)).reduce((score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue), initialScore);
}
function compareIndexes(a, b) {
  let siblings = a.length === b.length && a.slice(0, -1).every((n2, i) => n2 === b[i]);
  return siblings ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    a[a.length - 1] - b[b.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function matchRouteBranch(branch, pathname, allowPartial) {
  let {
    routesMeta
  } = branch;
  let matchedParams = {};
  let matchedPathname = "/";
  let matches = [];
  for (let i = 0; i < routesMeta.length; ++i) {
    let meta = routesMeta[i];
    let end = i === routesMeta.length - 1;
    let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
    let match = matchPath({
      path: meta.relativePath,
      caseSensitive: meta.caseSensitive,
      end
    }, remainingPathname);
    let route = meta.route;
    if (!match) {
      return null;
    }
    Object.assign(matchedParams, match.params);
    matches.push({
      // TODO: Can this as be avoided?
      params: matchedParams,
      pathname: joinPaths([matchedPathname, match.pathname]),
      pathnameBase: normalizePathname(joinPaths([matchedPathname, match.pathnameBase])),
      route
    });
    if (match.pathnameBase !== "/") {
      matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
    }
  }
  return matches;
}
function matchPath(pattern, pathname) {
  if (typeof pattern === "string") {
    pattern = {
      path: pattern,
      caseSensitive: false,
      end: true
    };
  }
  let [matcher, compiledParams] = compilePath(pattern.path, pattern.caseSensitive, pattern.end);
  let match = pathname.match(matcher);
  if (!match) return null;
  let matchedPathname = match[0];
  let pathnameBase = matchedPathname.replace(/(.)\/+$/, "$1");
  let captureGroups = match.slice(1);
  let params = compiledParams.reduce((memo, _ref, index) => {
    let {
      paramName,
      isOptional
    } = _ref;
    if (paramName === "*") {
      let splatValue = captureGroups[index] || "";
      pathnameBase = matchedPathname.slice(0, matchedPathname.length - splatValue.length).replace(/(.)\/+$/, "$1");
    }
    const value = captureGroups[index];
    if (isOptional && !value) {
      memo[paramName] = void 0;
    } else {
      memo[paramName] = (value || "").replace(/%2F/g, "/");
    }
    return memo;
  }, {});
  return {
    params,
    pathname: matchedPathname,
    pathnameBase,
    pattern
  };
}
function compilePath(path, caseSensitive, end) {
  if (caseSensitive === void 0) {
    caseSensitive = false;
  }
  if (end === void 0) {
    end = true;
  }
  warning(path === "*" || !path.endsWith("*") || path.endsWith("/*"), 'Route path "' + path + '" will be treated as if it were ' + ('"' + path.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + path.replace(/\*$/, "/*") + '".'));
  let params = [];
  let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (_, paramName, isOptional) => {
    params.push({
      paramName,
      isOptional: isOptional != null
    });
    return isOptional ? "/?([^\\/]+)?" : "/([^\\/]+)";
  });
  if (path.endsWith("*")) {
    params.push({
      paramName: "*"
    });
    regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
  } else if (end) {
    regexpSource += "\\/*$";
  } else if (path !== "" && path !== "/") {
    regexpSource += "(?:(?=\\/|$))";
  } else ;
  let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
  return [matcher, params];
}
function decodePath(value) {
  try {
    return value.split("/").map((v2) => decodeURIComponent(v2).replace(/\//g, "%2F")).join("/");
  } catch (error) {
    warning(false, 'The URL path "' + value + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + error + ")."));
    return value;
  }
}
function stripBasename(pathname, basename) {
  if (basename === "/") return pathname;
  if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
    return null;
  }
  let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
  let nextChar = pathname.charAt(startIndex);
  if (nextChar && nextChar !== "/") {
    return null;
  }
  return pathname.slice(startIndex) || "/";
}
function resolvePath(to, fromPathname) {
  if (fromPathname === void 0) {
    fromPathname = "/";
  }
  let {
    pathname: toPathname,
    search = "",
    hash = ""
  } = typeof to === "string" ? parsePath(to) : to;
  let pathname;
  if (toPathname) {
    toPathname = removeDoubleSlashes(toPathname);
    if (toPathname.startsWith("/")) {
      pathname = resolvePathname(toPathname.substring(1), "/");
    } else {
      pathname = resolvePathname(toPathname, fromPathname);
    }
  } else {
    pathname = fromPathname;
  }
  return {
    pathname,
    search: normalizeSearch(search),
    hash: normalizeHash(hash)
  };
}
function resolvePathname(relativePath, fromPathname) {
  let segments = fromPathname.replace(/\/+$/, "").split("/");
  let relativeSegments = relativePath.split("/");
  relativeSegments.forEach((segment) => {
    if (segment === "..") {
      if (segments.length > 1) segments.pop();
    } else if (segment !== ".") {
      segments.push(segment);
    }
  });
  return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
  return "Cannot include a '" + char + "' character in a manually specified " + ("`to." + field + "` field [" + JSON.stringify(path) + "].  Please separate it out to the ") + ("`to." + dest + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.';
}
function getPathContributingMatches(matches) {
  return matches.filter((match, index) => index === 0 || match.route.path && match.route.path.length > 0);
}
function getResolveToMatches(matches, v7_relativeSplatPath) {
  let pathMatches = getPathContributingMatches(matches);
  if (v7_relativeSplatPath) {
    return pathMatches.map((match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase);
  }
  return pathMatches.map((match) => match.pathnameBase);
}
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
  if (isPathRelative === void 0) {
    isPathRelative = false;
  }
  let to;
  if (typeof toArg === "string") {
    to = parsePath(toArg);
  } else {
    to = _extends$2({}, toArg);
    invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
    invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
    invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
  }
  let isEmptyPath = toArg === "" || to.pathname === "";
  let toPathname = isEmptyPath ? "/" : to.pathname;
  let from;
  if (toPathname == null) {
    from = locationPathname;
  } else {
    let routePathnameIndex = routePathnames.length - 1;
    if (!isPathRelative && toPathname.startsWith("..")) {
      let toSegments = toPathname.split("/");
      while (toSegments[0] === "..") {
        toSegments.shift();
        routePathnameIndex -= 1;
      }
      to.pathname = toSegments.join("/");
    }
    from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
  }
  let path = resolvePath(to, from);
  let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
  let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
  if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
    path.pathname += "/";
  }
  return path;
}
const removeDoubleSlashes = (path) => path.replace(/\/\/+/g, "/");
const joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
const normalizePathname = (pathname) => pathname.replace(/\/+$/, "").replace(/^\/*/, "/");
const normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
const normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
function isRouteErrorResponse(error) {
  return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
}
const validMutationMethodsArr = ["post", "put", "patch", "delete"];
new Set(validMutationMethodsArr);
const validRequestMethodsArr = ["get", ...validMutationMethodsArr];
new Set(validRequestMethodsArr);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _extends$1() {
  return _extends$1 = Object.assign ? Object.assign.bind() : function(n2) {
    for (var e = 1; e < arguments.length; e++) {
      var t2 = arguments[e];
      for (var r2 in t2) ({}).hasOwnProperty.call(t2, r2) && (n2[r2] = t2[r2]);
    }
    return n2;
  }, _extends$1.apply(null, arguments);
}
const DataRouterContext = /* @__PURE__ */ reactExports.createContext(null);
const DataRouterStateContext = /* @__PURE__ */ reactExports.createContext(null);
const NavigationContext = /* @__PURE__ */ reactExports.createContext(null);
const LocationContext = /* @__PURE__ */ reactExports.createContext(null);
const RouteContext = /* @__PURE__ */ reactExports.createContext({
  outlet: null,
  matches: [],
  isDataRoute: false
});
const RouteErrorContext = /* @__PURE__ */ reactExports.createContext(null);
function useHref(to, _temp) {
  let {
    relative
  } = _temp === void 0 ? {} : _temp;
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    basename,
    navigator: navigator2
  } = reactExports.useContext(NavigationContext);
  let {
    hash,
    pathname,
    search
  } = useResolvedPath(to, {
    relative
  });
  let joinedPathname = pathname;
  if (basename !== "/") {
    joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
  }
  return navigator2.createHref({
    pathname: joinedPathname,
    search,
    hash
  });
}
function useInRouterContext() {
  return reactExports.useContext(LocationContext) != null;
}
function useLocation() {
  !useInRouterContext() ? invariant(false) : void 0;
  return reactExports.useContext(LocationContext).location;
}
function useIsomorphicLayoutEffect(cb2) {
  let isStatic = reactExports.useContext(NavigationContext).static;
  if (!isStatic) {
    reactExports.useLayoutEffect(cb2);
  }
}
function useNavigate() {
  let {
    isDataRoute
  } = reactExports.useContext(RouteContext);
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext() ? invariant(false) : void 0;
  let dataRouterContext = reactExports.useContext(DataRouterContext);
  let {
    basename,
    future,
    navigator: navigator2
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  let activeRef = reactExports.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = reactExports.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    if (!activeRef.current) return;
    if (typeof to === "number") {
      navigator2.go(to);
      return;
    }
    let path = resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");
    if (dataRouterContext == null && basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    (!!options.replace ? navigator2.replace : navigator2.push)(path, options.state, options);
  }, [basename, navigator2, routePathnamesJson, locationPathname, dataRouterContext]);
  return navigate;
}
function useParams() {
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let routeMatch = matches[matches.length - 1];
  return routeMatch ? routeMatch.params : {};
}
function useResolvedPath(to, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    future
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  return reactExports.useMemo(() => resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"), [to, routePathnamesJson, locationPathname, relative]);
}
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    navigator: navigator2
  } = reactExports.useContext(NavigationContext);
  let {
    matches: parentMatches
  } = reactExports.useContext(RouteContext);
  let routeMatch = parentMatches[parentMatches.length - 1];
  let parentParams = routeMatch ? routeMatch.params : {};
  routeMatch ? routeMatch.pathname : "/";
  let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
  routeMatch && routeMatch.route;
  let locationFromContext = useLocation();
  let location;
  if (locationArg) {
    var _parsedLocationArg$pa;
    let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    !(parentPathnameBase === "/" || ((_parsedLocationArg$pa = parsedLocationArg.pathname) == null ? void 0 : _parsedLocationArg$pa.startsWith(parentPathnameBase))) ? invariant(false) : void 0;
    location = parsedLocationArg;
  } else {
    location = locationFromContext;
  }
  let pathname = location.pathname || "/";
  let remainingPathname = pathname;
  if (parentPathnameBase !== "/") {
    let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
    let segments = pathname.replace(/^\//, "").split("/");
    remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
  }
  let matches = matchRoutes(routes, {
    pathname: remainingPathname
  });
  let renderedMatches = _renderMatches(matches && matches.map((match) => Object.assign({}, match, {
    params: Object.assign({}, parentParams, match.params),
    pathname: joinPaths([
      parentPathnameBase,
      // Re-encode pathnames that were decoded inside matchRoutes
      navigator2.encodeLocation ? navigator2.encodeLocation(match.pathname).pathname : match.pathname
    ]),
    pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
      parentPathnameBase,
      // Re-encode pathnames that were decoded inside matchRoutes
      navigator2.encodeLocation ? navigator2.encodeLocation(match.pathnameBase).pathname : match.pathnameBase
    ])
  })), parentMatches, dataRouterState, future);
  if (locationArg && renderedMatches) {
    return /* @__PURE__ */ reactExports.createElement(LocationContext.Provider, {
      value: {
        location: _extends$1({
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default"
        }, location),
        navigationType: Action.Pop
      }
    }, renderedMatches);
  }
  return renderedMatches;
}
function DefaultErrorComponent() {
  let error = useRouteError();
  let message = isRouteErrorResponse(error) ? error.status + " " + error.statusText : error instanceof Error ? error.message : JSON.stringify(error);
  let stack = error instanceof Error ? error.stack : null;
  let lightgrey = "rgba(200,200,200, 0.5)";
  let preStyles = {
    padding: "0.5rem",
    backgroundColor: lightgrey
  };
  let devInfo = null;
  return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, /* @__PURE__ */ reactExports.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ reactExports.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, message), stack ? /* @__PURE__ */ reactExports.createElement("pre", {
    style: preStyles
  }, stack) : null, devInfo);
}
const defaultErrorElement = /* @__PURE__ */ reactExports.createElement(DefaultErrorComponent, null);
class RenderErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = {
      location: props.location,
      revalidation: props.revalidation,
      error: props.error
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error
    };
  }
  static getDerivedStateFromProps(props, state) {
    if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
      return {
        error: props.error,
        location: props.location,
        revalidation: props.revalidation
      };
    }
    return {
      error: props.error !== void 0 ? props.error : state.error,
      location: state.location,
      revalidation: props.revalidation || state.revalidation
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error("React Router caught the following error during render", error, errorInfo);
  }
  render() {
    return this.state.error !== void 0 ? /* @__PURE__ */ reactExports.createElement(RouteContext.Provider, {
      value: this.props.routeContext
    }, /* @__PURE__ */ reactExports.createElement(RouteErrorContext.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children;
  }
}
function RenderedRoute(_ref) {
  let {
    routeContext,
    match,
    children
  } = _ref;
  let dataRouterContext = reactExports.useContext(DataRouterContext);
  if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /* @__PURE__ */ reactExports.createElement(RouteContext.Provider, {
    value: routeContext
  }, children);
}
function _renderMatches(matches, parentMatches, dataRouterState, future) {
  var _dataRouterState;
  if (parentMatches === void 0) {
    parentMatches = [];
  }
  if (dataRouterState === void 0) {
    dataRouterState = null;
  }
  if (future === void 0) {
    future = null;
  }
  if (matches == null) {
    var _future;
    if (!dataRouterState) {
      return null;
    }
    if (dataRouterState.errors) {
      matches = dataRouterState.matches;
    } else if ((_future = future) != null && _future.v7_partialHydration && parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
      matches = dataRouterState.matches;
    } else {
      return null;
    }
  }
  let renderedMatches = matches;
  let errors = (_dataRouterState = dataRouterState) == null ? void 0 : _dataRouterState.errors;
  if (errors != null) {
    let errorIndex = renderedMatches.findIndex((m2) => m2.route.id && (errors == null ? void 0 : errors[m2.route.id]) !== void 0);
    !(errorIndex >= 0) ? invariant(false) : void 0;
    renderedMatches = renderedMatches.slice(0, Math.min(renderedMatches.length, errorIndex + 1));
  }
  let renderFallback = false;
  let fallbackIndex = -1;
  if (dataRouterState && future && future.v7_partialHydration) {
    for (let i = 0; i < renderedMatches.length; i++) {
      let match = renderedMatches[i];
      if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
        fallbackIndex = i;
      }
      if (match.route.id) {
        let {
          loaderData,
          errors: errors2
        } = dataRouterState;
        let needsToRunLoader = match.route.loader && loaderData[match.route.id] === void 0 && (!errors2 || errors2[match.route.id] === void 0);
        if (match.route.lazy || needsToRunLoader) {
          renderFallback = true;
          if (fallbackIndex >= 0) {
            renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
          } else {
            renderedMatches = [renderedMatches[0]];
          }
          break;
        }
      }
    }
  }
  return renderedMatches.reduceRight((outlet, match, index) => {
    let error;
    let shouldRenderHydrateFallback = false;
    let errorElement = null;
    let hydrateFallbackElement = null;
    if (dataRouterState) {
      error = errors && match.route.id ? errors[match.route.id] : void 0;
      errorElement = match.route.errorElement || defaultErrorElement;
      if (renderFallback) {
        if (fallbackIndex < 0 && index === 0) {
          warningOnce("route-fallback");
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = null;
        } else if (fallbackIndex === index) {
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = match.route.hydrateFallbackElement || null;
        }
      }
    }
    let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
    let getChildren = () => {
      let children;
      if (error) {
        children = errorElement;
      } else if (shouldRenderHydrateFallback) {
        children = hydrateFallbackElement;
      } else if (match.route.Component) {
        children = /* @__PURE__ */ reactExports.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /* @__PURE__ */ reactExports.createElement(RenderedRoute, {
        match,
        routeContext: {
          outlet,
          matches: matches2,
          isDataRoute: dataRouterState != null
        },
        children
      });
    };
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ reactExports.createElement(RenderErrorBoundary, {
      location: dataRouterState.location,
      revalidation: dataRouterState.revalidation,
      component: errorElement,
      error,
      children: getChildren(),
      routeContext: {
        outlet: null,
        matches: matches2,
        isDataRoute: true
      }
    }) : getChildren();
  }, null);
}
var DataRouterHook$1 = /* @__PURE__ */ function(DataRouterHook2) {
  DataRouterHook2["UseBlocker"] = "useBlocker";
  DataRouterHook2["UseRevalidator"] = "useRevalidator";
  DataRouterHook2["UseNavigateStable"] = "useNavigate";
  return DataRouterHook2;
}(DataRouterHook$1 || {});
var DataRouterStateHook$1 = /* @__PURE__ */ function(DataRouterStateHook2) {
  DataRouterStateHook2["UseBlocker"] = "useBlocker";
  DataRouterStateHook2["UseLoaderData"] = "useLoaderData";
  DataRouterStateHook2["UseActionData"] = "useActionData";
  DataRouterStateHook2["UseRouteError"] = "useRouteError";
  DataRouterStateHook2["UseNavigation"] = "useNavigation";
  DataRouterStateHook2["UseRouteLoaderData"] = "useRouteLoaderData";
  DataRouterStateHook2["UseMatches"] = "useMatches";
  DataRouterStateHook2["UseRevalidator"] = "useRevalidator";
  DataRouterStateHook2["UseNavigateStable"] = "useNavigate";
  DataRouterStateHook2["UseRouteId"] = "useRouteId";
  return DataRouterStateHook2;
}(DataRouterStateHook$1 || {});
function useDataRouterContext(hookName) {
  let ctx = reactExports.useContext(DataRouterContext);
  !ctx ? invariant(false) : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  let state = reactExports.useContext(DataRouterStateContext);
  !state ? invariant(false) : void 0;
  return state;
}
function useRouteContext(hookName) {
  let route = reactExports.useContext(RouteContext);
  !route ? invariant(false) : void 0;
  return route;
}
function useCurrentRouteId(hookName) {
  let route = useRouteContext();
  let thisRoute = route.matches[route.matches.length - 1];
  !thisRoute.route.id ? invariant(false) : void 0;
  return thisRoute.route.id;
}
function useRouteError() {
  var _state$errors;
  let error = reactExports.useContext(RouteErrorContext);
  let state = useDataRouterState();
  let routeId = useCurrentRouteId();
  if (error !== void 0) {
    return error;
  }
  return (_state$errors = state.errors) == null ? void 0 : _state$errors[routeId];
}
function useNavigateStable() {
  let {
    router
  } = useDataRouterContext(DataRouterHook$1.UseNavigateStable);
  let id2 = useCurrentRouteId(DataRouterStateHook$1.UseNavigateStable);
  let activeRef = reactExports.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = reactExports.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    if (!activeRef.current) return;
    if (typeof to === "number") {
      router.navigate(to);
    } else {
      router.navigate(to, _extends$1({
        fromRouteId: id2
      }, options));
    }
  }, [router, id2]);
  return navigate;
}
const alreadyWarned$1 = {};
function warningOnce(key, cond, message) {
  if (!alreadyWarned$1[key]) {
    alreadyWarned$1[key] = true;
  }
}
function logV6DeprecationWarnings(renderFuture, routerFuture) {
  if ((renderFuture == null ? void 0 : renderFuture.v7_startTransition) === void 0) ;
  if ((renderFuture == null ? void 0 : renderFuture.v7_relativeSplatPath) === void 0 && true) ;
}
function Navigate(_ref4) {
  let {
    to,
    replace: replace2,
    state,
    relative
  } = _ref4;
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    future,
    static: isStatic
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let navigate = useNavigate();
  let path = resolveTo(to, getResolveToMatches(matches, future.v7_relativeSplatPath), locationPathname, relative === "path");
  let jsonPath = JSON.stringify(path);
  reactExports.useEffect(() => navigate(JSON.parse(jsonPath), {
    replace: replace2,
    state,
    relative
  }), [navigate, jsonPath, relative, replace2, state]);
  return null;
}
function Route(_props) {
  invariant(false);
}
function Router(_ref5) {
  let {
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = Action.Pop,
    navigator: navigator2,
    static: staticProp = false,
    future
  } = _ref5;
  !!useInRouterContext() ? invariant(false) : void 0;
  let basename = basenameProp.replace(/^\/*/, "/");
  let navigationContext = reactExports.useMemo(() => ({
    basename,
    navigator: navigator2,
    static: staticProp,
    future: _extends$1({
      v7_relativeSplatPath: false
    }, future)
  }), [basename, future, navigator2, staticProp]);
  if (typeof locationProp === "string") {
    locationProp = parsePath(locationProp);
  }
  let {
    pathname = "/",
    search = "",
    hash = "",
    state = null,
    key = "default"
  } = locationProp;
  let locationContext = reactExports.useMemo(() => {
    let trailingPathname = stripBasename(pathname, basename);
    if (trailingPathname == null) {
      return null;
    }
    return {
      location: {
        pathname: trailingPathname,
        search,
        hash,
        state,
        key
      },
      navigationType
    };
  }, [basename, pathname, search, hash, state, key, navigationType]);
  if (locationContext == null) {
    return null;
  }
  return /* @__PURE__ */ reactExports.createElement(NavigationContext.Provider, {
    value: navigationContext
  }, /* @__PURE__ */ reactExports.createElement(LocationContext.Provider, {
    children,
    value: locationContext
  }));
}
function Routes(_ref6) {
  let {
    children,
    location
  } = _ref6;
  return useRoutes(createRoutesFromChildren(children), location);
}
new Promise(() => {
});
function createRoutesFromChildren(children, parentPath) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  let routes = [];
  reactExports.Children.forEach(children, (element, index) => {
    if (!/* @__PURE__ */ reactExports.isValidElement(element)) {
      return;
    }
    let treePath = [...parentPath, index];
    if (element.type === reactExports.Fragment) {
      routes.push.apply(routes, createRoutesFromChildren(element.props.children, treePath));
      return;
    }
    !(element.type === Route) ? invariant(false) : void 0;
    !(!element.props.index || !element.props.children) ? invariant(false) : void 0;
    let route = {
      id: element.props.id || treePath.join("-"),
      caseSensitive: element.props.caseSensitive,
      element: element.props.element,
      Component: element.props.Component,
      index: element.props.index,
      path: element.props.path,
      loader: element.props.loader,
      action: element.props.action,
      errorElement: element.props.errorElement,
      ErrorBoundary: element.props.ErrorBoundary,
      hasErrorBoundary: element.props.ErrorBoundary != null || element.props.errorElement != null,
      shouldRevalidate: element.props.shouldRevalidate,
      handle: element.props.handle,
      lazy: element.props.lazy
    };
    if (element.props.children) {
      route.children = createRoutesFromChildren(element.props.children, treePath);
    }
    routes.push(route);
  });
  return routes;
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n2) {
    for (var e = 1; e < arguments.length; e++) {
      var t2 = arguments[e];
      for (var r2 in t2) ({}).hasOwnProperty.call(t2, r2) && (n2[r2] = t2[r2]);
    }
    return n2;
  }, _extends.apply(null, arguments);
}
function _objectWithoutPropertiesLoose(r2, e) {
  if (null == r2) return {};
  var t2 = {};
  for (var n2 in r2) if ({}.hasOwnProperty.call(r2, n2)) {
    if (-1 !== e.indexOf(n2)) continue;
    t2[n2] = r2[n2];
  }
  return t2;
}
function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
}
function shouldProcessLinkClick(event, target) {
  return event.button === 0 && // Ignore everything but left clicks
  (!target || target === "_self") && // Let browser handle "target=_blank" etc.
  !isModifiedEvent(event);
}
function createSearchParams(init) {
  if (init === void 0) {
    init = "";
  }
  return new URLSearchParams(typeof init === "string" || Array.isArray(init) || init instanceof URLSearchParams ? init : Object.keys(init).reduce((memo, key) => {
    let value = init[key];
    return memo.concat(Array.isArray(value) ? value.map((v2) => [key, v2]) : [[key, value]]);
  }, []));
}
function getSearchParamsForLocation(locationSearch, defaultSearchParams) {
  let searchParams = createSearchParams(locationSearch);
  if (defaultSearchParams) {
    defaultSearchParams.forEach((_, key) => {
      if (!searchParams.has(key)) {
        defaultSearchParams.getAll(key).forEach((value) => {
          searchParams.append(key, value);
        });
      }
    });
  }
  return searchParams;
}
const _excluded = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"];
const REACT_ROUTER_VERSION = "6";
try {
  window.__reactRouterVersion = REACT_ROUTER_VERSION;
} catch (e) {
}
const START_TRANSITION = "startTransition";
const startTransitionImpl = React$1[START_TRANSITION];
function BrowserRouter(_ref4) {
  let {
    basename,
    children,
    future,
    window: window2
  } = _ref4;
  let historyRef = reactExports.useRef();
  if (historyRef.current == null) {
    historyRef.current = createBrowserHistory({
      window: window2,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = reactExports.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = reactExports.useCallback((newState) => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  reactExports.useLayoutEffect(() => history.listen(setState), [history, setState]);
  reactExports.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ reactExports.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future
  });
}
function HashRouter(_ref5) {
  let {
    basename,
    children,
    future,
    window: window2
  } = _ref5;
  let historyRef = reactExports.useRef();
  if (historyRef.current == null) {
    historyRef.current = createHashHistory({
      window: window2,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = reactExports.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = reactExports.useCallback((newState) => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  reactExports.useLayoutEffect(() => history.listen(setState), [history, setState]);
  reactExports.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ reactExports.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future
  });
}
const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
const ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const Link = /* @__PURE__ */ reactExports.forwardRef(function LinkWithRef(_ref7, ref) {
  let {
    onClick,
    relative,
    reloadDocument,
    replace: replace2,
    state,
    target,
    to,
    preventScrollReset,
    viewTransition
  } = _ref7, rest = _objectWithoutPropertiesLoose(_ref7, _excluded);
  let {
    basename
  } = reactExports.useContext(NavigationContext);
  let absoluteHref;
  let isExternal = false;
  if (typeof to === "string" && ABSOLUTE_URL_REGEX.test(to)) {
    absoluteHref = to;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = to.startsWith("//") ? new URL(currentUrl.protocol + to) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e) {
      }
    }
  }
  let href = useHref(to, {
    relative
  });
  let internalOnClick = useLinkClickHandler(to, {
    replace: replace2,
    state,
    target,
    preventScrollReset,
    relative,
    viewTransition
  });
  function handleClick(event) {
    if (onClick) onClick(event);
    if (!event.defaultPrevented) {
      internalOnClick(event);
    }
  }
  return (
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    /* @__PURE__ */ reactExports.createElement("a", _extends({}, rest, {
      href: absoluteHref || href,
      onClick: isExternal || reloadDocument ? onClick : handleClick,
      ref,
      target
    }))
  );
});
var DataRouterHook;
(function(DataRouterHook2) {
  DataRouterHook2["UseScrollRestoration"] = "useScrollRestoration";
  DataRouterHook2["UseSubmit"] = "useSubmit";
  DataRouterHook2["UseSubmitFetcher"] = "useSubmitFetcher";
  DataRouterHook2["UseFetcher"] = "useFetcher";
  DataRouterHook2["useViewTransitionState"] = "useViewTransitionState";
})(DataRouterHook || (DataRouterHook = {}));
var DataRouterStateHook;
(function(DataRouterStateHook2) {
  DataRouterStateHook2["UseFetcher"] = "useFetcher";
  DataRouterStateHook2["UseFetchers"] = "useFetchers";
  DataRouterStateHook2["UseScrollRestoration"] = "useScrollRestoration";
})(DataRouterStateHook || (DataRouterStateHook = {}));
function useLinkClickHandler(to, _temp) {
  let {
    target,
    replace: replaceProp,
    state,
    preventScrollReset,
    relative,
    viewTransition
  } = _temp === void 0 ? {} : _temp;
  let navigate = useNavigate();
  let location = useLocation();
  let path = useResolvedPath(to, {
    relative
  });
  return reactExports.useCallback((event) => {
    if (shouldProcessLinkClick(event, target)) {
      event.preventDefault();
      let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
      navigate(to, {
        replace: replace2,
        state,
        preventScrollReset,
        relative,
        viewTransition
      });
    }
  }, [location, navigate, path, replaceProp, state, target, to, preventScrollReset, relative, viewTransition]);
}
function useSearchParams(defaultInit) {
  let defaultSearchParamsRef = reactExports.useRef(createSearchParams(defaultInit));
  let hasSetSearchParamsRef = reactExports.useRef(false);
  let location = useLocation();
  let searchParams = reactExports.useMemo(() => (
    // Only merge in the defaults if we haven't yet called setSearchParams.
    // Once we call that we want those to take precedence, otherwise you can't
    // remove a param with setSearchParams({}) if it has an initial value
    getSearchParamsForLocation(location.search, hasSetSearchParamsRef.current ? null : defaultSearchParamsRef.current)
  ), [location.search]);
  let navigate = useNavigate();
  let setSearchParams = reactExports.useCallback((nextInit, navigateOptions) => {
    const newSearchParams = createSearchParams(typeof nextInit === "function" ? nextInit(searchParams) : nextInit);
    hasSetSearchParamsRef.current = true;
    navigate("?" + newSearchParams, navigateOptions);
  }, [navigate, searchParams]);
  return [searchParams, setSearchParams];
}
class ApiError extends Error {
  constructor(status, code, message, traceId) {
    super(message);
    this.status = status;
    this.code = code;
    this.traceId = traceId;
    this.name = "ApiError";
  }
}
let token = localStorage.getItem("jxc.token");
let lang = localStorage.getItem("jxc.lang") || "zh-CN";
let onExpired = null;
function setToken(t2) {
  token = t2;
  if (t2) localStorage.setItem("jxc.token", t2);
  else localStorage.removeItem("jxc.token");
}
function setLang(l2) {
  lang = l2;
  localStorage.setItem("jxc.lang", l2);
}
function onAuthExpired(fn) {
  onExpired = fn;
}
const baseOf = () => (globalThis.__DSH_API_BASE__ ?? "") + "/api/v1";
async function send(method, path, body, retry = true) {
  const headers = new Headers();
  if (body !== void 0) headers.set("Content-Type", "application/json");
  headers.set("Accept-Language", lang.startsWith("zh") ? "zh-CN" : "en-US");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(baseOf() + path, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body), credentials: "include" });
  if (res.status === 401 && retry && !path.startsWith("/auth/") && !path.startsWith("/session/")) {
    const ok2 = await silentUnlock();
    if (ok2) return send(method, path, body, false);
    onExpired == null ? void 0 : onExpired();
  }
  if (!res.ok) {
    let code = `HTTP_${res.status}`;
    let message = res.statusText || "Request failed";
    let traceId;
    try {
      const data = await res.json();
      code = data.code ?? code;
      message = data.message ?? message;
      traceId = data.traceId;
    } catch {
    }
    throw new ApiError(res.status, code, message, traceId);
  }
  if (res.status === 204) return void 0;
  return await res.json();
}
const http = {
  get: (path) => send("GET", path),
  post: (path, body) => send("POST", path, body),
  postVoid: (path, body) => send("POST", path, body),
  put: (path, body) => send("PUT", path, body),
  putVoid: (path, body) => send("PUT", path, body),
  del: (path) => send("DELETE", path),
  async upload(path, file) {
    const headers = new Headers();
    headers.set("Accept-Language", lang.startsWith("zh") ? "zh-CN" : "en-US");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    const fd2 = new FormData();
    fd2.append("file", file);
    const res = await fetch(baseOf() + path, { method: "POST", headers, body: fd2, credentials: "include" });
    if (!res.ok) {
      let code = `HTTP_${res.status}`;
      let message = "Import failed";
      try {
        const data = await res.json();
        code = data.code ?? code;
        message = data.message ?? message;
      } catch {
      }
      throw new ApiError(res.status, code, message);
    }
    return await res.json();
  },
  async download(path, filename) {
    const headers = new Headers();
    headers.set("Accept-Language", lang.startsWith("zh") ? "zh-CN" : "en-US");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    const res = await fetch(baseOf() + path, { headers, credentials: "include" });
    if (!res.ok) throw new ApiError(res.status, `HTTP_${res.status}`, "Export failed");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
};
let memoryPasscode = null;
function rememberPasscode(p2) {
  memoryPasscode = p2;
}
async function silentUnlock() {
  try {
    const res = await fetch(baseOf() + "/session/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ passcode: memoryPasscode ?? "" })
    });
    if (!res.ok) return false;
    const data = await res.json();
    setToken(data.token);
    return true;
  } catch {
    return false;
  }
}
function qs(params) {
  const s = new URLSearchParams();
  for (const [k2, v2] of Object.entries(params)) {
    if (v2 !== null && v2 !== void 0 && v2 !== "") s.set(k2, String(v2));
  }
  const text = s.toString();
  return text ? `?${text}` : "";
}
function asList(x2) {
  if (Array.isArray(x2)) return x2;
  if (x2 && Array.isArray(x2.items)) return x2.items;
  return [];
}
const zh = {
  nav: { ai: "AI 工作台", workbench: "工作台", batchRule: "批次规则", base: "基础资料", materials: "物料", partners: "往来单位", warehouses: "仓库", accounts: "账户档案", uoms: "计量单位", dicts: "数据字典", handlers: "经手人", opening: "期初建账", biz: "业务", bills: "单据", po: "采购订单", pi: "采购入库", pr: "采购退货", so: "销售出库", sr: "销售退货", transfer: "库存调拨", stocktake: "库存盘点", finance: "财务单据", stock: "库存", reports: "报表", system: "系统", settings: "设置", periods: "期间管理", audit: "审计日志" },
  common: { query: "查询", refresh: "刷新", create: "新建", edit: "编辑", del: "删除", save: "保存", cancel: "取消", close: "关闭", confirm: "确认", loading: "正在加载…", total: "共", page: "第", of: "页", prev: "上一页", next: "下一页", actions: "操作", export: "导出 Excel", print: "打印", lock: "锁定", settings: "设置", none: "—", status: "状态", all: "全部", enabled: "启用", disabled: "停用" },
  workbench: { title: "工作台", sub: "今日概览与待办", totalBills: "单据总数", pendingApprove: "待审核", pendingExec: "待执行", stocked: "库存品种", recent: "最近单据", moves: "最新库存流水", emptyBills: "还没有单据，先建一张采购入库单", emptyMoves: "暂无流水，执行一张单据后生成", newInbound: "新建采购入库" },
  bill: { title: "业务单据", type: "类型", state: "状态", keyword: "搜索单号", partner: "往来单位", warehouse: "仓库", amount: "金额", lines: "行数", billNoDate: "单号 / 日期", billDate: "单据日期", states: { d0: "草稿", d1: "已提交", d2: "已审核", d3: "已执行", d4: "已关闭", d8: "已冲销", d9: "已作废" }, types: { t1: "采购入库", t2: "销售出库", t3: "库存调拨", t4: "库存盘点", t5: "采购退货", t6: "销售退货", t9: "采购订单" }, newBill: "新建单据", submit: "提交", withdraw: "撤回", approve: "审核", unapprove: "反审核", reject: "驳回", execute: "执行", reverse: "反审核冲回", confirmReverse: "确认冲回", closeDoc: "关闭", reopen: "重开", voidDoc: "作废", confirmVoid: "确认作废", print3: "打印三联", executedAt: "执行时间", source: "源采购订单", handler: "经手人", remark: "备注", reverseBanner: "冲回将生成反向库存流水并还原结存成本，再次点击「确认冲回」执行。", voidBanner: "作废后单据不可恢复，也不能继续流转，再次点击「确认作废」执行。", created: "已创建" },
  finance: { title: "财务单据", tabs: { all: "全部", receipt: "收款", payment: "付款", transfer: "转账", open: "待核销" }, newDoc: "新建财务单据", docType: "收款单", partner: "收款客户", account: "收款账户", total: "合计金额", discount: "优惠金额", actual: "实际金额", alloc: "核销明细", saveApprove: "保存并审核", exec: "执行入账", reversed: "已冲回" },
  stock: { title: "库存", balances: "结存", batches: "批次", ledger: "流水", qty: "结存数量", amount: "库存金额", avg: "均价", batchNo: "批次号", batchQty: "批次数量", batchAmt: "批次金额", batchAvg: "批次均价", inTime: "入库时间", time: "时间", dir: "方向", unitCost: "单价" },
  master: { handlers: "经手人", handler: "经手人", phone: "电话", note: "备注", name: "名称", code: "编码", spec: "规格", category: "分类", unit: "基本单位", tax: "税率%", safety: "安全库存", max: "最高库存", batch: "批次", categorys: "分类管理", import: "导入", newMat: "新增物料", type: "类型", contacts: "联系人", credit: "信用额度", address: "地址", taxNo: "税号", loc: "库位管理", neg: "允许负库存", sku: "SKU", default: "默认", balance: "余额", opening: "期初余额", current: "当前余额", flows: "流水", family: "单位族", cost: "计入成本", taxRate: "默认税率%", sort: "排序", items: "条目" },
  open: { title: "期初建账", sub: "商品期初 / 往来期初 / 账户期初，试算平衡后确认建账", step1: "① 商品期初", step2: "② 往来期初", step3: "③ 账户期初", step4: "④ 试算与确认", prev: "上一步", next: "下一步", saveDraft: "保存草稿", confirm: "确认建账", warn: "期初确认后不可撤销，系统日期将正式启用为建账日；建账后新增商品期初只能在其他入库单录入。", balanced: "试算平衡", date: "期初日期", batch: "批次号", dateNote: "期初余额的单据日期：区间报表按此日期把期初归入「期初」或「入库」，应收/应付账龄按此日期计账龄；建账后仍可修改，改动即时生效并留痕。" },
  report: { r02: "进销存汇总表", r03: "库存状况表", r04: "库龄分析表", r05: "收发存月报表", r06: "采购分析表", r07: "销售分析表", r08: "应收应付账龄表", r09: "毛利分析表", r10: "库存周转表", r11: "经营看板", r12: "批次进销存汇总表", r13: "批次库存状况表", r14: "批次收发存月报表", period: "期间", asOf: "截止日", month: "上报月份", warehouse: "仓库", category: "分类", keyword: "关键字", partner: "往来单位", live: "实时", caliber: "统计口径", cutoff: "数据截止", noData: "当前范围暂无数据" },
  sys: { settings: "设置", language: "界面语言", tz: "显示时区", tzStore: "时间戳存储", tzNow: "该时区现在", tzNote: "时间戳一律 UTC 存储，界面按显示时区呈现；新建单据默认业务日期、当前期间与报表默认区间按显示时区判定，单据/财务表内时间随之切换", security: "安全", passcode: "本机口令", passcodeSet: "已设置 · 用于锁屏解锁", passcodeNone: "未设置", change: "修改口令", autoLock: "自动锁屏", min: "分钟", off: "关闭", data: "数据", dbfile: "数据文件", backup: "立即备份", backups: "备份列表", lastBackup: "最近备份", periods: "期间管理", periodClosedNote: "结账后禁止审核 / 执行 / 冲回（PERIOD_CLOSED）", closed: "已结账", open: "未结账", current: "当前期间", closePeriod: "结账", reopenPeriod: "反结账", audit: "审计日志", readonly: "全量留痕 · 只读 · 操作人=本机用户", operator: "操作人", action: "操作", target: "对象", detail: "说明", time: "时间", passcodeMin: "口令至少 6 位", tzInvalid: "未知时区 ID" },
  lock: { title: "锁屏", unlock: "解锁 Unlock", placeholder: "输入本机口令", wrong: "口令错误", data: "JXC 进销存 · 单机工作台 · 数据保存在本机" },
  err: { STOCK_INSUFFICIENT: "Stock balance is insufficient — outbound is not allowed", PERIOD_CLOSED: "The accounting period of this bill is closed", CREDIT_EXCEEDED: "Credit limit exceeded", COST_LOCKED: "A later outbound has already transferred the cost", DOWNSTREAM_SETTLED: "Downstream documents have been settled", STATE_CONFLICT: "The state transition is not allowed", VALIDATION_FAILED: "Validation failed", AUTH_FAILED: "Invalid passcode", ENTITY_IN_USE: "Record is referenced by other data", NOT_FOUND: "Record not found", PERM_DENIED: "Permission denied", NOT_SUPPORTED: "Operation is not supported", CONCURRENCY_CONFLICT: "The record was changed — refresh and try again" }
};
const en = {
  nav: { ai: "AI Workbench", workbench: "Dashboard", batchRule: "Batch Rule", base: "Base Data", materials: "Materials", partners: "Partners", warehouses: "Warehouses", accounts: "Accounts", uoms: "Units", dicts: "Dictionaries", handlers: "Handlers", opening: "Opening Balances", biz: "Business", bills: "Bills", po: "Purchase Orders", pi: "Purchase Inbound", pr: "Purchase Returns", so: "Sales Outbound", sr: "Sales Returns", transfer: "Transfers", stocktake: "Stock Takes", finance: "Finance Bills", stock: "Stock", reports: "Reports", system: "System", settings: "Settings", periods: "Periods", audit: "Audit Log" },
  common: { query: "Query", refresh: "Refresh", create: "New", edit: "Edit", del: "Delete", save: "Save", cancel: "Cancel", close: "Close", confirm: "Confirm", loading: "Loading…", total: "Total", page: "Page", of: "of", prev: "Prev", next: "Next", actions: "Actions", export: "Export Excel", print: "Print", lock: "Lock", settings: "Settings", none: "—", status: "Status", all: "All", enabled: "Active", disabled: "Inactive" },
  workbench: { title: "Dashboard", sub: "Today at a glance", totalBills: "Total Bills", pendingApprove: "Pending Approval", pendingExec: "Pending Execution", stocked: "Stocked Items", recent: "Recent Bills", moves: "Latest Stock Moves", emptyBills: "No bills yet — start with a purchase inbound", emptyMoves: "No moves yet — execute a bill to generate", newInbound: "New Purchase Inbound" },
  bill: { title: "Bills", type: "Type", state: "Status", keyword: "Search bill no.", partner: "Partner", warehouse: "Warehouse", amount: "Amount", lines: "Lines", billNoDate: "Bill No. / Date", billDate: "Bill Date", states: { d0: "Draft", d1: "Submitted", d2: "Approved", d3: "Executed", d4: "Closed", d8: "Reversed", d9: "Voided" }, types: { t1: "Purchase Inbound", t2: "Sales Outbound", t3: "Transfer", t4: "Stock Take", t5: "Purchase Return", t6: "Sales Return", t9: "Purchase Order" }, newBill: "New Bill", submit: "Submit", withdraw: "Withdraw", approve: "Approve", unapprove: "Un-approve", reject: "Reject", execute: "Execute", reverse: "Reverse", confirmReverse: "Confirm Reverse", closeDoc: "Close", reopen: "Reopen", voidDoc: "Void", confirmVoid: "Confirm Void", print3: "Print (3 copies)", executedAt: "Executed At", source: "Source PO", handler: "Handler", remark: "Remark", reverseBanner: 'Reversal will generate reverse stock moves and restore cost — click "Confirm Reverse" again to execute.', voidBanner: 'Voided bills cannot be recovered — click "Confirm Void" again to execute.', created: "Created" },
  finance: { title: "Finance Bills", tabs: { all: "All", receipt: "Receipt", payment: "Payment", transfer: "Transfer", open: "Open" }, newDoc: "New Finance Bill", docType: "Receipt", partner: "Customer", account: "Account", total: "Total", discount: "Discount", actual: "Actual", alloc: "Write-off Detail", saveApprove: "Save & Approve", exec: "Execute", reversed: "Reversed" },
  stock: { title: "Stock", balances: "Balances", batches: "Batches", ledger: "Ledger", qty: "Qty", amount: "Amount", avg: "Avg Cost", batchNo: "Batch No.", batchQty: "Batch Qty", batchAmt: "Batch Amount", batchAvg: "Batch Avg", inTime: "Inbound At", time: "Time", dir: "Dir", unitCost: "Unit Cost" },
  master: { handlers: "Handlers", handler: "Handler", phone: "Phone", note: "Note", name: "Name", code: "Code", spec: "Spec", category: "Category", unit: "Base Unit", tax: "Tax %", safety: "Safety Stock", max: "Max Stock", batch: "Batch", categorys: "Categories", import: "Import", newMat: "New Material", type: "Type", contacts: "Contacts", credit: "Credit Limit", address: "Address", taxNo: "Tax No.", loc: "Locations", neg: "Allow Negative", sku: "SKU", default: "Default", balance: "Balance", opening: "Opening", current: "Current", flows: "Flows", family: "Family", cost: "Cost-relevant", taxRate: "Default Tax %", sort: "Order", items: "items" },
  open: { title: "Opening Balances", sub: "Stock / Partner / Account opening, confirm after trial balance", step1: "① Stock Opening", step2: "② Partner Opening", step3: "③ Account Opening", step4: "④ Trial & Confirm", prev: "Prev", next: "Next", saveDraft: "Save Draft", confirm: "Confirm Opening", warn: "Opening cannot be revoked after confirmation; the date becomes the system opening date.", balanced: "Trial balanced", date: "Opening date", batch: "Batch No.", dateNote: 'The document date of opening balances: interval reports assign openings to "Opening" or "Inbound" by this date, and AR/AP aging uses it; editable after confirmation, effective immediately and audited.' },
  report: { r02: "Inventory Summary", r03: "Stock Status", r04: "Stock Aging", r05: "Monthly In/Out Balance", r06: "Purchase Analysis", r07: "Sales Analysis", r08: "AR/AP Aging", r09: "Gross Margin", r10: "Inventory Turnover", r11: "Dashboard", r12: "Batch Summary", r13: "Batch Stock Status", r14: "Batch Monthly In/Out", period: "Period", asOf: "As of", month: "Month", warehouse: "Warehouse", category: "Category", keyword: "Keyword", partner: "Partner", live: "Live", caliber: "Caliber", cutoff: "Data as of", noData: "No data in current range" },
  sys: { settings: "Settings", language: "Interface language", tz: "Display time zone", tzStore: "Timestamp storage", tzNow: "Now in zone", tzNote: "Timestamps are stored in UTC and rendered in the display time zone; the default bill date, current period and report ranges follow the same zone", security: "Security", passcode: "Local passcode", passcodeSet: "Set — used to unlock", passcodeNone: "Not set", change: "Change passcode", autoLock: "Auto-lock", min: "min", off: "Off", data: "Data", dbfile: "Data file", backup: "Back up now", backups: "Backups", lastBackup: "Last backup", periods: "Periods", periodClosedNote: "Closed periods block approve / execute / reverse (PERIOD_CLOSED)", closed: "Closed", open: "Open", current: "Current", closePeriod: "Close", reopenPeriod: "Reopen", audit: "Audit Log", readonly: "Full trail · read-only · operator = Local User", operator: "Operator", action: "Action", target: "Target", detail: "Detail", time: "Time", passcodeMin: "Passcode must be at least 6 characters", tzInvalid: "Unknown time zone id" },
  lock: { title: "Locked", unlock: "Unlock", placeholder: "Enter local passcode", wrong: "Wrong passcode", data: "JXC · Single-machine workspace · Data stays on this machine" },
  err: { STOCK_INSUFFICIENT: "Stock balance is insufficient — outbound is not allowed", PERIOD_CLOSED: "The accounting period of this bill is closed", CREDIT_EXCEEDED: "Credit limit exceeded", COST_LOCKED: "A later outbound has already transferred the cost", DOWNSTREAM_SETTLED: "Downstream documents have been settled", STATE_CONFLICT: "The state transition is not allowed", VALIDATION_FAILED: "Validation failed", AUTH_FAILED: "Invalid passcode", ENTITY_IN_USE: "Record is referenced by other data", NOT_FOUND: "Record not found", PERM_DENIED: "Permission denied", NOT_SUPPORTED: "Operation is not supported", CONCURRENCY_CONFLICT: "The record was changed — refresh and try again" }
};
const packs = { "zh-CN": zh, "en-US": en };
const Ctx$1 = reactExports.createContext({ lang: "zh-CN", setLang: () => {
}, t: zh });
function I18nProvider({ lang: lang2, setLang: setLang2, children }) {
  const value = reactExports.useMemo(() => ({ lang: lang2, setLang: setLang2, t: packs[lang2] }), [lang2, setLang2]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx$1.Provider, { value, children });
}
function useI18n() {
  return reactExports.useContext(Ctx$1);
}
function useSetLang() {
  return reactExports.useContext(Ctx$1).setLang;
}
function useLang() {
  return reactExports.useContext(Ctx$1).lang;
}
let displayTimeZone = null;
let fmtLang = "zh-CN";
let version = 0;
const listeners = /* @__PURE__ */ new Set();
function emit() {
  version++;
  for (const l2 of Array.from(listeners)) l2();
}
function subscribe(cb2) {
  listeners.add(cb2);
  return () => {
    listeners.delete(cb2);
  };
}
function systemTzId() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}
function setDisplayTimeZone(id2) {
  if (id2 === displayTimeZone) return;
  displayTimeZone = id2;
  emit();
}
function setFmtLang(lang2) {
  if (lang2 === fmtLang) return;
  fmtLang = lang2;
  emit();
}
function displayTzId() {
  return displayTimeZone || systemTzId();
}
function useDisplayTimeZone() {
  reactExports.useSyncExternalStore(subscribe, () => displayTzId() + "|" + fmtLang + "|" + version);
  return displayTzId();
}
function parse(raw) {
  let iso = raw.trim().replace(" ", "T");
  if (!/[zZ]$|[+-]\d{2}:?\d{2}$/.test(iso)) iso += "Z";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}
function zoneParts(at, tz) {
  try {
    const p2 = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(at);
    const g = (t2) => {
      var _a;
      return Number(((_a = p2.find((x2) => x2.type === t2)) == null ? void 0 : _a.value) ?? "0");
    };
    return { y: g("year"), mo: g("month"), d: g("day"), h: g("hour"), mi: g("minute"), s: g("second") };
  } catch {
    return { y: at.getUTCFullYear(), mo: at.getUTCMonth() + 1, d: at.getUTCDate(), h: at.getUTCHours(), mi: at.getUTCMinutes(), s: at.getUTCSeconds() };
  }
}
function tzOffsetMinutes(tz = displayTzId(), at = /* @__PURE__ */ new Date()) {
  const z2 = zoneParts(at, tz);
  const asUtc = Date.UTC(z2.y, z2.mo - 1, z2.d, z2.h, z2.mi, z2.s);
  return Math.round((asUtc - Math.floor(at.getTime() / 1e3) * 1e3) / 6e4);
}
function tzOffsetLabel(tz = displayTzId()) {
  const total = tzOffsetMinutes(tz);
  const sign = total < 0 ? "-" : "+";
  const abs = Math.abs(total);
  return `UTC${sign}${String(Math.floor(abs / 60)).padStart(2, "0")}:${String(abs % 60).padStart(2, "0")}`;
}
function fmtDateTime(raw, withTz = false) {
  if (!raw) return "—";
  const tz = displayTzId();
  const d = parse(raw);
  if (!d) return raw;
  const z2 = zoneParts(d, tz);
  const pad = (n2) => String(n2).padStart(2, "0");
  const base = `${z2.y}-${pad(z2.mo)}-${pad(z2.d)} ${pad(z2.h)}:${pad(z2.mi)}`;
  return withTz ? `${base} ${tzOffsetLabel(tz)}` : base;
}
function todayISO(at = /* @__PURE__ */ new Date()) {
  const z2 = zoneParts(at, displayTzId());
  return `${z2.y}-${String(z2.mo).padStart(2, "0")}-${String(z2.d).padStart(2, "0")}`;
}
function currentPeriod(at = /* @__PURE__ */ new Date()) {
  return todayISO(at).slice(0, 7).replace("-", "");
}
const Ctx = reactExports.createContext({ status: "boot", settings: { language: "zh-CN", displayTimeZone: "", autoLockMinutes: 15, onboarded: true }, unlock: async () => false, lock: () => {
}, saveSettings: async () => {
} });
function applyDisplay(s) {
  setDisplayTimeZone(s.ianaTimeZone || s.displayTimeZone || null);
  setFmtLang(s.language);
}
async function loadSettings() {
  try {
    const s = await http.get("/system/settings");
    return {
      language: s.language,
      displayTimeZone: s.displayTimeZone,
      autoLockMinutes: s.autoLockMinutes,
      onboarded: s.onboarded ?? true,
      ianaTimeZone: s.ianaTimeZone,
      utcOffset: s.utcOffset,
      localTime: s.localTime
    };
  } catch {
    return { language: localStorage.getItem("jxc.lang") || "zh-CN", displayTimeZone: "", autoLockMinutes: 15, onboarded: true };
  }
}
function SessionProvider({ children }) {
  const [status, setStatus] = reactExports.useState("boot");
  const [settings, setSettings] = reactExports.useState({ language: "zh-CN", displayTimeZone: "", autoLockMinutes: 15, onboarded: true });
  reactExports.useEffect(() => {
    onAuthExpired(() => setStatus("locked"));
    void (async () => {
      const ok2 = await silentUnlock();
      if (!ok2) {
        setStatus("locked");
        return;
      }
      const s = await loadSettings();
      setSettings(s);
      applyDisplay(s);
      setLang(s.language);
      setStatus("ready");
    })();
  }, []);
  const value = reactExports.useMemo(() => ({
    status,
    settings,
    unlock: async (passcode) => {
      const res = await fetch((globalThis.__DSH_API_BASE__ ?? "") + "/api/v1/session/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ passcode }) });
      if (!res.ok) return false;
      const data = await res.json();
      setToken(data.token);
      const s = await loadSettings();
      setSettings(s);
      applyDisplay(s);
      setLang(s.language);
      setStatus("ready");
      return true;
    },
    lock: () => setStatus("locked"),
    saveSettings: async (patch) => {
      await http.putVoid("/system/settings", {
        language: patch.language ?? settings.language,
        displayTimeZone: patch.displayTimeZone ?? settings.displayTimeZone,
        autoLockMinutes: patch.autoLockMinutes ?? settings.autoLockMinutes,
        onboarded: patch.onboarded ?? settings.onboarded
      });
      const s = await loadSettings();
      setSettings(s);
      applyDisplay(s);
      setLang(s.language);
    }
  }), [status, settings]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value, children: /* @__PURE__ */ jsxRuntimeExports.jsx(I18nProvider, { lang: settings.language, setLang: () => {
    void value.saveSettings({ language: settings.language === "zh-CN" ? "en-US" : "zh-CN" });
  }, children }) });
}
function useSession() {
  return reactExports.useContext(Ctx);
}
function LockScreen() {
  const { unlock, settings } = useSession();
  const { t: t2, lang: lang2 } = useI18n();
  const [passcode, setPasscode] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  reactExports.useEffect(() => {
    const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 15e3);
    return () => window.clearInterval(timer);
  }, []);
  const tz = useDisplayTimeZone();
  const fmt = new Intl.DateTimeFormat(lang2 === "zh-CN" ? "zh-CN" : "en-US", { timeZone: tz, hourCycle: "h23", hour: "2-digit", minute: "2-digit" });
  const clock = fmt.format(now);
  const date = new Intl.DateTimeFormat(lang2 === "zh-CN" ? "zh-CN" : "en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  async function submit() {
    setBusy(true);
    setError("");
    const ok2 = await unlock(passcode);
    setBusy(false);
    if (ok2) rememberPasscode(passcode || null);
    else setError(t2.lock.wrong);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lock", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "clock num", children: clock }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tz", children: [
      date,
      " · ",
      settings.displayTimeZone || tz,
      "（",
      lang2 === "zh-CN" ? "显示时区" : "display tz",
      "）"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "password",
          value: passcode,
          placeholder: t2.lock.placeholder,
          onChange: (e) => setPasscode(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") void submit();
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn pri", disabled: busy, onClick: () => void submit(), children: t2.lock.unlock })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "err", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "#6b7280", marginTop: 14 }, children: t2.lock.data })
  ] }) });
}
function DshButton({ variant = "ghost", disabled, onClick, children, title }) {
  const cls = variant === "primary" ? "pri" : variant === "danger" ? "dg" : variant === "text" ? "tx" : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `dsh-btn ${cls}`, disabled, title, onClick, children });
}
function DshInput({ value, onChange, placeholder, type = "text", width, onEnter, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      className: "dsh-input",
      type,
      value,
      placeholder,
      disabled,
      style: width ? { width } : void 0,
      onChange: (e) => onChange(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") onEnter == null ? void 0 : onEnter();
      }
    }
  );
}
function DshSelect({ value, onChange, options, width, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "dsh-select", value, disabled, style: width ? { width } : void 0, onChange: (e) => onChange(e.target.value), children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value)) });
}
function DshField({ label, required, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-fld", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: required ? "req" : "", children: label }),
    children
  ] });
}
function DshStatusTag({ tone, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `dsh-tag ${tone}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
    children
  ] });
}
function DshSegmented({ options, value, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-seg", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: o.value === value ? "on" : "", onClick: () => onChange(o.value), children: o.label }, o.value)) });
}
function DshDataTable({
  caption,
  columns,
  rows,
  loading,
  emptyText,
  rowKey,
  onRowClick,
  onRowDoubleClick,
  footer,
  selectable,
  selected,
  onSelect,
  onSelectAll,
  selectAllChecked
}) {
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-loading", children: [
    emptyText ? "" : "",
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "…" })
  ] });
  const chk = (checked, onChange) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "dsh-chk", checked, onClick: (e) => e.stopPropagation(), onChange });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-tbl-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { style: { position: "absolute", left: -9999 }, children: caption }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        selectable ? /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "chk", children: chk(!!selectAllChecked, () => onSelectAll == null ? void 0 : onSelectAll(!selectAllChecked)) }) : null,
        columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: c.num ? "num" : "", children: c.title }, c.key))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, i) => {
        const key = rowKey(row, i);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: [
              onRowClick ? "click" : "",
              selectable && (selected == null ? void 0 : selected.has(key)) ? "row-sel" : ""
            ].filter(Boolean).join(" "),
            onClick: selectable && onSelect ? () => onSelect(key, !(selected == null ? void 0 : selected.has(key))) : onRowClick ? () => onRowClick(row) : void 0,
            onDoubleClick: onRowDoubleClick ? () => onRowDoubleClick(row) : void 0,
            children: [
              selectable ? /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "chk", children: chk(!!(selected == null ? void 0 : selected.has(key)), (e) => onSelect == null ? void 0 : onSelect(key, e.target.checked)) }) : null,
              columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: c.num ? "num" : "", children: c.render ? c.render(row) : row[c.key] }, c.key))
            ]
          },
          key
        );
      }) }),
      footer
    ] }),
    rows.length === 0 && !loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: emptyText ?? "—" }) : null
  ] });
}
function DshPagination({ total, page, pages, onPage, labels }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-pg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      labels.total,
      " ",
      total
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      labels.page,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: page }),
      " / ",
      pages,
      " ",
      labels.of
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `lnk ${page > 1 ? "" : "off"}`, onClick: () => page > 1 && onPage(page - 1), children: labels.prev }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `lnk ${page < pages ? "" : "off"}`, onClick: () => page < pages && onPage(page + 1), children: labels.next })
  ] });
}
function DshDialog({ open, title, subtitle, onClose, footer, children, wide, fill, x3 }) {
  const [drag, setDrag] = reactExports.useState({ x: 0, y: 0 });
  reactExports.useRef(null);
  reactExports.useEffect(() => {
    setDrag({ x: 0, y: 0 });
  }, [open]);
  const onHeadMouseDown = (e) => {
    if (e.target.closest("button")) return;
    e.preventDefault();
    const s = { sx: e.clientX, sy: e.clientY, ox: drag.x, oy: drag.y };
    const move = (ev) => setDrag({ x: s.ox + (ev.clientX - s.sx), y: s.oy + (ev.clientY - s.sy) });
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-mask", onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `dsh-dialog ${wide ? "w" : ""} ${fill ? "fill" : ""} ${x3 ? "x3" : ""}`, style: { transform: `translate(${drag.x}px, ${drag.y}px)` }, onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-dh", style: { cursor: "move", userSelect: "none" }, onMouseDown: onHeadMouseDown, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: title }),
      subtitle ? /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: subtitle }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x", onClick: onClose, children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-dbody", children }),
    footer ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-dfoot", children: footer }) : null
  ] }) });
}
function DshDrawer({ open, title, subtitle, onClose, footer, children }) {
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-mask right", onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-drawer", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-dh", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: title }),
      subtitle ? /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: subtitle }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x", onClick: onClose, children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-dbody", style: { padding: 16 }, children }),
    footer ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-dfoot", children: footer }) : null
  ] }) });
}
function DshSectionCard({ title, extra, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-h", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title }),
      extra ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "x", children: extra }) : null
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-b", children })
  ] });
}
function DshPage({ title, sub, actions, children, compact }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { fontSize: 19, fontWeight: 600 }, children: title }),
      sub ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, color: "var(--fde-color-text-3)", marginLeft: 10 }, children: sub }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "no-print", style: { marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }, children: actions })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-density": compact ? "compact" : void 0, children })
  ] });
}
function DshBanner({ tone = "b", children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `dsh-banner ${tone}`, children });
}
function DshKpis({ kpis }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-kpis", children: kpis.map((k2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-kpi", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "num", style: k2.tone === "amber" ? { color: "var(--fde-color-warning)" } : k2.tone === "blue" ? { color: "var(--fde-color-primary)" } : void 0, children: k2.value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: k2.label })
  ] }, k2.label)) });
}
function DshCard({ title, extra, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-h", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title }),
      extra ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "x", children: extra }) : null
    ] }),
    children
  ] });
}
const TYPE_LABEL = { 1: "采购入库", 2: "销售出库", 3: "库存调拨", 4: "库存盘点", 5: "采购退货", 6: "销售退货", 9: "采购订单" };
const STATE_TONE = {
  0: { label: "草稿", tone: "g" },
  1: { label: "已提交", tone: "a" },
  2: { label: "已审核", tone: "b" },
  3: { label: "已执行", tone: "n" },
  4: { label: "已关闭", tone: "g" },
  8: { label: "已冲销", tone: "r" },
  9: { label: "已作废", tone: "r" }
};
function Workbench() {
  const { t: t2, lang: lang2 } = useI18n();
  const [kpis, setKpis] = reactExports.useState(null);
  const [bills, setBills] = reactExports.useState([]);
  const [moves, setMoves] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    void (async () => {
      try {
        const [all, s1, s2, list, stock, ledger] = await Promise.all([
          http.get("/bills?size=1"),
          http.get("/bills?state=1&size=1"),
          http.get("/bills?state=2&size=1"),
          http.get("/bills?size=6"),
          http.get("/stock/balances?size=1"),
          http.get("/stock/ledger?take=6")
        ]);
        setKpis({ total: all.total, s1: s1.total, s2: s2.total, sku: stock.total });
        setBills(list.items);
        setMoves(ledger);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DshKpis, { kpis: [
      { label: t2.workbench.totalBills, value: (kpis == null ? void 0 : kpis.total) ?? "—" },
      { label: t2.workbench.pendingApprove, value: (kpis == null ? void 0 : kpis.s1) ?? "—", tone: "amber" },
      { label: t2.workbench.pendingExec, value: (kpis == null ? void 0 : kpis.s2) ?? "—", tone: "blue" },
      { label: t2.workbench.stocked, value: (kpis == null ? void 0 : kpis.sku) ?? "—" }
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshCard, { title: t2.workbench.recent, extra: lang2 === "zh-CN" ? "全部单据 ›" : "All bills ›", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "单号" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.bill.type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.bill.state }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: t2.bill.amount })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          bills.map((b) => {
            var _a, _b;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "click", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: b.billNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: TYPE_LABEL[b.type] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `dsh-tag ${((_a = STATE_TONE[b.state]) == null ? void 0 : _a.tone) ?? "g"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
                ((_b = STATE_TONE[b.state]) == null ? void 0 : _b.label) ?? b.state
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: b.totalAmount })
            ] }, b.id);
          }),
          !loading && bills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, style: { textAlign: "center", color: "var(--fde-color-text-3)" }, children: t2.workbench.emptyBills }) }) : null
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshCard, { title: t2.workbench.moves, extra: lang2 === "zh-CN" ? "查看库存 ›" : "Stock ›", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.stock.time }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "单号" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "数量" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: t2.stock.unitCost })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          moves.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: fmtDateTime(m2.occurredAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: m2.billNo }),
            (() => {
              const signed = m2.direction * Number(m2.qty);
              return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", style: { color: signed >= 0 ? "var(--fde-color-success)" : "var(--fde-color-danger)" }, children: signed >= 0 ? `+${m2.qty}` : `−${m2.qty}` });
            })(),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: m2.unitCost })
          ] }, m2.id)),
          !loading && moves.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, style: { textAlign: "center", color: "var(--fde-color-text-3)" }, children: t2.workbench.emptyMoves }) }) : null
        ] })
      ] }) })
    ] })
  ] });
}
const CMDS = [
  { label: "新增采购入库", en: "New Purchase Inbound", path: "/bills?type=1&new=1", keywords: ["采购入库", "入库", "收货", "pi", "inbound"] },
  { label: "新增采购订单", en: "New Purchase Order", path: "/bills?type=9&new=1", keywords: ["采购订单", "下单", "po", "order"] },
  { label: "新增采购退货", en: "New Purchase Return", path: "/bills?type=5&new=1", keywords: ["采购退货", "退货"] },
  { label: "新增销售出库", en: "New Sales Outbound", path: "/bills?type=2&new=1", keywords: ["销售出库", "出库", "发货", "so"] },
  { label: "新增销售退货", en: "New Sales Return", path: "/bills?type=6&new=1", keywords: ["销售退货"] },
  { label: "库存调拨", en: "Transfer", path: "/bills?type=3&new=1", keywords: ["调拨", "移库", "transfer"] },
  { label: "库存盘点", en: "Stock Take", path: "/bills?type=4&new=1", keywords: ["盘点", "stocktake"] },
  { label: "物料档案", en: "Materials", path: "/master/materials", keywords: ["物料", "新增物料", "档案", "material"] },
  { label: "往来单位", en: "Partners", path: "/master/partners", keywords: ["供应商", "客户", "往来", "partner"] },
  { label: "库存查询", en: "Stock", path: "/stock", keywords: ["库存", "现存", "查询库存", "stock"] },
  { label: "财务核销", en: "Finance", path: "/bills/finance", keywords: ["财务", "收款", "付款", "核销", "转账", "finance"] },
  { label: "经营看板", en: "Dashboard", path: "/reports/dashboard", keywords: ["看板", "经营", "dashboard"] },
  { label: "进销存汇总表", en: "Summary Report", path: "/reports/summary", keywords: ["汇总", "进销存汇总", "summary"] },
  { label: "期初建账", en: "Opening", path: "/master/opening", keywords: ["期初", "建账", "opening"] },
  { label: "系统设置", en: "Settings", path: "/system/settings", keywords: ["设置", "系统", "settings"] }
];
const HIST_KEY = "jxc.ai.history";
function loadHist() {
  try {
    return JSON.parse(localStorage.getItem(HIST_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function saveHist(list) {
  try {
    localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
  }
}
function AiBoard() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const nav = useNavigate();
  const [q2, setQ] = reactExports.useState("");
  const [thread, setThread] = reactExports.useState([]);
  const [hist, setHist] = reactExports.useState(loadHist);
  const [histDlg, setHistDlg] = reactExports.useState(false);
  const [histQ, setHistQ] = reactExports.useState("");
  const [cfgDlg, setCfgDlg] = reactExports.useState(false);
  const [cfgTab, setCfgTab] = reactExports.useState("ext");
  const [cfg, setCfg] = reactExports.useState({ baseUrl: "https://api.deepseek.com/v1", model: "", apiKey: "", dshModel: "", dshBase: "http://127.0.0.1:8000/v1", hasKey: false });
  const [testing, setTesting] = reactExports.useState(false);
  const [testMsg, setTestMsg] = reactExports.useState(null);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [sysDlg, setSysDlg] = reactExports.useState(false);
  const [sysTab, setSysTab] = reactExports.useState("mem");
  const [memItems, setMemItems] = reactExports.useState([]);
  const [kbItems, setKbItems] = reactExports.useState([]);
  const [sysMsg, setSysMsg] = reactExports.useState("");
  const [aiErr, setAiErr] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const followRef = reactExports.useRef(null);
  const contentRef = reactExports.useRef(null);
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greet = hour < 5 ? "凌晨好" : hour < 9 ? "早上好" : hour < 12 ? "上午好" : hour < 14 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
  const matches = reactExports.useMemo(() => {
    const s = q2.trim().toLowerCase();
    if (!s) return [];
    return CMDS.filter((c) => c.label.toLowerCase().includes(s) || c.en.toLowerCase().includes(s) || c.keywords.some((k2) => {
      const kk2 = k2.toLowerCase();
      return kk2.includes(s) || s.includes(kk2);
    })).slice(0, 6);
  }, [q2]);
  const filtered = reactExports.useMemo(() => {
    const s = histQ.trim().toLowerCase();
    if (!s) return hist;
    return hist.filter((h) => h.q.toLowerCase().includes(s) || h.label.toLowerCase().includes(s));
  }, [hist, histQ]);
  const dshOpts = reactExports.useMemo(() => {
    const o = [
      { value: "", label: zh2 ? "自动（宿主默认模型）" : "Auto (host default)" },
      { value: "glm-5.3-flash", label: "glm-5.3-flash" }
    ];
    const s = cfg.dshModel.trim();
    if (s && !o.some((x2) => x2.value === s)) o.push({ value: s, label: s });
    return o;
  }, [cfg.dshModel, zh2]);
  reactExports.useEffect(() => {
    var _a;
    if (thread.length === 0) (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, [thread.length]);
  reactExports.useEffect(() => {
    const reset = () => {
      setThread([]);
      setQ("");
      setAiErr("");
    };
    window.addEventListener("m10.ai.reset", reset);
    return () => window.removeEventListener("m10.ai.reset", reset);
  }, []);
  reactExports.useEffect(() => {
    const el2 = contentRef.current ?? document.querySelector(".content");
    if (el2) el2.scrollTop = el2.scrollHeight;
  }, [thread]);
  function runMatch(m2, raw) {
    const list = [{ q: raw, label: m2.label, path: m2.path, at: Date.now() }, ...loadHist().filter((x2) => x2.q !== raw)];
    saveHist(list);
    setHist(list.slice(0, 50));
    nav(m2.path);
  }
  function submit() {
    const s = q2.trim();
    if (!s) return;
    const questionish = s.length >= 12 || /(哪些|多少|怎么|为什么|统计|汇总|排行|最多|最少|合计|平均|[?？])/.test(s);
    if (!questionish && matches[0]) {
      runMatch(matches[0], s);
      return;
    }
    void ask(s);
  }
  async function ask(question) {
    var _a;
    setThread((prev) => [...prev, { q: question, status: "running" }]);
    setQ("");
    try {
      const r2 = await http.post("/ai/query", { q: question });
      setThread((prev) => prev.map((x2) => x2.q === question && x2.status === "running" ? { ...x2, status: "done", sql: r2.sql, columns: r2.columns, rows: r2.rows, rowCount: r2.rowCount, ms: r2.ms, model: r2.model, memAdded: r2.memAdded, kbAdded: r2.kbAdded } : x2));
      const list = [{ q: question, label: "AI 查询", path: "/ai", at: Date.now(), kind: "ai", aiq: question }, ...loadHist().filter((x2) => x2.q !== question)];
      saveHist(list);
      setHist(list.slice(0, 50));
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : "AI 查询失败";
      setThread((prev) => prev.map((x2) => x2.q === question && x2.status === "running" ? { ...x2, status: "error", error: msg } : x2));
    } finally {
      (_a = followRef.current) == null ? void 0 : _a.focus();
    }
  }
  function submitFollow() {
    const s = q2.trim();
    if (!s) return;
    void ask(s);
  }
  function newSession() {
    var _a;
    setThread([]);
    setQ("");
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }
  async function openCfg() {
    setCfgDlg(true);
    setTestMsg(null);
    setSaveMsg("");
    try {
      const d = await http.get("/system/ai-config");
      setCfgTab(d.provider === "dsh" ? "dsh" : "ext");
      setCfg({ baseUrl: d.baseUrl ?? "https://api.deepseek.com/v1", model: d.model ?? "", apiKey: "", dshModel: d.dshModel ?? "", dshBase: d.dshBase ?? "http://127.0.0.1:8000/v1", hasKey: !!d.hasKey });
    } catch {
    }
  }
  async function saveCfg() {
    setSaveMsg("");
    setTestMsg(null);
    try {
      await http.put("/system/ai-config", { provider: cfgTab, baseUrl: cfg.baseUrl, model: cfg.model, apiKey: cfg.apiKey, dshModel: cfg.dshModel, dshBase: cfg.dshBase });
      setCfg((c) => ({ ...c, hasKey: c.apiKey.trim() !== "" || c.hasKey, apiKey: "" }));
      setSaveMsg(zh2 ? "模型配置已保存" : "Saved");
    } catch (e) {
      setSaveMsg(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  async function testCfg() {
    setTesting(true);
    setTestMsg(null);
    setSaveMsg("");
    try {
      const r2 = await http.post(
        "/system/ai-config/test",
        { provider: cfgTab, baseUrl: cfg.baseUrl, model: cfg.model, apiKey: cfg.apiKey, dshModel: cfg.dshModel, dshBase: cfg.dshBase }
      );
      setTestMsg({ ok: !!r2.ok, text: r2.ok ? zh2 ? `连接成功${r2.ms ? " · " + r2.ms + "ms" : ""}${r2.note ? " · " + r2.note : ""}` : "OK" : zh2 ? "连接失败：" + (r2.error ?? "") : "Fail: " + (r2.error ?? "") });
    } catch (e) {
      setTestMsg({ ok: false, text: e instanceof ApiError ? e.message : "测试失败" });
    } finally {
      setTesting(false);
    }
  }
  async function openSys() {
    setSysDlg(true);
    setSysMsg("");
    try {
      const [m2, k2] = await Promise.all([
        http.get("/system/ai-memory"),
        http.get("/system/ai-knowledge")
      ]);
      setMemItems(m2.items ?? []);
      setKbItems(k2.items ?? []);
    } catch {
    }
  }
  async function saveSys() {
    setSysMsg("");
    try {
      if (sysTab === "mem") await http.put("/system/ai-memory", { items: memItems });
      else await http.put("/system/ai-knowledge", { items: kbItems });
      setSysMsg(zh2 ? "已保存" : "Saved");
    } catch (e) {
      setSysMsg(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  function exportHtml(x2) {
    const rows = x2.rows ?? [];
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const html = [
      '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>AI 查询报告 · ' + esc(x2.q).slice(0, 40) + "</title>",
      '<style>body{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;margin:24px;color:#171a1d;background:#f2f3f5}',
      ".card{background:#fff;border:1px solid #e4e7eb;border-radius:12px;padding:18px;margin-bottom:14px}",
      "h1{font-size:20px;margin:0 0 6px}h3{font-size:15px;margin:0 0 8px}",
      ".meta{color:#8a919c;font-size:12.5px;margin-bottom:10px}",
      "pre{background:#0f1115;color:#dde6f5;border-radius:8px;padding:10px;font-size:12.5px;overflow:auto;white-space:pre-wrap}",
      "table{border-collapse:collapse;width:100%;font-size:13px;background:#fff}",
      "th,td{border:1px solid #e4e7eb;padding:6px 9px;text-align:left}th{background:#f7f8fa}",
      "tr:nth-child(even) td{background:#fafbfc}</style></head><body>",
      "<h1>AI 查询报告</h1>",
      '<div class="card"><h3>问题</h3><div>' + esc(x2.q) + "</div>",
      '<div class="meta">生成时间：' + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN") + " · 模型：" + esc(x2.model ?? "") + " · 耗时：" + (x2.ms ?? 0) + "ms · 结果：" + (x2.rowCount ?? 0) + " 行</div></div>",
      '<div class="card"><h3>SQL</h3><pre>' + esc(x2.sql ?? "") + "</pre></div>",
      '<div class="card"><h3>结果（数据窗体）</h3><div style="overflow:auto"><table><thead><tr>',
      (x2.columns ?? []).map((c) => "<th>" + esc(c) + "</th>").join(""),
      "</tr></thead><tbody>",
      rows.map((r2) => "<tr>" + (x2.columns ?? []).map((c) => "<td>" + esc(r2[c] ?? "") + "</td>").join("") + "</tr>").join(""),
      "</tbody></table></div></div></body></html>"
    ].join("");
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "AI查询_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + "_" + Date.now().toString().slice(-4) + ".html";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function exportExcel(x2) {
    setAiErr("");
    try {
      const base = globalThis.__DSH_API_BASE__ || "";
      const tk2 = localStorage.getItem("jxc.token") ?? "";
      const res = await fetch(base + "/api/v1/ai/export", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + tk2 },
        body: JSON.stringify({ columns: x2.columns ?? [], rows: (x2.rows ?? []).slice(0, 500) })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "AI查询_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + "_" + Date.now().toString().slice(-4) + ".xlsx";
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (e) {
      setAiErr(zh2 ? "Excel 导出失败：" + String((e == null ? void 0 : e.message) ?? e) : "Export failed");
    }
  }
  const boardView = thread.length === 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: zh2 ? "AI 工作台" : "AI Workbench",
      compact: true,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: newSession, children: zh2 ? "新建对话" : "New Session" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          setHistDlg(true);
          setHistQ("");
        }, children: zh2 ? "历史对话" : "History" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void openCfg(), children: zh2 ? "模型配置" : "Models" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void openSys(), children: zh2 ? "AI 系统设置" : "AI Settings" })
      ] }),
      children: [
        boardView ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "ai-greet", children: greet }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ai-sub", children: zh2 ? "询问进销存数据（AI 查询），或直达任意功能模块。" : "Ask your data, or jump to any module." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-box", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: inputRef,
                  className: "ai-input",
                  value: q2,
                  placeholder: zh2 ? "问数据或输指令（如「库存最多的10个物料」「采购入库」）…" : "Ask data or type a command…",
                  onChange: (e) => setQ(e.target.value),
                  onKeyDown: (e) => {
                    if (e.key === "Enter") submit();
                  }
                }
              ),
              matches.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-matches", children: matches.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "ai-match", onClick: () => runMatch(m2, q2.trim()), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: zh2 ? m2.label : m2.en }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: m2.path })
              ] }, m2.path + m2.label)) }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-chips", children: CMDS.filter((c) => !["物料档案", "往来单位", "系统设置", "期初建账"].includes(c.label)).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ai-chip", onClick: () => nav(c.path), children: zh2 ? c.label : c.en }, c.label)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-overview", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Workbench, {}) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-thread", ref: (el2) => {
          contentRef.current = el2;
        }, children: [
          aiErr ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: aiErr }) : null,
          thread.map((x2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-u", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bubble", children: x2.q }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-a", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mark", children: "M10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card", children: x2.status === "running" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-stage", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spin", children: "…" }),
                zh2 ? "正在理解问题并生成只读 SQL…" : "Generating SQL…"
              ] }) : x2.status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: x2.error }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-stage", children: [
                  "✓ ",
                  zh2 ? "已生成只读 SQL 并执行" : "SQL generated & executed"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-meta", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    x2.rowCount,
                    " ",
                    zh2 ? "行" : "rows"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    x2.ms,
                    "ms"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: x2.model }),
                  (x2.memAdded ?? 0) + (x2.kbAdded ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--fde-color-success)" }, children: zh2 ? `自动记忆 +${x2.memAdded} · 知识库 +${x2.kbAdded}` : `+${x2.memAdded} mem · +${x2.kbAdded} kb` }) : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => setThread((p2) => p2.map((y2, j) => j === i ? { ...y2, sqlShow: !y2.sqlShow } : y2)), children: x2.sqlShow ? zh2 ? "隐藏 SQL" : "Hide SQL" : zh2 ? "查看 SQL" : "View SQL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => void exportExcel(x2), children: zh2 ? "导出 Excel" : "Excel" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => exportHtml(x2), children: zh2 ? "导出 HTML" : "Export HTML" })
                ] }),
                x2.sqlShow ? /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "ai-sql", children: x2.sql }) : null,
                (x2.rows ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-stage", children: zh2 ? "查询结果为空。" : "No rows." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-wrap", style: { maxHeight: 340, marginTop: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: (x2.columns ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: c }, c)) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: (x2.rows ?? []).slice(0, 50).map((r2, ri2) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: (x2.columns ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(r2[c] ?? "") }, c)) }, ri2)) })
                ] }) }),
                (x2.rowCount ?? 0) > 50 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-meta", children: zh2 ? `仅显示前 50 行，共 ${x2.rowCount} 行；完整数据请「导出 HTML」。` : `Showing 50 of ${x2.rowCount}.` }) : null
              ] }) })
            ] })
          ] }, i)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-follow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: followRef,
                className: "dsh-input",
                style: { flex: 1 },
                placeholder: zh2 ? "继续提问（AI 将查询数据库，如「上月采购金额合计」）…" : "Continue asking…",
                value: q2,
                onChange: (e) => setQ(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Enter") submitFollow();
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: submitFollow, disabled: !q2.trim() || thread.some((x2) => x2.status === "running"), children: zh2 ? "发送" : "Send" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: histDlg,
            title: zh2 ? "历史对话" : "History",
            onClose: () => setHistDlg(false),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setHistDlg(false), children: t2.common.close }),
              hist.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => {
                saveHist([]);
                setHist([]);
              }, children: zh2 ? "清空历史" : "Clear" }) : null
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  className: "dsh-input",
                  style: { width: "100%", marginBottom: 10 },
                  placeholder: zh2 ? "搜索指令、模块或单据路径…" : "Search commands or modules…",
                  value: histQ,
                  onChange: (e) => setHistQ(e.target.value)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-hist-list", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-hist-empty", children: zh2 ? "暂无历史对话" : "No history yet" }) : filtered.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "ai-hist-item", onClick: () => {
                setHistDlg(false);
                if (h.kind === "ai" && h.aiq) {
                  nav("/ai");
                  setThread((prev) => prev);
                  void ask(h.aiq);
                  return;
                }
                nav(h.path);
              }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ai-hist-q", children: h.q }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
                  h.label,
                  " · ",
                  new Date(h.at).toLocaleString(zh2 ? "zh-CN" : "en-US", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
                ] })
              ] }, h.at + "-" + i)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: cfgDlg,
            title: zh2 ? "模型配置" : "Model Settings",
            onClose: () => setCfgDlg(false),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setCfgDlg(false), children: t2.common.close }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void testCfg(), disabled: testing, children: testing ? zh2 ? "测试中…" : "Testing…" : zh2 ? "测试连接" : "Test" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveCfg(), children: t2.common.save })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSegmented,
                {
                  value: cfgTab,
                  onChange: (v2) => {
                    setCfgTab(v2);
                    setTestMsg(null);
                    setSaveMsg("");
                  },
                  options: [{ value: "ext", label: zh2 ? "外接大模型 API" : "External API" }, { value: "dsh", label: zh2 ? "DSH 共享模型" : "DSH Shared" }]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 14 } }),
              cfgTab === "ext" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "接口地址" : "Base URL", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.baseUrl, placeholder: "https://api.deepseek.com/v1", onChange: (v2) => setCfg((c) => ({ ...c, baseUrl: v2 })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "模型名称" : "Model", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.model, placeholder: "deepseek-chat", onChange: (v2) => setCfg((c) => ({ ...c, model: v2 })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "API Key" : "API Key", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DshInput,
                  {
                    type: "password",
                    value: cfg.apiKey,
                    placeholder: cfg.hasKey ? zh2 ? "已保存 — 留空保持不变" : "Saved — leave empty to keep" : "sk-…",
                    onChange: (v2) => setCfg((c) => ({ ...c, apiKey: v2 }))
                  }
                ) })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: zh2 ? "经由 OpenAI 兼容网关调用共享模型（默认宿主捆绑地址；也可指向 ollama 等本机网关）。" : "OpenAI-compatible gateway for shared models." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 12 } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "网关地址" : "Gateway URL", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.dshBase, placeholder: "http://127.0.0.1:8000/v1", onChange: (v2) => setCfg((c) => ({ ...c, dshBase: v2 })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "共享模型" : "Shared Model", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: cfg.dshModel, onChange: (v2) => setCfg((c) => ({ ...c, dshModel: v2 })), options: dshOpts }) })
              ] }),
              testMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: testMsg.ok ? "g" : "r", children: testMsg.text }) : null,
              saveMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "g", children: saveMsg }) : null
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: sysDlg,
            title: zh2 ? "AI 系统设置" : "AI System Settings",
            onClose: () => setSysDlg(false),
            x3: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setSysDlg(false), children: t2.common.close }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveSys(), children: t2.common.save })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSegmented,
                {
                  value: sysTab,
                  onChange: (v2) => {
                    setSysTab(v2);
                    setSysMsg("");
                  },
                  options: [{ value: "mem", label: zh2 ? "对话记忆" : "Memory" }, { value: "kb", label: zh2 ? "知识库" : "Knowledge" }]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 12 } }),
              sysMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "g", children: sysMsg }) : null,
              sysTab === "mem" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 10px" }, children: zh2 ? "对话记忆是跨会话生效的业务约定与偏好，AI 查询时会自动遵循（上限 50 条）。" : "Memories persist across sessions and guide AI queries." }),
                memItems.map((m2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 8 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: "none", width: 26, textAlign: "right", fontSize: 13, color: "var(--fde-color-text-3)", paddingTop: 7 }, children: [
                    i + 1,
                    "."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { flex: 1 }, value: m2, onChange: (e) => setMemItems((list) => list.map((x2, j) => j === i ? e.target.value : x2)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setMemItems((list) => list.filter((_, j) => j !== i)), children: t2.common.del })
                ] }, i)),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setMemItems((list) => [...list, ""]), children: zh2 ? "+ 新增记忆" : "+ Add" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 10px" }, children: zh2 ? "知识库条目作为背景知识注入 AI（上限 30 条），例如物料分类口径、默认税率、业务规则说明。" : "Knowledge entries are injected as background for AI." }),
                kbItems.map((k2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { border: "1px solid var(--fde-color-line)", borderRadius: 10, padding: 10, marginBottom: 8 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 6 }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { flex: 1 }, value: k2.title, placeholder: zh2 ? "标题（如：默认税率口径）" : "Title", onChange: (e) => setKbItems((list) => list.map((x2, j) => j === i ? { ...x2, title: e.target.value } : x2)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setKbItems((list) => list.filter((_, j) => j !== i)), children: t2.common.del })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { width: "100%" }, value: k2.content, placeholder: zh2 ? "内容（如：所有报表税率默认 13%，出口物料为 0）" : "Content", onChange: (e) => setKbItems((list) => list.map((x2, j) => j === i ? { ...x2, content: e.target.value } : x2)) })
                ] }, i)),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setKbItems((list) => [...list, { title: "", content: "" }]), children: zh2 ? "+ 新增条目" : "+ Add" })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function printSheet() {
  document.body.classList.add("printing-sheet");
  const done = () => document.body.classList.remove("printing-sheet");
  window.addEventListener("afterprint", done, { once: true });
  window.print();
  setTimeout(done, 3e3);
}
function printList() {
  document.body.classList.remove("printing-sheet");
  document.body.classList.add("printing-list");
  const done = () => document.body.classList.remove("printing-list");
  window.addEventListener("afterprint", done, { once: true });
  window.print();
  setTimeout(done, 3e3);
}
const TYPE_KEY = { 1: "t1", 2: "t2", 3: "t3", 4: "t4", 5: "t5", 6: "t6", 9: "t9" };
const STATE$1 = {
  0: { label: "d0", tone: "g" },
  1: { label: "d1", tone: "a" },
  2: { label: "d2", tone: "b" },
  3: { label: "d3", tone: "n" },
  4: { label: "d4", tone: "g" },
  8: { label: "d8", tone: "r" },
  9: { label: "d9", tone: "r" }
};
function Bills() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [params, setParams] = useSearchParams();
  const typeParam = params.get("type") ?? "";
  const activeType = typeParam ? Number(typeParam) : null;
  const impRef = React.useRef(null);
  const [importResult, setImportResult] = reactExports.useState(null);
  const [importError, setImportError] = reactExports.useState("");
  function billTemplate() {
    const csv = [String.fromCharCode(65279) + "日期,仓库编码,往来单位编码,调入仓库编码,物料编码,数量,单价,批次号,备注", "2026-11-28,WH-01,C-00001,,M-00001,10,50,,演示"].join(String.fromCharCode(10));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "业务单据-导入模板.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function onImportFile(file) {
    setImportError("");
    try {
      const res = await http.upload(`/bills/import?type=${filters.type}`, file);
      setImportResult(res);
      await load();
    } catch (e) {
      setImportResult(null);
      setImportError(e instanceof ApiError ? e.message : "导入失败");
    }
  }
  const [filters, setFilters] = reactExports.useState({ type: typeParam, state: "", keyword: "" });
  const [sel, setSel] = reactExports.useState(/* @__PURE__ */ new Set());
  const [page, setPage] = reactExports.useState(1);
  const [data, setData] = reactExports.useState({ total: 0, items: [] });
  const [loading, setLoading] = reactExports.useState(true);
  const pageSize = 15;
  const [creating, setCreating] = reactExports.useState(params.get("new") === "1");
  const [detailId, setDetailId] = reactExports.useState(params.get("open") ? Number(params.get("open")) : null);
  const [push, setPush] = reactExports.useState(null);
  const [editingId, setEditingId] = reactExports.useState(null);
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      setData(await http.get(`/bills${qs({ type: filters.type, state: filters.state, keyword: filters.keyword, page, size: pageSize })}`));
    } finally {
      setLoading(false);
    }
  }, [filters, page]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  reactExports.useEffect(() => {
    setSel(/* @__PURE__ */ new Set());
  }, [page]);
  reactExports.useEffect(() => {
    if (typeParam !== filters.type) setFilters((f2) => ({ ...f2, type: typeParam }));
    if (params.get("new") === "1") setCreating(true);
    const open = params.get("open");
    if (open) setDetailId(Number(open));
  }, [params]);
  const pages = Math.max(1, Math.ceil(data.total / pageSize));
  const typeLabel = (n2) => t2.bill.types[TYPE_KEY[n2]] ?? String(n2);
  const stateTag = (n2) => {
    const s = STATE$1[n2];
    const label = t2.bill.states[s.label] ?? String(n2);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: label });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t2.bill.title,
      sub: activeType ? `${t2.bill.types[TYPE_KEY[activeType]]} · ${typeParam}` : void 0,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "primary", onClick: () => setCreating(true), children: [
          t2.common.create,
          activeType ? typeLabel(activeType) : t2.bill.title
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t2.common.refresh })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: t2.bill.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: filters.type,
                width: 130,
                onChange: (v2) => {
                  setFilters((f2) => ({ ...f2, type: v2 }));
                  setPage(1);
                  setParams(v2 ? { type: v2 } : {});
                },
                options: [{ value: "", label: t2.common.all }, ...Object.entries(t2.bill.types).map(([k2, label]) => ({ value: k2.replace("t", ""), label }))]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: t2.bill.state }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: filters.state,
                width: 120,
                onChange: (v2) => {
                  setFilters((f2) => ({ ...f2, state: v2 }));
                  setPage(1);
                },
                options: [{ value: "", label: t2.common.all }, ...Object.entries(t2.bill.states).map(([k2, label]) => ({ value: k2.replace("d", ""), label }))]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.keyword, placeholder: t2.bill.keyword, onEnter: () => {
            setPage(1);
            void load();
          }, onChange: (v2) => setFilters((f2) => ({ ...f2, keyword: v2 })) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            setPage(1);
            void load();
          }, children: t2.common.query }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(`/bills/export?${qs({ type: filters.type || "", state: filters.state || "", keyword: filters.keyword })}`, `${t2.bill.title}.xlsx`), children: t2.common.export }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            var _a;
            return (_a = impRef.current) == null ? void 0 : _a.click();
          }, children: zh2 ? "导入" : "Import" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: billTemplate, children: zh2 ? "下载模板" : "Template" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t2.common.print }),
          sel.size > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", style: { color: "var(--fde-color-primary)", fontWeight: 600 }, children: [
            zh2 ? `已选 ${sel.size} 项` : `${sel.size} selected`,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "lnk", onClick: () => setSel(/* @__PURE__ */ new Set()), style: { border: 0, background: "none", cursor: "pointer", color: "var(--fde-color-text-3)" }, children: zh2 ? "清除" : "clear" })
          ] }) : null,
          sel.size === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => {
            const id2 = Number([...sel][0]);
            setDetailId(id2);
            setSel(/* @__PURE__ */ new Set());
          }, children: zh2 ? "查看" : "View" }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: impRef,
              type: "file",
              accept: ".csv",
              style: { display: "none" },
              onChange: (e) => {
                var _a;
                const f2 = (_a = e.target.files) == null ? void 0 : _a[0];
                if (f2) void onImportFile(f2);
                e.target.value = "";
              }
            }
          ),
          importError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: importError }) : null,
          importResult ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: importResult.failed ? "w" : "b", children: `${zh2 ? "导入完成" : "Import"}：${zh2 ? "成功" : "ok"} ${importResult.success}/${importResult.total}${importResult.failed && importResult.errors ? " · " + (zh2 ? "首条错误" : "err") + ` 第${importResult.errors[0].line}行 ${importResult.errors[0].message}` : ""}` }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: t2.bill.title,
            loading,
            rowKey: (b) => String(b.id),
            rows: data.items,
            emptyText: `${t2.common.total} 0`,
            selectable: true,
            selected: sel,
            onSelect: (k2, c) => setSel((prev) => {
              const n2 = new Set(prev);
              c ? n2.add(k2) : n2.delete(k2);
              return n2;
            }),
            onSelectAll: (c) => setSel(c ? new Set(data.items.map((b) => String(b.id))) : /* @__PURE__ */ new Set()),
            selectAllChecked: data.items.length > 0 && sel.size === data.items.length,
            onRowDoubleClick: (b) => {
              setDetailId(b.id);
              setSel(/* @__PURE__ */ new Set([String(b.id)]));
            },
            columns: [
              { key: "billNo", title: t2.bill.billNoDate, render: (b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                b.billNo,
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: b.billDate })
              ] }) },
              { key: "type", title: t2.bill.type, render: (b) => typeLabel(b.type) },
              { key: "partnerName", title: t2.bill.partner, render: (b) => b.partnerName ?? "—" },
              { key: "warehouseName", title: t2.bill.warehouse },
              { key: "state", title: t2.bill.state, render: (b) => stateTag(b.state) },
              { key: "totalAmount", title: t2.bill.amount, num: true, render: (b) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: b.totalAmount }) },
              { key: "batchNos", title: t2.stock.batchNo, render: (b) => b.batchNos ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: b.batchNos }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) },
              { key: "lineCount", title: t2.bill.lines, num: true }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshPagination,
          {
            total: data.total,
            page,
            pages,
            onPage: setPage,
            labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
          }
        ),
        creating ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillCreate, { defaultType: activeType ?? 1, onClose: () => {
          setCreating(false);
          setParams(typeParam ? { type: typeParam } : {});
        }, onCreated: (id2) => {
          setCreating(false);
          setDetailId(id2);
          void load();
        } }) : null,
        push ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillCreate, { prefill: {
          type: push.type,
          sourceBillId: push.source.id,
          warehouseId: push.source.warehouseId,
          partnerId: push.source.partnerId ?? 0,
          remark: `由 ${push.source.billNo} 下推`,
          lines: push.source.lines.map((l2) => ({
            materialId: l2.materialId,
            qty: String(push.type === 1 ? Math.max(0, Number(l2.qty) - Number(l2.receivedQty ?? 0)) : l2.qty),
            price: l2.price,
            batchNo: l2.batchNo ?? ""
          })).filter((l2) => Number(l2.qty) > 0)
        }, onClose: () => {
          setPush(null);
          void load();
        }, onCreated: (id2) => {
          setPush(null);
          setDetailId(id2);
          void load();
        } }) : null,
        detailId ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillDetail, { id: detailId, onClose: () => {
          setDetailId(null);
          void load();
        }, onPush: (type, source) => {
          setDetailId(null);
          setPush({ type, source });
        }, onEdit: (eid) => {
          setDetailId(null);
          setEditingId(eid);
        } }) : null,
        editingId ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillCreate, { editId: editingId, onClose: () => setEditingId(null), onCreated: (eid) => {
          setEditingId(null);
          setDetailId(eid);
          void load();
        } }) : null
      ]
    }
  );
}
function BillCreate({ defaultType, prefill, editId, onClose, onCreated }) {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [form, setForm] = reactExports.useState(prefill ? {
    type: prefill.type ?? defaultType ?? 1,
    billDate: todayISO(),
    warehouseId: prefill.warehouseId,
    toWarehouseId: 0,
    partnerId: prefill.partnerId,
    sourceBillId: prefill.sourceBillId,
    handlerId: 0,
    remark: prefill.remark ?? "",
    lines: prefill.lines.map((l2) => ({ materialId: l2.materialId, qty: l2.qty, price: l2.price, batchNo: l2.batchNo ?? "" }))
  } : {
    type: defaultType ?? 1,
    billDate: todayISO(),
    warehouseId: 0,
    toWarehouseId: 0,
    partnerId: 0,
    sourceBillId: 0,
    handlerId: 0,
    remark: "",
    lines: [{ materialId: 0, qty: "1", price: "0", batchNo: "" }]
  });
  const [warehouses, setWarehouses] = reactExports.useState([]);
  const [partners, setPartners] = reactExports.useState([]);
  const [materials, setMaterials] = reactExports.useState([]);
  const [handlers, setHandlers] = reactExports.useState([]);
  const [openPos, setOpenPos] = reactExports.useState([]);
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const isTransfer = form.type === 3;
  const isPartnerDoc = [1, 2, 5, 6, 9].includes(form.type);
  const isPurchaseIn = form.type === 1;
  const isOutbound = [2, 3, 5].includes(form.type);
  const isStocktake = form.type === 4;
  reactExports.useEffect(() => {
    void (async () => {
      try {
        const [w2, p2, m2, h, bill] = await Promise.all([
          http.get("/warehouses"),
          http.get("/partners?size=200"),
          http.get("/materials?size=200"),
          http.get("/staff"),
          editId ? http.get(`/bills/${editId}`) : Promise.resolve(null)
        ]);
        setWarehouses(asList(w2));
        setPartners(asList(p2));
        setMaterials(asList(m2));
        setHandlers(asList(h));
        if (bill) {
          setForm({
            type: bill.type,
            billDate: bill.billDate,
            warehouseId: bill.warehouseId,
            toWarehouseId: bill.toWarehouseId ?? 0,
            partnerId: bill.partnerId ?? 0,
            sourceBillId: bill.sourceBillId ?? 0,
            handlerId: 0,
            remark: bill.remark ?? "",
            lines: (bill.lines ?? []).map((l2) => ({ materialId: l2.materialId, qty: String(l2.qty), price: String(l2.price), batchNo: l2.batchNo ?? "" }))
          });
        } else {
          setForm((f2) => {
            var _a, _b;
            return { ...f2, warehouseId: ((_a = asList(w2)[0]) == null ? void 0 : _a.id) ?? 0, lines: [{ ...f2.lines[0], materialId: ((_b = asList(m2)[0]) == null ? void 0 : _b.id) ?? 0 }] };
          });
        }
      } catch (e) {
        setError(e instanceof ApiError ? e.message : "加载基础资料失败");
      }
    })();
  }, []);
  reactExports.useEffect(() => {
    setOpenPos([]);
    if (!isPurchaseIn || !form.partnerId) return;
    void http.get(`/bills/open-pos${qs({ partnerId: form.partnerId })}`).then(setOpenPos).catch(() => {
    });
  }, [isPurchaseIn, form.partnerId]);
  const [stockBatches, setStockBatches] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (!form.warehouseId) {
      setStockBatches([]);
      return;
    }
    void http.get(`/stock/batches?warehouseId=${form.warehouseId}&size=200`).then((x2) => setStockBatches(asList(x2))).catch(() => setStockBatches([]));
  }, [form.warehouseId]);
  const partnerType = [1, 5, 9].includes(form.type) ? 1 : 2;
  const partnerOptions = [{ value: "0", label: "—" }, ...partners.filter((p2) => p2.type === 3 || p2.type === partnerType).map((p2) => ({ value: String(p2.id), label: p2.name }))];
  const batchRequired = (mid) => {
    var _a;
    return ((_a = materials.find((m2) => m2.id === mid)) == null ? void 0 : _a.isBatchManaged) && (form.type === 1 || form.type === 6);
  };
  async function submit() {
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const payload = {
        type: form.type,
        billDate: form.billDate,
        warehouseId: form.warehouseId,
        toWarehouseId: isTransfer ? form.toWarehouseId : null,
        partnerId: isPartnerDoc ? form.partnerId || null : null,
        sourceBillId: isPurchaseIn && form.sourceBillId ? form.sourceBillId : null,
        remark: form.remark || null,
        lines: form.lines.map((l2) => ({
          materialId: l2.materialId,
          qty: l2.qty,
          price: l2.price,
          batchNo: batchRequired(l2.materialId) && l2.batchNo.trim() ? l2.batchNo.trim() : null
        }))
      };
      if (editId) {
        await http.putVoid(`/bills/${editId}`, payload);
        onCreated(editId);
        return;
      }
      const bill = await http.post("/bills", payload);
      onCreated(bill.id);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : editId ? "保存失败" : "创建失败");
    } finally {
      setBusy(false);
    }
  }
  function validate() {
    if (!form.warehouseId) return isTransfer ? "请选择调出仓库" : "请选择仓库";
    if (isTransfer) {
      if (!form.toWarehouseId) return "请选择调入仓库";
      if (form.toWarehouseId === form.warehouseId) return "调入仓库不能与调出仓库相同";
    }
    if (isPartnerDoc && partnerOptions.length > 1 && !form.partnerId) return "请选择往来单位";
    for (const [i, l2] of form.lines.entries()) {
      if (!l2.materialId) return `第 ${i + 1} 行未选择物料`;
      if (!(Number(l2.qty) > 0 || isStocktake && Number(l2.qty) === 0)) return `第 ${i + 1} 行数量必须大于 0`;
      if (Number(l2.price) < 0) return `第 ${i + 1} 行单价不能为负`;
    }
    return "";
  }
  const total = form.lines.reduce((s, l2) => s + Number(l2.qty) * Number(l2.price), 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshDialog,
    {
      open: true,
      fill: true,
      title: (editId ? t2.common.edit : t2.common.create) + " " + t2.bill.title,
      subtitle: "草稿",
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t2.common.cancel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy, onClick: () => void submit(), children: editId ? t2.common.save : t2.common.create })
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.type, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.type),
              disabled: !!editId,
              onChange: (v2) => setForm((f2) => ({ ...f2, type: Number(v2) })),
              options: Object.entries(t2.bill.types).map(([k2, label]) => ({ value: k2.replace("t", ""), label }))
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.billDate, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: form.billDate, onChange: (v2) => setForm((f2) => ({ ...f2, billDate: v2 })) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "调出仓库" : t2.bill.warehouse, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.warehouseId),
              onChange: (v2) => setForm((f2) => ({ ...f2, warehouseId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...warehouses.map((w2) => ({ value: String(w2.id), label: w2.name }))]
            }
          ) }),
          isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "调入仓库", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.toWarehouseId),
              onChange: (v2) => setForm((f2) => ({ ...f2, toWarehouseId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...warehouses.filter((w2) => w2.id !== form.warehouseId).map((w2) => ({ value: String(w2.id), label: w2.name }))]
            }
          ) }) : null,
          isPartnerDoc ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.partner, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.partnerId),
              onChange: (v2) => setForm((f2) => ({ ...f2, partnerId: Number(v2), sourceBillId: 0 })),
              options: partnerOptions
            }
          ) }) : null,
          isPurchaseIn && openPos.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.source, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(form.sourceBillId), onChange: (v2) => {
            const poId = Number(v2);
            const po = openPos.find((p2) => p2.id === poId);
            setForm((f2) => po ? {
              ...f2,
              sourceBillId: poId,
              lines: po.lines.map((l2) => ({ materialId: l2.materialId, qty: String(Number(l2.qty) - Number(l2.receivedQty)), price: l2.price, batchNo: "" }))
            } : { ...f2, sourceBillId: 0 });
          }, options: [{ value: "0", label: "—" }, ...openPos.map((p2) => ({ value: String(p2.id), label: p2.billNo }))] }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.handler, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.handlerId),
              onChange: (v2) => setForm((f2) => ({ ...f2, handlerId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...handlers.map((h) => ({ value: String(h.id), label: h.name }))]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.remark, onChange: (v2) => setForm((f2) => ({ ...f2, remark: v2 })) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "物料" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "可用库存" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "数量" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "批次号" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "单价" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "金额" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: form.lines.map((l2, i) => {
            var _a;
            const managed = !!((_a = materials.find((m2) => m2.id === l2.materialId)) == null ? void 0 : _a.isBatchManaged);
            const outBatch = isOutbound && managed;
            const batchesOfLine = stockBatches.filter((b) => b.materialId === l2.materialId);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSelect,
                {
                  value: String(l2.materialId),
                  onChange: (v2) => setLine(i, { materialId: Number(v2) }),
                  options: [{ value: "0", label: "—" }, ...materials.map((m2) => ({ value: String(m2.id), label: `${m2.code} ${m2.name}` }))]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", style: { color: "var(--fde-color-text-3)" }, children: isOutbound ? batchesOfLine.reduce((s, b) => s + Number(b.qty || 0), 0) || "—" : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.qty, onChange: (v2) => setLine(i, { qty: v2 }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: outBatch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSelect,
                {
                  value: l2.batchNo,
                  onChange: (v2) => setLine(i, { batchNo: v2 }),
                  options: [
                    { value: "", label: zh2 ? "自动（FIFO）" : "Auto (FIFO)" },
                    ...batchesOfLine.map((b) => ({ value: b.batchNo, label: `${b.batchNo}（余 ${b.qty}）` }))
                  ]
                }
              ) : managed && (form.type === 1 || form.type === 6 || form.type === 4) ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.batchNo, placeholder: zh2 ? "留空自动生成" : "Auto", onChange: (v2) => setLine(i, { batchNo: v2 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: "", disabled: true, placeholder: "—" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.price, onChange: (v2) => setLine(i, { price: v2 }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: (Number(l2.qty) * Number(l2.price)).toFixed(2) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-btn tx", onClick: () => removeLine(i), children: "✕" }) })
            ] }, i);
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", padding: "8px 2px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "text", onClick: () => setForm((f2) => {
            var _a;
            return { ...f2, lines: [...f2.lines, { materialId: ((_a = materials[0]) == null ? void 0 : _a.id) ?? 0, qty: "1", price: "0", batchNo: "" }] };
          }), children: "+ 行" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 14 }, children: [
            "合计 ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "num", children: total.toFixed(2) }),
            " 元"
          ] })
        ] })
      ]
    }
  );
  function setLine(i, patch) {
    setForm((f2) => ({ ...f2, lines: f2.lines.map((l2, j) => j === i ? { ...l2, ...patch } : l2) }));
  }
  function removeLine(i) {
    setForm((f2) => f2.lines.length > 1 ? { ...f2, lines: f2.lines.filter((_, j) => j !== i) } : f2);
  }
}
function BillDetail({ id: id2, onClose, onChanged, onPush, onEdit }) {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [bill, setBill] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [confirming, setConfirming] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [print3Open, setPrint3Open] = reactExports.useState(false);
  const [delHint, setDelHint] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!print3Open) return;
    const done = () => setPrint3Open(false);
    window.addEventListener("afterprint", done, { once: true });
    printSheet();
    return () => window.removeEventListener("afterprint", done);
  }, [print3Open]);
  const load = reactExports.useCallback(async () => {
    try {
      setBill(await http.get(`/bills/${id2}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "加载失败");
    }
  }, [id2]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  async function act(action, needConfirm) {
    if (needConfirm && confirming !== needConfirm) {
      setConfirming(needConfirm);
      return;
    }
    setBusy(true);
    setError("");
    setDelHint("");
    try {
      await http.postVoid(`/bills/${id2}/${action}`);
      setConfirming(null);
      await load();
      onChanged == null ? void 0 : onChanged();
    } catch (e) {
      const err = e instanceof ApiError ? e : null;
      setError(err ? `${err.message}` : "操作失败");
      setConfirming(null);
    } finally {
      setBusy(false);
    }
  }
  if (!bill) return /* @__PURE__ */ jsxRuntimeExports.jsx(DshDrawer, { open: true, title: "…", onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-loading", children: "…" }) });
  const state = STATE$1[bill.state];
  const stateLabel = t2.bill.states[state.label];
  const actions = [];
  if (bill.state === 0) actions.push({ label: zh2 ? "编辑" : "Edit", action: "__edit" }, { label: t2.bill.submit, action: "submit" }, { label: t2.bill.voidDoc, action: "void", confirm: "void", danger: true });
  if (bill.state === 1) actions.push({ label: t2.bill.approve, action: "approve" }, { label: t2.bill.reject, action: "reject" }, { label: t2.bill.voidDoc, action: "void", confirm: "void", danger: true });
  if (bill.state === 2 && bill.type !== 9) actions.push({ label: t2.bill.execute, action: "execute" });
  if (bill.state === 2 && bill.type === 9) actions.push({ label: t2.bill.closeDoc, action: "close" });
  if (bill.state === 3) actions.push({ label: t2.bill.reverse, action: "reverse", confirm: "reverse", danger: true }, { label: t2.bill.print3, action: "__print3" });
  if (bill.state === 4 && bill.type === 9) actions.push({ label: t2.bill.reopen, action: "reopen" });
  if (bill.type === 9 && (bill.state === 2 || bill.state === 3) && bill.lines.some((l2) => Number(l2.qty) - Number(l2.receivedQty ?? 0) > 0))
    actions.push({ label: zh2 ? "下推采购入库" : "Push to Inbound", action: "__push_1" });
  if (bill.type === 1 && bill.state === 3)
    actions.push({ label: zh2 ? "下推采购退货" : "Push to PR", action: "__push_5" });
  if (bill.type === 2 && bill.state === 3)
    actions.push({ label: zh2 ? "下推销售退货" : "Push to SR", action: "__push_6" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshDrawer,
    {
      open: true,
      title: bill.billNo,
      subtitle: `${t2.bill.types[TYPE_KEY[bill.type]]} · ${bill.billDate}`,
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t2.common.close }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setDelHint(
          bill.state === 0 || bill.state === 1 ? zh2 ? "单据不可直接删除：草稿 / 已提交单据请使用「作废」保留留痕，草稿修改请用「编辑」。" : "Bills cannot be deleted; use Void for drafts." : bill.state === 2 ? zh2 ? "单据不可删除：已审核单据请先「反审核」或「驳回」纠错。" : "Un-approve or reject first." : bill.state === 3 ? zh2 ? "单据不可删除：已执行单据请先「冲回」，再「作废」。" : "Reverse first, then void." : zh2 ? "该单据已作废。" : "Already voided."
        ), children: zh2 ? "删除" : "Delete" }),
        actions.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshButton,
          {
            variant: a.danger ? "danger" : confirming === a.confirm ? "danger" : "ghost",
            disabled: busy,
            onClick: () => {
              if (a.action === "__print3") {
                setPrint3Open(true);
                return;
              }
              if (a.action === "__edit") {
                onEdit == null ? void 0 : onEdit(bill.id);
                return;
              }
              if (a.action.startsWith("__push_")) {
                onPush == null ? void 0 : onPush(Number(a.action.slice(7)), bill);
                onClose();
                return;
              }
              void act(a.action, a.confirm);
            },
            children: confirming === a.confirm ? { reverse: t2.bill.confirmReverse, void: t2.bill.confirmVoid, close: t2.common.confirm }[a.confirm] : a.label
          },
          a.label + a.action
        ))
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshBanner, { tone: "r", children: [
          error,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "code", children: (error.match(/\((\w+_)\w+\)/) ?? [])[1] ?? "" })
        ] }) : null,
        delHint ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: delHint }) : null,
        confirming === "reverse" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t2.bill.reverseBanner }) : null,
        confirming === "void" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t2.bill.voidBanner }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.state, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: state.tone, children: stateLabel }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.warehouse, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            bill.warehouseId,
            bill.toWarehouseId ? ` → ${bill.toWarehouseId}` : ""
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.partner, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.partnerId ?? "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.billDate, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: bill.billDate }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.executedAt, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(bill.executedAt) }) }),
          bill.sourceBillNo ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.source, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono blue", children: [
            bill.sourceBillNo,
            " · ",
            bill.sourceRemainingQty
          ] }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.remark ?? "—" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "物料" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "数量" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "单价" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "金额" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "批次号" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "成本金额" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bill.lines.map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
              l2.materialCode,
              " ",
              l2.materialName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.price }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.amount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: l2.batchNo ?? "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.costAmount ?? "—" })
          ] }, l2.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 3, style: { textAlign: "right" }, children: "合计" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: bill.totalAmount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 2 })
          ] }) })
        ] }),
        print3Open ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "print-sheet", children: ["存根联", "客户联", "财务联"].map((copy) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "print-copy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-head", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
              "M10 ERP · ",
              t2.bill.types[TYPE_KEY[bill.type]],
              "单"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "copy-tag", children: copy })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-grid", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "单号：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.billNo })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "日期：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.billDate })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "仓库：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.warehouseId })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "往来单位：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.partnerName ?? "—" })
            ] }),
            bill.toWarehouseId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "调入仓库：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.toWarehouseId })
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "备注：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.remark ?? "—" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "物料编码" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "名称" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "批次号" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "数量" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "单价" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "金额" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bill.lines.map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: l2.materialCode }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: l2.materialName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: l2.batchNo ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.qty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.price }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: l2.amount })
            ] }, l2.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 3, children: "合计" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: bill.lines.reduce((s2, l2) => s2 + Number(l2.qty), 0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: bill.totalAmount })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-sign", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "制单人：__________" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "仓管：__________" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "客户/审批：__________" })
          ] })
        ] }, copy)) }) : null
      ]
    }
  );
}
const STATE = {
  0: { label: "d0", tone: "g" },
  1: { label: "d1", tone: "a" },
  2: { label: "d2", tone: "b" },
  3: { label: "d3", tone: "n" },
  4: { label: "d4", tone: "g" },
  8: { label: "d8", tone: "r" },
  9: { label: "d9", tone: "r" }
};
function FinanceBills() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const finImpRef = React.useRef(null);
  const [finError, setFinError] = reactExports.useState("");
  const [finImport, setFinImport] = reactExports.useState(null);
  async function onFinImport(file) {
    try {
      const res = await http.upload("/finance-bills/import", file);
      setFinImport(res);
      await load();
    } catch (e) {
      setFinImport(null);
      setFinError(e instanceof ApiError ? e.message : "导入失败");
    }
  }
  const [tab, setTab] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const [data, setData] = reactExports.useState({ total: 0, items: [] });
  const [openRows, setOpenRows] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const pageSize = 15;
  const [creating, setCreating] = reactExports.useState(false);
  const [detailId, setDetailId] = reactExports.useState(null);
  const [editingId, setEditingId] = reactExports.useState(null);
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      if (tab === "open") {
        const [ar, ap] = await Promise.all([
          http.get("/finance-bills/open-bills?type=1"),
          http.get("/finance-bills/open-bills?type=2")
        ]);
        setOpenRows([...ar, ...ap].sort((a, b) => a.billDate === b.billDate ? a.id - b.id : a.billDate.localeCompare(b.billDate)));
      } else {
        setData(await http.get(`/finance-bills${qs({ type: tab === "all" ? "" : tab, page, size: pageSize })}`));
      }
    } finally {
      setLoading(false);
    }
  }, [tab, page]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  const typeLabel = (n2) => n2 === 1 ? t2.finance.tabs.receipt : n2 === 2 ? t2.finance.tabs.payment : t2.finance.tabs.transfer;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t2.finance.title,
      sub: "收款 / 付款 / 转账核销",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => setCreating(true), children: t2.finance.newDoc }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t2.common.refresh })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(`/finance-bills/export?${qs({ type: tab !== "all" ? tab : "" })}`, `${t2.finance.title}.xlsx`), children: t2.common.export }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            var _a;
            return (_a = finImpRef.current) == null ? void 0 : _a.click();
          }, children: zh2 ? "导入" : "Import" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            const BOM = String.fromCharCode(65279);
            const csv = BOM + ["类型,日期,账户编码,转入账户编码,往来单位编码,合计,优惠,实际", "收款,2026-11-28,AC-01,,C-00001,1000,0,1000"].join(String.fromCharCode(10));
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
            a.download = "财务单据-导入模板.csv";
            a.click();
            URL.revokeObjectURL(a.href);
          }, children: zh2 ? "下载模板" : "Template" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t2.common.print }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: finImpRef,
              type: "file",
              accept: ".csv",
              style: { display: "none" },
              onChange: (e) => {
                var _a;
                const f2 = (_a = e.target.files) == null ? void 0 : _a[0];
                if (f2) void onFinImport(f2);
                e.target.value = "";
              }
            }
          ),
          finError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: finError }) : null,
          finImport ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: finImport.failed ? "w" : "b", children: `${zh2 ? "导入完成" : "Import"}：${zh2 ? "成功" : "ok"} ${finImport.success}/${finImport.total}` }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSegmented,
            {
              value: tab,
              onChange: (v2) => {
                setTab(v2);
                setPage(1);
              },
              options: [{ value: "all", label: t2.finance.tabs.all }, { value: "1", label: t2.finance.tabs.receipt }, { value: "2", label: t2.finance.tabs.payment }, { value: "3", label: t2.finance.tabs.transfer }, { value: "open", label: t2.finance.tabs.open }]
            }
          )
        ] }),
        tab === "open" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: "待核销",
            loading,
            rowKey: (r2) => `${r2.type}-${r2.id}`,
            rows: openRows,
            columns: [
              { key: "type", title: "类型", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r2.type === 1 ? "b" : "a", children: r2.type === 1 ? "应收" : "应付" }) },
              { key: "billNo", title: t2.bill.billNoDate, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                r2.billNo,
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: r2.billDate })
              ] }) },
              { key: "partnerName", title: t2.bill.partner },
              { key: "totalAmount", title: "单据金额", num: true, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: r2.totalAmount }) },
              { key: "settled", title: "已核销", num: true, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: r2.settled }) },
              { key: "remaining", title: "未结金额", num: true, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", style: { color: Number(r2.remaining) > 0 ? "var(--fde-color-danger)" : "var(--fde-color-success)" }, children: r2.remaining }) }
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshDataTable,
            {
              caption: t2.finance.title,
              loading,
              rowKey: (r2) => String(r2.id),
              rows: data.items,
              onRowClick: (r2) => setDetailId(r2.id),
              columns: [
                { key: "billNo", title: t2.bill.billNoDate, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                  r2.billNo,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: r2.billDate })
                ] }) },
                { key: "type", title: t2.bill.type, render: (r2) => typeLabel(r2.type) },
                { key: "partnerName", title: t2.bill.partner, render: (r2) => r2.partnerName ?? "—" },
                { key: "accountName", title: "账户" },
                { key: "totalAmount", title: t2.finance.total, num: true },
                { key: "actualAmount", title: t2.finance.actual, num: true },
                { key: "state", title: t2.bill.state, render: (r2) => {
                  const s = STATE[r2.state];
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: t2.bill.states[s.label] });
                } }
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshPagination,
            {
              total: data.total,
              page,
              pages: Math.max(1, Math.ceil(data.total / pageSize)),
              onPage: setPage,
              labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
            }
          )
        ] }),
        creating ? /* @__PURE__ */ jsxRuntimeExports.jsx(FinanceCreate, { onClose: () => {
          setCreating(false);
          void load();
        } }) : null,
        editingId ? /* @__PURE__ */ jsxRuntimeExports.jsx(FinanceCreate, { editId: editingId, onClose: () => setEditingId(null), onSaved: (eid) => {
          setEditingId(null);
          setDetailId(eid);
          void load();
        } }) : null,
        detailId ? /* @__PURE__ */ jsxRuntimeExports.jsx(FinanceDetail, { id: detailId, onClose: () => {
          setDetailId(null);
          void load();
        }, onEdit: (fid) => {
          setDetailId(null);
          setEditingId(fid);
        } }) : null
      ]
    }
  );
}
function FinanceCreate({ editId, onClose, onSaved }) {
  const { t: t2 } = useI18n();
  const [type, setType] = reactExports.useState(1);
  const [form, setForm] = reactExports.useState({ partnerId: 0, accountId: 0, toAccountId: 0, totalAmount: "", discountAmount: "0", remark: "" });
  const [partners, setPartners] = reactExports.useState([]);
  const [accounts, setAccounts] = reactExports.useState([]);
  const [allocs, setAllocs] = reactExports.useState([]);
  const [allocAmt, setAllocAmt] = reactExports.useState({});
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const billAllocsRef = reactExports.useRef([]);
  const isTransfer = type === 3;
  const actual = Math.max(0, Number(form.totalAmount || 0) - Number(form.discountAmount || 0));
  reactExports.useEffect(() => {
    void (async () => {
      const [p2, a, bill] = await Promise.all([
        http.get("/partners?size=200"),
        http.get("/accounts"),
        editId ? http.get(`/finance-bills/${editId}`) : Promise.resolve(null)
      ]);
      setPartners(asList(p2));
      setAccounts(asList(a));
      if (bill) {
        setType(bill.type);
        setForm({ partnerId: bill.partnerId ?? 0, accountId: bill.accountId ?? 0, toAccountId: bill.toAccountId ?? 0, totalAmount: String(bill.totalAmount ?? ""), discountAmount: String(bill.discountAmount ?? "0"), remark: bill.remark ?? "" });
        billAllocsRef.current = bill.allocations ?? [];
      } else {
        setForm((f2) => {
          var _a;
          return { ...f2, accountId: ((_a = asList(a)[0]) == null ? void 0 : _a.id) ?? 0 };
        });
      }
    })();
  }, []);
  reactExports.useEffect(() => {
    if (editId) return;
    setAllocs([]);
    setAllocAmt({});
    if (isTransfer || !form.partnerId) return;
    void http.get(`/finance-bills/open-bills${qs({ type, partnerId: form.partnerId })}`).then(setAllocs).catch(() => {
    });
  }, [editId, isTransfer, type, form.partnerId]);
  async function submit() {
    setBusy(true);
    setError("");
    try {
      const payload = {
        type,
        partnerId: isTransfer ? null : form.partnerId || null,
        accountId: form.accountId,
        toAccountId: isTransfer ? form.toAccountId || null : null,
        totalAmount: form.totalAmount || "0",
        discountAmount: form.discountAmount || "0",
        remark: form.remark || null,
        allocations: editId ? billAllocsRef.current.map((a) => ({ sourceBillId: a.sourceBillId, amount: a.amount })) : allocs.map((b) => ({ sourceBillId: b.id, amount: Number(allocAmt[b.id] || 0) })).filter((a) => a.amount !== 0).filter((x2) => x2.amount > 0).map((a) => ({ sourceBillId: a.sourceBillId, amount: String(a.amount) }))
      };
      if (editId) {
        await http.putVoid(`/finance-bills/${editId}`, payload);
        onSaved == null ? void 0 : onSaved(editId);
        return;
      }
      await http.post("/finance-bills", payload);
      onClose();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "保存失败");
    } finally {
      setBusy(false);
    }
  }
  const partnerType = type === 1 ? 2 : 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshDialog,
    {
      open: true,
      fill: true,
      title: editId ? t2.common.edit + " " + t2.finance.title : t2.finance.newDoc,
      subtitle: editId ? "草稿" : "收款 / 付款 / 账户转账",
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t2.common.close }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy, onClick: () => void submit(), children: editId ? t2.common.save : t2.finance.saveApprove })
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        editId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-filters", style: { marginBottom: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DshStatusTag, { tone: "n", children: [
          type === 1 ? "收款" : type === 2 ? "付款" : "转账",
          " · 类型不可修改"
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-filters", style: { marginBottom: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshSegmented,
          {
            value: String(type),
            onChange: (v2) => setType(Number(v2)),
            options: [{ value: "1", label: t2.finance.tabs.receipt }, { value: "2", label: t2.finance.tabs.payment }, { value: "3", label: t2.finance.tabs.transfer }]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: type === 1 ? t2.finance.partner : "供应商", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.partnerId),
              onChange: (v2) => setForm((f2) => ({ ...f2, partnerId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...partners.filter((p2) => p2.type === 3 || p2.type === partnerType).map((p2) => ({ value: String(p2.id), label: p2.name }))]
            }
          ) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "转出账户" : t2.finance.account, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.accountId),
              onChange: (v2) => setForm((f2) => ({ ...f2, accountId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...accounts.map((a) => ({ value: String(a.id), label: a.name }))]
            }
          ) }),
          isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "转入账户", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.toAccountId),
              onChange: (v2) => setForm((f2) => ({ ...f2, toAccountId: Number(v2) })),
              options: [{ value: "0", label: "—" }, ...accounts.filter((a) => a.id !== form.accountId).map((a) => ({ value: String(a.id), label: a.name }))]
            }
          ) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "转账金额" : t2.finance.total, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.totalAmount, onChange: (v2) => setForm((f2) => ({ ...f2, totalAmount: v2 })) }) }),
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.finance.discount, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.discountAmount, onChange: (v2) => setForm((f2) => ({ ...f2, discountAmount: v2 })) }) }) : null,
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.finance.actual, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", style: { fontSize: 16 }, children: actual.toFixed(2) }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.remark, onChange: (v2) => setForm((f2) => ({ ...f2, remark: v2 })) }) })
        ] }),
        editId ? billAllocsRef.current.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 6px" }, children: [
            t2.finance.alloc,
            "（草稿核销随单保留）"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "源单号" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "本次核销" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: billAllocsRef.current.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: a.sourceBillNo ?? a.sourceBillId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.amount })
            ] }, a.sourceBillId)) })
          ] })
        ] }) : null : !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 6px" }, children: t2.finance.alloc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "源单号 / 日期" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "单据金额" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "已核销" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "未结金额" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "本次核销" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              allocs.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "mono", children: [
                  b.billNo,
                  " · ",
                  b.billDate
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: b.totalAmount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: b.settled }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: b.remaining }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: allocAmt[b.id] ?? "", placeholder: Number(b.totalAmount) < 0 ? "冲抵负数" : "", onChange: (v2) => setAllocAmt((m2) => ({ ...m2, [b.id]: v2 })) }) })
              ] }, b.id)),
              allocs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, style: { color: "var(--fde-color-text-3)" }, children: "—" }) }) : null
            ] })
          ] })
        ] }) : null
      ]
    }
  );
}
function FinanceDetail({ id: id2, onClose, onEdit }) {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [bill, setBill] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [confirming, setConfirming] = reactExports.useState(null);
  const [delHint, setDelHint] = reactExports.useState("");
  const [print3Open, setPrint3Open] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!print3Open) return;
    const done = () => setPrint3Open(false);
    window.addEventListener("afterprint", done, { once: true });
    printSheet();
    return () => window.removeEventListener("afterprint", done);
  }, [print3Open]);
  const load = reactExports.useCallback(async () => {
    try {
      setBill(await http.get(`/finance-bills/${id2}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "加载失败");
    }
  }, [id2]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  async function act(action) {
    if ((action === "reverse" || action === "void") && confirming !== action) {
      setConfirming(action);
      return;
    }
    setBusyAction(true);
    setError("");
    setDelHint("");
    try {
      await http.postVoid(`/finance-bills/${id2}/${action}`);
      setConfirming(null);
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "操作失败");
      setConfirming(null);
    } finally {
      setBusyAction(false);
    }
  }
  const [busyAction, setBusyAction] = reactExports.useState(false);
  if (!bill) return /* @__PURE__ */ jsxRuntimeExports.jsx(DshDrawer, { open: true, title: "…", onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-loading", children: "…" }) });
  const s = STATE[bill.state];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshDrawer,
    {
      open: true,
      title: bill.billNo,
      subtitle: `${bill.billDate}`,
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t2.common.close }),
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          onEdit == null ? void 0 : onEdit(bill.id);
          onClose();
        }, children: zh2 ? "编辑" : "Edit" }) : null,
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("submit"), children: t2.bill.submit }) : null,
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "void" ? "danger" : "ghost", onClick: () => void act("void"), children: confirming === "void" ? t2.bill.confirmVoid : t2.bill.voidDoc }) : null,
        bill.state === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("approve"), children: t2.bill.approve }) : null,
        bill.state === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "void" ? "danger" : "ghost", onClick: () => void act("void"), children: confirming === "void" ? t2.bill.confirmVoid : t2.bill.voidDoc }) : null,
        bill.state === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void act("execute"), children: t2.finance.exec }) : null,
        bill.state === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("unapprove"), children: zh2 ? "反审核" : "Un-approve" }) : null,
        bill.state === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "reverse" ? "danger" : "ghost", onClick: () => void act("reverse"), children: confirming === "reverse" ? t2.finance.reversed + " — 确认" : t2.bill.reverse }) : null,
        bill.state === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPrint3Open(true), children: t2.bill.print3 }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setDelHint(
          bill.state === 0 || bill.state === 1 ? zh2 ? "财务单据不可直接删除：草稿 / 已提交请使用「作废」保留留痕，草稿修改请用「编辑」。" : "Finance bills cannot be deleted; use Void." : bill.state === 2 ? zh2 ? "财务单据不可删除：已审核单据请先「反审核」。" : "Un-approve first." : bill.state === 3 ? zh2 ? "财务单据不可删除：已执行单据请先「冲回」。" : "Reverse first." : zh2 ? "该单据已作废。" : "Already voided."
        ), children: zh2 ? "删除" : "Delete" })
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        delHint ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: delHint }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.type, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.type === 1 ? "收款" : bill.type === 2 ? "付款" : "转账" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.state, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: t2.bill.states[s.label] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.bill.partner, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.partnerName ?? "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "账户", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.accountName }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.finance.total, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: bill.totalAmount }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.finance.actual, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: bill.actualAmount }) })
        ] }),
        bill.allocations.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "源单号" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "本次核销" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bill.allocations.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: a.sourceBillNo ?? a.sourceBillId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.amount })
          ] }, a.sourceBillId)) })
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 8, display: "flex", gap: 18, fontSize: 13, color: "var(--fde-color-text-3)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
            t2.bill.executedAt,
            "：",
            fmtDateTime(bill.executedAt)
          ] }),
          bill.remark ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t2.bill.remark,
            "：",
            bill.remark
          ] }) : null
        ] }),
        print3Open && bill ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "print-sheet", children: ["存根联", "客户联", "财务联"].map((copy) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "print-copy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-head", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
              "M10 ERP · ",
              bill.type === 1 ? "收款单" : bill.type === 2 ? "付款单" : "转账单"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "copy-tag", children: copy })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-grid", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "单号：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.billNo })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "日期：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.billDate })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "lab", children: [
                bill.type === 3 ? "转出账户" : "账户",
                "："
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.accountName })
            ] }),
            bill.type === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "转入账户：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.toAccountName ?? "—" })
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "往来单位：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.partnerName ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab", children: "备注：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "val", children: bill.remark ?? "—" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "摘要" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "金额" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              bill.allocations.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
                  "核销 ",
                  a.sourceBillNo
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.amount })
              ] }, a.sourceBillId)),
              bill.allocations.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: "—" })
              ] }) : null
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: "合计" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: bill.totalAmount })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-sign", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "制单人：__________" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "出纳：__________" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "审批：__________" })
          ] })
        ] }, copy)) }) : null
      ]
    }
  );
}
function Stock() {
  const { t: t2 } = useI18n();
  const [tab, setTab] = reactExports.useState("balances");
  const [warehouseId, setWarehouseId] = reactExports.useState("");
  const [keyword, setKeyword] = reactExports.useState("");
  const [batchNo, setBatchNo] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const pageSize = 15;
  const [warehouses, setWarehouses] = reactExports.useState([]);
  const [data, setData] = reactExports.useState({ total: 0, items: [] });
  const [ledger, setLedger] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    void http.get("/warehouses").then((w2) => setWarehouses(asList(w2))).catch(() => {
    });
  }, []);
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      if (tab === "ledger") {
        setLedger(await http.get(`/stock/ledger?take=100${qs({ warehouseId, batchNo })}`));
      } else {
        setData(await http.get(`/stock/${tab === "batches" ? "batches" : "balances"}${qs({ warehouseId, keyword, batchNo: tab === "batches" ? batchNo : "", page, size: pageSize })}`));
      }
    } finally {
      setLoading(false);
    }
  }, [tab, warehouseId, keyword, page]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t2.stock.title, sub: "结存与移动加权流水", compact: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshSegmented,
        {
          value: tab,
          onChange: (v2) => {
            setTab(v2);
            setPage(1);
          },
          options: [{ value: "balances", label: t2.stock.balances }, { value: "batches", label: t2.stock.batches }, { value: "ledger", label: t2.stock.ledger }]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
        t2.report.warehouse,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshSelect,
          {
            value: warehouseId,
            width: 140,
            onChange: (v2) => {
              setWarehouseId(v2);
              setPage(1);
            },
            options: [{ value: "", label: t2.common.all }, ...warehouses.map((w2) => ({ value: String(w2.id), label: w2.name }))]
          }
        )
      ] }),
      tab !== "ledger" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: keyword, placeholder: "编码 / 名称", onChange: (v2) => setKeyword(v2), onEnter: () => {
        setPage(1);
        void load();
      } }) : null,
      tab !== "balances" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: batchNo, placeholder: t2.stock.batchNo, onChange: (v2) => setBatchNo(v2), onEnter: () => {
        setPage(1);
        void load();
      } }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { children: t2.common.query })
    ] }),
    tab === "balances" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "结存",
          loading,
          rowKey: (r2) => `${r2.warehouseId}-${r2.materialId}`,
          rows: data.items,
          columns: [
            { key: "materialCode", title: "编码", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r2.materialCode }) },
            { key: "materialName", title: "物料名称" },
            { key: "warehouseName", title: t2.report.warehouse },
            { key: "qty", title: t2.stock.qty, num: true },
            { key: "amount", title: t2.stock.amount, num: true, render: (r2) => r2.amount ?? "—" },
            { key: "avgCost", title: t2.stock.avg, num: true, render: (r2) => r2.avgCost ?? "—" }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshPagination,
        {
          total: data.total,
          page,
          pages: Math.max(1, Math.ceil(data.total / pageSize)),
          onPage: setPage,
          labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
        }
      )
    ] }) : null,
    tab === "batches" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "批次",
          loading,
          rowKey: (r2) => `${r2.warehouseId}-${r2.materialCode}-${r2.batchNo}`,
          rows: data.items,
          columns: [
            { key: "materialCode", title: "编码", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r2.materialCode }) },
            { key: "materialName", title: "物料名称" },
            { key: "warehouseName", title: t2.report.warehouse },
            { key: "batchNo", title: t2.stock.batchNo, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r2.batchNo }) },
            { key: "qty", title: t2.stock.batchQty, num: true },
            { key: "amount", title: t2.stock.batchAmt, num: true, render: (r2) => r2.amount ?? "—" },
            { key: "avgCost", title: t2.stock.batchAvg, num: true, render: (r2) => r2.avgCost ?? "—" },
            { key: "createdAt", title: t2.stock.inTime, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r2.createdAt) }) }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshPagination,
        {
          total: data.total,
          page,
          pages: Math.max(1, Math.ceil(data.total / pageSize)),
          onPage: setPage,
          labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
        }
      )
    ] }) : null,
    tab === "ledger" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "流水",
          loading,
          rowKey: (r2) => String(r2.id),
          rows: ledger,
          columns: [
            { key: "occurredAt", title: t2.stock.time, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r2.occurredAt) }) },
            { key: "billNo", title: "单号", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r2.billNo }) },
            { key: "materialName", title: "物料" },
            { key: "warehouseName", title: t2.report.warehouse },
            { key: "qty", title: t2.stock.dir, num: true, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: r2.direction >= 0 ? "var(--fde-color-success)" : "var(--fde-color-danger)" }, children: r2.direction >= 0 ? `+${r2.qty}` : `−${r2.qty}` }) },
            { key: "amount", title: t2.stock.amount, num: true },
            { key: "unitCost", title: t2.stock.unitCost, num: true },
            { key: "batchNo", title: t2.stock.batchNo, render: (r2) => r2.batchNo ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshPagination,
        {
          total: ledger.length,
          page: 1,
          pages: 1,
          onPage: () => {
          },
          labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
        }
      )
    ] }) : null
  ] });
}
function SettingsView() {
  var _a;
  const [backups, setBackups] = reactExports.useState([]);
  const [busyBk, setBusyBk] = reactExports.useState(false);
  const [bkError, setBkError] = reactExports.useState("");
  const lastBackup = (_a = backups[0]) == null ? void 0 : _a.createdAt;
  const { t: t2 } = useI18n();
  const { settings, saveSettings } = useSession();
  const lang2 = useLang();
  const setLang2 = useSetLang();
  const [timezones, setTimezones] = reactExports.useState([]);
  const [passOpen, setPassOpen] = reactExports.useState(false);
  const [currentPasscode, setCurrentPasscode] = reactExports.useState("");
  const [newPasscode, setNewPasscode] = reactExports.useState("");
  const [passError, setPassError] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  reactExports.useEffect(() => {
    void http.get("/system/timezones").then(setTimezones).catch(() => {
    });
    void http.get("/system/backups").then(setBackups).catch(() => {
    });
  }, []);
  async function doBackup() {
    setBusyBk(true);
    setBkError("");
    try {
      await http.post("/system/backups");
      setBackups(await http.get("/system/backups"));
      setNote(lang2 === "zh-CN" ? "备份完成" : "Backup completed");
    } catch (e) {
      setBkError(e instanceof ApiError ? e.message : "备份失败");
    } finally {
      setBusyBk(false);
    }
  }
  async function changePasscode() {
    setPassError("");
    if (newPasscode && newPasscode.length < 6) {
      setPassError(t2.sys.passcodeMin);
      return;
    }
    try {
      await http.postVoid("/session/passcode", { currentPasscode: currentPasscode || null, newPasscode: newPasscode || null });
      setPassOpen(false);
      setCurrentPasscode("");
      setNewPasscode("");
      setNote(lang2 === "zh-CN" ? "口令已更新" : "Passcode updated");
    } catch (e) {
      setPassError(e instanceof ApiError ? e.message : "失败");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t2.sys.settings, sub: `${t2.sys.language} · ${t2.sys.tz} · ${t2.sys.security} · ${t2.sys.data}`, children: [
    note ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: note }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t2.sys.language }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-set-row", style: { display: "flex", alignItems: "center", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t2.sys.language }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshSelect,
          {
            value: lang2,
            width: 180,
            onChange: (v2) => {
              setLang2(v2);
              void saveSettings({ language: v2 });
            },
            options: [{ value: "zh-CN", label: "中文（简体）" }, { value: "en-US", label: "English" }]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t2.sys.tz }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-b", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t2.sys.tz }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: settings.displayTimeZone,
              width: 420,
              onChange: (v2) => {
                const z2 = timezones.find((x2) => x2.id === v2);
                void saveSettings({ displayTimeZone: v2 });
                setNote(lang2 === "zh-CN" ? `显示时区已切换为 ${(z2 == null ? void 0 : z2.displayName) ?? v2}，单据时间已按该时区呈现` : `Display time zone switched to ${(z2 == null ? void 0 : z2.displayName) ?? v2}; bill timestamps now render in this zone`);
              },
              options: timezones.map((tz) => ({ value: tz.id, label: tz.displayName + (tz.isSystem ? lang2 === "zh-CN" ? " · 本机" : " · This PC" : "") }))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 18, fontSize: 13, color: "var(--fde-color-text-2)", marginBottom: 6 }, className: "mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t2.sys.tzNow,
            "：",
            fmtDateTime((/* @__PURE__ */ new Date()).toISOString())
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: settings.utcOffset ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: settings.ianaTimeZone ?? "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)" }, children: t2.sys.tzNote })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t2.sys.security }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t2.sys.passcode }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          setPassOpen(true);
          setPassError("");
        }, children: t2.sys.change })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-h", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t2.sys.data }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "x", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busyBk, onClick: () => void doBackup(), children: t2.sys.backup }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-b", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 14, color: "var(--fde-color-text-2)", marginBottom: 8 }, children: [
          t2.sys.dbfile,
          "：…\\jxc.db（SQLite · WAL）"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)", marginBottom: 6 }, children: [
          t2.sys.lastBackup,
          "：",
          lastBackup ? fmtDateTime(lastBackup) : "—"
        ] }),
        bkError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: bkError }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: lang2 === "zh-CN" ? "备份文件" : "File" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: lang2 === "zh-CN" ? "大小" : "Size" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.sys.time })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            backups.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: b.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "num", children: [
                (b.sizeBytes / 1024).toFixed(0),
                " KB"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono", children: fmtDateTime(b.createdAt) })
            ] }, b.name)),
            backups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 3, style: { color: "var(--fde-color-text-3)" }, children: "—" }) }) : null
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DshDialog,
      {
        open: passOpen,
        title: t2.sys.change,
        subtitle: t2.sys.passcode,
        onClose: () => setPassOpen(false),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPassOpen(false), children: t2.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void changePasscode(), children: t2.common.confirm })
        ] }),
        children: [
          passError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: passError }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.sys.passcode, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "password", value: currentPasscode, onChange: setCurrentPasscode, placeholder: "current" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: `${t2.sys.passcode}（new，空=清除）`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "password", value: newPasscode, onChange: setNewPasscode, placeholder: "≥6" }) })
        ]
      }
    )
  ] });
}
function PeriodsView() {
  const { t: t2 } = useI18n();
  const [rows, setRows] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [pending, setPending] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      setRows(await http.get("/stock/periods"));
    } finally {
      setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  async function doClose(period) {
    setBusy(true);
    try {
      await http.postVoid(`/stock/periods/${period}/close`);
      setPending(null);
      await load();
    } finally {
      setBusy(false);
    }
  }
  async function doReopen(period) {
    setBusy(true);
    try {
      await http.postVoid(`/stock/periods/${period}/reopen`);
      await load();
    } finally {
      setBusy(false);
    }
  }
  const current = currentPeriod();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t2.sys.periods, sub: t2.sys.periodClosedNote, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "期间" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.common.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "结账时间" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "操作" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "mono", children: [
          r2.period.slice(0, 4),
          "-",
          r2.period.slice(4)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r2.isClosed ? "b" : "g", children: r2.isClosed ? t2.sys.closed : t2.sys.open }),
          r2.period === current ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-tag b", style: { marginLeft: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            t2.sys.current
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono muted", children: r2.isClosed && r2.closedAt ? fmtDateTime(r2.closedAt) : "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: r2.isClosed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: busy, onClick: () => void doReopen(r2.period), children: t2.sys.reopenPeriod }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => setPending(r2.period), children: t2.sys.closePeriod }) })
      ] }, r2.period)) })
    ] }),
    rows.length === 0 && !loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "—" }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DshDialog,
      {
        open: !!pending,
        title: `${t2.sys.closePeriod} ${pending == null ? void 0 : pending.slice(0, 4)}-${pending == null ? void 0 : pending.slice(4)}`,
        onClose: () => setPending(null),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPending(null), children: t2.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => pending && void doClose(pending), children: t2.common.confirm })
        ] }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: "结账后该期间单据禁止审核 / 执行 / 冲回；须按月顺序结账，不能晚于当前期间；反结账须从最近的已结期间开始。" })
      }
    )
  ] });
}
function AuditView() {
  const { t: t2 } = useI18n();
  const [action, setAction] = reactExports.useState("");
  const [keyword, setKeyword] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [data, setData] = reactExports.useState({ total: 0, items: [] });
  const [loading, setLoading] = reactExports.useState(true);
  const pageSize = 50;
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      setData(await http.get(`/system/audit-logs${qs({ action, keyword, page, size: pageSize })}`));
    } finally {
      setLoading(false);
    }
  }, [action, keyword, page]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  const tone = (a) => /delete|void|reverse/.test(a) ? "r" : /create/.test(a) ? "n" : /approve|execute|login/.test(a) ? "b" : "g";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t2.sys.audit,
      sub: t2.sys.readonly,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t2.common.refresh }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: action, placeholder: "操作前缀，如 bill.", onChange: setAction, onEnter: () => {
            setPage(1);
            void load();
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: keyword, placeholder: "对象 / 说明关键字", onChange: setKeyword, onEnter: () => {
            setPage(1);
            void load();
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            setPage(1);
            void load();
          }, children: t2.common.query })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: t2.sys.audit,
            loading,
            rowKey: (r2) => String(r2.id),
            rows: data.items,
            columns: [
              { key: "createdAt", title: t2.sys.time, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r2.createdAt) }) },
              { key: "userName", title: t2.sys.operator, render: (r2) => r2.userName ?? "本机用户" },
              { key: "action", title: t2.sys.action, render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: tone(r2.action), children: r2.action }) },
              { key: "target", title: t2.sys.target },
              { key: "detail", title: t2.sys.detail, render: (r2) => r2.detail ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshPagination,
          {
            total: data.total,
            page,
            pages: Math.max(1, Math.ceil(data.total / pageSize)),
            onPage: setPage,
            labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
          }
        )
      ]
    }
  );
}
const TAG = (v2, on, off) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: v2 ? "n" : "g", children: v2 ? on : off });
const codeField = (zh2, prefix, max) => ({
  key: "code",
  label: zh2 ? "编号" : "Code",
  type: "text",
  hint: zh2 ? `留空自动生成 ${prefix}-YYYYMM-0001 · 不超过 ${max} 位` : `Blank = auto ${prefix}-YYYYMM-0001 · max ${max}`
});
const codeValue = (v2) => (v2.code ?? "").trim() || null;
function useConfigs(lang2, uoms, cats) {
  const zh2 = lang2 === "zh-CN";
  return reactExports.useMemo(() => ({
    materials: {
      activeFilter: true,
      title: zh2 ? "物料" : "Materials",
      listPath: "/materials",
      paged: true,
      detailPath: (id2) => `/materials/${id2}`,
      createPath: "/materials",
      updatePath: (id2) => `/materials/${id2}`,
      deletePath: (id2) => `/materials/${id2}`,
      exportPath: "/materials/export",
      importPath: "/materials/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,规格,分类,基本单位,税率,安全库存,批次管理", "M-DEMO,示例物料,,钢材,PCS,13,0,否"].join(String.fromCharCode(10)),
      approvePath: (id2) => `/materials/${id2}/approve`,
      unapprovePath: (id2) => `/materials/${id2}/unapprove`,
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "spec", label: zh2 ? "规格" : "Spec" },
        { key: "categoryName", label: zh2 ? "分类" : "Category" },
        { key: "unit", label: zh2 ? "基本单位" : "Unit" },
        { key: "taxRate", label: zh2 ? "税率%" : "Tax%", num: true },
        { key: "safetyStock", label: zh2 ? "安全库存" : "Safety", num: true },
        { key: "isBatchManaged", label: zh2 ? "批次" : "Batch", render: (r2) => TAG(r2.isBatchManaged, zh2 ? "按批次" : "Batch", zh2 ? "不管理" : "No") },
        { key: "isActive", label: t0(zh2), render: (r2) => TAG(r2.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        codeField(zh2, "M", 32),
        { key: "name", label: zh2 ? "物料名称" : "Name", type: "text", required: true },
        { key: "spec", label: zh2 ? "规格" : "Spec", type: "text" },
        { key: "baseUnitId", label: zh2 ? "基本单位" : "Base unit", type: "select", required: true, options: uoms.map((u2) => ({ value: String(u2.id), label: u2.name })) },
        { key: "categoryId", label: zh2 ? "分类" : "Category", type: "select", options: [{ value: "", label: zh2 ? "未分类" : "Uncategorized" }, ...cats.map((c) => ({ value: String(c.id), label: c.name }))] },
        { key: "taxRate", label: zh2 ? "税率%" : "Tax %", type: "number" },
        { key: "safetyStock", label: zh2 ? "安全库存" : "Safety stock", type: "number" },
        { key: "maxStock", label: zh2 ? "最高库存" : "Max stock", type: "number" },
        { key: "isBatchManaged", label: zh2 ? "批次管理" : "Batch managed", type: "check" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v2, row) => ({
        code: codeValue(v2),
        name: v2.name,
        spec: v2.spec || null,
        baseUnitId: Number(v2.baseUnitId),
        categoryId: v2.categoryId ? Number(v2.categoryId) : null,
        taxRate: Number(v2.taxRate || 0),
        safetyStock: Number(v2.safetyStock || 0),
        maxStock: Number(v2.maxStock || 0),
        isBatchManaged: !!v2.isBatchManaged,
        isActive: !!v2.isActive,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r2) => ({
        code: String(r2.code ?? ""),
        name: String(r2.name ?? ""),
        spec: String(r2.spec ?? ""),
        baseUnitId: String(r2.baseUnitId ?? ""),
        categoryId: String(r2.categoryId ?? ""),
        taxRate: String(r2.taxRate ?? "0"),
        safetyStock: String(r2.safetyStock ?? "0"),
        maxStock: String(r2.maxStock ?? "0"),
        isBatchManaged: r2.isBatchManaged ? "1" : "",
        isActive: r2.isActive ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", spec: "", baseUnitId: uoms[0] ? String(uoms[0].id) : "", categoryId: "", taxRate: "13", safetyStock: "0", maxStock: "0", isBatchManaged: "", isActive: "1" })
    },
    partners: {
      activeFilter: true,
      title: zh2 ? "往来单位" : "Partners",
      listPath: "/partners",
      paged: true,
      detailPath: (id2) => `/partners/${id2}`,
      createPath: "/partners",
      updatePath: (id2) => `/partners/${id2}`,
      deletePath: (id2) => `/partners/${id2}`,
      approvePath: (id2) => `/partners/${id2}/approve`,
      unapprovePath: (id2) => `/partners/${id2}/unapprove`,
      exportPath: "/partners/export",
      importPath: "/partners/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,类型,税号,信用额度,地址,联系人,电话", "P-DEMO,示例供应商,供应商,,5000,,联系人,13800000000"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "type", label: zh2 ? "类型" : "Type", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r2.type === 1 ? "a" : r2.type === 2 ? "b" : "n", children: r2.type === 1 ? zh2 ? "供应商" : "Supplier" : r2.type === 2 ? zh2 ? "客户" : "Customer" : zh2 ? "供应商 / 客户" : "Both" }) },
        { key: "contact", label: zh2 ? "联系人" : "Contact" },
        { key: "creditLimit", label: zh2 ? "信用额度" : "Credit", num: true },
        { key: "isActive", label: t0(zh2), render: (r2) => TAG(r2.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        codeField(zh2, "P", 32),
        { key: "name", label: zh2 ? "名称" : "Name", type: "text", required: true },
        { key: "type", label: zh2 ? "类型" : "Type", type: "select", required: true, options: [{ value: "1", label: zh2 ? "供应商" : "Supplier" }, { value: "2", label: zh2 ? "客户" : "Customer" }, { value: "3", label: zh2 ? "供应商 / 客户" : "Both" }] },
        { key: "taxNo", label: zh2 ? "税号" : "Tax no.", type: "text" },
        { key: "creditLimit", label: zh2 ? "信用额度" : "Credit limit", type: "number" },
        { key: "address", label: zh2 ? "地址" : "Address", type: "text" },
        { key: "contact", label: zh2 ? "默认联系人" : "Contact", type: "text" },
        { key: "phone", label: zh2 ? "电话" : "Phone", type: "text" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v2, row) => ({
        code: codeValue(v2),
        name: v2.name,
        type: Number(v2.type || 1),
        taxNo: v2.taxNo || null,
        creditLimit: Number(v2.creditLimit || 0),
        address: v2.address || null,
        contact: v2.contact || null,
        phone: v2.phone || null,
        isActive: !!v2.isActive,
        contacts: null,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r2) => ({
        code: String(r2.code ?? ""),
        name: String(r2.name ?? ""),
        type: String(r2.type ?? "1"),
        taxNo: String(r2.taxNo ?? ""),
        creditLimit: String(r2.creditLimit ?? "0"),
        address: String(r2.address ?? ""),
        contact: String(r2.contact ?? ""),
        phone: String(r2.phone ?? ""),
        isActive: r2.isActive ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", type: "1", taxNo: "", creditLimit: "0", address: "", contact: "", phone: "", isActive: "1" })
    },
    warehouses: {
      activeFilter: true,
      title: zh2 ? "仓库" : "Warehouses",
      listPath: "/warehouses",
      paged: false,
      createPath: "/warehouses",
      updatePath: (id2) => `/warehouses/${id2}`,
      deletePath: (id2) => `/warehouses/${id2}`,
      approvePath: (id2) => `/warehouses/${id2}/approve`,
      unapprovePath: (id2) => `/warehouses/${id2}/unapprove`,
      exportPath: "/warehouses/export",
      importPath: "/warehouses/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,允许负库存,启用库位,备注", "WH-DEMO,示例仓库,否,否,"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "allowNegative", label: zh2 ? "允许负库存" : "Neg.", render: (r2) => TAG(r2.allowNegative, zh2 ? "允许" : "Yes", zh2 ? "不允许" : "No") },
        { key: "isActive", label: t0(zh2), render: (r2) => TAG(r2.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        codeField(zh2, "WH", 16),
        { key: "name", label: zh2 ? "仓库名称" : "Name", type: "text", required: true },
        { key: "allowNegative", label: zh2 ? "允许负库存" : "Allow negative", type: "check" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v2, row) => ({
        code: codeValue(v2),
        name: v2.name,
        allowNegative: !!v2.allowNegative,
        isLocationEnabled: !!(row == null ? void 0 : row.isLocationEnabled),
        remark: null,
        isActive: !!v2.isActive,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r2) => ({ code: String(r2.code ?? ""), name: String(r2.name ?? ""), allowNegative: r2.allowNegative ? "1" : "", isActive: r2.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", allowNegative: "", isActive: "1" })
    },
    accounts: {
      activeFilter: true,
      title: zh2 ? "账户档案" : "Accounts",
      listPath: "/accounts",
      paged: false,
      createPath: "/accounts",
      updatePath: (id2) => `/accounts/${id2}`,
      deletePath: (id2) => `/accounts/${id2}`,
      approvePath: (id2) => `/accounts/${id2}/approve`,
      unapprovePath: (id2) => `/accounts/${id2}/unapprove`,
      exportPath: "/accounts/export",
      importPath: "/accounts/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,类别,期初余额,默认", "AC-DEMO,示例账户,银行,1000,是"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "openingBalance", label: zh2 ? "期初余额" : "Opening", num: true },
        { key: "currentBalance", label: zh2 ? "当前余额" : "Current", num: true },
        { key: "isDefault", label: zh2 ? "默认" : "Default", render: (r2) => TAG(r2.isDefault, zh2 ? "默认" : "Default", "—") }
      ],
      form: [
        codeField(zh2, "AC", 32),
        { key: "name", label: zh2 ? "账户名称" : "Name", type: "text", required: true },
        { key: "category", label: zh2 ? "类别" : "Category", type: "select", required: true, options: [{ value: "1", label: zh2 ? "银行" : "Bank" }, { value: "2", label: zh2 ? "现金" : "Cash" }, { value: "3", label: zh2 ? "第三方" : "3rd party" }] },
        { key: "openingBalance", label: zh2 ? "期初余额" : "Opening balance", type: "number" },
        { key: "isDefault", label: zh2 ? "设为默认" : "Default", type: "check" }
      ],
      toPayload: (v2, row) => ({
        code: codeValue(v2),
        name: v2.name,
        category: Number(v2.category || 1),
        openingBalance: Number(v2.openingBalance || 0),
        isDefault: !!v2.isDefault,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r2) => ({
        code: String(r2.code ?? ""),
        name: String(r2.name ?? ""),
        category: String(r2.category ?? "1"),
        openingBalance: String(r2.openingBalance ?? "0"),
        isDefault: r2.isDefault ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", category: "1", openingBalance: "0", isDefault: "" })
    },
    uoms: {
      activeFilter: true,
      title: zh2 ? "计量单位" : "Units",
      listPath: "/uoms",
      paged: false,
      createPath: "/uoms",
      updatePath: (id2) => `/uoms/${id2}`,
      deletePath: (id2) => `/uoms/${id2}`,
      approvePath: (id2) => `/uoms/${id2}/approve`,
      unapprovePath: (id2) => `/uoms/${id2}/unapprove`,
      exportPath: "/uoms/export",
      importPath: "/uoms/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,单位族", "KG,千克,重量"].join(String.fromCharCode(10)),
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "unitFamily", label: zh2 ? "单位族" : "Family" },
        { key: "isActive", label: t0(zh2), render: (r2) => TAG(r2.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        { key: "code", label: zh2 ? "编码" : "Code", type: "text", required: true, hint: zh2 ? "如 KG / M / L · 不超过 16 位" : "e.g. KG / M / L · max 16" },
        { key: "name", label: zh2 ? "名称" : "Name", type: "text", required: true },
        { key: "unitFamily", label: zh2 ? "单位族" : "Family", type: "text", required: true },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v2) => ({ code: v2.code, name: v2.name, unitFamily: v2.unitFamily, isActive: !!v2.isActive }),
      fromRow: (r2) => ({ code: String(r2.code ?? ""), name: String(r2.name ?? ""), unitFamily: String(r2.unitFamily ?? ""), isActive: r2.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", unitFamily: "", isActive: "1" })
    },
    handlers: {
      activeFilter: true,
      title: zh2 ? "经手人" : "Handlers",
      listPath: "/staff",
      paged: true,
      createPath: "/staff",
      updatePath: (id2) => `/staff/${id2}`,
      deletePath: (id2) => `/staff/${id2}`,
      approvePath: (id2) => `/staff/${id2}/approve`,
      unapprovePath: (id2) => `/staff/${id2}/unapprove`,
      exportPath: "/staff/export",
      importPath: "/staff/import",
      templateCsv: String.fromCharCode(65279) + ["工号,姓名,电话", "EMP-DEMO,示例经手人,"].join(String.fromCharCode(10)),
      rowVersionKey: void 0,
      columns: [
        { key: "code", label: zh2 ? "工号" : "No." },
        { key: "name", label: zh2 ? "姓名" : "Name" },
        { key: "phone", label: zh2 ? "电话" : "Phone" },
        { key: "isActive", label: zh2 ? "状态" : "Status", render: (r2) => TAG(r2.isActive, zh2 ? "在职" : "Active", zh2 ? "离职" : "Left") }
      ],
      form: [
        { ...codeField(zh2, "EMP", 32), label: zh2 ? "工号" : "No." },
        { key: "name", label: zh2 ? "姓名" : "Name", type: "text", required: true },
        { key: "phone", label: zh2 ? "电话" : "Phone", type: "text" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v2, row) => ({
        code: codeValue(v2),
        name: v2.name,
        departmentId: null,
        positionTitle: null,
        phone: v2.phone || null,
        isActive: v2.isActive ? !!v2.isActive : !!(row == null ? void 0 : row.isActive)
      }),
      fromRow: (r2) => ({ code: String(r2.code ?? ""), name: String(r2.name ?? ""), phone: String(r2.phone ?? ""), isActive: r2.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", phone: "", isActive: "1" })
    }
  }), [lang2, uoms, cats]);
}
function t0(zh2) {
  return zh2 ? "状态" : "Status";
}
function MasterPage({ kind }) {
  const { lang: lang2 } = useI18n();
  const [uoms, setUoms] = reactExports.useState([]);
  const [cats, setCats] = reactExports.useState([]);
  reactExports.useEffect(() => {
    void Promise.allSettled([
      http.get("/uoms").then((x2) => setUoms(asList(x2))),
      http.get("/material-categories").then((x2) => setCats(asList(x2)))
    ]);
  }, []);
  const cfgMap = useConfigs(lang2, uoms, cats);
  const cfg = cfgMap[kind];
  if (!cfg) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "404" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MasterCrud, { cfg }, kind);
}
function MasterCrud({ cfg }) {
  var _a;
  const { t: t2, lang: lang2 } = useI18n();
  const [rows, setRows] = reactExports.useState([]);
  const [total, setTotal] = reactExports.useState(0);
  const [page, setPage] = reactExports.useState(1);
  const [keyword, setKeyword] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(true);
  const [editing, setEditing] = reactExports.useState(null);
  const [deleting, setDeleting] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [activeFilter, setActiveFilter] = reactExports.useState("true");
  const [sel, setSel] = reactExports.useState(/* @__PURE__ */ new Set());
  const pageSize = 15;
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      if (cfg.paged) {
        const d = await http.get(`${cfg.listPath}${qs({ keyword, page, size: pageSize, active: cfg.activeFilter ? activeFilter : "" })}`);
        const list = asList(d);
        setRows(list);
        setTotal(Array.isArray(d) ? list.length : d.total);
      } else {
        const d = await http.get(`${cfg.listPath}${qs({ keyword, active: cfg.activeFilter ? activeFilter : "" })}`);
        setRows(asList(d));
        setTotal(asList(d).length);
      }
    } finally {
      setLoading(false);
    }
  }, [cfg, keyword, page, activeFilter]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  async function openEdit(row) {
    setError("");
    if (row && cfg.detailPath) {
      try {
        const d = await http.get(cfg.detailPath(row.id));
        const entity = d.material ?? d.partner ?? row;
        setEditing({ values: cfg.fromRow ? cfg.fromRow(entity) : {}, row: { ...entity, id: row.id }, id: row.id });
        return;
      } catch {
      }
    }
    setEditing({ values: row && cfg.fromRow ? cfg.fromRow(row) : cfg.newRow(), row, id: row == null ? void 0 : row.id });
  }
  async function save() {
    if (!editing) return;
    setError("");
    try {
      const payload = cfg.toPayload(editing.values, editing.row);
      if (editing.id && cfg.updatePath) await http.putVoid(cfg.updatePath(editing.id), payload);
      else await http.post(cfg.createPath, payload);
      setEditing(null);
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? `${e.message}` : "保存失败 / Save failed");
    }
  }
  const fileRef = React.useRef(null);
  const [importResult, setImportResult] = reactExports.useState(null);
  function downloadTemplate() {
    if (!cfg.templateCsv) return;
    const blob = new Blob(["\uFEFF" + cfg.templateCsv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${cfg.title}-导入模板.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function onImportFile(file) {
    if (!cfg.importPath) return;
    setError("");
    try {
      const res = await http.upload(cfg.importPath, file);
      setImportResult(res);
      await load();
    } catch (e) {
      setImportResult(null);
      setError(e instanceof ApiError ? e.message : "导入失败");
    }
  }
  async function toggleApproveById(id2, approve) {
    if (!cfg.approvePath || !cfg.unapprovePath) return;
    setError("");
    try {
      await http.postVoid(approve ? cfg.approvePath(id2) : cfg.unapprovePath(id2));
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "操作失败");
    }
  }
  async function toggleApprove(approve) {
    if (!(editing == null ? void 0 : editing.id) || !cfg.approvePath || !cfg.unapprovePath) return;
    setError("");
    try {
      await http.postVoid(approve ? cfg.approvePath(editing.id) : cfg.unapprovePath(editing.id));
      setEditing(null);
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "操作失败");
    }
  }
  async function doDelete() {
    if (!(deleting == null ? void 0 : deleting.id) || !cfg.deletePath) return;
    try {
      await http.del(cfg.deletePath(deleting.id));
      setDeleting(null);
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "删除失败");
      setDeleting(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: cfg.title,
      compact: true,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        cfg.exportPath ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(cfg.exportPath, `${cfg.title}.xlsx`), children: t2.common.export }) : null,
        cfg.importPath ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: downloadTemplate, children: lang2 === "zh-CN" ? "下载模板" : "Template" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            var _a2;
            return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
          }, children: lang2 === "zh-CN" ? "导入" : "Import" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: ".csv",
              style: { display: "none" },
              onChange: (e) => {
                var _a2;
                const f2 = (_a2 = e.target.files) == null ? void 0 : _a2[0];
                if (f2) void onImportFile(f2);
                e.target.value = "";
              }
            }
          )
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t2.common.print }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void openEdit(), children: t2.common.create }),
        sel.size === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            const id2 = Number([...sel][0]);
            openEdit({ id: id2 });
            setSel(/* @__PURE__ */ new Set());
          }, children: lang2 === "zh-CN" ? "编辑" : "Edit" }),
          cfg.approvePath ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApproveById(Number([...sel][0]), true), children: lang2 === "zh-CN" ? "审核" : "Approve" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApproveById(Number([...sel][0]), false), children: lang2 === "zh-CN" ? "取消审核" : "Un-approve" })
          ] }) : null,
          cfg.deletePath ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => {
            const id2 = Number([...sel][0]);
            const row = rows.find((r2) => Number(r2.id) === id2) ?? {};
            setDeleting({ row, id: id2, step: false });
          }, children: lang2 === "zh-CN" ? "删除" : "Delete" }) : null
        ] }) : null
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        importResult ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: importResult.failed ? "w" : "b", children: `${lang2 === "zh-CN" ? "导入完成" : "Import done"}：${lang2 === "zh-CN" ? "成功" : "success"} ${importResult.success} / ${importResult.total}${importResult.failed && importResult.errors ? " · " + (lang2 === "zh-CN" ? "首条错误" : "first error") + ` 第 ${importResult.errors[0].line} 行：${importResult.errors[0].message}` : ""}` }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: keyword, placeholder: t2.bill.keyword, onChange: setKeyword, onEnter: () => {
            setPage(1);
            void load();
          } }),
          cfg.activeFilter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t2.common.status,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: activeFilter,
                width: 110,
                onChange: (v2) => {
                  setActiveFilter(v2);
                  setPage(1);
                },
                options: [{ value: "", label: t2.common.all }, { value: "true", label: t2.common.enabled }, { value: "false", label: t2.common.disabled }]
              }
            )
          ] }) : null,
          sel.size > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", style: { color: "var(--fde-color-primary)", fontWeight: 600 }, children: [
            lang2 === "zh-CN" ? `已选 ${sel.size} 项` : `${sel.size} selected`,
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSel(/* @__PURE__ */ new Set()), style: { border: 0, background: "none", cursor: "pointer", color: "var(--fde-color-text-3)", marginLeft: 6 }, children: lang2 === "zh-CN" ? "清除" : "clear" })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            setPage(1);
            void load();
          }, children: t2.common.query })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: cfg.title,
            loading,
            rowKey: (r2, i) => String(r2.id ?? i),
            rows,
            selectable: true,
            selected: sel,
            onSelect: (k2, c) => setSel((prev) => {
              const n2 = new Set(prev);
              if (c) n2.add(k2);
              else n2.delete(k2);
              return n2;
            }),
            onSelectAll: (c) => setSel(c ? new Set(rows.map((r2) => String(r2.id))) : /* @__PURE__ */ new Set()),
            selectAllChecked: rows.length > 0 && rows.every((r2) => sel.has(String(r2.id))),
            onRowDoubleClick: (row) => {
              void openEdit(row);
              setSel(/* @__PURE__ */ new Set([String(row.id)]));
            },
            columns: [...cfg.columns.map((c) => ({
              key: c.key,
              title: c.label,
              num: c.num,
              render: c.render ? (r2) => c.render(r2) : void 0
            })), ...cfg.approvePath ? [{
              key: "isApproved",
              title: lang2 === "zh-CN" ? "审核" : "Approved",
              render: (r2) => TAG(r2.isApproved, lang2 === "zh-CN" ? "已审核" : "Locked", lang2 === "zh-CN" ? "未审核" : "—")
            }] : []],
            footer: void 0
          }
        ),
        cfg.paged ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshPagination,
          {
            total,
            page,
            pages: Math.max(1, Math.ceil(total / pageSize)),
            onPage: setPage,
            labels: { total: t2.common.total, page: t2.common.page, of: t2.common.of, prev: t2.common.prev, next: t2.common.next }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-pg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t2.common.total,
          " ",
          rows.length
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: !!editing,
            title: `${(editing == null ? void 0 : editing.id) ? t2.common.edit : t2.common.create} · ${cfg.title}`,
            onClose: () => setEditing(null),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setEditing(null), children: t2.common.cancel }),
              cfg.approvePath && (editing == null ? void 0 : editing.id) ? ((_a = editing.row) == null ? void 0 : _a.isApproved) ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void toggleApprove(false), children: lang2 === "zh-CN" ? "取消审核" : "Un-approve" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApprove(true), children: lang2 === "zh-CN" ? "审核" : "Approve" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t2.common.save })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t2.common.save })
            ] }),
            children: [
              error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-grid g2", children: cfg.form.map((f2) => {
                const dis = !!((editing == null ? void 0 : editing.row) && editing.row.isApproved);
                return /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: f2.label, required: f2.required, children: f2.type === "select" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DshSelect,
                  {
                    value: (editing == null ? void 0 : editing.values[f2.key]) ?? "",
                    options: f2.options ?? [],
                    disabled: dis,
                    onChange: (v2) => setEditing((e) => e ? { ...e, values: { ...e.values, [f2.key]: v2 } } : e)
                  }
                ) : f2.type === "check" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: (editing == null ? void 0 : editing.values[f2.key]) ? "n" : "g", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { onClick: () => {
                  if (!dis) setEditing((e) => e ? { ...e, values: { ...e.values, [f2.key]: e.values[f2.key] ? "" : "1" } } : e);
                }, style: { cursor: dis ? "not-allowed" : "pointer" }, children: (editing == null ? void 0 : editing.values[f2.key]) ? "✓" : "○" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DshInput,
                  {
                    type: f2.type === "number" ? "number" : "text",
                    value: (editing == null ? void 0 : editing.values[f2.key]) ?? "",
                    placeholder: f2.hint,
                    disabled: dis,
                    onChange: (v2) => setEditing((e) => e ? { ...e, values: { ...e.values, [f2.key]: v2 } } : e)
                  }
                ) }, f2.key);
              }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: !!deleting,
            title: `${t2.common.del} · ${cfg.title}`,
            onClose: () => setDeleting(null),
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setDeleting(null), children: t2.common.cancel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => (deleting == null ? void 0 : deleting.step) ? void doDelete() : setDeleting((d) => d ? { ...d, step: true } : d), children: (deleting == null ? void 0 : deleting.step) ? `${t2.common.del}?` : t2.common.del })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: lang2 === "zh-CN" ? "删除为「停用留痕」：历史单据保留，列表状态选「全部」时可见。" : "Delete deactivates the record; history is kept." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", marginTop: 6 }, children: lang2 === "zh-CN" ? "已审核的记录需先「取消审核」才能删除；被库存或单据引用的记录会被系统拦截，并提示具体原因。" : "Un-approve first; referenced records will be rejected with a reason." }),
              (deleting == null ? void 0 : deleting.row) && (deleting.row.code || deleting.row.name) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, marginTop: 6 }, children: [
                lang2 === "zh-CN" ? "本次删除：" : "Deleting: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: String(deleting.row.code ?? "") }),
                " ",
                String(deleting.row.name ?? "")
              ] }) : null
            ]
          }
        )
      ]
    }
  );
}
const CAT_TAB = "__cat";
function DictsView() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [dicts, setDicts] = reactExports.useState([]);
  const [cats, setCats] = reactExports.useState([]);
  const [active, setActive] = reactExports.useState(CAT_TAB);
  const [items, setItems] = reactExports.useState([]);
  const [editing, setEditing] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [showOffDict, setShowOffDict] = reactExports.useState(false);
  const isCat = active === CAT_TAB;
  const loadDicts = reactExports.useCallback(async () => {
    setDicts(asList(await http.get("/dicts")));
  }, []);
  const loadCats = reactExports.useCallback(async () => {
    setCats(asList(await http.get("/material-categories")));
  }, []);
  const loadItems = reactExports.useCallback(async () => {
    if (!active || isCat) return;
    setLoading(true);
    try {
      setItems(asList(await http.get(`/dicts/${active}/items`)).filter((i) => i.isActive || showOffDict));
    } finally {
      setLoading(false);
    }
  }, [active, isCat, showOffDict]);
  reactExports.useEffect(() => {
    void loadDicts();
  }, [loadDicts]);
  reactExports.useEffect(() => {
    void loadCats();
  }, [loadCats]);
  reactExports.useEffect(() => {
    void loadItems();
  }, [loadItems]);
  async function saveItem() {
    if (!editing || !active) return;
    try {
      if (isCat) {
        const payload = { code: editing.code, name: editing.name, sort: Number(editing.sort || 0) };
        if (editing.isEdit) await http.putVoid(`/material-categories/${editing.id}`, payload);
        else await http.post("/material-categories", payload);
        setEditing(null);
        await loadCats();
        return;
      }
      if (editing.isEdit) await http.putVoid(`/dicts/${active}/items/${editing.id}`, { code: editing.code, name: editing.name, taxRate: editing.taxRate || null, sort: Number(editing.sort || 0), isActive: true });
      else await http.post(`/dicts/${active}/items`, { code: editing.code, name: editing.name, taxRate: editing.taxRate || null, sort: Number(editing.sort || 0) });
      setEditing(null);
      await Promise.all([loadItems(), loadDicts()]);
    } catch (e) {
      setError2(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  const [error2, setError2] = reactExports.useState("");
  async function delRecord(id2) {
    if (!active) return;
    if (!window.confirm(zh2 ? "确认删除该记录？删除为「停用留痕」：历史保留；已审核需先取消审核，被引用会被拦截并提示原因。" : "Delete this record? Delete deactivates it; referenced records are rejected with a reason.")) return;
    try {
      await http.del(isCat ? `/material-categories/${id2}` : `/dicts/${active}/items/${id2}`);
      await Promise.all([isCat ? loadCats() : loadItems(), loadDicts()]);
    } catch (e) {
      setError2(e instanceof ApiError ? e.message : "删除失败");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: zh2 ? "数据字典" : "Dictionaries",
      compact: true,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => setEditing({ code: "", name: "", taxRate: "", sort: "0", isEdit: false }), children: t2.common.create }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-seg", children: [{ code: CAT_TAB, name: zh2 ? "物料分类" : "Categories", itemCount: cats.length }, ...dicts].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: d.code === active ? "on" : "", onClick: () => setActive(d.code), children: [
            d.name,
            " ",
            d.itemCount
          ] }, d.code)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { marginLeft: 10, fontSize: 13, color: "var(--fde-color-text-2)", display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: showOffDict, onChange: (e) => setShowOffDict(e.target.checked) }),
            " ",
            zh2 ? "显示已停用" : "Show inactive"
          ] })
        ] }),
        error2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error2 }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: isCat ? zh2 ? "物料分类" : "Categories" : active,
            loading: isCat ? false : loading,
            rowKey: (r2) => String(r2.id),
            rows: isCat ? cats : items,
            columns: isCat ? [
              { key: "code", title: zh2 ? "编码" : "Code", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: String(r2.code) }) },
              { key: "name", title: zh2 ? "名称" : "Name" },
              { key: "sort", title: zh2 ? "排序" : "Order", num: true },
              { key: "__op", title: zh2 ? "操作" : "Ops", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", gap: 6 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => setEditing({ id: Number(r2.id), code: String(r2.code ?? ""), name: String(r2.name ?? ""), taxRate: "", sort: String(r2.sort ?? "0"), isEdit: true }), children: zh2 ? "编辑" : "Edit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => void delRecord(Number(r2.id)), children: zh2 ? "删除" : "Delete" })
              ] }) }
            ] : [
              { key: "code", title: zh2 ? "编码" : "Code", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: String(r2.code) }) },
              { key: "name", title: zh2 ? "名称" : "Name" },
              { key: "taxRate", title: zh2 ? "默认税率%" : "Tax %", num: true, render: (r2) => String(r2.taxRate ?? "—") },
              { key: "sort", title: zh2 ? "排序" : "Order", num: true },
              { key: "isActive", title: t2.common.status, render: (r2) => TAG(r2.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") },
              { key: "__op", title: zh2 ? "操作" : "Ops", render: (r2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", gap: 6 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => setEditing({ id: Number(r2.id), code: String(r2.code ?? ""), name: String(r2.name ?? ""), taxRate: r2.taxRate != null ? String(r2.taxRate) : "", sort: String(r2.sort ?? "0"), isEdit: true }), children: zh2 ? "编辑" : "Edit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => void delRecord(Number(r2.id)), children: zh2 ? "删除" : "Delete" })
              ] }) }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDialog,
          {
            open: !!editing,
            title: `${(editing == null ? void 0 : editing.isEdit) ? t2.common.edit : t2.common.create} · ${isCat ? zh2 ? "物料分类" : "Categories" : active}`,
            onClose: () => setEditing(null),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setEditing(null), children: t2.common.cancel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveItem(), children: t2.common.save })
            ] }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid g2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "编码" : "Code", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.code) ?? "", onChange: (v2) => setEditing((e) => e ? { ...e, code: v2 } : e) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "名称" : "Name", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.name) ?? "", onChange: (v2) => setEditing((e) => e ? { ...e, name: v2 } : e) }) }),
              !isCat ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "默认税率%" : "Tax %", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.taxRate) ?? "", onChange: (v2) => setEditing((e) => e ? { ...e, taxRate: v2 } : e) }) }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "排序" : "Order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.sort) ?? "0", onChange: (v2) => setEditing((e) => e ? { ...e, sort: v2 } : e) }) })
            ] })
          }
        )
      ]
    }
  );
}
function BatchRuleView() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [prefix, setPrefix] = reactExports.useState("");
  const [dateFormat, setDateFormat] = reactExports.useState("YYYYMMDD");
  const [seqDigits, setSeqDigits] = reactExports.useState("4");
  const [sample, setSample] = reactExports.useState("");
  const [msg, setMsg] = reactExports.useState("");
  reactExports.useEffect(() => {
    void (async () => {
      try {
        const d = await http.get("/batch-rule");
        setPrefix(d.prefix ?? "");
        setDateFormat(d.dateFormat ?? "YYYYMMDD");
        setSeqDigits(String(d.seqDigits ?? 4));
        setSample(d.sample ?? "");
      } catch {
      }
    })();
  }, []);
  const digits = Math.max(2, Math.min(8, Number(seqDigits) || 4));
  const preview = prefix + (dateFormat === "YYYYMMDD" ? "20261212" : dateFormat === "YYYYMM" ? "202612" : "") + "1".padStart(digits, "0");
  async function save() {
    setMsg("");
    try {
      const r2 = await http.put("/batch-rule", { prefix, dateFormat, seqDigits: digits });
      setSample(r2.sample ?? preview);
      setMsg(zh2 ? "批次规则已保存。单据录入时批次号留空即按此规则自动生成。" : "Batch rule saved.");
    } catch (e) {
      setMsg(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: zh2 ? "批次规则" : "Batch Rule",
      compact: true,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t2.common.save }),
      children: [
        msg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "g", children: msg }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-card", style: { textAlign: "left", maxWidth: 620 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "前缀（可选）" : "Prefix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: prefix, placeholder: zh2 ? "如 BJ-" : "e.g. BJ-", onChange: (v2) => setPrefix(v2) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "日期格式" : "Date Format", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: dateFormat,
              onChange: (v2) => setDateFormat(v2),
              options: [
                { value: "YYYYMMDD", label: zh2 ? "年月日（4位年 + 2位月 + 2位日）" : "YYYYMMDD" },
                { value: "YYYYMM", label: zh2 ? "年月（4位年 + 2位月）" : "YYYYMM" },
                { value: "NONE", label: zh2 ? "不含日期" : "No date" }
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "流水号位数（2-8）" : "Sequence Digits (2-8)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: seqDigits, onChange: (v2) => setSeqDigits(v2.replace(/\D/g, "")) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", marginTop: 8 }, children: [
            zh2 ? "示例：" : "Sample: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", style: { fontSize: 15 }, children: preview })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12.5, color: "var(--fde-color-text-3)", marginTop: 8 }, children: zh2 ? "单据录入时，批次管理物料的批次号留空即按此规则自动生成；流水号按日期段独立递增。" : "Empty batch numbers are auto-generated on bill entry." })
        ] })
      ]
    }
  );
}
function OpeningWizard() {
  const { t: t2, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [step, setStep] = reactExports.useState(1);
  const [materials, setMaterials] = reactExports.useState([]);
  const [warehouses, setWarehouses] = reactExports.useState([]);
  const [partners, setPartners] = reactExports.useState([]);
  const [accounts, setAccounts] = reactExports.useState([]);
  const [stocks, setStocks] = reactExports.useState([]);
  const [partnersOpen, setPartnersOpen] = reactExports.useState([]);
  const [confirmed, setConfirmed] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [confirmOpen, setConfirmOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    void (async () => {
      try {
        const [m2, w2, p2, o] = await Promise.all([
          http.get("/materials?size=200"),
          http.get("/warehouses"),
          http.get("/partners?size=200"),
          http.get("/opening")
        ]);
        setMaterials(asList(m2));
        setWarehouses(asList(w2));
        setPartners(asList(p2));
        const od2 = o;
        setStocks((od2.stocks ?? []).map((r2) => ({ ...r2, batchNo: r2.batchNo ?? "", date: r2.date ?? "" })));
        setPartnersOpen((od2.partners ?? []).map((r2) => ({ ...r2, date: r2.date ?? "" })));
        setConfirmed(!!od2.confirmedAt);
        setOpenDate(od2.openingDate ?? "");
      } catch (e) {
        setError(e instanceof ApiError ? e.message : "加载失败");
      }
    })();
  }, []);
  const stockTotal = stocks.reduce((s, x2) => s + Number(x2.amount || 0), 0);
  const partnerNet = partnersOpen.reduce((s, x2) => s + Number(x2.receivable || 0) - Number(x2.payable || 0), 0);
  const accountTotal = accounts.reduce((s, x2) => s + Number(x2.openingBalance || 0), 0);
  const balanced = Math.abs(stockTotal + partnerNet - accountTotal) <= 0.01;
  async function saveDraft() {
    setBusy(true);
    setError("");
    try {
      await http.putVoid("/opening/stocks", stocks);
      await http.putVoid("/opening/partners", partnersOpen);
      setNote(zh2 ? "草稿已保存" : "Draft saved");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "保存失败");
    } finally {
      setBusy(false);
    }
  }
  const [note, setNote] = reactExports.useState("");
  const [openDate, setOpenDate] = reactExports.useState("");
  async function changeDate(v2) {
    setOpenDate(v2);
    if (!v2) return;
    try {
      await http.putVoid("/opening/date", { date: v2 });
      setNote(zh2 ? `期初日期已设为 ${v2}，区间报表与账龄按此日期归属` : `Opening date set to ${v2}`);
      setError("");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  const stockImpRef = React.useRef(null);
  const prtImpRef = React.useRef(null);
  const [impMsg, setImpMsg] = reactExports.useState("");
  function dlTemplate(kind) {
    const bom = String.fromCharCode(65279);
    const rows = kind === "stock" ? ["仓库编码,物料编码,批次号,日期,数量,金额", "WH-01,M-00001,B2601-01,2026-11-01,100,6000"] : ["往来单位编码,日期,应收,应付", "C-00001,2026-11-01,1200,0"];
    const csv = bom + rows.join(String.fromCharCode(10));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = kind === "stock" ? "商品期初-导入模板.csv" : "往来期初-导入模板.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function importOpening(kind, file) {
    setBusy(true);
    try {
      const res = await http.upload(`/opening/${kind === "stocks" ? "import-stocks" : "import-partners"}`, file);
      setImpMsg(`${zh2 ? "导入完成" : "Import"}：${zh2 ? "成功" : "ok"} ${res.success}/${res.total}${res.failed && res.errors ? " · " + (zh2 ? "首条错误" : "err") + ` 第${res.errors[0].line}行 ${res.errors[0].message}` : ""}`);
      setError("");
      const [, o] = await Promise.all([http.get("/opening"), Promise.resolve(0)]);
      const od2 = o;
      setStocks((od2.stocks ?? []).map((r2) => ({ ...r2, batchNo: r2.batchNo ?? "", date: r2.date ?? "" })));
      setPartnersOpen((od2.partners ?? []).map((r2) => ({ ...r2, date: r2.date ?? "" })));
    } catch (e) {
      setImpMsg("");
      setError(e instanceof ApiError ? e.message : "导入失败");
    } finally {
      setBusy(false);
    }
  }
  async function doConfirm() {
    setBusy(true);
    setError("");
    try {
      await http.putVoid("/opening/stocks", stocks);
      await http.putVoid("/opening/partners", partnersOpen);
      await http.postVoid("/opening/confirm", { openingDate: openDate || null });
      setConfirmed(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "确认失败");
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  }
  const matOpts = [{ value: "0", label: "—" }, ...materials.map((m2) => ({ value: String(m2.id), label: `${m2.code} ${m2.name}` }))];
  const whOpts = [{ value: "0", label: "—" }, ...warehouses.map((w2) => ({ value: String(w2.id), label: w2.name }))];
  const pOpts = [{ value: "0", label: "—" }, ...partners.map((p2) => ({ value: String(p2.id), label: p2.name }))];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t2.open.title, sub: t2.open.sub, actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t2.common.print }), children: [
    confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: zh2 ? "期初已确认建账，不可撤销或修改。" : "Opening confirmed and locked." }) : null,
    error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
    note ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: note }) : null,
    impMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: impMsg.includes("失败") || impMsg.includes("err") ? "w" : "b", children: impMsg }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
      !confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          var _a;
          return (_a = stockImpRef.current) == null ? void 0 : _a.click();
        }, children: zh2 ? "导入商品期初" : "Import stock opening" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          var _a;
          return (_a = prtImpRef.current) == null ? void 0 : _a.click();
        }, children: zh2 ? "导入往来期初" : "Import partner opening" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => dlTemplate("stock"), children: zh2 ? "商品模板" : "Stock template" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => dlTemplate("partner"), children: zh2 ? "往来模板" : "Partner template" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: stockImpRef,
            type: "file",
            accept: ".csv",
            style: { display: "none" },
            onChange: (e) => {
              var _a;
              const f2 = (_a = e.target.files) == null ? void 0 : _a[0];
              if (f2) void importOpening("stocks", f2);
              e.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: prtImpRef,
            type: "file",
            accept: ".csv",
            style: { display: "none" },
            onChange: (e) => {
              var _a;
              const f2 = (_a = e.target.files) == null ? void 0 : _a[0];
              if (f2) void importOpening("partners", f2);
              e.target.value = "";
            }
          }
        )
      ] }) : null,
      [t2.open.step1, t2.open.step2, t2.open.step3, t2.open.step4].map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: confirmed || step === i + 1 ? "b" : "g", children: label }, label))
    ] }),
    step === 1 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t2.open.step1, extra: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "text", onClick: () => setStocks((s) => {
      var _a;
      return [...s, { materialId: 0, warehouseId: ((_a = warehouses[0]) == null ? void 0 : _a.id) ?? 0, qty: "0", amount: "0", batchNo: "", date: "" }];
    }), children: [
      "+ ",
      zh2 ? "新增一行" : "Add"
    ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "商品" : "Material" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.report.warehouse }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.open.batch }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.open.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初数量" : "Qty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初金额" : "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        stocks.map((r2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r2.materialId), onChange: (v2) => setRow(stocks, setStocks, i, { materialId: Number(v2) }), options: matOpts }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r2.warehouseId), onChange: (v2) => setRow(stocks, setStocks, i, { warehouseId: Number(v2) }), options: whOpts }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r2.batchNo, placeholder: zh2 ? "批次号" : "Batch", onChange: (v2) => setRow(stocks, setStocks, i, { batchNo: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: r2.date, onChange: (v2) => setRow(stocks, setStocks, i, { date: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r2.qty, onChange: (v2) => setRow(stocks, setStocks, i, { qty: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r2.amount, onChange: (v2) => setRow(stocks, setStocks, i, { amount: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-btn tx red", onClick: () => setStocks((s) => s.filter((_, j) => j !== i)), children: "✕" }) })
        ] }, i)),
        stocks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, style: { color: "var(--fde-color-text-3)" }, children: zh2 ? "尚未录入商品期初" : "No rows" }) }) : null
      ] })
    ] }) }) : null,
    step === 2 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t2.open.step2, extra: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "text", onClick: () => setPartnersOpen((s) => [...s, { partnerId: 0, receivable: "0", payable: "0", date: "" }]), children: [
      "+ ",
      zh2 ? "新增一行" : "Add"
    ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "往来单位" : "Partner" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t2.open.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初应收" : "AR" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初应付" : "AP" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: partnersOpen.map((r2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r2.partnerId), onChange: (v2) => setRow(partnersOpen, setPartnersOpen, i, { partnerId: Number(v2) }), options: pOpts }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: r2.date, onChange: (v2) => setRow(partnersOpen, setPartnersOpen, i, { date: v2 }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r2.receivable, onChange: (v2) => setRow(partnersOpen, setPartnersOpen, i, { receivable: v2 }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r2.payable, onChange: (v2) => setRow(partnersOpen, setPartnersOpen, i, { payable: v2 }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-btn tx red", onClick: () => setPartnersOpen((s) => s.filter((_, j) => j !== i)), children: "✕" }) })
      ] }, i)) })
    ] }) }) : null,
    step === 3 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t2.open.step3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "账户" : "Account" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初余额" : "Opening" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: accounts.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: a.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.openingBalance })
      ] }, a.id)) })
    ] }) }) : null,
    step === 4 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshSectionCard, { title: t2.open.step4, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DshBanner, { tone: balanced ? "b" : "w", children: [
        zh2 ? "试算" : "Trial",
        "：",
        zh2 ? "库存" : "Stock",
        " ",
        stockTotal.toFixed(2),
        " + ",
        zh2 ? "往来净" : "Partner net",
        " ",
        partnerNet.toFixed(2),
        " ",
        balanced ? "＝" : "≠",
        " ",
        zh2 ? "账户" : "Accounts",
        " ",
        accountTotal.toFixed(2),
        " ",
        balanced ? "✓ " + t2.open.balanced : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "库存" : "Stock", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: stockTotal.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "往来净" : "Partner net", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: partnerNet.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "账户" : "Accounts", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: accountTotal.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t2.open.date, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: openDate, onChange: (v2) => void changeDate(v2) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--fde-color-text-3)", marginTop: 6 }, children: t2.open.dateNote })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginTop: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: step === 1, onClick: () => setStep((s) => Math.max(1, s - 1)), children: t2.open.prev }),
      confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: step === 4, onClick: () => setStep((s) => Math.min(4, s + 1)), children: t2.open.next }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
      !confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: busy, onClick: () => void saveDraft(), children: t2.open.saveDraft }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy || (step !== 4 || !balanced), onClick: () => setConfirmOpen(true), children: t2.open.confirm })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: true, children: zh2 ? "已建账" : "Confirmed" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DshDialog,
      {
        open: confirmOpen,
        title: t2.open.confirm,
        onClose: () => setConfirmOpen(false),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setConfirmOpen(false), children: t2.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => void doConfirm(), children: t2.open.confirm })
        ] }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t2.open.warn })
      }
    )
  ] });
}
function setRow(rows, set, i, patch) {
  set(rows.map((r2, j) => j === i ? { ...r2, ...patch } : r2));
}
const num = (v2) => v2 === null || v2 === void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: String(v2) });
const pct = (v2) => v2 === null || v2 === void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num", children: [
  Math.round(Number(v2) * 1e4) / 100,
  "%"
] });
function ReportsView() {
  const { report = "summary" } = useParams();
  const { lang: lang2, t: t2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const month = todayISO().slice(0, 7);
  const today = todayISO();
  const [filters, setFilters] = reactExports.useState({
    from: `${month}-01`,
    to: today,
    asOf: today,
    period: month,
    warehouseId: "",
    categoryId: "",
    keyword: "",
    partnerId: "",
    dimension: "partner",
    kind: "ar",
    target: "5",
    dashboardPeriod: "month",
    alertsOnly: false
  });
  const [data, setData] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [opts, setOpts] = reactExports.useState({ warehouses: [], categories: [], partners: [] });
  reactExports.useEffect(() => {
    void (async () => {
      const safe = (p2) => p2.catch(() => null);
      const [w2, c, ps] = await Promise.all([
        safe(http.get("/warehouses")),
        safe(http.get("/material-categories")),
        safe(http.get("/partners?size=200"))
      ]);
      setOpts({
        warehouses: w2 && "items" in w2 ? w2.items ?? [] : [],
        categories: Array.isArray(c) ? c : [],
        partners: ps && "items" in ps ? ps.items ?? [] : []
      });
    })();
  }, []);
  const def = reactExports.useMemo(() => {
    const defs = {
      summary: {
        title: { zh: "进销存汇总表", en: "Inventory Summary" },
        live: true,
        caliber: zh2 ? "期初 + 收入 − 发出 ＝ 期末 · 成本按移动加权" : "Opening + In − Out = Closing · moving average",
        endpoint: (f2) => `/reports/inventory-summary${qs({ from: f2.from, to: f2.to, warehouseId: f2.warehouseId, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows).filter((r2) => r2.kind !== "group"),
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "spec", title: zh2 ? "规格" : "Spec" },
          { key: "unit", title: zh2 ? "单位" : "Unit" },
          { key: "category", title: zh2 ? "类别" : "Category" },
          { key: "openQty", title: zh2 ? "期初数量" : "Open Qty", num: true },
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amt", num: true, render: (r2) => num(r2.openAmount) },
          { key: "inQty", title: zh2 ? "收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amt", num: true, render: (r2) => num(r2.inAmount) },
          { key: "outQty", title: zh2 ? "发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amt", num: true, render: (r2) => num(r2.outAmount) },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closePrice", title: zh2 ? "期末均价" : "Close Price", num: true, render: (r2) => num(r2.closePrice) },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amt", num: true, render: (r2) => num(r2.closeAmount) }
        ]
      },
      status: {
        title: { zh: "库存状况表", en: "Stock Status" },
        caliber: zh2 ? "低于安全库存为短缺，高于最高库存为超储，零为期库存" : "Below safety = shortage, above max = overstock, zero = out",
        endpoint: (f2) => `/reports/stock-status${qs({ warehouseId: f2.warehouseId, categoryId: f2.categoryId, keyword: f2.keyword, alertsOnly: f2.alertsOnly ? "true" : "" })}`,
        selectRows: (d) => asList(d.rows),
        banner: (d) => {
          const c = d.counts;
          return c ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshBanner, { tone: "b", children: [
            zh2 ? "短缺" : "Shortage",
            " ",
            c.shortage,
            " · ",
            zh2 ? "超储" : "Over",
            " ",
            c.over,
            " · ",
            zh2 ? "零库存" : "Zero",
            " ",
            c.zero
          ] }) : null;
        },
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "warehouseName", title: t2.report.warehouse },
          { key: "available", title: zh2 ? "可用" : "Available", num: true },
          { key: "safety", title: zh2 ? "安全库存" : "Safety", num: true },
          { key: "max", title: zh2 ? "最高" : "Max", num: true },
          { key: "suggest", title: zh2 ? "建议补货" : "Suggest", num: true, render: (r2) => num(r2.suggest) },
          { key: "amount", title: zh2 ? "金额" : "Amount", num: true, render: (r2) => num(r2.amount) },
          { key: "status", title: t2.common.status, render: (r2) => {
            const s = String(r2.status);
            const map = {
              normal: { zh: "正常", en: "Normal", tone: "n" },
              shortage: { zh: "短缺", en: "Shortage", tone: "r" },
              over: { zh: "超储", en: "Overstock", tone: "a" },
              zero: { zh: "零库存", en: "Zero", tone: "g" }
            };
            const m2 = map[s] ?? { zh: s, en: s, tone: "g" };
            return /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: m2.tone, children: zh2 ? m2.zh : m2.en });
          } }
        ]
      },
      aging: {
        title: { zh: "库龄分析表", en: "Stock Aging" },
        caliber: zh2 ? "批次先进先出推算库龄 · 超 90 天列关注" : "FIFO-based aging · >90 days flagged",
        endpoint: (f2) => `/reports/stock-aging${qs({ asOf: f2.asOf, warehouseId: f2.warehouseId, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows),
        banner: (d) => d.staleShare !== null && d.staleShare !== void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshBanner, { tone: "w", children: [
          zh2 ? "呆滞" : "Stale",
          " ",
          String(d.staleAmount),
          " · ",
          Math.round(Number(d.staleShare) * 100),
          "%"
        ] }) : null,
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "warehouseId", title: t2.report.warehouse },
          { key: "batchDate", title: zh2 ? "批次日期" : "Batch date" },
          { key: "qty", title: zh2 ? "结存数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "结存金额" : "Amount", num: true, render: (r2) => num(r2.amount) },
          { key: "ageDays", title: zh2 ? "库龄(天)" : "Age (d)", num: true },
          { key: "bucket", title: zh2 ? "分档" : "Bucket" },
          { key: "suggestion", title: zh2 ? "建议" : "Suggestion" }
        ]
      },
      io: {
        title: { zh: "仓库原材料收发存月报表", en: "Monthly In/Out Balance" },
        caliber: zh2 ? "上期结存 + 本期收入 − 本期发出 ＝ 期末结存" : "Opening + In − Out = Closing",
        endpoint: (f2) => `/reports/in-out-balance${qs({ period: f2.period, warehouseId: f2.warehouseId, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows),
        banner: (d) => {
          const c = d.check;
          return c ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshBanner, { tone: "b", children: [
            zh2 ? "数量平衡" : "Qty",
            " ",
            c.qtyBalanced ? "✓" : "✗",
            " · ",
            zh2 ? "金额平衡" : "Amount",
            " ",
            c.amountBalanced ? "✓" : "✗",
            " ",
            c.expression ? `· ${c.expression}` : ""
          ] }) : null;
        },
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "unit", title: zh2 ? "单位" : "Unit" },
          { key: "openQty", title: zh2 ? "期初数量" : "Open Qty", num: true },
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amt", num: true, render: (r2) => num(r2.openAmount) },
          { key: "inQty", title: zh2 ? "收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amt", num: true, render: (r2) => num(r2.inAmount) },
          { key: "outQty", title: zh2 ? "发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amt", num: true, render: (r2) => num(r2.outAmount) },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amt", num: true, render: (r2) => num(r2.closeAmount) }
        ]
      },
      purchase: {
        title: { zh: "采购分析表", en: "Purchase Analysis" },
        caliber: zh2 ? "按采购入库执行日归集 · 退货单列 · 未结应付" : "By inbound exec date · returns listed · open payable",
        endpoint: (f2) => `/reports/purchase-analysis${qs({ from: f2.from, to: f2.to, partnerId: f2.partnerId })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "partnerName", title: zh2 ? "供应商" : "Supplier" },
          { key: "billCount", title: zh2 ? "单据数" : "Bills", num: true },
          { key: "qty", title: zh2 ? "采购数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "采购金额" : "Amount", num: true },
          { key: "share", title: zh2 ? "占比" : "Share", num: true, render: (r2) => pct(r2.share) },
          { key: "returnAmount", title: zh2 ? "退货金额" : "Returns", num: true },
          { key: "payable", title: zh2 ? "未结应付" : "Open AP", num: true }
        ]
      },
      sales: {
        title: { zh: "销售分析表", en: "Sales Analysis" },
        caliber: zh2 ? "按销售出库执行日归集 · 客户/物料双维度" : "By outbound exec date · partner/material dims",
        endpoint: (f2) => `/reports/sales-analysis${qs({ from: f2.from, to: f2.to, dimension: f2.dimension, partnerId: f2.partnerId })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "name", title: zh2 ? "客户 / 物料" : "Partner / Material" },
          { key: "billCount", title: zh2 ? "单据数" : "Bills", num: true },
          { key: "qty", title: zh2 ? "销售数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "销售额" : "Sales", num: true },
          { key: "cost", title: zh2 ? "成本" : "Cost", num: true },
          { key: "profit", title: zh2 ? "毛利" : "Profit", num: true },
          { key: "marginRate", title: zh2 ? "毛利率" : "Margin", num: true, render: (r2) => pct(r2.marginRate) },
          { key: "receivable", title: zh2 ? "应收未结" : "Open AR", num: true },
          { key: "share", title: zh2 ? "占比" : "Share", num: true, render: (r2) => pct(r2.share) }
        ]
      },
      "ar-ap": {
        title: { zh: "应收应付账龄表", en: "AR/AP Aging" },
        caliber: zh2 ? "未结金额按账龄分档 · 坏账准备 3%/10%" : "Open by age buckets · provision 3%/10%",
        endpoint: (f2) => `/reports/ar-ap-aging${qs({ kind: f2.kind, asOf: f2.asOf, partnerId: f2.partnerId })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "partnerName", title: zh2 ? "往来单位" : "Partner" },
          { key: "notDue", title: zh2 ? "未到期" : "Not due", num: true },
          { key: "b1", title: "31–60", num: true },
          { key: "b2", title: "61–90", num: true },
          { key: "b3", title: ">90", num: true },
          { key: "total", title: zh2 ? "未结合计" : "Total", num: true },
          { key: "provision", title: zh2 ? "坏账准备" : "Provision", num: true },
          { key: "usageRate", title: zh2 ? "额度使用率" : "Usage", num: true, render: (r2) => pct(r2.usageRate) },
          { key: "overLimit", title: zh2 ? "超额" : "Over", render: (r2) => r2.overLimit ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: "r", children: "!" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
        ]
      },
      margin: {
        title: { zh: "毛利分析表", en: "Gross Margin" },
        caliber: zh2 ? "销售额 − 移动加权成本 · 分类分组" : "Sales − moving average cost · grouped",
        endpoint: (f2) => `/reports/gross-margin${qs({ from: f2.from, to: f2.to, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows).filter((r2) => r2.kind !== "group"),
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "category", title: zh2 ? "类别" : "Category" },
          { key: "qty", title: zh2 ? "数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "销售额" : "Sales", num: true },
          { key: "cost", title: zh2 ? "成本" : "Cost", num: true, render: (r2) => num(r2.cost) },
          { key: "profit", title: zh2 ? "毛利" : "Profit", num: true, render: (r2) => num(r2.profit) },
          { key: "marginRate", title: zh2 ? "毛利率" : "Margin", num: true, render: (r2) => pct(r2.marginRate) }
        ]
      },
      turnover: {
        title: { zh: "库存周转表", en: "Inventory Turnover" },
        caliber: zh2 ? "平均库存 × 周转次数 / 天数 / 目标达成" : "Average stock · turns · days · target",
        endpoint: (f2) => `/reports/turnover${qs({ from: f2.from, to: f2.to, target: f2.target })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "name", title: zh2 ? "类别" : "Category" },
          { key: "openAmount", title: zh2 ? "期初金额" : "Opening", num: true },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Closing", num: true },
          { key: "averageAmount", title: zh2 ? "平均库存" : "Average", num: true },
          { key: "cost", title: zh2 ? "销售成本" : "Cost", num: true, render: (r2) => num(r2.cost) },
          { key: "turns", title: zh2 ? "周转次数" : "Turns", num: true, render: (r2) => num(r2.turns) },
          { key: "days", title: zh2 ? "周转天数" : "Days", num: true, render: (r2) => num(r2.days) },
          { key: "achievement", title: zh2 ? "达成" : "Achieve", num: true, render: (r2) => pct(r2.achievement) }
        ]
      },
      "batch-summary": {
        title: { zh: "批次进销存汇总表", en: "Batch Summary" },
        live: true,
        caliber: zh2 ? "按 物料×仓库×批次：期初+收入-发出=期末（含期初批次）" : "Material × warehouse × batch",
        endpoint: (f2) => `/reports/batch-summary${qs({ from: f2.from, to: f2.to, warehouseId: f2.warehouseId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "materialCode", title: zh2 ? "物料编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Material" },
          { key: "spec", title: zh2 ? "规格" : "Spec" },
          { key: "unit", title: zh2 ? "单位" : "Unit" },
          { key: "warehouseName", title: zh2 ? "仓库" : "Warehouse" },
          { key: "batchNo", title: zh2 ? "批次号" : "Batch No." },
          { key: "openQty", title: zh2 ? "期初数量" : "Open Qty", num: true },
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amount", num: true },
          { key: "inQty", title: zh2 ? "收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amount", num: true },
          { key: "outQty", title: zh2 ? "发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amount", num: true },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closePrice", title: zh2 ? "期末均价" : "Close Price", num: true },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amount", num: true }
        ]
      },
      "batch-status": {
        title: { zh: "批次库存状况表", en: "Batch Stock Status" },
        live: true,
        caliber: zh2 ? "批次结存与库龄（Qty>0）" : "Batch balances with aging",
        endpoint: (f2) => `/reports/batch-status${qs({ asOf: f2.asOf, warehouseId: f2.warehouseId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "warehouseName", title: zh2 ? "仓库" : "Warehouse" },
          { key: "materialCode", title: zh2 ? "物料编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Material" },
          { key: "spec", title: zh2 ? "规格" : "Spec" },
          { key: "unit", title: zh2 ? "单位" : "Unit" },
          { key: "batchNo", title: zh2 ? "批次号" : "Batch No." },
          { key: "qty", title: zh2 ? "结存数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "结存金额" : "Amount", num: true },
          { key: "price", title: zh2 ? "批次均价" : "Avg", num: true },
          { key: "inDate", title: zh2 ? "入库日期" : "In Date" },
          { key: "ageDays", title: zh2 ? "库龄(天)" : "Age(days)", num: true }
        ]
      },
      "batch-io": {
        title: { zh: "仓库原材料批次收发存月报表", en: "Batch Monthly In/Out" },
        live: true,
        caliber: zh2 ? "按月 · 物料×仓库×批次 收发存" : "Monthly by material × warehouse × batch",
        endpoint: (f2) => `/reports/batch-io${qs({ period: f2.period, warehouseId: f2.warehouseId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows),
        columns: [
          { key: "materialCode", title: zh2 ? "物料编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Material" },
          { key: "spec", title: zh2 ? "规格" : "Spec" },
          { key: "warehouseName", title: zh2 ? "仓库" : "Warehouse" },
          { key: "batchNo", title: zh2 ? "批次号" : "Batch No." },
          { key: "openQty", title: zh2 ? "期初数量" : "Open Qty", num: true },
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amount", num: true },
          { key: "inQty", title: zh2 ? "本期收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amount", num: true },
          { key: "outQty", title: zh2 ? "本期发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amount", num: true },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amount", num: true }
        ]
      },
      dashboard: {
        title: { zh: "经营看板", en: "Dashboard" },
        live: true,
        caliber: zh2 ? "聚合 R02–R10 关键指标" : "Aggregates R02–R10",
        endpoint: (f2) => `/reports/dashboard${qs({ period: f2.dashboardPeriod })}`,
        selectRows: (d) => asList(d.attention),
        kpis: (d) => {
          const k2 = d.kpis;
          if (!k2) return [];
          return [
            { label: zh2 ? "采购额" : "Purchases", value: String(k2.purchaseAmount) },
            { label: zh2 ? "销售额" : "Sales", value: String(k2.salesAmount) },
            { label: zh2 ? "毛利" : "Gross profit", value: String(k2.grossProfit) },
            { label: zh2 ? "库存金额" : "Inventory", value: String(k2.inventoryAmount) }
          ];
        },
        columns: [
          { key: "title", title: zh2 ? "事项" : "Item" },
          { key: "source", title: zh2 ? "来源" : "Source" },
          { key: "action", title: zh2 ? "建议动作" : "Action" }
        ]
      }
    };
    return defs[report];
  }, [report, zh2, t2]);
  const endpoint = reactExports.useMemo(() => def ? def.endpoint(filters) : "", [def, filters]);
  const load = reactExports.useCallback(async () => {
    if (!def) return;
    setLoading(true);
    setError("");
    try {
      setData(await http.get(endpoint));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "加载失败");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);
  reactExports.useEffect(() => {
    setData(null);
    void load();
  }, [load]);
  if (!def) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "404" });
  let rows = [];
  if (data && def.selectRows) {
    try {
      rows = def.selectRows(data) ?? [];
    } catch {
      rows = [];
    }
  }
  const kpis = data && def.kpis ? def.kpis(data) : [];
  rows.length >= 0 && !!data;
  const exportPath = endpoint.includes("?") ? `${endpoint}&format=xlsx` : `${endpoint}?format=xlsx`;
  const showFilter = (k2) => {
    const map = {
      from: ["summary", "purchase", "sales", "margin", "turnover", "batch-summary"],
      to: ["summary", "purchase", "sales", "margin", "turnover", "batch-summary"],
      asOf: ["aging", "ar-ap", "batch-status"],
      period: ["io", "batch-io"],
      warehouseId: ["summary", "status", "aging", "io", "batch-summary", "batch-status", "batch-io"],
      categoryId: ["summary", "status", "aging", "io", "margin"],
      keyword: ["summary", "status", "aging", "io", "margin", "batch-summary", "batch-status", "batch-io"],
      partnerId: ["purchase", "sales", "ar-ap"],
      dimension: ["sales"],
      kind: ["ar-ap"],
      target: ["turnover"],
      dashboardPeriod: ["dashboard"],
      alertsOnly: ["status"]
    };
    return (map[k2] ?? []).includes(report);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      compact: true,
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        def.title[zh2 ? "zh" : "en"],
        " ",
        def.live ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-tag tb", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
          t2.report.live
        ] }) : null
      ] }),
      sub: `${t2.report.caliber}：${def.caliber}`,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: !data, onClick: () => void http.download(exportPath, `${def.title[zh2 ? "zh" : "en"]}.xlsx`), children: t2.common.export }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: !data, onClick: () => printList(), children: t2.common.print })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          showFilter("from") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t2.report.period,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.from, onChange: (v2) => setFilters((f2) => ({ ...f2, from: v2 })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "~" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.to, onChange: (v2) => setFilters((f2) => ({ ...f2, to: v2 })) })
          ] }) : null,
          showFilter("asOf") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t2.report.asOf,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.asOf, onChange: (v2) => setFilters((f2) => ({ ...f2, asOf: v2 })) })
          ] }) : null,
          showFilter("period") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t2.report.month,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "month", value: filters.period, onChange: (v2) => setFilters((f2) => ({ ...f2, period: v2 })) })
          ] }) : null,
          showFilter("dashboardPeriod") ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSegmentedInline, { value: filters.dashboardPeriod, onChange: (v2) => setFilters((f2) => ({ ...f2, dashboardPeriod: v2 })) }) : null,
          showFilter("kind") ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-f", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.kind, onChange: (v2) => setFilters((f2) => ({ ...f2, kind: v2 })), options: [{ value: "ar", label: zh2 ? "应收" : "AR" }, { value: "ap", label: zh2 ? "应付" : "AP" }] }) }) : null,
          showFilter("dimension") ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-f", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.dimension, onChange: (v2) => setFilters((f2) => ({ ...f2, dimension: v2 })), options: [{ value: "partner", label: zh2 ? "客户" : "Partner" }, { value: "material", label: zh2 ? "物料" : "Material" }] }) }) : null,
          showFilter("alertsOnly") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { fontSize: 14 }, children: [
            zh2 ? "仅看预警" : "Alerts only",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: filters.alertsOnly, onChange: (e) => setFilters((f2) => ({ ...f2, alertsOnly: e.target.checked })) })
          ] }) : null,
          showFilter("warehouseId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t2.report.warehouse,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.warehouseId, width: 130, onChange: (v2) => setFilters((f2) => ({ ...f2, warehouseId: v2 })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.warehouses.map((w2) => ({ value: String(w2.id), label: w2.name }))] })
          ] }) : null,
          showFilter("categoryId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "分类" : "Category",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.categoryId, width: 130, onChange: (v2) => setFilters((f2) => ({ ...f2, categoryId: v2 })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.categories.map((c) => ({ value: String(c.id), label: c.name }))] })
          ] }) : null,
          showFilter("partnerId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "往来单位" : "Partner",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.partnerId, width: 150, onChange: (v2) => setFilters((f2) => ({ ...f2, partnerId: v2 })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.partners.map((x2) => ({ value: String(x2.id), label: x2.name }))] })
          ] }) : null,
          showFilter("keyword") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "关键字" : "Keyword",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.keyword, onChange: (v2) => setFilters((f2) => ({ ...f2, keyword: v2 })), onEnter: () => void load() })
          ] }) : null,
          showFilter("target") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "周转目标" : "Target",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.target, width: 90, onChange: (v2) => setFilters((f2) => ({ ...f2, target: v2 })), onEnter: () => void load() })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t2.common.query })
        ] }),
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        data ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)", marginBottom: 8 }, children: [
          t2.report.cutoff,
          "：",
          fmtDateTime(String(data.cutoff ?? "")) || today
        ] }) : null,
        kpis.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-kpis", children: kpis.map((k2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-kpi", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "num", children: k2.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: k2.label })
        ] }, k2.label)) }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: def.title[zh2 ? "zh" : "en"],
            loading,
            rows,
            rowKey: (r2, i) => String(r2.id ?? i),
            emptyText: t2.report.noData,
            columns: def.columns.map((c) => ({
              key: c.key,
              title: c.title,
              num: c.num,
              render: c.render ? (r2) => c.render(r2) : void 0
            }))
          }
        ),
        report === "dashboard" && data ? /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardExtras, { data }) : null
      ]
    }
  );
}
function DshSegmentedInline({ value, onChange }) {
  const { lang: lang2 } = useI18n();
  const opts = lang2 === "zh-CN" ? [{ value: "month", label: "本月" }, { value: "quarter", label: "本季" }, { value: "year", label: "本年" }] : [{ value: "month", label: "Month" }, { value: "quarter", label: "Quarter" }, { value: "year", label: "Year" }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-seg", children: opts.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: o.value === value ? "on" : "", onClick: () => onChange(o.value), children: o.label }, o.value)) });
}
function DashboardExtras({ data }) {
  const { lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const monthly = asList(data.monthly);
  const max = Math.max(1, ...monthly.map((m2) => Math.max(Number(m2.purchase), Number(m2.sales))));
  const top = asList(data.topCustomers);
  const comp = asList(data.composition);
  const atten = asList(data.attention);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: zh2 ? "月度趋势 Trend" : "Monthly Trend" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-chart", style: { alignItems: "stretch", gap: 14 }, children: monthly.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "i",
          {
            style: { height: `${Math.max(2, Number(m2.purchase) / max * 100)}%`, width: 14, flex: "none", background: "var(--fde-color-text-3)", opacity: 1 },
            title: `${m2.month} ${zh2 ? "采购" : "Pur."} ${m2.purchase}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "i",
          {
            style: { height: `${Math.max(2, Number(m2.sales) / max * 100)}%`, width: 14, flex: "none" },
            title: `${m2.month} ${zh2 ? "销售" : "Sales"} ${m2.sales}`
          }
        )
      ] }, String(m2.month))) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 12, color: "var(--fde-color-text-3)", padding: "4px 12px 8px", display: "flex", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: monthly.map((m2) => String(m2.month).slice(5)).join(" · ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: zh2 ? "灰=采购 · 蓝=销售" : "gray=purchase · blue=sales" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Top 5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "客户" : "Customer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "销售额" : "Sales" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: top.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(c.name) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: String(c.amount) })
        ] }, i)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: zh2 ? "库存构成 Composition" : "Composition" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "类别" : "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "库存金额" : "Amount" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          comp.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(c.name) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: String(c.amount) })
          ] }, i)),
          comp.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 2, style: { color: "var(--fde-color-text-3)" }, children: zh2 ? "暂无数据" : "—" }) }) : null
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: zh2 ? "重点事项 Attention" : "Attention" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "事项" : "Item" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "当前" : "Current" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "阈值" : "Threshold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "建议" : "Action" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          atten.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(a.title) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(a.current) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(a.threshold) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(a.action) })
          ] }, i)),
          atten.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, style: { color: "var(--fde-color-text-3)" }, children: zh2 ? "无重点事项" : "All good" }) }) : null
        ] })
      ] })
    ] })
  ] });
}
function GrpIcon({ kind }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className: "ic",
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      children: [
        kind === "base" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "8", cy: "3.8", rx: "5.2", ry: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.8 3.8v8.4c0 1.1 2.3 2 5.2 2s5.2-.9 5.2-2V3.8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.8 8c0 1.1 2.3 2 5.2 2s5.2-.9 5.2-2" })
        ] }),
        kind === "biz" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.2 1.8h5l3.6 3.6v8.8H4.2z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.2 1.8v3.6h3.6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.2 8.4h4.2M6.2 11h2.8" })
        ] }),
        kind === "reports" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 13.5h11" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.8 13.5V8.2M8 13.5V4.5M11.2 13.5V6.5" })
        ] }),
        kind === "system" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 4.6h11M2.5 8h11M2.5 11.4h11" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "4.6", r: "1.6", fill: "var(--fde-color-surface)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "10.2", cy: "8", r: "1.6", fill: "var(--fde-color-surface)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "5.4", cy: "11.4", r: "1.6", fill: "var(--fde-color-surface)" })
        ] })
      ]
    }
  );
}
const NAV_OPEN_KEY = "jxc.nav.open";
function loadOpenGroups() {
  try {
    return JSON.parse(localStorage.getItem(NAV_OPEN_KEY) ?? "{}");
  } catch {
    return {};
  }
}
function navItems(t2) {
  return [
    { group: null, label: t2.nav.ai, path: "/ai", key: "aib" },
    { group: t2.nav.base, label: t2.nav.materials, path: "/master/materials", key: "materials" },
    { group: t2.nav.base, label: t2.nav.partners, path: "/master/partners", key: "partners" },
    { group: t2.nav.base, label: t2.nav.warehouses, path: "/master/warehouses", key: "warehouses" },
    { group: t2.nav.base, label: t2.nav.accounts, path: "/master/accounts", key: "accounts" },
    { group: t2.nav.base, label: t2.nav.uoms, path: "/master/uoms", key: "uoms" },
    { group: t2.nav.base, label: t2.nav.dicts, path: "/master/dicts", key: "dicts" },
    { group: t2.nav.base, label: t2.nav.batchRule, path: "/master/batchrule", key: "batchrule" },
    { group: t2.nav.base, label: t2.nav.handlers, path: "/master/handlers", key: "handlers" },
    { group: t2.nav.base, label: t2.nav.opening, path: "/master/opening", key: "opening" },
    { group: t2.nav.biz, label: t2.nav.bills, path: "/bills", key: "bills" },
    { group: t2.nav.biz, label: t2.nav.po, path: "/bills?type=9", key: "po" },
    { group: t2.nav.biz, label: t2.nav.pi, path: "/bills?type=1", key: "pi" },
    { group: t2.nav.biz, label: t2.nav.pr, path: "/bills?type=5", key: "pr" },
    { group: t2.nav.biz, label: t2.nav.so, path: "/bills?type=2", key: "so" },
    { group: t2.nav.biz, label: t2.nav.sr, path: "/bills?type=6", key: "sr" },
    { group: t2.nav.biz, label: t2.nav.transfer, path: "/bills?type=3", key: "transfer" },
    { group: t2.nav.biz, label: t2.nav.stocktake, path: "/bills?type=4", key: "stocktake" },
    { group: t2.nav.biz, label: t2.nav.finance, path: "/bills/finance", key: "finance" },
    { group: t2.nav.biz, label: t2.nav.stock, path: "/stock", key: "stock" },
    { group: t2.nav.reports, label: t2.report.r11, path: "/reports/dashboard", key: "r11" },
    { group: t2.nav.reports, label: t2.report.r02, path: "/reports/summary", key: "r02" },
    { group: t2.nav.reports, label: t2.report.r05, path: "/reports/io", key: "r05" },
    { group: t2.nav.reports, label: t2.report.r12, path: "/reports/batch-summary", key: "r12" },
    { group: t2.nav.reports, label: t2.report.r14, path: "/reports/batch-io", key: "r14" },
    { group: t2.nav.reports, label: t2.report.r13, path: "/reports/batch-status", key: "r13" },
    { group: t2.nav.reports, label: t2.report.r06, path: "/reports/purchase", key: "r06" },
    { group: t2.nav.reports, label: t2.report.r07, path: "/reports/sales", key: "r07" },
    { group: t2.nav.reports, label: t2.report.r09, path: "/reports/margin", key: "r09" },
    { group: t2.nav.reports, label: t2.report.r08, path: "/reports/ar-ap", key: "r08" },
    { group: t2.nav.reports, label: t2.report.r10, path: "/reports/turnover", key: "r10" },
    { group: t2.nav.reports, label: t2.report.r03, path: "/reports/status", key: "r03" },
    { group: t2.nav.reports, label: t2.report.r04, path: "/reports/aging", key: "r04" },
    { group: t2.nav.system, label: t2.nav.settings, path: "/system/settings", key: "settings" },
    { group: t2.nav.system, label: t2.nav.periods, path: "/system/periods", key: "periods" },
    { group: t2.nav.system, label: t2.nav.audit, path: "/system/audit", key: "audit" }
  ];
}
function isActive(pathname, search, itemPath) {
  const [base, query] = itemPath.split("?");
  if (pathname !== base) return false;
  const wanted = new URLSearchParams(query ?? "").get("type");
  const current = new URLSearchParams(search).get("type");
  if (wanted) return current === wanted;
  return !current;
}
function AiRailIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "2", width: "5", height: "5", rx: "1.2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9", y: "2", width: "5", height: "5", rx: "1.2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "9", width: "5", height: "5", rx: "1.2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.5 9.5v5M9 12h5", strokeLinecap: "round" })
  ] });
}
const MENU_OPEN_KEY = "jxc.menu.open";
function Shell({ children }) {
  const { lock, saveSettings, settings } = useSession();
  const { lang: lang2, setLang: setLang2, t: t2 } = useI18n();
  const location = useLocation();
  const items = navItems(t2);
  const groups = [];
  for (const it of items) if (!groups.includes(it.group)) groups.push(it.group);
  const current = items.filter((x2) => x2.path !== "/").find((x2) => isActive(location.pathname, location.search, x2.path)) ?? items[0];
  const grpKind = {
    [t2.nav.base]: "base",
    [t2.nav.biz]: "biz",
    [t2.nav.reports]: "reports",
    [t2.nav.system]: "system"
  };
  const [open, setOpen] = reactExports.useState(loadOpenGroups);
  const [menuOpen, setMenuOpen] = reactExports.useState(() => {
    try {
      return localStorage.getItem(MENU_OPEN_KEY) === "1";
    } catch {
      return false;
    }
  });
  const toggleMenu = () => setMenuOpen((o) => {
    try {
      localStorage.setItem(MENU_OPEN_KEY, o ? "0" : "1");
    } catch {
    }
    return !o;
  });
  reactExports.useEffect(() => {
    try {
      localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(open));
    } catch {
    }
  }, [open]);
  reactExports.useEffect(() => {
    const g = current.group;
    if (!g) return;
    setOpen((prev) => prev[g] ? prev : { ...prev, [g]: true });
  }, [current.group]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shell", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "rail", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "rail-logo", title: menuOpen ? lang2 === "zh-CN" ? "收起菜单" : "Collapse menu" : lang2 === "zh-CN" ? "展开菜单" : "Expand menu", onClick: toggleMenu, children: "M10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/ai",
          className: "rail-item" + (current.key === "aib" ? " on" : ""),
          title: t2.nav.ai,
          onClick: () => {
            try {
              window.dispatchEvent(new CustomEvent("m10.ai.reset"));
            } catch {
            }
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(AiRailIcon, {})
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/master/materials", className: "rail-item" + (location.pathname.startsWith("/master") ? " on" : ""), title: t2.nav.base, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "base" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bills", className: "rail-item" + (location.pathname.startsWith("/bills") || location.pathname.startsWith("/stock") ? " on" : ""), title: t2.nav.biz, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "biz" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reports/dashboard", className: "rail-item" + (location.pathname.startsWith("/reports") ? " on" : ""), title: t2.nav.reports, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "reports" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/system/settings", className: "rail-item" + (location.pathname.startsWith("/system") ? " on" : ""), title: t2.nav.system, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "system" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 } })
    ] }),
    menuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "side", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brand", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mark", children: "M10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "M10 ERP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: lang2 === "zh-CN" ? "进销存" : "Inventory" })
        ] })
      ] }),
      groups.map((g) => {
        const inGroup = items.filter((x2) => x2.group === g);
        if (g === null) return inGroup.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: it.path,
            className: isActive(location.pathname, location.search, it.path) ? "on" : "",
            onClick: it.key === "aib" ? () => {
              try {
                window.dispatchEvent(new CustomEvent("m10.ai.reset"));
              } catch {
              }
            } : void 0,
            children: it.label
          },
          it.key
        ));
        const expanded = !!open[g];
        const activeHere = inGroup.some((it) => isActive(location.pathname, location.search, it.path));
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "navgrp" + (expanded ? " on" : ""), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "grp" + (activeHere && !expanded ? " hit" : ""),
              "aria-expanded": expanded,
              onClick: () => setOpen((prev) => ({ ...prev, [g]: !prev[g] })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: grpKind[g] ?? "base" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", children: g }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cnt", children: inGroup.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", width: "10", height: "10", viewBox: "0 0 10 10", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 1.5 6.5 5 3 8.5", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) })
              ]
            }
          ),
          expanded ? inGroup.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: it.path, className: isActive(location.pathname, location.search, it.path) ? "on" : "", children: it.label }, it.key)) : null
        ] }, g);
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side-foot", children: [
        settings.displayTimeZone || systemTzId(),
        " · ",
        tzOffsetLabel()
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "main", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: current.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", style: { border: 0 }, onClick: () => setLang2(lang2 === "zh-CN" ? "en-US" : "zh-CN"), children: lang2 === "zh-CN" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            "中 | ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "EN" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "中" }),
            " | EN"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => {
            void saveSettings({});
            lock();
          }, children: t2.common.lock }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/system/settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", children: t2.common.settings }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "content", children })
    ] })
  ] });
}
function AppRoutes() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Routes, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/ai", replace: true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/ai", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AiBoard, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/bills", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Bills, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/bills/finance", element: /* @__PURE__ */ jsxRuntimeExports.jsx(FinanceBills, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/stock", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Stock, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/materials", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "materials" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/partners", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "partners" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/warehouses", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "warehouses" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/accounts", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "accounts" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/uoms", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "uoms" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/dicts", element: /* @__PURE__ */ jsxRuntimeExports.jsx(DictsView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/batchrule", element: /* @__PURE__ */ jsxRuntimeExports.jsx(BatchRuleView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/handlers", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MasterPage, { kind: "handlers" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/master/opening", element: /* @__PURE__ */ jsxRuntimeExports.jsx(OpeningWizard, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/reports/:report", element: /* @__PURE__ */ jsxRuntimeExports.jsx(ReportsView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/system/settings", element: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/system/periods", element: /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodsView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/system/audit", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AuditView, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "404" }) })
  ] });
}
class Boundary extends React.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { msg: null });
  }
  static getDerivedStateFromError(e) {
    return { msg: e instanceof Error ? e.stack || e.message : String(e) };
  }
  render() {
    const msg = this.state.msg;
    return msg ? /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { id: "boundary-err", style: { padding: 16, fontSize: 13, whiteSpace: "pre-wrap" }, children: msg.slice(0, 600) }) : this.props.children;
  }
}
function App() {
  const { status } = useSession();
  useDisplayTimeZone();
  if (status === "boot") return null;
  if (status === "locked") return /* @__PURE__ */ jsxRuntimeExports.jsx(LockScreen, {});
  const Router2 = globalThis.__DSH_PLUGIN__ ? HashRouter : BrowserRouter;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Router2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Boundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppRoutes, {}) }) }) });
}
const PANEL_ID = "dsh-plugin-m10-erp";
const NS = "dsh-plugin-m10-erp";
function Root() {
  return React.createElement(
    "div",
    { className: "fde-root", style: { height: "100%", width: "100%", overflow: "auto" } },
    React.createElement(SessionProvider, null, React.createElement(App))
  );
}
function M10Logo(size) {
  return React.createElement("div", {
    key: "logo",
    style: {
      width: size,
      height: size,
      borderRadius: 6,
      background: "#0f1115",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.32,
      fontWeight: 700,
      letterSpacing: "0.02em",
      flexShrink: 0,
      userSelect: "none"
    }
  }, "M10");
}
function BrandEntry() {
  return React.createElement("div", {
    style: { display: "flex", alignItems: "center", gap: 10, padding: "2px 0", width: "100%" }
  }, [
    M10Logo(16),
    React.createElement("span", {
      style: { fontSize: 14, fontWeight: 600, color: "rgba(23,26,29,.94)", whiteSpace: "nowrap" }
    }, "M10 ERP")
  ]);
}
const inject = ["slots", "locale"];
async function apply(ctx) {
  var _a, _b, _c, _d;
  globalThis.__DSH_API_BASE__ = "/api/m10-erp";
  try {
    (_b = (_a = ctx == null ? void 0 : ctx.slots) == null ? void 0 : _a.inject) == null ? void 0 : _b.call(_a, "main", () => {
      ctx.slots.register(
        { name: "main", key: NS, locale: NS },
        () => React.createElement(
          "div",
          { style: { height: "100%", width: "100%", display: "flex" } },
          React.createElement(Root)
        )
      );
      return () => {
      };
    });
  } catch (e) {
    console.error("dsh-erp: inject main failed", e);
  }
  try {
    (_d = (_c = ctx == null ? void 0 : ctx.slots) == null ? void 0 : _c.inject) == null ? void 0 : _d.call(_c, "sidebar.panellist", () => {
      ctx.slots.register({
        name: "sidebar.panellist",
        id: NS,
        order: 20,
        label: () => "",
        locale: NS
      }, () => React.createElement(BrandEntry));
      return () => {
      };
    });
  } catch (e) {
    console.error("dsh-erp: inject sidebar failed", e);
  }
}
exports.NS = NS;
exports.PANEL_ID = PANEL_ID;
exports.apply = apply;
exports.inject = inject;

      })(module, module.exports, require)
      return module.exports
    }
  })
})()
