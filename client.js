/*! dsh-plugin-m10-erp client v0.1.10 - React runtime provided by host */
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
const React = require("react");
require("react-dom");
function _interopNamespaceDefault(e) {
  const n2 = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
  if (e) {
    for (const k2 in e) {
      if (k2 !== "default") {
        const d = Object.getOwnPropertyDescriptor(e, k2);
        Object.defineProperty(n2, k2, d.get ? d : {
          enumerable: true,
          get: () => e[k2]
        });
      }
    }
  }
  n2.default = e;
  return Object.freeze(n2);
}
const React__namespace = /* @__PURE__ */ _interopNamespaceDefault(React);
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
var f = React, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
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
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n2[r] = t[r]);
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
    return value.split("/").map((v) => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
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
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n2[r] = t[r]);
    }
    return n2;
  }, _extends$1.apply(null, arguments);
}
const DataRouterContext = /* @__PURE__ */ React__namespace.createContext(null);
const DataRouterStateContext = /* @__PURE__ */ React__namespace.createContext(null);
const NavigationContext = /* @__PURE__ */ React__namespace.createContext(null);
const LocationContext = /* @__PURE__ */ React__namespace.createContext(null);
const RouteContext = /* @__PURE__ */ React__namespace.createContext({
  outlet: null,
  matches: [],
  isDataRoute: false
});
const RouteErrorContext = /* @__PURE__ */ React__namespace.createContext(null);
function useHref(to, _temp) {
  let {
    relative
  } = _temp === void 0 ? {} : _temp;
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    basename,
    navigator
  } = React__namespace.useContext(NavigationContext);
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
  return navigator.createHref({
    pathname: joinedPathname,
    search,
    hash
  });
}
function useInRouterContext() {
  return React__namespace.useContext(LocationContext) != null;
}
function useLocation() {
  !useInRouterContext() ? invariant(false) : void 0;
  return React__namespace.useContext(LocationContext).location;
}
function useIsomorphicLayoutEffect(cb) {
  let isStatic = React__namespace.useContext(NavigationContext).static;
  if (!isStatic) {
    React__namespace.useLayoutEffect(cb);
  }
}
function useNavigate() {
  let {
    isDataRoute
  } = React__namespace.useContext(RouteContext);
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext() ? invariant(false) : void 0;
  let dataRouterContext = React__namespace.useContext(DataRouterContext);
  let {
    basename,
    future,
    navigator
  } = React__namespace.useContext(NavigationContext);
  let {
    matches
  } = React__namespace.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  let activeRef = React__namespace.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = React__namespace.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    if (!activeRef.current) return;
    if (typeof to === "number") {
      navigator.go(to);
      return;
    }
    let path = resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");
    if (dataRouterContext == null && basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    (!!options.replace ? navigator.replace : navigator.push)(path, options.state, options);
  }, [basename, navigator, routePathnamesJson, locationPathname, dataRouterContext]);
  return navigate;
}
function useParams() {
  let {
    matches
  } = React__namespace.useContext(RouteContext);
  let routeMatch = matches[matches.length - 1];
  return routeMatch ? routeMatch.params : {};
}
function useResolvedPath(to, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    future
  } = React__namespace.useContext(NavigationContext);
  let {
    matches
  } = React__namespace.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  return React__namespace.useMemo(() => resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"), [to, routePathnamesJson, locationPathname, relative]);
}
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    navigator
  } = React__namespace.useContext(NavigationContext);
  let {
    matches: parentMatches
  } = React__namespace.useContext(RouteContext);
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
      navigator.encodeLocation ? navigator.encodeLocation(match.pathname).pathname : match.pathname
    ]),
    pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
      parentPathnameBase,
      // Re-encode pathnames that were decoded inside matchRoutes
      navigator.encodeLocation ? navigator.encodeLocation(match.pathnameBase).pathname : match.pathnameBase
    ])
  })), parentMatches, dataRouterState, future);
  if (locationArg && renderedMatches) {
    return /* @__PURE__ */ React__namespace.createElement(LocationContext.Provider, {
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
  return /* @__PURE__ */ React__namespace.createElement(React__namespace.Fragment, null, /* @__PURE__ */ React__namespace.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React__namespace.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, message), stack ? /* @__PURE__ */ React__namespace.createElement("pre", {
    style: preStyles
  }, stack) : null, devInfo);
}
const defaultErrorElement = /* @__PURE__ */ React__namespace.createElement(DefaultErrorComponent, null);
class RenderErrorBoundary extends React__namespace.Component {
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
    return this.state.error !== void 0 ? /* @__PURE__ */ React__namespace.createElement(RouteContext.Provider, {
      value: this.props.routeContext
    }, /* @__PURE__ */ React__namespace.createElement(RouteErrorContext.Provider, {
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
  let dataRouterContext = React__namespace.useContext(DataRouterContext);
  if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /* @__PURE__ */ React__namespace.createElement(RouteContext.Provider, {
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
        children = /* @__PURE__ */ React__namespace.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /* @__PURE__ */ React__namespace.createElement(RenderedRoute, {
        match,
        routeContext: {
          outlet,
          matches: matches2,
          isDataRoute: dataRouterState != null
        },
        children
      });
    };
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React__namespace.createElement(RenderErrorBoundary, {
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
  let ctx = React__namespace.useContext(DataRouterContext);
  !ctx ? invariant(false) : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  let state = React__namespace.useContext(DataRouterStateContext);
  !state ? invariant(false) : void 0;
  return state;
}
function useRouteContext(hookName) {
  let route = React__namespace.useContext(RouteContext);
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
  let error = React__namespace.useContext(RouteErrorContext);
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
  let id = useCurrentRouteId(DataRouterStateHook$1.UseNavigateStable);
  let activeRef = React__namespace.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = React__namespace.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    if (!activeRef.current) return;
    if (typeof to === "number") {
      router.navigate(to);
    } else {
      router.navigate(to, _extends$1({
        fromRouteId: id
      }, options));
    }
  }, [router, id]);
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
  } = React__namespace.useContext(NavigationContext);
  let {
    matches
  } = React__namespace.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let navigate = useNavigate();
  let path = resolveTo(to, getResolveToMatches(matches, future.v7_relativeSplatPath), locationPathname, relative === "path");
  let jsonPath = JSON.stringify(path);
  React__namespace.useEffect(() => navigate(JSON.parse(jsonPath), {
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
    navigator,
    static: staticProp = false,
    future
  } = _ref5;
  !!useInRouterContext() ? invariant(false) : void 0;
  let basename = basenameProp.replace(/^\/*/, "/");
  let navigationContext = React__namespace.useMemo(() => ({
    basename,
    navigator,
    static: staticProp,
    future: _extends$1({
      v7_relativeSplatPath: false
    }, future)
  }), [basename, future, navigator, staticProp]);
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
  let locationContext = React__namespace.useMemo(() => {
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
  return /* @__PURE__ */ React__namespace.createElement(NavigationContext.Provider, {
    value: navigationContext
  }, /* @__PURE__ */ React__namespace.createElement(LocationContext.Provider, {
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
  React__namespace.Children.forEach(children, (element, index) => {
    if (!/* @__PURE__ */ React__namespace.isValidElement(element)) {
      return;
    }
    let treePath = [...parentPath, index];
    if (element.type === React__namespace.Fragment) {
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
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n2[r] = t[r]);
    }
    return n2;
  }, _extends.apply(null, arguments);
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n2 in r) if ({}.hasOwnProperty.call(r, n2)) {
    if (-1 !== e.indexOf(n2)) continue;
    t[n2] = r[n2];
  }
  return t;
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
    return memo.concat(Array.isArray(value) ? value.map((v) => [key, v]) : [[key, value]]);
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
const startTransitionImpl = React__namespace[START_TRANSITION];
function BrowserRouter(_ref4) {
  let {
    basename,
    children,
    future,
    window: window2
  } = _ref4;
  let historyRef = React__namespace.useRef();
  if (historyRef.current == null) {
    historyRef.current = createBrowserHistory({
      window: window2,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = React__namespace.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = React__namespace.useCallback((newState) => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  React__namespace.useLayoutEffect(() => history.listen(setState), [history, setState]);
  React__namespace.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ React__namespace.createElement(Router, {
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
  let historyRef = React__namespace.useRef();
  if (historyRef.current == null) {
    historyRef.current = createHashHistory({
      window: window2,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = React__namespace.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = React__namespace.useCallback((newState) => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  React__namespace.useLayoutEffect(() => history.listen(setState), [history, setState]);
  React__namespace.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ React__namespace.createElement(Router, {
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
const Link = /* @__PURE__ */ React__namespace.forwardRef(function LinkWithRef(_ref7, ref) {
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
  } = React__namespace.useContext(NavigationContext);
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
    /* @__PURE__ */ React__namespace.createElement("a", _extends({}, rest, {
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
  return React__namespace.useCallback((event) => {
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
  let defaultSearchParamsRef = React__namespace.useRef(createSearchParams(defaultInit));
  let hasSetSearchParamsRef = React__namespace.useRef(false);
  let location = useLocation();
  let searchParams = React__namespace.useMemo(() => (
    // Only merge in the defaults if we haven't yet called setSearchParams.
    // Once we call that we want those to take precedence, otherwise you can't
    // remove a param with setSearchParams({}) if it has an initial value
    getSearchParamsForLocation(location.search, hasSetSearchParamsRef.current ? null : defaultSearchParamsRef.current)
  ), [location.search]);
  let navigate = useNavigate();
  let setSearchParams = React__namespace.useCallback((nextInit, navigateOptions) => {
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
function setToken(t) {
  token = t;
  if (t) localStorage.setItem("jxc.token", t);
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
    const ok = await silentUnlock();
    if (ok) return send(method, path, body, false);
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
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(baseOf() + path, { method: "POST", headers, body: fd, credentials: "include" });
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
  for (const [k2, v] of Object.entries(params)) {
    if (v !== null && v !== void 0 && v !== "") s.set(k2, String(v));
  }
  const text = s.toString();
  return text ? `?${text}` : "";
}
function asList(x) {
  if (Array.isArray(x)) return x;
  if (x && Array.isArray(x.items)) return x.items;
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
const Ctx$1 = React.createContext({ lang: "zh-CN", setLang: () => {
}, t: zh });
function I18nProvider({ lang: lang2, setLang: setLang2, children }) {
  const value = React.useMemo(() => ({ lang: lang2, setLang: setLang2, t: packs[lang2] }), [lang2, setLang2]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx$1.Provider, { value, children });
}
function useI18n() {
  return React.useContext(Ctx$1);
}
function useSetLang() {
  return React.useContext(Ctx$1).setLang;
}
function useLang() {
  return React.useContext(Ctx$1).lang;
}
let displayTimeZone = null;
let fmtLang = "zh-CN";
let version = 0;
const listeners = /* @__PURE__ */ new Set();
function emit() {
  version++;
  for (const l2 of Array.from(listeners)) l2();
}
function subscribe(cb) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
function systemTzId() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}
function setDisplayTimeZone(id) {
  if (id === displayTimeZone) return;
  displayTimeZone = id;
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
  React.useSyncExternalStore(subscribe, () => displayTzId() + "|" + fmtLang + "|" + version);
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
    const g = (t) => {
      var _a;
      return Number(((_a = p2.find((x) => x.type === t)) == null ? void 0 : _a.value) ?? "0");
    };
    return { y: g("year"), mo: g("month"), d: g("day"), h: g("hour"), mi: g("minute"), s: g("second") };
  } catch {
    return { y: at.getUTCFullYear(), mo: at.getUTCMonth() + 1, d: at.getUTCDate(), h: at.getUTCHours(), mi: at.getUTCMinutes(), s: at.getUTCSeconds() };
  }
}
function tzOffsetMinutes(tz = displayTzId(), at = /* @__PURE__ */ new Date()) {
  const z = zoneParts(at, tz);
  const asUtc = Date.UTC(z.y, z.mo - 1, z.d, z.h, z.mi, z.s);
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
  const z = zoneParts(d, tz);
  const pad = (n2) => String(n2).padStart(2, "0");
  const base = `${z.y}-${pad(z.mo)}-${pad(z.d)} ${pad(z.h)}:${pad(z.mi)}`;
  return withTz ? `${base} ${tzOffsetLabel(tz)}` : base;
}
function todayISO(at = /* @__PURE__ */ new Date()) {
  const z = zoneParts(at, displayTzId());
  return `${z.y}-${String(z.mo).padStart(2, "0")}-${String(z.d).padStart(2, "0")}`;
}
function currentPeriod(at = /* @__PURE__ */ new Date()) {
  return todayISO(at).slice(0, 7).replace("-", "");
}
const Ctx = React.createContext({ status: "boot", settings: { language: "zh-CN", displayTimeZone: "", autoLockMinutes: 15, onboarded: true }, unlock: async () => false, lock: () => {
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
  const [status, setStatus] = React.useState("boot");
  const [settings, setSettings] = React.useState({ language: "zh-CN", displayTimeZone: "", autoLockMinutes: 15, onboarded: true });
  React.useEffect(() => {
    onAuthExpired(() => setStatus("locked"));
    void (async () => {
      const ok = await silentUnlock();
      if (!ok) {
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
  const value = React.useMemo(() => ({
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
  return React.useContext(Ctx);
}
function LockScreen() {
  const { unlock, settings } = useSession();
  const { t, lang: lang2 } = useI18n();
  const [passcode, setPasscode] = React.useState("");
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [now, setNow] = React.useState(/* @__PURE__ */ new Date());
  React.useEffect(() => {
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
    const ok = await unlock(passcode);
    setBusy(false);
    if (ok) rememberPasscode(passcode || null);
    else setError(t.lock.wrong);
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
          placeholder: t.lock.placeholder,
          onChange: (e) => setPasscode(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") void submit();
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn pri", disabled: busy, onClick: () => void submit(), children: t.lock.unlock })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "err", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "#6b7280", marginTop: 14 }, children: t.lock.data })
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
  const [drag, setDrag] = React.useState({ x: 0, y: 0 });
  React.useRef(null);
  React.useEffect(() => {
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
  const { t, lang: lang2 } = useI18n();
  const [kpis, setKpis] = React.useState(null);
  const [bills, setBills] = React.useState([]);
  const [moves, setMoves] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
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
      { label: t.workbench.totalBills, value: (kpis == null ? void 0 : kpis.total) ?? "—" },
      { label: t.workbench.pendingApprove, value: (kpis == null ? void 0 : kpis.s1) ?? "—", tone: "amber" },
      { label: t.workbench.pendingExec, value: (kpis == null ? void 0 : kpis.s2) ?? "—", tone: "blue" },
      { label: t.workbench.stocked, value: (kpis == null ? void 0 : kpis.sku) ?? "—" }
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshCard, { title: t.workbench.recent, extra: lang2 === "zh-CN" ? "全部单据 ›" : "All bills ›", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "单号" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.bill.type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.bill.state }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: t.bill.amount })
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
          !loading && bills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, style: { textAlign: "center", color: "var(--fde-color-text-3)" }, children: t.workbench.emptyBills }) }) : null
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshCard, { title: t.workbench.moves, extra: lang2 === "zh-CN" ? "查看库存 ›" : "Stock ›", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.stock.time }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "单号" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "数量" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: t.stock.unitCost })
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
          !loading && moves.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, style: { textAlign: "center", color: "var(--fde-color-text-3)" }, children: t.workbench.emptyMoves }) }) : null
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const nav = useNavigate();
  const [q2, setQ] = React.useState("");
  const [thread, setThread] = React.useState([]);
  const [hist, setHist] = React.useState(loadHist);
  const [histDlg, setHistDlg] = React.useState(false);
  const [histQ, setHistQ] = React.useState("");
  const [cfgDlg, setCfgDlg] = React.useState(false);
  const [cfgTab, setCfgTab] = React.useState("ext");
  const [cfg, setCfg] = React.useState({ baseUrl: "https://api.deepseek.com/v1", model: "", apiKey: "", dshModel: "", dshBase: "http://127.0.0.1:8000/v1", hasKey: false });
  const [testing, setTesting] = React.useState(false);
  const [testMsg, setTestMsg] = React.useState(null);
  const [saveMsg, setSaveMsg] = React.useState("");
  const [sysDlg, setSysDlg] = React.useState(false);
  const [sysTab, setSysTab] = React.useState("mem");
  const [memItems, setMemItems] = React.useState([]);
  const [kbItems, setKbItems] = React.useState([]);
  const [sysMsg, setSysMsg] = React.useState("");
  const [aiErr, setAiErr] = React.useState("");
  const inputRef = React.useRef(null);
  const followRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greet = hour < 5 ? "凌晨好" : hour < 9 ? "早上好" : hour < 12 ? "上午好" : hour < 14 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
  const matches = React.useMemo(() => {
    const s = q2.trim().toLowerCase();
    if (!s) return [];
    return CMDS.filter((c) => c.label.toLowerCase().includes(s) || c.en.toLowerCase().includes(s) || c.keywords.some((k2) => {
      const kk = k2.toLowerCase();
      return kk.includes(s) || s.includes(kk);
    })).slice(0, 6);
  }, [q2]);
  const filtered = React.useMemo(() => {
    const s = histQ.trim().toLowerCase();
    if (!s) return hist;
    return hist.filter((h) => h.q.toLowerCase().includes(s) || h.label.toLowerCase().includes(s));
  }, [hist, histQ]);
  const dshOpts = React.useMemo(() => {
    const o = [
      { value: "", label: zh2 ? "自动（宿主默认模型）" : "Auto (host default)" },
      { value: "glm-5.3-flash", label: "glm-5.3-flash" }
    ];
    const s = cfg.dshModel.trim();
    if (s && !o.some((x) => x.value === s)) o.push({ value: s, label: s });
    return o;
  }, [cfg.dshModel, zh2]);
  React.useEffect(() => {
    var _a;
    if (thread.length === 0) (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, [thread.length]);
  React.useEffect(() => {
    const reset = () => {
      setThread([]);
      setQ("");
      setAiErr("");
    };
    window.addEventListener("m10.ai.reset", reset);
    return () => window.removeEventListener("m10.ai.reset", reset);
  }, []);
  React.useEffect(() => {
    const el = contentRef.current ?? document.querySelector(".content");
    if (el) el.scrollTop = el.scrollHeight;
  }, [thread]);
  function runMatch(m2, raw) {
    const list = [{ q: raw, label: m2.label, path: m2.path, at: Date.now() }, ...loadHist().filter((x) => x.q !== raw)];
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
      const r = await http.post("/ai/query", { q: question });
      setThread((prev) => prev.map((x) => x.q === question && x.status === "running" ? { ...x, status: "done", sql: r.sql, columns: r.columns, rows: r.rows, rowCount: r.rowCount, ms: r.ms, model: r.model, memAdded: r.memAdded, kbAdded: r.kbAdded } : x));
      const list = [{ q: question, label: "AI 查询", path: "/ai", at: Date.now(), kind: "ai", aiq: question }, ...loadHist().filter((x) => x.q !== question)];
      saveHist(list);
      setHist(list.slice(0, 50));
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : "AI 查询失败";
      setThread((prev) => prev.map((x) => x.q === question && x.status === "running" ? { ...x, status: "error", error: msg } : x));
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
      const r = await http.post(
        "/system/ai-config/test",
        { provider: cfgTab, baseUrl: cfg.baseUrl, model: cfg.model, apiKey: cfg.apiKey, dshModel: cfg.dshModel, dshBase: cfg.dshBase }
      );
      setTestMsg({ ok: !!r.ok, text: r.ok ? zh2 ? `连接成功${r.ms ? " · " + r.ms + "ms" : ""}${r.note ? " · " + r.note : ""}` : "OK" : zh2 ? "连接失败：" + (r.error ?? "") : "Fail: " + (r.error ?? "") });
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
  function exportHtml(x) {
    const rows = x.rows ?? [];
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const html = [
      '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>AI 查询报告 · ' + esc(x.q).slice(0, 40) + "</title>",
      '<style>body{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;margin:24px;color:#171a1d;background:#f2f3f5}',
      ".card{background:#fff;border:1px solid #e4e7eb;border-radius:12px;padding:18px;margin-bottom:14px}",
      "h1{font-size:20px;margin:0 0 6px}h3{font-size:15px;margin:0 0 8px}",
      ".meta{color:#8a919c;font-size:12.5px;margin-bottom:10px}",
      "pre{background:#0f1115;color:#dde6f5;border-radius:8px;padding:10px;font-size:12.5px;overflow:auto;white-space:pre-wrap}",
      "table{border-collapse:collapse;width:100%;font-size:13px;background:#fff}",
      "th,td{border:1px solid #e4e7eb;padding:6px 9px;text-align:left}th{background:#f7f8fa}",
      "tr:nth-child(even) td{background:#fafbfc}</style></head><body>",
      "<h1>AI 查询报告</h1>",
      '<div class="card"><h3>问题</h3><div>' + esc(x.q) + "</div>",
      '<div class="meta">生成时间：' + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN") + " · 模型：" + esc(x.model ?? "") + " · 耗时：" + (x.ms ?? 0) + "ms · 结果：" + (x.rowCount ?? 0) + " 行</div></div>",
      '<div class="card"><h3>SQL</h3><pre>' + esc(x.sql ?? "") + "</pre></div>",
      '<div class="card"><h3>结果（数据窗体）</h3><div style="overflow:auto"><table><thead><tr>',
      (x.columns ?? []).map((c) => "<th>" + esc(c) + "</th>").join(""),
      "</tr></thead><tbody>",
      rows.map((r) => "<tr>" + (x.columns ?? []).map((c) => "<td>" + esc(r[c] ?? "") + "</td>").join("") + "</tr>").join(""),
      "</tbody></table></div></div></body></html>"
    ].join("");
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "AI查询_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + "_" + Date.now().toString().slice(-4) + ".html";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function exportExcel(x) {
    setAiErr("");
    try {
      const base = globalThis.__DSH_API_BASE__ || "";
      const tk = localStorage.getItem("jxc.token") ?? "";
      const res = await fetch(base + "/api/v1/ai/export", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + tk },
        body: JSON.stringify({ columns: x.columns ?? [], rows: (x.rows ?? []).slice(0, 500) })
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
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-thread", ref: (el) => {
          contentRef.current = el;
        }, children: [
          aiErr ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: aiErr }) : null,
          thread.map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-u", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bubble", children: x.q }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-a", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mark", children: "M10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card", children: x.status === "running" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-stage", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spin", children: "…" }),
                zh2 ? "正在理解问题并生成只读 SQL…" : "Generating SQL…"
              ] }) : x.status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: x.error }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-stage", children: [
                  "✓ ",
                  zh2 ? "已生成只读 SQL 并执行" : "SQL generated & executed"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-meta", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    x.rowCount,
                    " ",
                    zh2 ? "行" : "rows"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    x.ms,
                    "ms"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: x.model }),
                  (x.memAdded ?? 0) + (x.kbAdded ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--fde-color-success)" }, children: zh2 ? `自动记忆 +${x.memAdded} · 知识库 +${x.kbAdded}` : `+${x.memAdded} mem · +${x.kbAdded} kb` }) : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => setThread((p2) => p2.map((y, j) => j === i ? { ...y, sqlShow: !y.sqlShow } : y)), children: x.sqlShow ? zh2 ? "隐藏 SQL" : "Hide SQL" : zh2 ? "查看 SQL" : "View SQL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => void exportExcel(x), children: zh2 ? "导出 Excel" : "Excel" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", onClick: () => exportHtml(x), children: zh2 ? "导出 HTML" : "Export HTML" })
                ] }),
                x.sqlShow ? /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "ai-sql", children: x.sql }) : null,
                (x.rows ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-stage", children: zh2 ? "查询结果为空。" : "No rows." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-wrap", style: { maxHeight: 340, marginTop: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: (x.columns ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: c }, c)) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: (x.rows ?? []).slice(0, 50).map((r, ri) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: (x.columns ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: String(r[c] ?? "") }, c)) }, ri)) })
                ] }) }),
                (x.rowCount ?? 0) > 50 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ai-meta", children: zh2 ? `仅显示前 50 行，共 ${x.rowCount} 行；完整数据请「导出 HTML」。` : `Showing 50 of ${x.rowCount}.` }) : null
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: submitFollow, disabled: !q2.trim() || thread.some((x) => x.status === "running"), children: zh2 ? "发送" : "Send" })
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setHistDlg(false), children: t.common.close }),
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setCfgDlg(false), children: t.common.close }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void testCfg(), disabled: testing, children: testing ? zh2 ? "测试中…" : "Testing…" : zh2 ? "测试连接" : "Test" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveCfg(), children: t.common.save })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSegmented,
                {
                  value: cfgTab,
                  onChange: (v) => {
                    setCfgTab(v);
                    setTestMsg(null);
                    setSaveMsg("");
                  },
                  options: [{ value: "ext", label: zh2 ? "外接大模型 API" : "External API" }, { value: "dsh", label: zh2 ? "DSH 共享模型" : "DSH Shared" }]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 14 } }),
              cfgTab === "ext" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "接口地址" : "Base URL", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.baseUrl, placeholder: "https://api.deepseek.com/v1", onChange: (v) => setCfg((c) => ({ ...c, baseUrl: v })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "模型名称" : "Model", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.model, placeholder: "deepseek-chat", onChange: (v) => setCfg((c) => ({ ...c, model: v })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "API Key" : "API Key", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DshInput,
                  {
                    type: "password",
                    value: cfg.apiKey,
                    placeholder: cfg.hasKey ? zh2 ? "已保存 — 留空保持不变" : "Saved — leave empty to keep" : "sk-…",
                    onChange: (v) => setCfg((c) => ({ ...c, apiKey: v }))
                  }
                ) })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: zh2 ? "经由 OpenAI 兼容网关调用共享模型（默认宿主捆绑地址；也可指向 ollama 等本机网关）。" : "OpenAI-compatible gateway for shared models." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 12 } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "网关地址" : "Gateway URL", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: cfg.dshBase, placeholder: "http://127.0.0.1:8000/v1", onChange: (v) => setCfg((c) => ({ ...c, dshBase: v })) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "共享模型" : "Shared Model", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: cfg.dshModel, onChange: (v) => setCfg((c) => ({ ...c, dshModel: v })), options: dshOpts }) })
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setSysDlg(false), children: t.common.close }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveSys(), children: t.common.save })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSegmented,
                {
                  value: sysTab,
                  onChange: (v) => {
                    setSysTab(v);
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
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { flex: 1 }, value: m2, onChange: (e) => setMemItems((list) => list.map((x, j) => j === i ? e.target.value : x)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setMemItems((list) => list.filter((_, j) => j !== i)), children: t.common.del })
                ] }, i)),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setMemItems((list) => [...list, ""]), children: zh2 ? "+ 新增记忆" : "+ Add" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 10px" }, children: zh2 ? "知识库条目作为背景知识注入 AI（上限 30 条），例如物料分类口径、默认税率、业务规则说明。" : "Knowledge entries are injected as background for AI." }),
                kbItems.map((k2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { border: "1px solid var(--fde-color-line)", borderRadius: 10, padding: 10, marginBottom: 8 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 6 }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { flex: 1 }, value: k2.title, placeholder: zh2 ? "标题（如：默认税率口径）" : "Title", onChange: (e) => setKbItems((list) => list.map((x, j) => j === i ? { ...x, title: e.target.value } : x)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setKbItems((list) => list.filter((_, j) => j !== i)), children: t.common.del })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "dsh-input", style: { width: "100%" }, value: k2.content, placeholder: zh2 ? "内容（如：所有报表税率默认 13%，出口物料为 0）" : "Content", onChange: (e) => setKbItems((list) => list.map((x, j) => j === i ? { ...x, content: e.target.value } : x)) })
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [params, setParams] = useSearchParams();
  const typeParam = params.get("type") ?? "";
  const activeType = typeParam ? Number(typeParam) : null;
  const impRef = React.useRef(null);
  const [importResult, setImportResult] = React.useState(null);
  const [importError, setImportError] = React.useState("");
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
  const [filters, setFilters] = React.useState({ type: typeParam, state: "", keyword: "" });
  const [sel, setSel] = React.useState(/* @__PURE__ */ new Set());
  const [page, setPage] = React.useState(1);
  const [data, setData] = React.useState({ total: 0, items: [] });
  const [loading, setLoading] = React.useState(true);
  const pageSize = 15;
  const [creating, setCreating] = React.useState(params.get("new") === "1");
  const [detailId, setDetailId] = React.useState(params.get("open") ? Number(params.get("open")) : null);
  const [push, setPush] = React.useState(null);
  const [editingId, setEditingId] = React.useState(null);
  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      setData(await http.get(`/bills${qs({ type: filters.type, state: filters.state, keyword: filters.keyword, page, size: pageSize })}`));
    } finally {
      setLoading(false);
    }
  }, [filters, page]);
  React.useEffect(() => {
    void load();
  }, [load]);
  React.useEffect(() => {
    setSel(/* @__PURE__ */ new Set());
  }, [page]);
  React.useEffect(() => {
    if (typeParam !== filters.type) setFilters((f2) => ({ ...f2, type: typeParam }));
    if (params.get("new") === "1") setCreating(true);
    const open = params.get("open");
    if (open) setDetailId(Number(open));
  }, [params]);
  const pages = Math.max(1, Math.ceil(data.total / pageSize));
  const typeLabel = (n2) => t.bill.types[TYPE_KEY[n2]] ?? String(n2);
  const stateTag = (n2) => {
    const s = STATE$1[n2];
    const label = t.bill.states[s.label] ?? String(n2);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: label });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t.bill.title,
      sub: activeType ? `${t.bill.types[TYPE_KEY[activeType]]} · ${typeParam}` : void 0,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "primary", onClick: () => setCreating(true), children: [
          t.common.create,
          activeType ? typeLabel(activeType) : t.bill.title
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t.common.refresh })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: t.bill.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: filters.type,
                width: 130,
                onChange: (v) => {
                  setFilters((f2) => ({ ...f2, type: v }));
                  setPage(1);
                  setParams(v ? { type: v } : {});
                },
                options: [{ value: "", label: t.common.all }, ...Object.entries(t.bill.types).map(([k2, label]) => ({ value: k2.replace("t", ""), label }))]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: t.bill.state }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: filters.state,
                width: 120,
                onChange: (v) => {
                  setFilters((f2) => ({ ...f2, state: v }));
                  setPage(1);
                },
                options: [{ value: "", label: t.common.all }, ...Object.entries(t.bill.states).map(([k2, label]) => ({ value: k2.replace("d", ""), label }))]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.keyword, placeholder: t.bill.keyword, onEnter: () => {
            setPage(1);
            void load();
          }, onChange: (v) => setFilters((f2) => ({ ...f2, keyword: v })) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            setPage(1);
            void load();
          }, children: t.common.query }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(`/bills/export?${qs({ type: filters.type || "", state: filters.state || "", keyword: filters.keyword })}`, `${t.bill.title}.xlsx`), children: t.common.export }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            var _a;
            return (_a = impRef.current) == null ? void 0 : _a.click();
          }, children: zh2 ? "导入" : "Import" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: billTemplate, children: zh2 ? "下载模板" : "Template" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t.common.print }),
          sel.size > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", style: { color: "var(--fde-color-primary)", fontWeight: 600 }, children: [
            zh2 ? `已选 ${sel.size} 项` : `${sel.size} selected`,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "lnk", onClick: () => setSel(/* @__PURE__ */ new Set()), style: { border: 0, background: "none", cursor: "pointer", color: "var(--fde-color-text-3)" }, children: zh2 ? "清除" : "clear" })
          ] }) : null,
          sel.size === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => {
            const id = Number([...sel][0]);
            setDetailId(id);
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
            caption: t.bill.title,
            loading,
            rowKey: (b) => String(b.id),
            rows: data.items,
            emptyText: `${t.common.total} 0`,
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
              { key: "billNo", title: t.bill.billNoDate, render: (b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                b.billNo,
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: b.billDate })
              ] }) },
              { key: "type", title: t.bill.type, render: (b) => typeLabel(b.type) },
              { key: "partnerName", title: t.bill.partner, render: (b) => b.partnerName ?? "—" },
              { key: "warehouseName", title: t.bill.warehouse },
              { key: "state", title: t.bill.state, render: (b) => stateTag(b.state) },
              { key: "totalAmount", title: t.bill.amount, num: true, render: (b) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: b.totalAmount }) },
              { key: "batchNos", title: t.stock.batchNo, render: (b) => b.batchNos ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: b.batchNos }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) },
              { key: "lineCount", title: t.bill.lines, num: true }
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
            labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
          }
        ),
        creating ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillCreate, { defaultType: activeType ?? 1, onClose: () => {
          setCreating(false);
          setParams(typeParam ? { type: typeParam } : {});
        }, onCreated: (id) => {
          setCreating(false);
          setDetailId(id);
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
        }, onCreated: (id) => {
          setPush(null);
          setDetailId(id);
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [form, setForm] = React.useState(prefill ? {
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
  const [warehouses, setWarehouses] = React.useState([]);
  const [partners, setPartners] = React.useState([]);
  const [materials, setMaterials] = React.useState([]);
  const [handlers, setHandlers] = React.useState([]);
  const [openPos, setOpenPos] = React.useState([]);
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const isTransfer = form.type === 3;
  const isPartnerDoc = [1, 2, 5, 6, 9].includes(form.type);
  const isPurchaseIn = form.type === 1;
  const isOutbound = [2, 3, 5].includes(form.type);
  const isStocktake = form.type === 4;
  React.useEffect(() => {
    void (async () => {
      try {
        const [w, p2, m2, h, bill] = await Promise.all([
          http.get("/warehouses"),
          http.get("/partners?size=200"),
          http.get("/materials?size=200"),
          http.get("/staff"),
          editId ? http.get(`/bills/${editId}`) : Promise.resolve(null)
        ]);
        setWarehouses(asList(w));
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
            return { ...f2, warehouseId: ((_a = asList(w)[0]) == null ? void 0 : _a.id) ?? 0, lines: [{ ...f2.lines[0], materialId: ((_b = asList(m2)[0]) == null ? void 0 : _b.id) ?? 0 }] };
          });
        }
      } catch (e) {
        setError(e instanceof ApiError ? e.message : "加载基础资料失败");
      }
    })();
  }, []);
  React.useEffect(() => {
    setOpenPos([]);
    if (!isPurchaseIn || !form.partnerId) return;
    void http.get(`/bills/open-pos${qs({ partnerId: form.partnerId })}`).then(setOpenPos).catch(() => {
    });
  }, [isPurchaseIn, form.partnerId]);
  const [stockBatches, setStockBatches] = React.useState([]);
  React.useEffect(() => {
    if (!form.warehouseId) {
      setStockBatches([]);
      return;
    }
    void http.get(`/stock/batches?warehouseId=${form.warehouseId}&size=200`).then((x) => setStockBatches(asList(x))).catch(() => setStockBatches([]));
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
      title: (editId ? t.common.edit : t.common.create) + " " + t.bill.title,
      subtitle: "草稿",
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t.common.cancel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy, onClick: () => void submit(), children: editId ? t.common.save : t.common.create })
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.type, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.type),
              disabled: !!editId,
              onChange: (v) => setForm((f2) => ({ ...f2, type: Number(v) })),
              options: Object.entries(t.bill.types).map(([k2, label]) => ({ value: k2.replace("t", ""), label }))
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.billDate, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: form.billDate, onChange: (v) => setForm((f2) => ({ ...f2, billDate: v })) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "调出仓库" : t.bill.warehouse, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.warehouseId),
              onChange: (v) => setForm((f2) => ({ ...f2, warehouseId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...warehouses.map((w) => ({ value: String(w.id), label: w.name }))]
            }
          ) }),
          isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "调入仓库", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.toWarehouseId),
              onChange: (v) => setForm((f2) => ({ ...f2, toWarehouseId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...warehouses.filter((w) => w.id !== form.warehouseId).map((w) => ({ value: String(w.id), label: w.name }))]
            }
          ) }) : null,
          isPartnerDoc ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.partner, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.partnerId),
              onChange: (v) => setForm((f2) => ({ ...f2, partnerId: Number(v), sourceBillId: 0 })),
              options: partnerOptions
            }
          ) }) : null,
          isPurchaseIn && openPos.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.source, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(form.sourceBillId), onChange: (v) => {
            const poId = Number(v);
            const po = openPos.find((p2) => p2.id === poId);
            setForm((f2) => po ? {
              ...f2,
              sourceBillId: poId,
              lines: po.lines.map((l2) => ({ materialId: l2.materialId, qty: String(Number(l2.qty) - Number(l2.receivedQty)), price: l2.price, batchNo: "" }))
            } : { ...f2, sourceBillId: 0 });
          }, options: [{ value: "0", label: "—" }, ...openPos.map((p2) => ({ value: String(p2.id), label: p2.billNo }))] }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.handler, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.handlerId),
              onChange: (v) => setForm((f2) => ({ ...f2, handlerId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...handlers.map((h) => ({ value: String(h.id), label: h.name }))]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.remark, onChange: (v) => setForm((f2) => ({ ...f2, remark: v })) }) })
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
                  onChange: (v) => setLine(i, { materialId: Number(v) }),
                  options: [{ value: "0", label: "—" }, ...materials.map((m2) => ({ value: String(m2.id), label: `${m2.code} ${m2.name}` }))]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", style: { color: "var(--fde-color-text-3)" }, children: isOutbound ? batchesOfLine.reduce((s, b) => s + Number(b.qty || 0), 0) || "—" : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.qty, onChange: (v) => setLine(i, { qty: v }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: outBatch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                DshSelect,
                {
                  value: l2.batchNo,
                  onChange: (v) => setLine(i, { batchNo: v }),
                  options: [
                    { value: "", label: zh2 ? "自动（FIFO）" : "Auto (FIFO)" },
                    ...batchesOfLine.map((b) => ({ value: b.batchNo, label: `${b.batchNo}（余 ${b.qty}）` }))
                  ]
                }
              ) : managed && (form.type === 1 || form.type === 6 || form.type === 4) ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.batchNo, placeholder: zh2 ? "留空自动生成" : "Auto", onChange: (v) => setLine(i, { batchNo: v }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: "", disabled: true, placeholder: "—" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: l2.price, onChange: (v) => setLine(i, { price: v }) }) }),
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
function BillDetail({ id, onClose, onChanged, onPush, onEdit }) {
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [bill, setBill] = React.useState(null);
  const [error, setError] = React.useState("");
  const [confirming, setConfirming] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [print3Open, setPrint3Open] = React.useState(false);
  const [delHint, setDelHint] = React.useState("");
  React.useEffect(() => {
    if (!print3Open) return;
    const done = () => setPrint3Open(false);
    window.addEventListener("afterprint", done, { once: true });
    printSheet();
    return () => window.removeEventListener("afterprint", done);
  }, [print3Open]);
  const load = React.useCallback(async () => {
    try {
      setBill(await http.get(`/bills/${id}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "加载失败");
    }
  }, [id]);
  React.useEffect(() => {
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
      await http.postVoid(`/bills/${id}/${action}`);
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
  const stateLabel = t.bill.states[state.label];
  const actions = [];
  if (bill.state === 0) actions.push({ label: zh2 ? "编辑" : "Edit", action: "__edit" }, { label: t.bill.submit, action: "submit" }, { label: t.bill.voidDoc, action: "void", confirm: "void", danger: true });
  if (bill.state === 1) actions.push({ label: t.bill.approve, action: "approve" }, { label: t.bill.reject, action: "reject" }, { label: t.bill.voidDoc, action: "void", confirm: "void", danger: true });
  if (bill.state === 2 && bill.type !== 9) actions.push({ label: t.bill.execute, action: "execute" });
  if (bill.state === 2 && bill.type === 9) actions.push({ label: t.bill.closeDoc, action: "close" });
  if (bill.state === 3) actions.push({ label: t.bill.reverse, action: "reverse", confirm: "reverse", danger: true }, { label: t.bill.print3, action: "__print3" });
  if (bill.state === 4 && bill.type === 9) actions.push({ label: t.bill.reopen, action: "reopen" });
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
      subtitle: `${t.bill.types[TYPE_KEY[bill.type]]} · ${bill.billDate}`,
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t.common.close }),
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
            children: confirming === a.confirm ? { reverse: t.bill.confirmReverse, void: t.bill.confirmVoid, close: t.common.confirm }[a.confirm] : a.label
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
        confirming === "reverse" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t.bill.reverseBanner }) : null,
        confirming === "void" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t.bill.voidBanner }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.state, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: state.tone, children: stateLabel }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.warehouse, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            bill.warehouseId,
            bill.toWarehouseId ? ` → ${bill.toWarehouseId}` : ""
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.partner, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.partnerId ?? "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.billDate, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: bill.billDate }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.executedAt, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(bill.executedAt) }) }),
          bill.sourceBillNo ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.source, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono blue", children: [
            bill.sourceBillNo,
            " · ",
            bill.sourceRemainingQty
          ] }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.remark ?? "—" }) })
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
              t.bill.types[TYPE_KEY[bill.type]],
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const finImpRef = React.useRef(null);
  const [finError, setFinError] = React.useState("");
  const [finImport, setFinImport] = React.useState(null);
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
  const [tab, setTab] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const [data, setData] = React.useState({ total: 0, items: [] });
  const [openRows, setOpenRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const pageSize = 15;
  const [creating, setCreating] = React.useState(false);
  const [detailId, setDetailId] = React.useState(null);
  const [editingId, setEditingId] = React.useState(null);
  const load = React.useCallback(async () => {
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
  React.useEffect(() => {
    void load();
  }, [load]);
  const typeLabel = (n2) => n2 === 1 ? t.finance.tabs.receipt : n2 === 2 ? t.finance.tabs.payment : t.finance.tabs.transfer;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t.finance.title,
      sub: "收款 / 付款 / 转账核销",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => setCreating(true), children: t.finance.newDoc }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t.common.refresh })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(`/finance-bills/export?${qs({ type: tab !== "all" ? tab : "" })}`, `${t.finance.title}.xlsx`), children: t.common.export }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t.common.print }),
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
              onChange: (v) => {
                setTab(v);
                setPage(1);
              },
              options: [{ value: "all", label: t.finance.tabs.all }, { value: "1", label: t.finance.tabs.receipt }, { value: "2", label: t.finance.tabs.payment }, { value: "3", label: t.finance.tabs.transfer }, { value: "open", label: t.finance.tabs.open }]
            }
          )
        ] }),
        tab === "open" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: "待核销",
            loading,
            rowKey: (r) => `${r.type}-${r.id}`,
            rows: openRows,
            columns: [
              { key: "type", title: "类型", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r.type === 1 ? "b" : "a", children: r.type === 1 ? "应收" : "应付" }) },
              { key: "billNo", title: t.bill.billNoDate, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                r.billNo,
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: r.billDate })
              ] }) },
              { key: "partnerName", title: t.bill.partner },
              { key: "totalAmount", title: "单据金额", num: true, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: r.totalAmount }) },
              { key: "settled", title: "已核销", num: true, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: r.settled }) },
              { key: "remaining", title: "未结金额", num: true, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", style: { color: Number(r.remaining) > 0 ? "var(--fde-color-danger)" : "var(--fde-color-success)" }, children: r.remaining }) }
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshDataTable,
            {
              caption: t.finance.title,
              loading,
              rowKey: (r) => String(r.id),
              rows: data.items,
              onRowClick: (r) => setDetailId(r.id),
              columns: [
                { key: "billNo", title: t.bill.billNoDate, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
                  r.billNo,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("small", { className: "faint", children: r.billDate })
                ] }) },
                { key: "type", title: t.bill.type, render: (r) => typeLabel(r.type) },
                { key: "partnerName", title: t.bill.partner, render: (r) => r.partnerName ?? "—" },
                { key: "accountName", title: "账户" },
                { key: "totalAmount", title: t.finance.total, num: true },
                { key: "actualAmount", title: t.finance.actual, num: true },
                { key: "state", title: t.bill.state, render: (r) => {
                  const s = STATE[r.state];
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: t.bill.states[s.label] });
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
              labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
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
  const { t } = useI18n();
  const [type, setType] = React.useState(1);
  const [form, setForm] = React.useState({ partnerId: 0, accountId: 0, toAccountId: 0, totalAmount: "", discountAmount: "0", remark: "" });
  const [partners, setPartners] = React.useState([]);
  const [accounts, setAccounts] = React.useState([]);
  const [allocs, setAllocs] = React.useState([]);
  const [allocAmt, setAllocAmt] = React.useState({});
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const billAllocsRef = React.useRef([]);
  const isTransfer = type === 3;
  const actual = Math.max(0, Number(form.totalAmount || 0) - Number(form.discountAmount || 0));
  React.useEffect(() => {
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
  React.useEffect(() => {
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
        allocations: editId ? billAllocsRef.current.map((a) => ({ sourceBillId: a.sourceBillId, amount: a.amount })) : allocs.map((b) => ({ sourceBillId: b.id, amount: Number(allocAmt[b.id] || 0) })).filter((a) => a.amount !== 0).filter((x) => x.amount > 0).map((a) => ({ sourceBillId: a.sourceBillId, amount: String(a.amount) }))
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
      title: editId ? t.common.edit + " " + t.finance.title : t.finance.newDoc,
      subtitle: editId ? "草稿" : "收款 / 付款 / 账户转账",
      onClose,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t.common.close }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy, onClick: () => void submit(), children: editId ? t.common.save : t.finance.saveApprove })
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
            onChange: (v) => setType(Number(v)),
            options: [{ value: "1", label: t.finance.tabs.receipt }, { value: "2", label: t.finance.tabs.payment }, { value: "3", label: t.finance.tabs.transfer }]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: type === 1 ? t.finance.partner : "供应商", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.partnerId),
              onChange: (v) => setForm((f2) => ({ ...f2, partnerId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...partners.filter((p2) => p2.type === 3 || p2.type === partnerType).map((p2) => ({ value: String(p2.id), label: p2.name }))]
            }
          ) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "转出账户" : t.finance.account, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.accountId),
              onChange: (v) => setForm((f2) => ({ ...f2, accountId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...accounts.map((a) => ({ value: String(a.id), label: a.name }))]
            }
          ) }),
          isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "转入账户", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: String(form.toAccountId),
              onChange: (v) => setForm((f2) => ({ ...f2, toAccountId: Number(v) })),
              options: [{ value: "0", label: "—" }, ...accounts.filter((a) => a.id !== form.accountId).map((a) => ({ value: String(a.id), label: a.name }))]
            }
          ) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: isTransfer ? "转账金额" : t.finance.total, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.totalAmount, onChange: (v) => setForm((f2) => ({ ...f2, totalAmount: v })) }) }),
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.finance.discount, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.discountAmount, onChange: (v) => setForm((f2) => ({ ...f2, discountAmount: v })) }) }) : null,
          !isTransfer ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.finance.actual, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", style: { fontSize: 16 }, children: actual.toFixed(2) }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.remark, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: form.remark, onChange: (v) => setForm((f2) => ({ ...f2, remark: v })) }) })
        ] }),
        editId ? billAllocsRef.current.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 6px" }, children: [
            t.finance.alloc,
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-2)", margin: "4px 0 6px" }, children: t.finance.alloc }),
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: allocAmt[b.id] ?? "", placeholder: Number(b.totalAmount) < 0 ? "冲抵负数" : "", onChange: (v) => setAllocAmt((m2) => ({ ...m2, [b.id]: v })) }) })
              ] }, b.id)),
              allocs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, style: { color: "var(--fde-color-text-3)" }, children: "—" }) }) : null
            ] })
          ] })
        ] }) : null
      ]
    }
  );
}
function FinanceDetail({ id, onClose, onEdit }) {
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [bill, setBill] = React.useState(null);
  const [error, setError] = React.useState("");
  const [confirming, setConfirming] = React.useState(null);
  const [delHint, setDelHint] = React.useState("");
  const [print3Open, setPrint3Open] = React.useState(false);
  React.useEffect(() => {
    if (!print3Open) return;
    const done = () => setPrint3Open(false);
    window.addEventListener("afterprint", done, { once: true });
    printSheet();
    return () => window.removeEventListener("afterprint", done);
  }, [print3Open]);
  const load = React.useCallback(async () => {
    try {
      setBill(await http.get(`/finance-bills/${id}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "加载失败");
    }
  }, [id]);
  React.useEffect(() => {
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
      await http.postVoid(`/finance-bills/${id}/${action}`);
      setConfirming(null);
      await load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "操作失败");
      setConfirming(null);
    } finally {
      setBusyAction(false);
    }
  }
  const [busyAction, setBusyAction] = React.useState(false);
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: onClose, children: t.common.close }),
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          onEdit == null ? void 0 : onEdit(bill.id);
          onClose();
        }, children: zh2 ? "编辑" : "Edit" }) : null,
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("submit"), children: t.bill.submit }) : null,
        bill.state === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "void" ? "danger" : "ghost", onClick: () => void act("void"), children: confirming === "void" ? t.bill.confirmVoid : t.bill.voidDoc }) : null,
        bill.state === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("approve"), children: t.bill.approve }) : null,
        bill.state === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "void" ? "danger" : "ghost", onClick: () => void act("void"), children: confirming === "void" ? t.bill.confirmVoid : t.bill.voidDoc }) : null,
        bill.state === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void act("execute"), children: t.finance.exec }) : null,
        bill.state === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void act("unapprove"), children: zh2 ? "反审核" : "Un-approve" }) : null,
        bill.state === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: confirming === "reverse" ? "danger" : "ghost", onClick: () => void act("reverse"), children: confirming === "reverse" ? t.finance.reversed + " — 确认" : t.bill.reverse }) : null,
        bill.state === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPrint3Open(true), children: t.bill.print3 }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => setDelHint(
          bill.state === 0 || bill.state === 1 ? zh2 ? "财务单据不可直接删除：草稿 / 已提交请使用「作废」保留留痕，草稿修改请用「编辑」。" : "Finance bills cannot be deleted; use Void." : bill.state === 2 ? zh2 ? "财务单据不可删除：已审核单据请先「反审核」。" : "Un-approve first." : bill.state === 3 ? zh2 ? "财务单据不可删除：已执行单据请先「冲回」。" : "Reverse first." : zh2 ? "该单据已作废。" : "Already voided."
        ), children: zh2 ? "删除" : "Delete" })
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        delHint ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: delHint }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.type, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.type === 1 ? "收款" : bill.type === 2 ? "付款" : "转账" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.state, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: s.tone, children: t.bill.states[s.label] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.bill.partner, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.partnerName ?? "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: "账户", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bill.accountName }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.finance.total, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: bill.totalAmount }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.finance.actual, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: bill.actualAmount }) })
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
            t.bill.executedAt,
            "：",
            fmtDateTime(bill.executedAt)
          ] }),
          bill.remark ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t.bill.remark,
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
  const { t } = useI18n();
  const [tab, setTab] = React.useState("balances");
  const [warehouseId, setWarehouseId] = React.useState("");
  const [keyword, setKeyword] = React.useState("");
  const [batchNo, setBatchNo] = React.useState("");
  const [page, setPage] = React.useState(1);
  const pageSize = 15;
  const [warehouses, setWarehouses] = React.useState([]);
  const [data, setData] = React.useState({ total: 0, items: [] });
  const [ledger, setLedger] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    void http.get("/warehouses").then((w) => setWarehouses(asList(w))).catch(() => {
    });
  }, []);
  const load = React.useCallback(async () => {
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
  React.useEffect(() => {
    void load();
  }, [load]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t.stock.title, sub: "结存与移动加权流水", compact: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshSegmented,
        {
          value: tab,
          onChange: (v) => {
            setTab(v);
            setPage(1);
          },
          options: [{ value: "balances", label: t.stock.balances }, { value: "batches", label: t.stock.batches }, { value: "ledger", label: t.stock.ledger }]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
        t.report.warehouse,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshSelect,
          {
            value: warehouseId,
            width: 140,
            onChange: (v) => {
              setWarehouseId(v);
              setPage(1);
            },
            options: [{ value: "", label: t.common.all }, ...warehouses.map((w) => ({ value: String(w.id), label: w.name }))]
          }
        )
      ] }),
      tab !== "ledger" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: keyword, placeholder: "编码 / 名称", onChange: (v) => setKeyword(v), onEnter: () => {
        setPage(1);
        void load();
      } }) : null,
      tab !== "balances" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: batchNo, placeholder: t.stock.batchNo, onChange: (v) => setBatchNo(v), onEnter: () => {
        setPage(1);
        void load();
      } }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { children: t.common.query })
    ] }),
    tab === "balances" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "结存",
          loading,
          rowKey: (r) => `${r.warehouseId}-${r.materialId}`,
          rows: data.items,
          columns: [
            { key: "materialCode", title: "编码", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r.materialCode }) },
            { key: "materialName", title: "物料名称" },
            { key: "warehouseName", title: t.report.warehouse },
            { key: "qty", title: t.stock.qty, num: true },
            { key: "amount", title: t.stock.amount, num: true, render: (r) => r.amount ?? "—" },
            { key: "avgCost", title: t.stock.avg, num: true, render: (r) => r.avgCost ?? "—" }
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
          labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
        }
      )
    ] }) : null,
    tab === "batches" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "批次",
          loading,
          rowKey: (r) => `${r.warehouseId}-${r.materialCode}-${r.batchNo}`,
          rows: data.items,
          columns: [
            { key: "materialCode", title: "编码", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r.materialCode }) },
            { key: "materialName", title: "物料名称" },
            { key: "warehouseName", title: t.report.warehouse },
            { key: "batchNo", title: t.stock.batchNo, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r.batchNo }) },
            { key: "qty", title: t.stock.batchQty, num: true },
            { key: "amount", title: t.stock.batchAmt, num: true, render: (r) => r.amount ?? "—" },
            { key: "avgCost", title: t.stock.batchAvg, num: true, render: (r) => r.avgCost ?? "—" },
            { key: "createdAt", title: t.stock.inTime, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r.createdAt) }) }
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
          labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
        }
      )
    ] }) : null,
    tab === "ledger" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DshDataTable,
        {
          caption: "流水",
          loading,
          rowKey: (r) => String(r.id),
          rows: ledger,
          columns: [
            { key: "occurredAt", title: t.stock.time, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r.occurredAt) }) },
            { key: "billNo", title: "单号", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: r.billNo }) },
            { key: "materialName", title: "物料" },
            { key: "warehouseName", title: t.report.warehouse },
            { key: "qty", title: t.stock.dir, num: true, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: r.direction >= 0 ? "var(--fde-color-success)" : "var(--fde-color-danger)" }, children: r.direction >= 0 ? `+${r.qty}` : `−${r.qty}` }) },
            { key: "amount", title: t.stock.amount, num: true },
            { key: "unitCost", title: t.stock.unitCost, num: true },
            { key: "batchNo", title: t.stock.batchNo, render: (r) => r.batchNo ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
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
          labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
        }
      )
    ] }) : null
  ] });
}
function SettingsView() {
  var _a;
  const [backups, setBackups] = React.useState([]);
  const [busyBk, setBusyBk] = React.useState(false);
  const [bkError, setBkError] = React.useState("");
  const lastBackup = (_a = backups[0]) == null ? void 0 : _a.createdAt;
  const { t } = useI18n();
  const { settings, saveSettings } = useSession();
  const lang2 = useLang();
  const setLang2 = useSetLang();
  const [timezones, setTimezones] = React.useState([]);
  const [passOpen, setPassOpen] = React.useState(false);
  const [currentPasscode, setCurrentPasscode] = React.useState("");
  const [newPasscode, setNewPasscode] = React.useState("");
  const [passError, setPassError] = React.useState("");
  const [note, setNote] = React.useState("");
  React.useEffect(() => {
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
      setPassError(t.sys.passcodeMin);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t.sys.settings, sub: `${t.sys.language} · ${t.sys.tz} · ${t.sys.security} · ${t.sys.data}`, children: [
    note ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "b", children: note }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t.sys.language }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-set-row", style: { display: "flex", alignItems: "center", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t.sys.language }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshSelect,
          {
            value: lang2,
            width: 180,
            onChange: (v) => {
              setLang2(v);
              void saveSettings({ language: v });
            },
            options: [{ value: "zh-CN", label: "中文（简体）" }, { value: "en-US", label: "English" }]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t.sys.tz }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-b", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t.sys.tz }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: settings.displayTimeZone,
              width: 420,
              onChange: (v) => {
                const z = timezones.find((x) => x.id === v);
                void saveSettings({ displayTimeZone: v });
                setNote(lang2 === "zh-CN" ? `显示时区已切换为 ${(z == null ? void 0 : z.displayName) ?? v}，单据时间已按该时区呈现` : `Display time zone switched to ${(z == null ? void 0 : z.displayName) ?? v}; bill timestamps now render in this zone`);
              },
              options: timezones.map((tz) => ({ value: tz.id, label: tz.displayName + (tz.isSystem ? lang2 === "zh-CN" ? " · 本机" : " · This PC" : "") }))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 18, fontSize: 13, color: "var(--fde-color-text-2)", marginBottom: 6 }, className: "mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t.sys.tzNow,
            "：",
            fmtDateTime((/* @__PURE__ */ new Date()).toISOString())
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: settings.utcOffset ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: settings.ianaTimeZone ?? "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)" }, children: t.sys.tzNote })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t.sys.security }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-card-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 180, color: "var(--fde-color-text-2)" }, children: t.sys.passcode }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
          setPassOpen(true);
          setPassError("");
        }, children: t.sys.change })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card", style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-h", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t.sys.data }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "x", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busyBk, onClick: () => void doBackup(), children: t.sys.backup }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-card-b", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 14, color: "var(--fde-color-text-2)", marginBottom: 8 }, children: [
          t.sys.dbfile,
          "：…\\jxc.db（SQLite · WAL）"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)", marginBottom: 6 }, children: [
          t.sys.lastBackup,
          "：",
          lastBackup ? fmtDateTime(lastBackup) : "—"
        ] }),
        bkError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: bkError }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: lang2 === "zh-CN" ? "备份文件" : "File" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: lang2 === "zh-CN" ? "大小" : "Size" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.sys.time })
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
        title: t.sys.change,
        subtitle: t.sys.passcode,
        onClose: () => setPassOpen(false),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPassOpen(false), children: t.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void changePasscode(), children: t.common.confirm })
        ] }),
        children: [
          passError ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: passError }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.sys.passcode, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "password", value: currentPasscode, onChange: setCurrentPasscode, placeholder: "current" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: `${t.sys.passcode}（new，空=清除）`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "password", value: newPasscode, onChange: setNewPasscode, placeholder: "≥6" }) })
        ]
      }
    )
  ] });
}
function PeriodsView() {
  const { t } = useI18n();
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [pending, setPending] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      setRows(await http.get("/stock/periods"));
    } finally {
      setLoading(false);
    }
  }, []);
  React.useEffect(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t.sys.periods, sub: t.sys.periodClosedNote, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "期间" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.common.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "结账时间" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "操作" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "mono", children: [
          r.period.slice(0, 4),
          "-",
          r.period.slice(4)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r.isClosed ? "b" : "g", children: r.isClosed ? t.sys.closed : t.sys.open }),
          r.period === current ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-tag b", style: { marginLeft: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            t.sys.current
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "mono muted", children: r.isClosed && r.closedAt ? fmtDateTime(r.closedAt) : "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: r.isClosed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: busy, onClick: () => void doReopen(r.period), children: t.sys.reopenPeriod }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => setPending(r.period), children: t.sys.closePeriod }) })
      ] }, r.period)) })
    ] }),
    rows.length === 0 && !loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "—" }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DshDialog,
      {
        open: !!pending,
        title: `${t.sys.closePeriod} ${pending == null ? void 0 : pending.slice(0, 4)}-${pending == null ? void 0 : pending.slice(4)}`,
        onClose: () => setPending(null),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setPending(null), children: t.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => pending && void doClose(pending), children: t.common.confirm })
        ] }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: "结账后该期间单据禁止审核 / 执行 / 冲回；须按月顺序结账，不能晚于当前期间；反结账须从最近的已结期间开始。" })
      }
    )
  ] });
}
function AuditView() {
  const { t } = useI18n();
  const [action, setAction] = React.useState("");
  const [keyword, setKeyword] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [data, setData] = React.useState({ total: 0, items: [] });
  const [loading, setLoading] = React.useState(true);
  const pageSize = 50;
  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      setData(await http.get(`/system/audit-logs${qs({ action, keyword, page, size: pageSize })}`));
    } finally {
      setLoading(false);
    }
  }, [action, keyword, page]);
  React.useEffect(() => {
    void load();
  }, [load]);
  const tone = (a) => /delete|void|reverse/.test(a) ? "r" : /create/.test(a) ? "n" : /approve|execute|login/.test(a) ? "b" : "g";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DshPage,
    {
      title: t.sys.audit,
      sub: t.sys.readonly,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t.common.refresh }),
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
          }, children: t.common.query })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: t.sys.audit,
            loading,
            rowKey: (r) => String(r.id),
            rows: data.items,
            columns: [
              { key: "createdAt", title: t.sys.time, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: fmtDateTime(r.createdAt) }) },
              { key: "userName", title: t.sys.operator, render: (r) => r.userName ?? "本机用户" },
              { key: "action", title: t.sys.action, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: tone(r.action), children: r.action }) },
              { key: "target", title: t.sys.target },
              { key: "detail", title: t.sys.detail, render: (r) => r.detail ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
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
            labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
          }
        )
      ]
    }
  );
}
const TAG = (v, on, off) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: v ? "n" : "g", children: v ? on : off });
const codeField = (zh2, prefix, max) => ({
  key: "code",
  label: zh2 ? "编号" : "Code",
  type: "text",
  hint: zh2 ? `留空自动生成 ${prefix}-YYYYMM-0001 · 不超过 ${max} 位` : `Blank = auto ${prefix}-YYYYMM-0001 · max ${max}`
});
const codeValue = (v) => (v.code ?? "").trim() || null;
function useConfigs(lang2, uoms, cats) {
  const zh2 = lang2 === "zh-CN";
  return React.useMemo(() => ({
    materials: {
      activeFilter: true,
      title: zh2 ? "物料" : "Materials",
      listPath: "/materials",
      paged: true,
      detailPath: (id) => `/materials/${id}`,
      createPath: "/materials",
      updatePath: (id) => `/materials/${id}`,
      deletePath: (id) => `/materials/${id}`,
      exportPath: "/materials/export",
      importPath: "/materials/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,规格,分类,基本单位,税率,安全库存,批次管理", "M-DEMO,示例物料,,钢材,PCS,13,0,否"].join(String.fromCharCode(10)),
      approvePath: (id) => `/materials/${id}/approve`,
      unapprovePath: (id) => `/materials/${id}/unapprove`,
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "spec", label: zh2 ? "规格" : "Spec" },
        { key: "categoryName", label: zh2 ? "分类" : "Category" },
        { key: "unit", label: zh2 ? "基本单位" : "Unit" },
        { key: "taxRate", label: zh2 ? "税率%" : "Tax%", num: true },
        { key: "safetyStock", label: zh2 ? "安全库存" : "Safety", num: true },
        { key: "isBatchManaged", label: zh2 ? "批次" : "Batch", render: (r) => TAG(r.isBatchManaged, zh2 ? "按批次" : "Batch", zh2 ? "不管理" : "No") },
        { key: "isActive", label: t0(zh2), render: (r) => TAG(r.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        codeField(zh2, "M", 32),
        { key: "name", label: zh2 ? "物料名称" : "Name", type: "text", required: true },
        { key: "spec", label: zh2 ? "规格" : "Spec", type: "text" },
        { key: "baseUnitId", label: zh2 ? "基本单位" : "Base unit", type: "select", required: true, options: uoms.map((u) => ({ value: String(u.id), label: u.name })) },
        { key: "categoryId", label: zh2 ? "分类" : "Category", type: "select", options: [{ value: "", label: zh2 ? "未分类" : "Uncategorized" }, ...cats.map((c) => ({ value: String(c.id), label: c.name }))] },
        { key: "taxRate", label: zh2 ? "税率%" : "Tax %", type: "number" },
        { key: "safetyStock", label: zh2 ? "安全库存" : "Safety stock", type: "number" },
        { key: "maxStock", label: zh2 ? "最高库存" : "Max stock", type: "number" },
        { key: "isBatchManaged", label: zh2 ? "批次管理" : "Batch managed", type: "check" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v),
        name: v.name,
        spec: v.spec || null,
        baseUnitId: Number(v.baseUnitId),
        categoryId: v.categoryId ? Number(v.categoryId) : null,
        taxRate: Number(v.taxRate || 0),
        safetyStock: Number(v.safetyStock || 0),
        maxStock: Number(v.maxStock || 0),
        isBatchManaged: !!v.isBatchManaged,
        isActive: !!v.isActive,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r) => ({
        code: String(r.code ?? ""),
        name: String(r.name ?? ""),
        spec: String(r.spec ?? ""),
        baseUnitId: String(r.baseUnitId ?? ""),
        categoryId: String(r.categoryId ?? ""),
        taxRate: String(r.taxRate ?? "0"),
        safetyStock: String(r.safetyStock ?? "0"),
        maxStock: String(r.maxStock ?? "0"),
        isBatchManaged: r.isBatchManaged ? "1" : "",
        isActive: r.isActive ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", spec: "", baseUnitId: uoms[0] ? String(uoms[0].id) : "", categoryId: "", taxRate: "13", safetyStock: "0", maxStock: "0", isBatchManaged: "", isActive: "1" })
    },
    partners: {
      activeFilter: true,
      title: zh2 ? "往来单位" : "Partners",
      listPath: "/partners",
      paged: true,
      detailPath: (id) => `/partners/${id}`,
      createPath: "/partners",
      updatePath: (id) => `/partners/${id}`,
      deletePath: (id) => `/partners/${id}`,
      approvePath: (id) => `/partners/${id}/approve`,
      unapprovePath: (id) => `/partners/${id}/unapprove`,
      exportPath: "/partners/export",
      importPath: "/partners/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,类型,税号,信用额度,地址,联系人,电话", "P-DEMO,示例供应商,供应商,,5000,,联系人,13800000000"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "type", label: zh2 ? "类型" : "Type", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: r.type === 1 ? "a" : r.type === 2 ? "b" : "n", children: r.type === 1 ? zh2 ? "供应商" : "Supplier" : r.type === 2 ? zh2 ? "客户" : "Customer" : zh2 ? "供应商 / 客户" : "Both" }) },
        { key: "contact", label: zh2 ? "联系人" : "Contact" },
        { key: "creditLimit", label: zh2 ? "信用额度" : "Credit", num: true },
        { key: "isActive", label: t0(zh2), render: (r) => TAG(r.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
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
      toPayload: (v, row) => ({
        code: codeValue(v),
        name: v.name,
        type: Number(v.type || 1),
        taxNo: v.taxNo || null,
        creditLimit: Number(v.creditLimit || 0),
        address: v.address || null,
        contact: v.contact || null,
        phone: v.phone || null,
        isActive: !!v.isActive,
        contacts: null,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r) => ({
        code: String(r.code ?? ""),
        name: String(r.name ?? ""),
        type: String(r.type ?? "1"),
        taxNo: String(r.taxNo ?? ""),
        creditLimit: String(r.creditLimit ?? "0"),
        address: String(r.address ?? ""),
        contact: String(r.contact ?? ""),
        phone: String(r.phone ?? ""),
        isActive: r.isActive ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", type: "1", taxNo: "", creditLimit: "0", address: "", contact: "", phone: "", isActive: "1" })
    },
    warehouses: {
      activeFilter: true,
      title: zh2 ? "仓库" : "Warehouses",
      listPath: "/warehouses",
      paged: false,
      createPath: "/warehouses",
      updatePath: (id) => `/warehouses/${id}`,
      deletePath: (id) => `/warehouses/${id}`,
      approvePath: (id) => `/warehouses/${id}/approve`,
      unapprovePath: (id) => `/warehouses/${id}/unapprove`,
      exportPath: "/warehouses/export",
      importPath: "/warehouses/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,允许负库存,启用库位,备注", "WH-DEMO,示例仓库,否,否,"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "allowNegative", label: zh2 ? "允许负库存" : "Neg.", render: (r) => TAG(r.allowNegative, zh2 ? "允许" : "Yes", zh2 ? "不允许" : "No") },
        { key: "isActive", label: t0(zh2), render: (r) => TAG(r.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        codeField(zh2, "WH", 16),
        { key: "name", label: zh2 ? "仓库名称" : "Name", type: "text", required: true },
        { key: "allowNegative", label: zh2 ? "允许负库存" : "Allow negative", type: "check" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v),
        name: v.name,
        allowNegative: !!v.allowNegative,
        isLocationEnabled: !!(row == null ? void 0 : row.isLocationEnabled),
        remark: null,
        isActive: !!v.isActive,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r) => ({ code: String(r.code ?? ""), name: String(r.name ?? ""), allowNegative: r.allowNegative ? "1" : "", isActive: r.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", allowNegative: "", isActive: "1" })
    },
    accounts: {
      activeFilter: true,
      title: zh2 ? "账户档案" : "Accounts",
      listPath: "/accounts",
      paged: false,
      createPath: "/accounts",
      updatePath: (id) => `/accounts/${id}`,
      deletePath: (id) => `/accounts/${id}`,
      approvePath: (id) => `/accounts/${id}/approve`,
      unapprovePath: (id) => `/accounts/${id}/unapprove`,
      exportPath: "/accounts/export",
      importPath: "/accounts/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,类别,期初余额,默认", "AC-DEMO,示例账户,银行,1000,是"].join(String.fromCharCode(10)),
      rowVersionKey: "rowVersion",
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "openingBalance", label: zh2 ? "期初余额" : "Opening", num: true },
        { key: "currentBalance", label: zh2 ? "当前余额" : "Current", num: true },
        { key: "isDefault", label: zh2 ? "默认" : "Default", render: (r) => TAG(r.isDefault, zh2 ? "默认" : "Default", "—") }
      ],
      form: [
        codeField(zh2, "AC", 32),
        { key: "name", label: zh2 ? "账户名称" : "Name", type: "text", required: true },
        { key: "category", label: zh2 ? "类别" : "Category", type: "select", required: true, options: [{ value: "1", label: zh2 ? "银行" : "Bank" }, { value: "2", label: zh2 ? "现金" : "Cash" }, { value: "3", label: zh2 ? "第三方" : "3rd party" }] },
        { key: "openingBalance", label: zh2 ? "期初余额" : "Opening balance", type: "number" },
        { key: "isDefault", label: zh2 ? "设为默认" : "Default", type: "check" }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v),
        name: v.name,
        category: Number(v.category || 1),
        openingBalance: Number(v.openingBalance || 0),
        isDefault: !!v.isDefault,
        rowVersion: (row == null ? void 0 : row.rowVersion) ?? null
      }),
      fromRow: (r) => ({
        code: String(r.code ?? ""),
        name: String(r.name ?? ""),
        category: String(r.category ?? "1"),
        openingBalance: String(r.openingBalance ?? "0"),
        isDefault: r.isDefault ? "1" : ""
      }),
      newRow: () => ({ code: "", name: "", category: "1", openingBalance: "0", isDefault: "" })
    },
    uoms: {
      activeFilter: true,
      title: zh2 ? "计量单位" : "Units",
      listPath: "/uoms",
      paged: false,
      createPath: "/uoms",
      updatePath: (id) => `/uoms/${id}`,
      deletePath: (id) => `/uoms/${id}`,
      approvePath: (id) => `/uoms/${id}/approve`,
      unapprovePath: (id) => `/uoms/${id}/unapprove`,
      exportPath: "/uoms/export",
      importPath: "/uoms/import",
      templateCsv: String.fromCharCode(65279) + ["编码,名称,单位族", "KG,千克,重量"].join(String.fromCharCode(10)),
      columns: [
        { key: "code", label: zh2 ? "编码" : "Code" },
        { key: "name", label: zh2 ? "名称" : "Name" },
        { key: "unitFamily", label: zh2 ? "单位族" : "Family" },
        { key: "isActive", label: t0(zh2), render: (r) => TAG(r.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") }
      ],
      form: [
        { key: "code", label: zh2 ? "编码" : "Code", type: "text", required: true, hint: zh2 ? "如 KG / M / L · 不超过 16 位" : "e.g. KG / M / L · max 16" },
        { key: "name", label: zh2 ? "名称" : "Name", type: "text", required: true },
        { key: "unitFamily", label: zh2 ? "单位族" : "Family", type: "text", required: true },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v) => ({ code: v.code, name: v.name, unitFamily: v.unitFamily, isActive: !!v.isActive }),
      fromRow: (r) => ({ code: String(r.code ?? ""), name: String(r.name ?? ""), unitFamily: String(r.unitFamily ?? ""), isActive: r.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", unitFamily: "", isActive: "1" })
    },
    handlers: {
      activeFilter: true,
      title: zh2 ? "经手人" : "Handlers",
      listPath: "/staff",
      paged: true,
      createPath: "/staff",
      updatePath: (id) => `/staff/${id}`,
      deletePath: (id) => `/staff/${id}`,
      approvePath: (id) => `/staff/${id}/approve`,
      unapprovePath: (id) => `/staff/${id}/unapprove`,
      exportPath: "/staff/export",
      importPath: "/staff/import",
      templateCsv: String.fromCharCode(65279) + ["工号,姓名,电话", "EMP-DEMO,示例经手人,"].join(String.fromCharCode(10)),
      rowVersionKey: void 0,
      columns: [
        { key: "code", label: zh2 ? "工号" : "No." },
        { key: "name", label: zh2 ? "姓名" : "Name" },
        { key: "phone", label: zh2 ? "电话" : "Phone" },
        { key: "isActive", label: zh2 ? "状态" : "Status", render: (r) => TAG(r.isActive, zh2 ? "在职" : "Active", zh2 ? "离职" : "Left") }
      ],
      form: [
        { ...codeField(zh2, "EMP", 32), label: zh2 ? "工号" : "No." },
        { key: "name", label: zh2 ? "姓名" : "Name", type: "text", required: true },
        { key: "phone", label: zh2 ? "电话" : "Phone", type: "text" },
        { key: "isActive", label: t0(zh2), type: "check" }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v),
        name: v.name,
        departmentId: null,
        positionTitle: null,
        phone: v.phone || null,
        isActive: v.isActive ? !!v.isActive : !!(row == null ? void 0 : row.isActive)
      }),
      fromRow: (r) => ({ code: String(r.code ?? ""), name: String(r.name ?? ""), phone: String(r.phone ?? ""), isActive: r.isActive ? "1" : "" }),
      newRow: () => ({ code: "", name: "", phone: "", isActive: "1" })
    }
  }), [lang2, uoms, cats]);
}
function t0(zh2) {
  return zh2 ? "状态" : "Status";
}
function MasterPage({ kind }) {
  const { lang: lang2 } = useI18n();
  const [uoms, setUoms] = React.useState([]);
  const [cats, setCats] = React.useState([]);
  React.useEffect(() => {
    void Promise.allSettled([
      http.get("/uoms").then((x) => setUoms(asList(x))),
      http.get("/material-categories").then((x) => setCats(asList(x)))
    ]);
  }, []);
  const cfgMap = useConfigs(lang2, uoms, cats);
  const cfg = cfgMap[kind];
  if (!cfg) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-empty", children: "404" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MasterCrud, { cfg }, kind);
}
function MasterCrud({ cfg }) {
  var _a;
  const { t, lang: lang2 } = useI18n();
  const [rows, setRows] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [keyword, setKeyword] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [editing, setEditing] = React.useState(null);
  const [deleting, setDeleting] = React.useState(null);
  const [error, setError] = React.useState("");
  const [activeFilter, setActiveFilter] = React.useState("true");
  const [sel, setSel] = React.useState(/* @__PURE__ */ new Set());
  const pageSize = 15;
  const load = React.useCallback(async () => {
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
  React.useEffect(() => {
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
  const [importResult, setImportResult] = React.useState(null);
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
  async function toggleApproveById(id, approve) {
    if (!cfg.approvePath || !cfg.unapprovePath) return;
    setError("");
    try {
      await http.postVoid(approve ? cfg.approvePath(id) : cfg.unapprovePath(id));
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
        cfg.exportPath ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void http.download(cfg.exportPath, `${cfg.title}.xlsx`), children: t.common.export }) : null,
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t.common.print }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void openEdit(), children: t.common.create }),
        sel.size === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => {
            const id = Number([...sel][0]);
            openEdit({ id });
            setSel(/* @__PURE__ */ new Set());
          }, children: lang2 === "zh-CN" ? "编辑" : "Edit" }),
          cfg.approvePath ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApproveById(Number([...sel][0]), true), children: lang2 === "zh-CN" ? "审核" : "Approve" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApproveById(Number([...sel][0]), false), children: lang2 === "zh-CN" ? "取消审核" : "Un-approve" })
          ] }) : null,
          cfg.deletePath ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => {
            const id = Number([...sel][0]);
            const row = rows.find((r) => Number(r.id) === id) ?? {};
            setDeleting({ row, id, step: false });
          }, children: lang2 === "zh-CN" ? "删除" : "Delete" }) : null
        ] }) : null
      ] }),
      children: [
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        importResult ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: importResult.failed ? "w" : "b", children: `${lang2 === "zh-CN" ? "导入完成" : "Import done"}：${lang2 === "zh-CN" ? "成功" : "success"} ${importResult.success} / ${importResult.total}${importResult.failed && importResult.errors ? " · " + (lang2 === "zh-CN" ? "首条错误" : "first error") + ` 第 ${importResult.errors[0].line} 行：${importResult.errors[0].message}` : ""}` }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: keyword, placeholder: t.bill.keyword, onChange: setKeyword, onEnter: () => {
            setPage(1);
            void load();
          } }),
          cfg.activeFilter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t.common.status,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DshSelect,
              {
                value: activeFilter,
                width: 110,
                onChange: (v) => {
                  setActiveFilter(v);
                  setPage(1);
                },
                options: [{ value: "", label: t.common.all }, { value: "true", label: t.common.enabled }, { value: "false", label: t.common.disabled }]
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
          }, children: t.common.query })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDataTable,
          {
            caption: cfg.title,
            loading,
            rowKey: (r, i) => String(r.id ?? i),
            rows,
            selectable: true,
            selected: sel,
            onSelect: (k2, c) => setSel((prev) => {
              const n2 = new Set(prev);
              if (c) n2.add(k2);
              else n2.delete(k2);
              return n2;
            }),
            onSelectAll: (c) => setSel(c ? new Set(rows.map((r) => String(r.id))) : /* @__PURE__ */ new Set()),
            selectAllChecked: rows.length > 0 && rows.every((r) => sel.has(String(r.id))),
            onRowDoubleClick: (row) => {
              void openEdit(row);
              setSel(/* @__PURE__ */ new Set([String(row.id)]));
            },
            columns: [...cfg.columns.map((c) => ({
              key: c.key,
              title: c.label,
              num: c.num,
              render: c.render ? (r) => c.render(r) : void 0
            })), ...cfg.approvePath ? [{
              key: "isApproved",
              title: lang2 === "zh-CN" ? "审核" : "Approved",
              render: (r) => TAG(r.isApproved, lang2 === "zh-CN" ? "已审核" : "Locked", lang2 === "zh-CN" ? "未审核" : "—")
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
            labels: { total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dsh-pg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t.common.total,
          " ",
          rows.length
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DshDialog,
          {
            open: !!editing,
            title: `${(editing == null ? void 0 : editing.id) ? t.common.edit : t.common.create} · ${cfg.title}`,
            onClose: () => setEditing(null),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setEditing(null), children: t.common.cancel }),
              cfg.approvePath && (editing == null ? void 0 : editing.id) ? ((_a = editing.row) == null ? void 0 : _a.isApproved) ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void toggleApprove(false), children: lang2 === "zh-CN" ? "取消审核" : "Un-approve" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void toggleApprove(true), children: lang2 === "zh-CN" ? "审核" : "Approve" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t.common.save })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t.common.save })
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
                    onChange: (v) => setEditing((e) => e ? { ...e, values: { ...e.values, [f2.key]: v } } : e)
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
                    onChange: (v) => setEditing((e) => e ? { ...e, values: { ...e.values, [f2.key]: v } } : e)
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
            title: `${t.common.del} · ${cfg.title}`,
            onClose: () => setDeleting(null),
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setDeleting(null), children: t.common.cancel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", onClick: () => (deleting == null ? void 0 : deleting.step) ? void doDelete() : setDeleting((d) => d ? { ...d, step: true } : d), children: (deleting == null ? void 0 : deleting.step) ? `${t.common.del}?` : t.common.del })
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [dicts, setDicts] = React.useState([]);
  const [cats, setCats] = React.useState([]);
  const [active, setActive] = React.useState(CAT_TAB);
  const [items, setItems] = React.useState([]);
  const [editing, setEditing] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [showOffDict, setShowOffDict] = React.useState(false);
  const isCat = active === CAT_TAB;
  const loadDicts = React.useCallback(async () => {
    setDicts(asList(await http.get("/dicts")));
  }, []);
  const loadCats = React.useCallback(async () => {
    setCats(asList(await http.get("/material-categories")));
  }, []);
  const loadItems = React.useCallback(async () => {
    if (!active || isCat) return;
    setLoading(true);
    try {
      setItems(asList(await http.get(`/dicts/${active}/items`)).filter((i) => i.isActive || showOffDict));
    } finally {
      setLoading(false);
    }
  }, [active, isCat, showOffDict]);
  React.useEffect(() => {
    void loadDicts();
  }, [loadDicts]);
  React.useEffect(() => {
    void loadCats();
  }, [loadCats]);
  React.useEffect(() => {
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
  const [error2, setError2] = React.useState("");
  async function delRecord(id) {
    if (!active) return;
    if (!window.confirm(zh2 ? "确认删除该记录？删除为「停用留痕」：历史保留；已审核需先取消审核，被引用会被拦截并提示原因。" : "Delete this record? Delete deactivates it; referenced records are rejected with a reason.")) return;
    try {
      await http.del(isCat ? `/material-categories/${id}` : `/dicts/${active}/items/${id}`);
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
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => setEditing({ code: "", name: "", taxRate: "", sort: "0", isEdit: false }), children: t.common.create }),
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
            rowKey: (r) => String(r.id),
            rows: isCat ? cats : items,
            columns: isCat ? [
              { key: "code", title: zh2 ? "编码" : "Code", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: String(r.code) }) },
              { key: "name", title: zh2 ? "名称" : "Name" },
              { key: "sort", title: zh2 ? "排序" : "Order", num: true },
              { key: "__op", title: zh2 ? "操作" : "Ops", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", gap: 6 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => setEditing({ id: Number(r.id), code: String(r.code ?? ""), name: String(r.name ?? ""), taxRate: "", sort: String(r.sort ?? "0"), isEdit: true }), children: zh2 ? "编辑" : "Edit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => void delRecord(Number(r.id)), children: zh2 ? "删除" : "Delete" })
              ] }) }
            ] : [
              { key: "code", title: zh2 ? "编码" : "Code", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: String(r.code) }) },
              { key: "name", title: zh2 ? "名称" : "Name" },
              { key: "taxRate", title: zh2 ? "默认税率%" : "Tax %", num: true, render: (r) => String(r.taxRate ?? "—") },
              { key: "sort", title: zh2 ? "排序" : "Order", num: true },
              { key: "isActive", title: t.common.status, render: (r) => TAG(r.isActive, zh2 ? "启用" : "Active", zh2 ? "停用" : "Inactive") },
              { key: "__op", title: zh2 ? "操作" : "Ops", render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", gap: 6 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => setEditing({ id: Number(r.id), code: String(r.code ?? ""), name: String(r.name ?? ""), taxRate: r.taxRate != null ? String(r.taxRate) : "", sort: String(r.sort ?? "0"), isEdit: true }), children: zh2 ? "编辑" : "Edit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn tx", onClick: () => void delRecord(Number(r.id)), children: zh2 ? "删除" : "Delete" })
              ] }) }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DshDialog,
          {
            open: !!editing,
            title: `${(editing == null ? void 0 : editing.isEdit) ? t.common.edit : t.common.create} · ${isCat ? zh2 ? "物料分类" : "Categories" : active}`,
            onClose: () => setEditing(null),
            wide: true,
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setEditing(null), children: t.common.cancel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void saveItem(), children: t.common.save })
            ] }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-grid g2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "编码" : "Code", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.code) ?? "", onChange: (v) => setEditing((e) => e ? { ...e, code: v } : e) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "名称" : "Name", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.name) ?? "", onChange: (v) => setEditing((e) => e ? { ...e, name: v } : e) }) }),
              !isCat ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "默认税率%" : "Tax %", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.taxRate) ?? "", onChange: (v) => setEditing((e) => e ? { ...e, taxRate: v } : e) }) }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "排序" : "Order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: (editing == null ? void 0 : editing.sort) ?? "0", onChange: (v) => setEditing((e) => e ? { ...e, sort: v } : e) }) })
            ] })
          }
        )
      ]
    }
  );
}
function BatchRuleView() {
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [prefix, setPrefix] = React.useState("");
  const [dateFormat, setDateFormat] = React.useState("YYYYMMDD");
  const [seqDigits, setSeqDigits] = React.useState("4");
  const [sample, setSample] = React.useState("");
  const [msg, setMsg] = React.useState("");
  React.useEffect(() => {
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
      const r = await http.put("/batch-rule", { prefix, dateFormat, seqDigits: digits });
      setSample(r.sample ?? preview);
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
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", onClick: () => void save(), children: t.common.save }),
      children: [
        msg ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "g", children: msg }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ai-card", style: { textAlign: "left", maxWidth: 620 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "前缀（可选）" : "Prefix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: prefix, placeholder: zh2 ? "如 BJ-" : "e.g. BJ-", onChange: (v) => setPrefix(v) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "日期格式" : "Date Format", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DshSelect,
            {
              value: dateFormat,
              onChange: (v) => setDateFormat(v),
              options: [
                { value: "YYYYMMDD", label: zh2 ? "年月日（4位年 + 2位月 + 2位日）" : "YYYYMMDD" },
                { value: "YYYYMM", label: zh2 ? "年月（4位年 + 2位月）" : "YYYYMM" },
                { value: "NONE", label: zh2 ? "不含日期" : "No date" }
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "流水号位数（2-8）" : "Sequence Digits (2-8)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: seqDigits, onChange: (v) => setSeqDigits(v.replace(/\D/g, "")) }) }),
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
  const { t, lang: lang2 } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const [step, setStep] = React.useState(1);
  const [materials, setMaterials] = React.useState([]);
  const [warehouses, setWarehouses] = React.useState([]);
  const [partners, setPartners] = React.useState([]);
  const [accounts, setAccounts] = React.useState([]);
  const [stocks, setStocks] = React.useState([]);
  const [partnersOpen, setPartnersOpen] = React.useState([]);
  const [confirmed, setConfirmed] = React.useState(false);
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  React.useEffect(() => {
    void (async () => {
      try {
        const [m2, w, p2, o] = await Promise.all([
          http.get("/materials?size=200"),
          http.get("/warehouses"),
          http.get("/partners?size=200"),
          http.get("/opening")
        ]);
        setMaterials(asList(m2));
        setWarehouses(asList(w));
        setPartners(asList(p2));
        const od = o;
        setStocks((od.stocks ?? []).map((r) => ({ ...r, batchNo: r.batchNo ?? "", date: r.date ?? "" })));
        setPartnersOpen((od.partners ?? []).map((r) => ({ ...r, date: r.date ?? "" })));
        setConfirmed(!!od.confirmedAt);
        setOpenDate(od.openingDate ?? "");
      } catch (e) {
        setError(e instanceof ApiError ? e.message : "加载失败");
      }
    })();
  }, []);
  const stockTotal = stocks.reduce((s, x) => s + Number(x.amount || 0), 0);
  const partnerNet = partnersOpen.reduce((s, x) => s + Number(x.receivable || 0) - Number(x.payable || 0), 0);
  const accountTotal = accounts.reduce((s, x) => s + Number(x.openingBalance || 0), 0);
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
  const [note, setNote] = React.useState("");
  const [openDate, setOpenDate] = React.useState("");
  async function changeDate(v) {
    setOpenDate(v);
    if (!v) return;
    try {
      await http.putVoid("/opening/date", { date: v });
      setNote(zh2 ? `期初日期已设为 ${v}，区间报表与账龄按此日期归属` : `Opening date set to ${v}`);
      setError("");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "保存失败");
    }
  }
  const stockImpRef = React.useRef(null);
  const prtImpRef = React.useRef(null);
  const [impMsg, setImpMsg] = React.useState("");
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
      const od = o;
      setStocks((od.stocks ?? []).map((r) => ({ ...r, batchNo: r.batchNo ?? "", date: r.date ?? "" })));
      setPartnersOpen((od.partners ?? []).map((r) => ({ ...r, date: r.date ?? "" })));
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
  const whOpts = [{ value: "0", label: "—" }, ...warehouses.map((w) => ({ value: String(w.id), label: w.name }))];
  const pOpts = [{ value: "0", label: "—" }, ...partners.map((p2) => ({ value: String(p2.id), label: p2.name }))];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DshPage, { title: t.open.title, sub: t.open.sub, actions: /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => printList(), children: t.common.print }), children: [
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
      [t.open.step1, t.open.step2, t.open.step3, t.open.step4].map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: confirmed || step === i + 1 ? "b" : "g", children: label }, label))
    ] }),
    step === 1 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t.open.step1, extra: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "text", onClick: () => setStocks((s) => {
      var _a;
      return [...s, { materialId: 0, warehouseId: ((_a = warehouses[0]) == null ? void 0 : _a.id) ?? 0, qty: "0", amount: "0", batchNo: "", date: "" }];
    }), children: [
      "+ ",
      zh2 ? "新增一行" : "Add"
    ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "商品" : "Material" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.report.warehouse }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.open.batch }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.open.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初数量" : "Qty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初金额" : "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        stocks.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r.materialId), onChange: (v) => setRow(stocks, setStocks, i, { materialId: Number(v) }), options: matOpts }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r.warehouseId), onChange: (v) => setRow(stocks, setStocks, i, { warehouseId: Number(v) }), options: whOpts }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r.batchNo, placeholder: zh2 ? "批次号" : "Batch", onChange: (v) => setRow(stocks, setStocks, i, { batchNo: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: r.date, onChange: (v) => setRow(stocks, setStocks, i, { date: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r.qty, onChange: (v) => setRow(stocks, setStocks, i, { qty: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r.amount, onChange: (v) => setRow(stocks, setStocks, i, { amount: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-btn tx red", onClick: () => setStocks((s) => s.filter((_, j) => j !== i)), children: "✕" }) })
        ] }, i)),
        stocks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, style: { color: "var(--fde-color-text-3)" }, children: zh2 ? "尚未录入商品期初" : "No rows" }) }) : null
      ] })
    ] }) }) : null,
    step === 2 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t.open.step2, extra: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsxs(DshButton, { variant: "text", onClick: () => setPartnersOpen((s) => [...s, { partnerId: 0, receivable: "0", payable: "0", date: "" }]), children: [
      "+ ",
      zh2 ? "新增一行" : "Add"
    ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "往来单位" : "Partner" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t.open.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初应收" : "AR" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初应付" : "AP" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: partnersOpen.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: String(r.partnerId), onChange: (v) => setRow(partnersOpen, setPartnersOpen, i, { partnerId: Number(v) }), options: pOpts }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: r.date, onChange: (v) => setRow(partnersOpen, setPartnersOpen, i, { date: v }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r.receivable, onChange: (v) => setRow(partnersOpen, setPartnersOpen, i, { receivable: v }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: r.payable, onChange: (v) => setRow(partnersOpen, setPartnersOpen, i, { payable: v }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-btn tx red", onClick: () => setPartnersOpen((s) => s.filter((_, j) => j !== i)), children: "✕" }) })
      ] }, i)) })
    ] }) }) : null,
    step === 3 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSectionCard, { title: t.open.step3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "dsh-tbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: zh2 ? "账户" : "Account" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: zh2 ? "期初余额" : "Opening" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: accounts.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: a.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.openingBalance })
      ] }, a.id)) })
    ] }) }) : null,
    step === 4 || confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DshSectionCard, { title: t.open.step4, children: [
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
        balanced ? "✓ " + t.open.balanced : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "库存" : "Stock", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: stockTotal.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "往来净" : "Partner net", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: partnerNet.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: zh2 ? "账户" : "Accounts", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: accountTotal.toFixed(2) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshField, { label: t.open.date, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: openDate, onChange: (v) => void changeDate(v) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--fde-color-text-3)", marginTop: 6 }, children: t.open.dateNote })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginTop: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: step === 1, onClick: () => setStep((s) => Math.max(1, s - 1)), children: t.open.prev }),
      confirmed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: step === 4, onClick: () => setStep((s) => Math.min(4, s + 1)), children: t.open.next }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
      !confirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: busy, onClick: () => void saveDraft(), children: t.open.saveDraft }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: busy || (step !== 4 || !balanced), onClick: () => setConfirmOpen(true), children: t.open.confirm })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "primary", disabled: true, children: zh2 ? "已建账" : "Confirmed" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DshDialog,
      {
        open: confirmOpen,
        title: t.open.confirm,
        onClose: () => setConfirmOpen(false),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => setConfirmOpen(false), children: t.common.cancel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { variant: "danger", disabled: busy, onClick: () => void doConfirm(), children: t.open.confirm })
        ] }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "w", children: t.open.warn })
      }
    )
  ] });
}
function setRow(rows, set, i, patch) {
  set(rows.map((r, j) => j === i ? { ...r, ...patch } : r));
}
const num = (v) => v === null || v === void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: String(v) });
const pct = (v) => v === null || v === void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num", children: [
  Math.round(Number(v) * 1e4) / 100,
  "%"
] });
function ReportsView() {
  const { report = "summary" } = useParams();
  const { lang: lang2, t } = useI18n();
  const zh2 = lang2 === "zh-CN";
  const month = todayISO().slice(0, 7);
  const today = todayISO();
  const [filters, setFilters] = React.useState({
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
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [opts, setOpts] = React.useState({ warehouses: [], categories: [], partners: [] });
  React.useEffect(() => {
    void (async () => {
      const safe = (p2) => p2.catch(() => null);
      const [w, c, ps] = await Promise.all([
        safe(http.get("/warehouses")),
        safe(http.get("/material-categories")),
        safe(http.get("/partners?size=200"))
      ]);
      setOpts({
        warehouses: w && "items" in w ? w.items ?? [] : [],
        categories: Array.isArray(c) ? c : [],
        partners: ps && "items" in ps ? ps.items ?? [] : []
      });
    })();
  }, []);
  const def = React.useMemo(() => {
    const defs = {
      summary: {
        title: { zh: "进销存汇总表", en: "Inventory Summary" },
        live: true,
        caliber: zh2 ? "期初 + 收入 − 发出 ＝ 期末 · 成本按移动加权" : "Opening + In − Out = Closing · moving average",
        endpoint: (f2) => `/reports/inventory-summary${qs({ from: f2.from, to: f2.to, warehouseId: f2.warehouseId, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows).filter((r) => r.kind !== "group"),
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "spec", title: zh2 ? "规格" : "Spec" },
          { key: "unit", title: zh2 ? "单位" : "Unit" },
          { key: "category", title: zh2 ? "类别" : "Category" },
          { key: "openQty", title: zh2 ? "期初数量" : "Open Qty", num: true },
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amt", num: true, render: (r) => num(r.openAmount) },
          { key: "inQty", title: zh2 ? "收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amt", num: true, render: (r) => num(r.inAmount) },
          { key: "outQty", title: zh2 ? "发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amt", num: true, render: (r) => num(r.outAmount) },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closePrice", title: zh2 ? "期末均价" : "Close Price", num: true, render: (r) => num(r.closePrice) },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amt", num: true, render: (r) => num(r.closeAmount) }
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
          { key: "warehouseName", title: t.report.warehouse },
          { key: "available", title: zh2 ? "可用" : "Available", num: true },
          { key: "safety", title: zh2 ? "安全库存" : "Safety", num: true },
          { key: "max", title: zh2 ? "最高" : "Max", num: true },
          { key: "suggest", title: zh2 ? "建议补货" : "Suggest", num: true, render: (r) => num(r.suggest) },
          { key: "amount", title: zh2 ? "金额" : "Amount", num: true, render: (r) => num(r.amount) },
          { key: "status", title: t.common.status, render: (r) => {
            const s = String(r.status);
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
          { key: "warehouseId", title: t.report.warehouse },
          { key: "batchDate", title: zh2 ? "批次日期" : "Batch date" },
          { key: "qty", title: zh2 ? "结存数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "结存金额" : "Amount", num: true, render: (r) => num(r.amount) },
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
          { key: "openAmount", title: zh2 ? "期初金额" : "Open Amt", num: true, render: (r) => num(r.openAmount) },
          { key: "inQty", title: zh2 ? "收入数量" : "In Qty", num: true },
          { key: "inAmount", title: zh2 ? "收入金额" : "In Amt", num: true, render: (r) => num(r.inAmount) },
          { key: "outQty", title: zh2 ? "发出数量" : "Out Qty", num: true },
          { key: "outAmount", title: zh2 ? "发出金额" : "Out Amt", num: true, render: (r) => num(r.outAmount) },
          { key: "closeQty", title: zh2 ? "期末数量" : "Close Qty", num: true },
          { key: "closeAmount", title: zh2 ? "期末金额" : "Close Amt", num: true, render: (r) => num(r.closeAmount) }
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
          { key: "share", title: zh2 ? "占比" : "Share", num: true, render: (r) => pct(r.share) },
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
          { key: "marginRate", title: zh2 ? "毛利率" : "Margin", num: true, render: (r) => pct(r.marginRate) },
          { key: "receivable", title: zh2 ? "应收未结" : "Open AR", num: true },
          { key: "share", title: zh2 ? "占比" : "Share", num: true, render: (r) => pct(r.share) }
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
          { key: "usageRate", title: zh2 ? "额度使用率" : "Usage", num: true, render: (r) => pct(r.usageRate) },
          { key: "overLimit", title: zh2 ? "超额" : "Over", render: (r) => r.overLimit ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshStatusTag, { tone: "r", children: "!" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "—" }) }
        ]
      },
      margin: {
        title: { zh: "毛利分析表", en: "Gross Margin" },
        caliber: zh2 ? "销售额 − 移动加权成本 · 分类分组" : "Sales − moving average cost · grouped",
        endpoint: (f2) => `/reports/gross-margin${qs({ from: f2.from, to: f2.to, categoryId: f2.categoryId, keyword: f2.keyword })}`,
        selectRows: (d) => asList(d.rows).filter((r) => r.kind !== "group"),
        columns: [
          { key: "materialCode", title: zh2 ? "编码" : "Code" },
          { key: "materialName", title: zh2 ? "物料名称" : "Name" },
          { key: "category", title: zh2 ? "类别" : "Category" },
          { key: "qty", title: zh2 ? "数量" : "Qty", num: true },
          { key: "amount", title: zh2 ? "销售额" : "Sales", num: true },
          { key: "cost", title: zh2 ? "成本" : "Cost", num: true, render: (r) => num(r.cost) },
          { key: "profit", title: zh2 ? "毛利" : "Profit", num: true, render: (r) => num(r.profit) },
          { key: "marginRate", title: zh2 ? "毛利率" : "Margin", num: true, render: (r) => pct(r.marginRate) }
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
          { key: "cost", title: zh2 ? "销售成本" : "Cost", num: true, render: (r) => num(r.cost) },
          { key: "turns", title: zh2 ? "周转次数" : "Turns", num: true, render: (r) => num(r.turns) },
          { key: "days", title: zh2 ? "周转天数" : "Days", num: true, render: (r) => num(r.days) },
          { key: "achievement", title: zh2 ? "达成" : "Achieve", num: true, render: (r) => pct(r.achievement) }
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
  }, [report, zh2, t]);
  const endpoint = React.useMemo(() => def ? def.endpoint(filters) : "", [def, filters]);
  const load = React.useCallback(async () => {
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
  React.useEffect(() => {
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
          t.report.live
        ] }) : null
      ] }),
      sub: `${t.report.caliber}：${def.caliber}`,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: !data, onClick: () => void http.download(exportPath, `${def.title[zh2 ? "zh" : "en"]}.xlsx`), children: t.common.export }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { disabled: !data, onClick: () => printList(), children: t.common.print })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dsh-filters", children: [
          showFilter("from") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t.report.period,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.from, onChange: (v) => setFilters((f2) => ({ ...f2, from: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "~" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.to, onChange: (v) => setFilters((f2) => ({ ...f2, to: v })) })
          ] }) : null,
          showFilter("asOf") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t.report.asOf,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "date", value: filters.asOf, onChange: (v) => setFilters((f2) => ({ ...f2, asOf: v })) })
          ] }) : null,
          showFilter("period") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t.report.month,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { type: "month", value: filters.period, onChange: (v) => setFilters((f2) => ({ ...f2, period: v })) })
          ] }) : null,
          showFilter("dashboardPeriod") ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshSegmentedInline, { value: filters.dashboardPeriod, onChange: (v) => setFilters((f2) => ({ ...f2, dashboardPeriod: v })) }) : null,
          showFilter("kind") ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-f", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.kind, onChange: (v) => setFilters((f2) => ({ ...f2, kind: v })), options: [{ value: "ar", label: zh2 ? "应收" : "AR" }, { value: "ap", label: zh2 ? "应付" : "AP" }] }) }) : null,
          showFilter("dimension") ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dsh-f", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.dimension, onChange: (v) => setFilters((f2) => ({ ...f2, dimension: v })), options: [{ value: "partner", label: zh2 ? "客户" : "Partner" }, { value: "material", label: zh2 ? "物料" : "Material" }] }) }) : null,
          showFilter("alertsOnly") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { fontSize: 14 }, children: [
            zh2 ? "仅看预警" : "Alerts only",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: filters.alertsOnly, onChange: (e) => setFilters((f2) => ({ ...f2, alertsOnly: e.target.checked })) })
          ] }) : null,
          showFilter("warehouseId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            t.report.warehouse,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.warehouseId, width: 130, onChange: (v) => setFilters((f2) => ({ ...f2, warehouseId: v })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.warehouses.map((w) => ({ value: String(w.id), label: w.name }))] })
          ] }) : null,
          showFilter("categoryId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "分类" : "Category",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.categoryId, width: 130, onChange: (v) => setFilters((f2) => ({ ...f2, categoryId: v })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.categories.map((c) => ({ value: String(c.id), label: c.name }))] })
          ] }) : null,
          showFilter("partnerId") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "往来单位" : "Partner",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshSelect, { value: filters.partnerId, width: 150, onChange: (v) => setFilters((f2) => ({ ...f2, partnerId: v })), options: [{ value: "", label: zh2 ? "全部" : "All" }, ...opts.partners.map((x) => ({ value: String(x.id), label: x.name }))] })
          ] }) : null,
          showFilter("keyword") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "关键字" : "Keyword",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.keyword, onChange: (v) => setFilters((f2) => ({ ...f2, keyword: v })), onEnter: () => void load() })
          ] }) : null,
          showFilter("target") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dsh-f", children: [
            zh2 ? "周转目标" : "Target",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(DshInput, { value: filters.target, width: 90, onChange: (v) => setFilters((f2) => ({ ...f2, target: v })), onEnter: () => void load() })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DshButton, { onClick: () => void load(), children: t.common.query })
        ] }),
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx(DshBanner, { tone: "r", children: error }) : null,
        data ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 13, color: "var(--fde-color-text-3)", marginBottom: 8 }, children: [
          t.report.cutoff,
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
            rowKey: (r, i) => String(r.id ?? i),
            emptyText: t.report.noData,
            columns: def.columns.map((c) => ({
              key: c.key,
              title: c.title,
              num: c.num,
              render: c.render ? (r) => c.render(r) : void 0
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
function navItems(t) {
  return [
    { group: null, label: t.nav.ai, path: "/ai", key: "aib" },
    { group: t.nav.base, label: t.nav.materials, path: "/master/materials", key: "materials" },
    { group: t.nav.base, label: t.nav.partners, path: "/master/partners", key: "partners" },
    { group: t.nav.base, label: t.nav.warehouses, path: "/master/warehouses", key: "warehouses" },
    { group: t.nav.base, label: t.nav.accounts, path: "/master/accounts", key: "accounts" },
    { group: t.nav.base, label: t.nav.uoms, path: "/master/uoms", key: "uoms" },
    { group: t.nav.base, label: t.nav.dicts, path: "/master/dicts", key: "dicts" },
    { group: t.nav.base, label: t.nav.batchRule, path: "/master/batchrule", key: "batchrule" },
    { group: t.nav.base, label: t.nav.handlers, path: "/master/handlers", key: "handlers" },
    { group: t.nav.base, label: t.nav.opening, path: "/master/opening", key: "opening" },
    { group: t.nav.biz, label: t.nav.bills, path: "/bills", key: "bills" },
    { group: t.nav.biz, label: t.nav.po, path: "/bills?type=9", key: "po" },
    { group: t.nav.biz, label: t.nav.pi, path: "/bills?type=1", key: "pi" },
    { group: t.nav.biz, label: t.nav.pr, path: "/bills?type=5", key: "pr" },
    { group: t.nav.biz, label: t.nav.so, path: "/bills?type=2", key: "so" },
    { group: t.nav.biz, label: t.nav.sr, path: "/bills?type=6", key: "sr" },
    { group: t.nav.biz, label: t.nav.transfer, path: "/bills?type=3", key: "transfer" },
    { group: t.nav.biz, label: t.nav.stocktake, path: "/bills?type=4", key: "stocktake" },
    { group: t.nav.biz, label: t.nav.finance, path: "/bills/finance", key: "finance" },
    { group: t.nav.biz, label: t.nav.stock, path: "/stock", key: "stock" },
    { group: t.nav.reports, label: t.report.r11, path: "/reports/dashboard", key: "r11" },
    { group: t.nav.reports, label: t.report.r02, path: "/reports/summary", key: "r02" },
    { group: t.nav.reports, label: t.report.r05, path: "/reports/io", key: "r05" },
    { group: t.nav.reports, label: t.report.r12, path: "/reports/batch-summary", key: "r12" },
    { group: t.nav.reports, label: t.report.r14, path: "/reports/batch-io", key: "r14" },
    { group: t.nav.reports, label: t.report.r13, path: "/reports/batch-status", key: "r13" },
    { group: t.nav.reports, label: t.report.r06, path: "/reports/purchase", key: "r06" },
    { group: t.nav.reports, label: t.report.r07, path: "/reports/sales", key: "r07" },
    { group: t.nav.reports, label: t.report.r09, path: "/reports/margin", key: "r09" },
    { group: t.nav.reports, label: t.report.r08, path: "/reports/ar-ap", key: "r08" },
    { group: t.nav.reports, label: t.report.r10, path: "/reports/turnover", key: "r10" },
    { group: t.nav.reports, label: t.report.r03, path: "/reports/status", key: "r03" },
    { group: t.nav.reports, label: t.report.r04, path: "/reports/aging", key: "r04" },
    { group: t.nav.system, label: t.nav.settings, path: "/system/settings", key: "settings" },
    { group: t.nav.system, label: t.nav.periods, path: "/system/periods", key: "periods" },
    { group: t.nav.system, label: t.nav.audit, path: "/system/audit", key: "audit" }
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
  const { lang: lang2, setLang: setLang2, t } = useI18n();
  const location = useLocation();
  const items = navItems(t);
  const groups = [];
  for (const it of items) if (!groups.includes(it.group)) groups.push(it.group);
  const current = items.filter((x) => x.path !== "/").find((x) => isActive(location.pathname, location.search, x.path)) ?? items[0];
  const grpKind = {
    [t.nav.base]: "base",
    [t.nav.biz]: "biz",
    [t.nav.reports]: "reports",
    [t.nav.system]: "system"
  };
  const [open, setOpen] = React.useState(loadOpenGroups);
  const [menuOpen, setMenuOpen] = React.useState(() => {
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
  React.useEffect(() => {
    try {
      localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(open));
    } catch {
    }
  }, [open]);
  React.useEffect(() => {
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
          title: t.nav.ai,
          onClick: () => {
            try {
              window.dispatchEvent(new CustomEvent("m10.ai.reset"));
            } catch {
            }
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(AiRailIcon, {})
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/master/materials", className: "rail-item" + (location.pathname.startsWith("/master") ? " on" : ""), title: t.nav.base, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "base" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bills", className: "rail-item" + (location.pathname.startsWith("/bills") || location.pathname.startsWith("/stock") ? " on" : ""), title: t.nav.biz, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "biz" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reports/dashboard", className: "rail-item" + (location.pathname.startsWith("/reports") ? " on" : ""), title: t.nav.reports, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "reports" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/system/settings", className: "rail-item" + (location.pathname.startsWith("/system") ? " on" : ""), title: t.nav.system, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrpIcon, { kind: "system" }) }),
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
        const inGroup = items.filter((x) => x.group === g);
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
          }, children: t.common.lock }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/system/settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dsh-btn sm", children: t.common.settings }) })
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
    { className: "fde-root", style: { height: "100vh", overflow: "auto" } },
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
      ctx.slots.register({ name: "main", key: NS, locale: NS }, Root);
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
