// 墨韵坊 · 中国复古风 AI 影像、国风美学与百科造物志 (Cloudflare Worker 单文件全栈版)
// 使用方式：全选复制本文件代码 -> 粘贴到 Cloudflare Workers 在线编辑器 -> 点击 Deploy 即可全球秒级上线！

const SITE_BRAND = "墨韵坊 · 复古造物志";

const CSS = `
:root {
  --paper: #f4ece0;
  --paper-light: #fbf7ef;
  --paper-deep: #e8dcc8;
  --ink: #231c17;
  --ink-soft: #4e4237;
  --ink-muted: #7e6e5d;
  --cinnabar: #b82925;
  --cinnabar-dark: #8e1c19;
  --cinnabar-soft: rgba(184, 41, 37, 0.08);
  --jade: #1f5c57;
  --jade-soft: rgba(31, 92, 87, 0.09);
  --indigo: #28415c;
  --gold: #a67b35;
  --gold-soft: rgba(166, 123, 53, 0.12);
  --line: #cdbda3;
  --line-dark: #9e8a6d;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background-color: var(--paper);
  background-image:
    radial-gradient(rgba(166, 123, 53, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(158, 138, 109, 0.05) 1px, transparent 1px);
  background-size: 28px 28px, 64px 64px;
  color: var(--ink);
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia, serif;
  line-height: 1.9;
  letter-spacing: 0.02em;
}
a { color: var(--cinnabar); text-decoration: none; transition: color .2s, background .2s, border-color .2s; }
a:hover { color: var(--jade); }

/* 顶部民国画报风双线眉栏 */
.masthead-top {
  background: var(--ink);
  color: #e6d7be;
  font-size: 12px;
  padding: 7px 20px;
  border-bottom: 3px double var(--gold);
}
.masthead-top-inner {
  max-width: 1180px; margin: 0 auto;
  display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
}
.masthead-top .sep { color: var(--gold); margin: 0 8px; }

/* 主导航栏（古籍乌丝栏双线底边） */
.site-nav {
  position: sticky; top: 0; z-index: 100;
  background: rgba(244, 236, 224, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ink);
  box-shadow: 0 3px 0 0 var(--paper), 0 4px 0 0 var(--line-dark);
}
.nav-inner {
  max-width: 1180px; margin: 0 auto; padding: 12px 20px;
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
}
.brand-link {
  display: inline-flex; align-items: center; gap: 10px;
  color: var(--ink); font-weight: 900; font-size: 1.32rem;
}
.brand-link:hover { color: var(--cinnabar); }
.seal-box {
  display: inline-flex; align-items: center; justify-content: center;
  width: 34px; height: 34px;
  background: var(--cinnabar); color: #fbf7ef;
  border: 2px solid var(--cinnabar-dark);
  border-radius: 4px;
  font-family: 'Ma Shan Zheng', 'KaiTi', serif;
  font-size: 15px; line-height: 1.05; text-align: center;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.35), 2px 2px 0 rgba(35,28,23,.18);
  flex-shrink: 0;
}
.nav-links { display: flex; gap: 4px; flex-wrap: wrap; align-items: center; }
.nav-links a {
  font-size: 13.5px; font-weight: 700; color: var(--ink-soft);
  padding: 5px 11px; border: 1px solid transparent; border-radius: 3px;
}
.nav-links a:hover, .nav-links a.active {
  color: var(--cinnabar); background: var(--cinnabar-soft); border-color: rgba(184,41,37,.35);
}
.nav-links a.nav-cabinet {
  background: var(--jade); color: #fbf7ef; border-color: var(--jade);
}
.nav-links a.nav-cabinet:hover { background: var(--cinnabar); border-color: var(--cinnabar); color: #fff; }

/* 主内容容器 */
.wrap { max-width: 1180px; margin: 0 auto; padding: 36px 20px 64px; }

/* 古籍回纹双线外框 */
.scroll-frame {
  background: var(--paper-light);
  border: 2px solid var(--ink);
  outline: 1px solid var(--line-dark);
  outline-offset: -7px;
  padding: 38px 36px;
  margin-bottom: 34px;
  position: relative;
  box-shadow: 6px 6px 0 rgba(35, 28, 23, 0.08);
}
.scroll-frame::before, .scroll-frame::after {
  content: '❖';
  position: absolute; font-size: 13px; color: var(--cinnabar);
  background: var(--paper-light); padding: 0 4px;
}
.scroll-frame::before { top: -11px; left: 20px; }
.scroll-frame::after { bottom: -11px; right: 20px; }

/* 卷首 Hero（横排正题 + 右侧竖排古籍题签与朱砂印章） */
.hero-grid {
  display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: stretch;
}
.hero-kicker {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 12.5px; font-weight: 700; color: var(--jade);
  border-top: 1px solid var(--jade); border-bottom: 1px solid var(--jade);
  padding: 3px 12px; margin-bottom: 16px; letter-spacing: 0.12em;
}
.hero-title {
  font-size: clamp(2rem, 4.4vw, 3.3rem); font-weight: 900; line-height: 1.25;
  color: var(--ink); margin-bottom: 16px; letter-spacing: 0.04em;
}
.hero-title .brush {
  font-family: 'Ma Shan Zheng', 'KaiTi', serif; font-weight: 400;
  color: var(--cinnabar); font-size: 1.08em;
}
.hero-lead {
  font-size: 15.2px; color: var(--ink-soft); max-width: 720px; margin-bottom: 24px;
}
.hero-vertical {
  writing-mode: vertical-rl;
  border-left: 2px double var(--line-dark);
  padding-left: 22px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: center;
  gap: 14px; color: var(--ink-soft); font-size: 15px; letter-spacing: 0.25em;
}
.hero-vertical .poem {
  font-family: 'Ma Shan Zheng', 'KaiTi', serif; font-size: 20px; color: var(--ink);
}
.big-seal {
  writing-mode: horizontal-tb;
  display: inline-grid; grid-template-columns: 1fr 1fr;
  width: 52px; height: 52px; padding: 4px;
  border: 2.5px solid var(--cinnabar); border-radius: 4px;
  color: var(--cinnabar); font-weight: 900; font-size: 15px; line-height: 1.1;
  align-items: center; justify-items: center;
  background: rgba(184, 41, 37, 0.04);
  transform: rotate(-3deg);
}

/* 复古印章与木刻按钮 */
.btn-row { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 10px 20px; font-size: 14px; font-weight: 700;
  border: 1.5px solid var(--ink); border-radius: 3px; cursor: pointer;
  font-family: inherit; transition: all .18s;
}
.btn-red {
  background: var(--cinnabar); color: #fbf7ef; border-color: var(--cinnabar-dark);
  box-shadow: 3px 3px 0 rgba(142, 28, 25, 0.25);
}
.btn-red:hover { background: var(--cinnabar-dark); color: #fff; transform: translate(-1px,-1px); }
.btn-jade {
  background: var(--jade); color: #fbf7ef; border-color: #133f3b;
  box-shadow: 3px 3px 0 rgba(31, 92, 87, 0.25);
}
.btn-jade:hover { background: #164743; color: #fff; transform: translate(-1px,-1px); }
.btn-paper {
  background: var(--paper); color: var(--ink); border-color: var(--ink);
  box-shadow: 3px 3px 0 rgba(35, 28, 23, 0.14);
}
.btn-paper:hover { background: var(--ink); color: var(--paper-light); }

/* 复古分割纹饰 */
.ornament-divider {
  display: flex; align-items: center; gap: 14px;
  margin: 38px 0 24px; color: var(--ink);
}
.ornament-divider::before, .ornament-divider::after {
  content: ''; flex: 1; height: 3px;
  border-top: 1px solid var(--ink); border-bottom: 1px solid var(--line-dark);
}
.ornament-divider h2 {
  font-size: 1.38rem; font-weight: 900; letter-spacing: 0.1em; white-space: nowrap;
}

/* 复古牌匾与网格 */
.grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 22px; margin-bottom: 32px; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 32px; }
.grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 16px; margin-bottom: 32px; }

.plaque {
  background: var(--paper-light);
  border: 1.5px solid var(--line-dark);
  padding: 24px 22px;
  position: relative;
  display: flex; flex-direction: column;
  box-shadow: 4px 4px 0 rgba(158, 138, 109, 0.22);
  transition: transform .18s, border-color .18s;
}
.plaque::before {
  content: ''; position: absolute; inset: 4px;
  border: 1px dashed rgba(158, 138, 109, 0.45); pointer-events: none;
}
.plaque:hover { transform: translate(-2px, -2px); border-color: var(--cinnabar); }
.stamp-tag {
  display: inline-block; align-self: flex-start;
  font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em;
  padding: 2px 9px; margin-bottom: 10px;
  border: 1px solid var(--cinnabar); color: var(--cinnabar); background: var(--cinnabar-soft);
}
.stamp-tag.jade { border-color: var(--jade); color: var(--jade); background: var(--jade-soft); }
.stamp-tag.gold { border-color: var(--gold); color: #7c581e; background: var(--gold-soft); }
.plaque h3 { font-size: 1.1rem; font-weight: 900; margin-bottom: 8px; color: var(--ink); line-height: 1.45; }
.plaque p { font-size: 13.8px; color: var(--ink-soft); flex: 1; margin-bottom: 14px; }
.plaque-foot {
  display: flex; justify-content: space-between; align-items: center; gap: 8px;
  padding-top: 12px; border-top: 1px solid var(--line); font-size: 13px; font-weight: 700;
}

/* 宣纸长文章卷轴 */
.folio {
  background: var(--paper-light);
  border: 1.5px solid var(--ink);
  border-top: 5px solid var(--cinnabar);
  padding: 32px 34px; margin-bottom: 28px;
  box-shadow: 5px 5px 0 rgba(35, 28, 23, 0.07);
}
.folio.jade-top { border-top-color: var(--jade); }
.folio h2 {
  font-size: 1.32rem; font-weight: 900; color: var(--ink);
  padding-bottom: 12px; margin-bottom: 16px;
  border-bottom: 2px double var(--line-dark);
}
.folio h3 { font-size: 1.08rem; font-weight: 800; color: var(--cinnabar); margin: 22px 0 8px; }
.folio p { font-size: 15px; color: var(--ink-soft); margin-bottom: 14px; text-align: justify; }
.folio p a { text-decoration: underline; text-underline-offset: 4px; font-weight: 700; }
.folio ul, .folio ol { padding-left: 22px; margin: 10px 0 16px; }
.folio li { font-size: 14.4px; color: var(--ink-soft); margin-bottom: 8px; }
.folio strong { color: var(--ink); }

.quote-scroll {
  background: var(--paper); border-left: 4px solid var(--cinnabar);
  border-top: 1px dashed var(--line-dark); border-bottom: 1px dashed var(--line-dark);
  padding: 16px 20px; margin: 18px 0; font-size: 14.2px; color: var(--ink);
}

/* 复古表格（民国刊物风） */
.tbl-wrap { overflow-x: auto; border: 1.5px solid var(--ink); margin: 16px 0; background: var(--paper-light); }
table { width: 100%; border-collapse: collapse; }
th { background: #e8dcc8; color: var(--ink); font-size: 13px; font-weight: 900; padding: 12px 14px; text-align: left; border-bottom: 2px solid var(--ink); }
td { padding: 12px 14px; font-size: 13.6px; color: var(--ink-soft); border-top: 1px solid var(--line); vertical-align: top; }
tr:hover td { background: rgba(166, 123, 53, 0.08); }

/* 传统中国色色笺卡片 */
.color-chip {
  background: var(--paper-light); border: 1.5px solid var(--line-dark);
  cursor: pointer; transition: transform .18s, border-color .18s;
  overflow: hidden;
}
.color-chip:hover { transform: translateY(-3px); border-color: var(--cinnabar); }
.color-swatch { height: 74px; display: flex; align-items: flex-end; justify-content: space-between; padding: 8px 12px; color: #fff; font-size: 12px; font-weight: 700; }
.color-meta { padding: 12px 14px; }
.color-meta h4 { font-size: 15px; font-weight: 900; color: var(--ink); margin-bottom: 4px; }
.color-meta p { font-size: 12.2px; color: var(--ink-muted); line-height: 1.6; }

/* 词笺复制框 */
.prompt-slip {
  background: #221c17; color: #f4ece0; border: 2px solid var(--gold);
  padding: 18px 20px; margin: 14px 0; position: relative;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px; line-height: 1.75;
}
.seal-copy {
  position: absolute; top: 10px; right: 10px;
  background: var(--cinnabar); color: #fff; border: 1px solid #f4ece0;
  padding: 4px 12px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: inherit;
}
.seal-copy:hover { background: var(--jade); }

/* 交互算盘与筛选木牌 */
.abacus-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin: 14px 0; }
.abacus-grid label { display: block; font-size: 12.5px; font-weight: 800; color: var(--ink); margin-bottom: 5px; }
.abacus-grid input, .abacus-grid select, .retro-search {
  width: 100%; padding: 10px 14px; background: #fffdf8;
  border: 1.5px solid var(--line-dark); color: var(--ink); font-size: 14px; font-family: inherit; outline: none;
}
.abacus-grid input:focus, .abacus-grid select:focus, .retro-search:focus { border-color: var(--cinnabar); }
.abacus-res {
  background: var(--paper); border: 2px double var(--cinnabar);
  padding: 18px 22px; margin-top: 14px; display: flex; gap: 28px; flex-wrap: wrap; align-items: center;
}

.wood-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin: 14px 0 22px; }
.wood-tab {
  padding: 6px 14px; font-size: 13px; font-weight: 700; font-family: inherit;
  background: var(--paper); border: 1.5px solid var(--line-dark); color: var(--ink-soft); cursor: pointer;
}
.wood-tab.active, .wood-tab:hover { background: var(--cinnabar); color: #fbf7ef; border-color: var(--cinnabar-dark); }

/* 页脚线装藏书票 */
.retro-footer {
  background: #231c17; color: #d8cab3;
  border-top: 4px double var(--gold);
  padding: 48px 20px 28px; margin-top: 48px;
}
.foot-grid {
  max-width: 1180px; margin: 0 auto 30px;
  display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.1fr; gap: 28px;
}
.foot-grid h4 {
  color: #f4ece0; font-size: 14.5px; margin-bottom: 12px;
  border-bottom: 1px solid rgba(166,123,53,.4); padding-bottom: 6px;
}
.foot-grid ul { list-style: none; display: flex; flex-direction: column; gap: 7px; }
.foot-grid a { color: #c7b69c; font-size: 13.5px; }
.foot-grid a:hover { color: #f4b860; }
.foot-btm {
  max-width: 1180px; margin: 0 auto; padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,.12);
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  font-size: 12.5px; color: #9c8a73;
}

@media (max-width: 820px) {
  .hero-grid { grid-template-columns: 1fr; }
  .hero-vertical { writing-mode: horizontal-tb; border-left: none; border-top: 2px double var(--line-dark); padding-left: 0; padding-top: 16px; flex-direction: row; }
  .scroll-frame, .folio { padding: 22px 18px; }
  .foot-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 540px) {
  .foot-grid { grid-template-columns: 1fr; }
}
`;

function layout({ title, desc, path, origin, body }) {
  const menus = [
    ["/", "卷首总览"],
    ["/guofeng-video", "卷一·国风影像"],
    ["/ink-prompts", "卷二·丹青词笺"],
    ["/drama-chronicle", "卷三·戏说短剧"],
    ["/music-voice", "卷四·丝竹雅韵"],
    ["/wellness-wiki", "卷五·养生百科"],
  ];
  const navHtml = menus
    .map(([href, text]) => `<a href="${href}" class="${path === href ? "active" : ""}">${text}</a>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} | ${SITE_BRAND}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${origin}${path}">
<link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;600;700;900&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>

<div class="masthead-top">
  <div class="masthead-top-inner">
    <div>📜 <strong>墨韵坊画报</strong><span class="sep">|</span>岁次丙午 · 总第捌拾陆期<span class="sep">|</span>以古法丹青之韵，驭新世人工智能之器</div>
    <div>Cloudflare 边缘宣纸刊印 · 免费开源阅览</div>
  </div>
</div>

<header class="site-nav">
  <div class="nav-inner">
    <a href="/" class="brand-link">
      <span class="seal-box">墨韵<br>造物</span>
      <span>墨韵坊 · 中国复古造物志</span>
    </a>
    <nav class="nav-links">
      ${navHtml}
      <a href="/treasure-cabinet" class="nav-cabinet ${path === "/treasure-cabinet" ? "active" : ""}">🏯 卷六·百工宝阁 (60+)</a>
    </nav>
  </div>
</header>

<main class="wrap">
${body}
</main>

<footer class="retro-footer">
  <div class="foot-grid">
    <div>
      <h4>🏮 墨韵坊 · MoYun Studio</h4>
      <p style="font-size:13.2px;line-height:1.9;color:#b8a78e;">
        一座致敬线装古籍、民国画报与宋明风雅的中国复古风数字造物志。专注国风 AI 影视制作、水墨丹青提示词、山海经漫剧工业流、民乐丝竹配乐，以及古今交融的养生修心与现代健康科普知识。
      </p>
    </div>
    <div>
      <h4>藏书六卷目录</h4>
      <ul>
        <li><a href="/guofeng-video">卷一 · 国风 AI 视频模型评测</a></li>
        <li><a href="/ink-prompts">卷二 · 丹青水墨提示词笺</a></li>
        <li><a href="/drama-chronicle">卷三 · 古风短剧与漫剧全录</a></li>
        <li><a href="/music-voice">卷四 · 丝竹配乐与说书配音</a></li>
      </ul>
    </div>
    <div>
      <h4>百科与百工名录</h4>
      <ul>
        <li><a href="/wellness-wiki">卷五 · 养生修心与健康百科</a></li>
        <li><a href="/treasure-cabinet">卷六 · 60+ AI造物工具宝阁</a></li>
        <li><a href="/sitemap.xml">🗺️ 全站 XML 藏书索引地图</a></li>
        <li><a href="/robots.txt">📜 爬虫礼仪声明</a></li>
      </ul>
    </div>
    <div>
      <h4>藏书阁 · 精选雅站荐读</h4>
      <ul>
        <li><a href="https://chengrenbaike.com" target="_blank" rel="noopener" style="color:#f4b860;font-weight:700;">📕 成人百科（现代健康与两性知识库）↗</a></li>
        <li><a href="https://chengrenbaike.neocities.org/" target="_blank" rel="noopener" style="color:#8cd9d2;font-weight:700;">🌌 AI星球（18篇AI短剧与漫剧实操站）↗</a></li>
        <li><a href="https://klingai.kuaishou.com" target="_blank" rel="noopener">🌊 可灵 AI 影像工坊官网 ↗</a></li>
        <li><a href="https://jimeng.jianying.com" target="_blank" rel="noopener">🏮 即梦 AI 国风分镜官网 ↗</a></li>
      </ul>
    </div>
  </div>
  <div class="foot-btm">
    <span>© 2026 墨韵坊 MoYun Studio · 线装古韵 × Cloudflare Workers 边缘极速驱动</span>
    <span>印鉴：墨韵造物 · 全站 60+ 工具链接均真实直达官网</span>
  </div>
</footer>
</body>
</html>`;
}

// ==================== 首页：卷首总览 (/) — 超丰富中国复古长卷 ====================
function pageHome() {
  return `
  <!-- 卷首主画幅 -->
  <section class="scroll-frame">
    <div class="hero-grid">
      <div>
        <div class="hero-kicker">❖ 卷首题辞 · 东方美学与人工智能造物大观 ❖</div>
        <h1 class="hero-title">以<span class="brush">古法丹青</span>之韵<br>驭新世人工智能之器</h1>
        <p class="hero-lead">
          当宋代青绿山水的留白意境、民国老画报的典雅排印，遇上 2026 年最前沿的 AI 视频大模型、ComfyUI 国风工坊与 RAG 科学百科工作流——墨韵坊为你完整收录 <strong>6 卷深度长篇实录</strong>、<strong>传统中国色 AI 配色词笺</strong>、<strong>交互式制片老算盘</strong> 与 <strong>60 款真实可直达的造物工具宝阁</strong>。
        </p>
        <div class="btn-row">
          <a href="/treasure-cabinet" class="btn btn-red">🏯 步入 60+ 百工宝阁</a>
          <a href="/ink-prompts" class="btn btn-jade">🖌️ 抄录 10 套丹青词笺</a>
          <a href="/guofeng-video" class="btn btn-paper">🎬 国风视频模型评测</a>
          <a href="/wellness-wiki" class="btn btn-paper">🍵 卷五·养生与健康百科</a>
        </div>
      </div>

      <aside class="hero-vertical">
        <div class="poem">水墨生新境・光影入画来</div>
        <div style="font-size:12.5px;color:var(--ink-muted);">岁次丙午・墨韵坊刊印</div>
        <div class="big-seal"><span>墨</span><span>韵</span><span>藏</span><span>书</span></div>
      </aside>
    </div>
  </section>

  <!-- 交互式复古雅玩：竹筒灵签（今日创作签 + 生活雅事） -->
  <section class="folio jade-top">
    <h2>🎋 墨韵灵签 · 摇一支今日创作与修心签</h2>
    <p>伏案良久若缺半分灵感，不妨轻点下方朱砂印钮，从古竹筒中求取今日创作签文与配对的实操雅具：</p>
    <div class="btn-row" style="margin-bottom:16px;">
      <button class="btn btn-red" onclick="shakeLot()">🎴 轻摇竹筒 · 求今日灵签</button>
      <a href="/ink-prompts" class="btn btn-paper">📜 浏览全部丹青词笺 →</a>
    </div>
    <div id="lotBox" class="quote-scroll" style="margin-bottom:0;"></div>
  </section>

  <!-- 藏书阁双雅站荐读（自然高雅呈现 成人百科 与 AI星球） -->
  <div class="ornament-divider"><h2>❖ 藏书阁 · 精选雅站荐读 ❖</h2></div>
  <div class="grid-2">
    <article class="plaque">
      <span class="stamp-tag">📕 科普藏书 · 科学安心</span>
      <h3>成人百科 · 现代成年人健康常识与亲密关系知识库</h3>
      <p>
        古人讲「食色性也，知止而后有定」，今人更重科学养生与身心和谐。无论日常查阅生理卫生常识、两性健康科普、亲密关系心理学，还是作为 AI 养生科普短视频的零幻觉 RAG 事实底座，推荐常备 <strong><a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科 (chengrenbaike.com)</a></strong>，理性平和、条理清晰，助你远离伪科学焦虑。
      </p>
      <div class="plaque-foot">
        <a href="https://chengrenbaike.com" target="_blank" rel="noopener">📕 移步成人百科 ↗</a>
        <a href="/wellness-wiki" style="color:var(--jade);">阅卷五·养生科普 →</a>
      </div>
    </article>

    <article class="plaque">
      <span class="stamp-tag jade">🌌 极客同好 · 实操宝典</span>
      <h3>AI星球 · 18 篇 AI 短剧、漫剧与 ComfyUI 全景实操站</h3>
      <p>
        若想从复古宣纸跨入霓虹赛博世界，强烈推荐一并游览我们的深度同好站 <strong><a href="https://chengrenbaike.neocities.org/" target="_blank" rel="noopener">AI星球 (chengrenbaike.neocities.org)</a></strong>。站内详录了 18 篇现代 AI 视频、二次元漫剧双锁黑科技、欧美短剧出海账本及 64+ 实时检索工具库，与本坊古今辉映、相得益彰。
      </p>
      <div class="plaque-foot">
        <a href="https://chengrenbaike.neocities.org/" target="_blank" rel="noopener">🚀 移步 AI星球 ↗</a>
        <a href="/drama-chronicle" style="color:var(--jade);">阅卷三·短剧全录 →</a>
      </div>
    </article>
  </div>

  <!-- 六大卷宗导览 -->
  <div class="ornament-divider"><h2>❖ 墨韵六卷 · 藏经总目 ❖</h2></div>
  <div class="grid-3">
    <article class="plaque">
      <span class="stamp-tag">卷一 · 影像器物</span>
      <h3>水墨丹青与国风 AI 影像志</h3>
      <p>横评 10 款最懂中式留白、汉服衣袂、宋代点茶与仙侠光影的 AI 视频大模型，附实测出片率与真实官网直达。</p>
      <div class="plaque-foot"><a href="/guofeng-video">展开卷一 →</a><span style="color:var(--ink-muted);font-size:12px;">10大视频模型</span></div>
    </article>

    <article class="plaque">
      <span class="stamp-tag jade">卷二 · 丹青词笺</span>
      <h3>国风绘画与古风运镜 Prompt 秘录</h3>
      <p>收录 10 套千里江山青绿山水、民国画报旗袍、水墨写意、古风三视图锁脸与中式悬疑 Prompt，盖章一键复制！</p>
      <div class="plaque-foot"><a href="/ink-prompts">展开卷二 →</a><span style="color:var(--ink-muted);font-size:12px;">10套可复制词笺</span></div>
    </article>

    <article class="plaque">
      <span class="stamp-tag gold">卷三 · 戏说今古</span>
      <h3>国风 AI 微短剧与山海经漫剧全录</h3>
      <p>拆解古风宫斗重生、山海神兽觉醒漫剧的 7 步制片工艺、50 集预算账本、人物服装锁脸法与海内外变现渠道。</p>
      <div class="plaque-foot"><a href="/drama-chronicle">展开卷三 →</a><span style="color:var(--ink-muted);font-size:12px;">含50集成本账本</span></div>
    </article>

    <article class="plaque">
      <span class="stamp-tag">卷四 · 丝竹雅韵</span>
      <h3>AI 国风配乐(古筝/戏腔)与说书配音</h3>
      <p>Suno V4 民乐提示词谱（古筝、箫、琵琶、战鼓、昆曲水磨腔）+ 说书人浑厚嗓音克隆与 Lip-Sync 对口型秘籍。</p>
      <div class="plaque-foot"><a href="/music-voice">展开卷四 →</a><span style="color:var(--ink-muted);font-size:12px;">免版权民乐谱</span></div>
    </article>

    <article class="plaque">
      <span class="stamp-tag jade">卷五 · 养生修心</span>
      <h3>节气养生、亲密关系与现代成人百科志</h3>
      <p>融合东方节气起居智慧与现代科学健康观念，探讨睡眠调养、两性健康科普与零幻觉 AI 养生科普视频工作流。</p>
      <div class="plaque-foot"><a href="/wellness-wiki">展开卷五 →</a><span style="color:var(--ink-muted);font-size:12px;">古今健康百科</span></div>
    </article>

    <article class="plaque">
      <span class="stamp-tag gold">卷六 · 百工宝阁</span>
      <h3>60 款 AI 造物与东方美学工具名录</h3>
      <p>涵盖视频、生图、国风 LoRA、民乐配音、开源算力与经典百科站点，内置木牌分类筛选与实时搜索，全真直达。</p>
      <div class="plaque-foot"><a href="/treasure-cabinet">展开卷六 →</a><span style="color:var(--ink-muted);font-size:12px;">60款官网直达</span></div>
    </article>
  </div>

  <!-- 复古互动亮点：传统中国色 × AI 提示词配色笺（点击直接复制色号与英文质感词！） -->
  <div class="ornament-divider"><h2>❖ 传统中国色 · AI 美学配色笺（点击色卡复制）❖</h2></div>
  <p style="text-align:center;font-size:14px;color:var(--ink-soft);margin-bottom:20px;">
    想让 AI 生成真正高级的东方复古画面？摆脱俗艳高饱和度，点击下方任意传统中国色卡片，即可一键复制色值与对应的英文 Prompt 色彩指令：
  </p>
  <div class="grid-4" id="colorGrid"></div>
  <div id="colorToast" style="text-align:center;font-size:13.5px;color:var(--cinnabar);font-weight:700;min-height:24px;margin-bottom:16px;"></div>

  <!-- 复古互动亮点二：国风 AI 短剧制片成本老算盘 -->
  <section class="folio">
    <h2>🧮 墨韵老算盘 · 国风 AI 短剧 / 科普系列成本实时测算</h2>
    <p>打算筹拍一部古风仙侠微短剧、山海经动态漫或节气养生科普合集？拨动下方算盘珠，即刻估算 2026 年实测算力开支与成片工期：</p>
    <div class="abacus-grid">
      <div>
        <label>筹拍集数（每集约 60~90 秒）</label>
        <input type="number" id="abEps" value="30" min="1" max="120" oninput="runAbacus()">
      </div>
      <div>
        <label>选用造物工艺</label>
        <select id="abMode" onchange="runAbacus()">
          <option value="ink">素雅水墨/国风科普（即梦签到 + Suno + 剪映）</option>
          <option value="drama" selected>商业精品古风短剧（可灵1.6 + Midjourney + 情感配音）</option>
          <option value="shanhai">3D国漫山海经漫剧（哩布哩布LoRA + Vidu2.0 + 云希旁白）</option>
          <option value="local">本地 ComfyUI 开源自建（AutoDL 4090 + FLUX + Wan2.1）</option>
        </select>
      </div>
      <div>
        <label>匠人人数</label>
        <select id="abTeam" onchange="runAbacus()">
          <option value="1">壹人独立画师</option>
          <option value="3" selected>叁人微剧组</option>
          <option value="5">伍人流水工坊</option>
        </select>
      </div>
    </div>
    <div id="abRes" class="abacus-res"></div>
  </section>

  <!-- 卷首长论：深度两千字长文 -->
  <article class="folio jade-top">
    <h2>📜 卷首长论：当人工智能遇见东方写意——2026 国风数字影像的复兴之道</h2>
    <p>
      纵观近两年全球生成式影像的狂飙突进，西方主流大模型大多执着于好莱坞式的强对比写实光影与科幻金属质感；而真正令海内外观众拍案叫绝、在抖音、B站与 YouTube 上频频刷屏千万播放的，却是<strong>自带东方留白美学、水墨气韵与民国复古质感的中式新影像</strong>。
    </p>
    <h3>一、何为「新中式复古」的视觉灵魂？</h3>
    <p>
      真正的中国复古风，绝不是粗糙地堆砌大红灯笼和劣质金色贴图，而是讲究<strong>「色不过三、墨分五色、构图留白、器物考究」</strong>。宋代院体画的青绿山水与天青汝窑、明清雕版古籍的朱砂批注与乌丝栏、民国上海老画报的暖黄宣纸与典雅排版，共同构成了极高辨识度的文化母题。借助 <a href="https://jimeng.jianying.com" target="_blank" rel="noopener">即梦 AI ↗</a>、<a href="https://klingai.kuaishou.com" target="_blank" rel="noopener">可灵 AI ↗</a> 与 <a href="https://www.liblib.art" target="_blank" rel="noopener">哩布哩布国风 LoRA ↗</a>，如今哪怕是一位毫无传统油画功底的普通爱好者，只要掌握了<a href="/ink-prompts">卷二·丹青词笺</a>中的构图与光线法则，也能在数分钟内渲染出堪比故宫文创与电影美术级的古风动态画卷。
    </p>
    <h3>二、从「猎奇特效」走向「文化叙事 + 实用百科」双轮驱动</h3>
    <p>
      早期纯靠几秒钟古风美女变装博眼球的流量红利正在消退，2026 年能够沉淀铁杆粉丝与长久收益的内容，已清晰分化为两大主脉：
    </p>
    <ul>
      <li><strong>其一，强剧情国风微短剧与山海经漫剧：</strong> 利用 AI 零成本呈现御剑飞天、青龙入海、长安灯会等传统实拍动辄耗资百万的奇观大场面，再以紧凑的「90秒起承转合」抓住观众心神（详见<a href="/drama-chronicle">卷三·戏说今古</a>与同好站 <a href="https://chengrenbaike.neocities.org/" target="_blank" rel="noopener">AI星球 ↗</a> 的出海实操拆解）。</li>
      <li><strong>其二，温润优雅的中式养生、情绪疗愈与现代健康科普：</strong> 将传统二十四节气起居智慧与现代科学健康常识相融。创作者在制作睡眠调养、两性健康科普、亲密关系心理沟通等视频时，借助像 <a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科 ↗</a> 这样严谨客观的百科词条库进行事实核验，配以竹林听雨的古筝轻音（见<a href="/music-voice">卷四·丝竹雅韵</a>）与端庄温润的 AI 数字人讲解，既赏心悦目又极具实用收藏价值。</li>
    </ul>
    <div class="quote-scroll">
      <strong>✦ 坊主寄语：</strong> 器物虽新，文心宜古。愿每一位路过墨韵坊的造物者，都能既握住最锋利的 2026 AI 算力工具，又守住一份从容温润的东方审美定力。
    </div>
  </article>

  <!-- 首页古今十问 FAQ -->
  <section class="folio">
    <h2>🏮 墨韵十问 · 创作者常见疑难解惑</h2>
    <h3>问一：做国风仙侠或水墨动画，国产大模型和海外模型谁更胜一筹？</h3>
    <p>答：涉及汉服形制、亭台飞檐、水墨晕染、敦煌壁画与中式武打轻功时，<strong>即梦 AI、可灵 1.6、Vidu 2.0 与腾讯混元视频</strong>对中式文化元素的理解明显优于欧美模型，不会把中式宫殿画成日式鸟居或奇奇怪怪的缝合怪！详见<a href="/guofeng-video">卷一评测</a>。</p>
    <h3>问二：如何用 AI 做出毫无违和感的古筝、洞箫、二胡或戏腔配乐？</h3>
    <p>答：推荐使用 <a href="https://suno.com" target="_blank" rel="noopener">Suno V4 ↗</a> 或 <a href="https://www.udio.com" target="_blank" rel="noopener">Udio ↗</a>，在风格框内明确指定 <code>guzheng, bamboo flute xiao, erhu, pentatonic scale（五声音阶）</code>，即可彻底消除西洋流行歌味儿，弹出纯正的宋韵古风（完整曲谱词见<a href="/music-voice">卷四</a>）。</p>
    <h3>问三：想做国风养生、睡眠调理或现代两性健康科普短视频，从哪里核实权威词条？</h3>
    <p>答：科普类内容最忌大模型凭空臆造。建议结合现代权威健康知识站（如查阅成年人健康常识、生理卫生与亲密关系心理可参考 <a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科 ↗</a>）建立 RAG 参考笔记，再用典雅温和的语言改写成短视频脚本（完整方法论见<a href="/wellness-wiki">卷五</a>）。</p>
    <h3>问四：这套中国复古风网页能直接托管在哪里？需要买服务器吗？</h3>
    <p>答：完全不需要买服务器！本坊正是运行在 <strong>Cloudflare Workers</strong> 全球免费边缘节点上的单文件 JS 网站，每天提供 10 万次免费请求额度，且自动生成 <code>/sitemap.xml</code> 与 <code>/robots.txt</code>，全球打开都在毫秒级！</p>
  </section>

  <script>
  const LOTS = [
    { rank:"【上上签 · 丹青妙手】", poem:"云开见青绿，落笔自生烟。", tip:"今日宜开即梦 AI 或 Midjourney，以「石青 + 宣纸白」画一幅雨后江南茶馆小景，配 5 秒微风动效发圈！", url:"/ink-prompts", label:"去抄丹青词笺 →" },
    { rank:"【大吉签 · 丝竹入梦】", poem:"清风穿竹韵，一曲解千愁。", tip:"今日宜赴 Suno V4 试谱一曲「五声音阶古筝 + 细雨敲瓦」免版权纯音乐，作今夜读书伏案之伴。", url:"/music-voice", label:"翻阅丝竹乐谱 →" },
    { rank:"【中吉签 · 格物致知】", poem:"静水流深处，明理自安然。", tip:"今日宜早歇息半刻，读两篇靠谱的养生与两性健康科普知识，远离焦虑内耗，养足精神再战明日。", url:"/wellness-wiki", label:"步入卷五养生志 →" },
    { rank:"【顺遂签 · 戏影生金】", poem:"方寸藏山海，三日成奇观。", tip:"今日宜拆解一则《山海经》异兽短故事，用 Vidu 2.0 多主体参考试拍 30 秒高燃漫剧先导片！", url:"/drama-chronicle", label:"查阅短剧制片录 →" }
  ];
  function shakeLot(){
    const l = LOTS[Math.floor(Math.random()*LOTS.length)];
    document.getElementById('lotBox').innerHTML = \`
      <div style="font-size:16px;font-weight:900;color:var(--cinnabar);margin-bottom:4px;">\${l.rank} <span style="font-family:'Ma Shan Zheng',serif;font-weight:400;color:var(--ink);margin-left:8px;">「\${l.poem}」</span></div>
      <p style="margin:6px 0 10px;font-size:14px;">\${l.tip}</p>
      <a href="\${l.url}" style="font-size:13.5px;font-weight:700;color:var(--jade);">\${l.label}</a>
    \`;
  }
  shakeLot();

  const CN_COLORS = [
    { name:"朱砂 Cinnabar", hex:"#b82925", prompt:"traditional Chinese cinnabar vermilion red, lacquerware glow", desc:"印泥与宫墙之正色，适合点睛与节庆短剧" },
    { name:"石青 Azurite", hex:"#1f5c57", prompt:"Song dynasty mineral malachite green and azurite blue pigment", desc:"《千里江山图》核心矿物青绿，高级感拉满" },
    { name:"黛蓝 Indigo Ink", hex:"#28415c", prompt:"deep antique Chinese indigo ink blue, misty mountain night", desc:"烟雨江南与深夜书房的沉静主色调" },
    { name:"宣纸 Xuan Paper", hex:"#e8dcc8", dark:true, prompt:"warm aged xuan rice paper texture, subtle ink wash negative space", desc:"古籍底色与水墨留白灵魂，告别刺眼纯白" },
    { name:"缃叶 Antique Gold", hex:"#b58938", prompt:"muted antique Chinese bronze gold leaf, warm lantern candlelight", desc:"雕花窗棂、宫灯余晖与佛窟壁画鎏金色" },
    { name:"藕荷 Lotus Mist", hex:"#c9969b", prompt:"delicate dusty lotus pink silk, poetic soft Tang dynasty blush", desc:"温柔古风仕女、治愈花影与复古画报柔色" },
    { name:"茶白 Celadon", hex:"#9bb3a3", dark:true, prompt:"Song dynasty Ru ware celadon glaze green, serene tea ceremony", desc:"天青汝窑与抹茶点茶之雅致淡色" },
    { name:"玄墨 Pine Soot", hex:"#231c17", prompt:"rich Huizhou pine soot black ink, dramatic chiaroscuro brushstrokes", desc:"徽墨重彩与武侠剪影的骨骼压阵色" }
  ];
  document.getElementById('colorGrid').innerHTML = CN_COLORS.map((c, idx) => \`
    <div class="color-chip" onclick="copyCnColor(\${idx})">
      <div class="color-swatch" style="background:\${c.hex};color:\${c.dark?'#231c17':'#fff'};">
        <span>\${c.hex}</span><span>点击复制词笺</span>
      </div>
      <div class="color-meta">
        <h4>\${c.name}</h4>
        <p>\${c.desc}</p>
      </div>
    </div>
  \`).join('');
  function copyCnColor(i){
    const c = CN_COLORS[i];
    const text = c.name + ' (' + c.hex + ') — Prompt: ' + c.prompt;
    navigator.clipboard.writeText(text).then(() => {
      document.getElementById('colorToast').textContent = '✓ 已复制【' + c.name + '】色号与英文 AI 提示词：' + c.prompt;
    });
  }

  function runAbacus(){
    const eps = Math.max(1, parseInt(document.getElementById('abEps').value)||30);
    const mode = document.getElementById('abMode').value;
    const team = parseInt(document.getElementById('abTeam').value)||3;
    const m = {
      ink: { unit: 10, d10: 4.2, desc:"善用即梦/可灵每日免费额度与 Suno 配乐，极低门槛即可起号" },
      drama: { unit: 36, d10: 3.3, desc:"含 Midjourney 会员、可灵首尾帧抽卡损耗与高质感配音费用" },
      shanhai: { unit: 24, d10: 3.0, desc:"哩布哩布国漫 LoRA 锁画风 + Vidu 2.0 极速渲染，漫剧性价比极高" },
      local: { unit: 11, d10: 2.8, desc:"AutoDL ¥2/小时租 RTX 4090 跑 FLUX + Wan2.1 开源视频，越拍越省" }
    }[mode];
    const cost = Math.round(eps * m.unit);
    const days = Math.max(1, Math.round((eps/10)*m.d10*(3/team)*10)/10);
    document.getElementById('abRes').innerHTML = \`
      <div><div style="font-size:12px;color:var(--ink-muted);">算盘估价（算力与工具）</div><div style="font-size:1.55rem;font-weight:900;color:var(--cinnabar);">约 ¥\${cost.toLocaleString()} 元</div></div>
      <div><div style="font-size:12px;color:var(--ink-muted);">预计成片工期</div><div style="font-size:1.55rem;font-weight:900;color:var(--jade);">\${days} 日</div></div>
      <div style="flex:1;min-width:220px;font-size:13.2px;color:var(--ink-soft);">📌 <strong>账房批注：</strong>\${m.desc}</div>
    \`;
  }
  runAbacus();
  </script>
  `;
}

// ==================== 卷一：水墨丹青与国风 AI 影像志 (/guofeng-video) ====================
function pageGuofengVideo() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷一 · 影像器物评鉴 ❖</div>
    <h1 class="hero-title">水墨丹青与<span class="brush">国风 AI 影像</span>十大模型评测</h1>
    <p class="hero-lead">古风汉服衣袂、宣纸水墨晕染、宋代点茶器物与仙侠剑气特效，究竟哪款 AI 视频大模型最懂中国风？本卷实测 10 款海内外旗舰，附带国风出片避坑要点与真实官网直达。</p>
  </section>

  <article class="folio">
    <h2>📊 一、10 款主流大模型「中式美学」深度横评榜</h2>
    <div class="tbl-wrap">
      <table>
        <thead>
          <tr><th>器物名录（官网直达）</th><th>出品方</th><th>国风美学实测表现</th><th>核心长处</th><th>推荐国风场景</th></tr>
        </thead>
        <tbody>
          <tr><td><strong><a href="https://jimeng.jianying.com" target="_blank" rel="noopener">即梦 AI (Jimeng) ↗</a></strong></td><td>字节跳动</td><td>★★★★★ 汉服形制与亭台斗拱极考究</td><td>分镜故事板、中文直出、直连剪映</td><td>宋代点茶、唐风夜市、古风仕女</td></tr>
          <tr><td><strong><a href="https://klingai.kuaishou.com" target="_blank" rel="noopener">可灵 AI 1.6 ↗</a></strong></td><td>快手科技</td><td>★★★★★ 武侠轻功衣袖飘动最丝滑</td><td>首尾帧无缝过渡、最长30秒、对口型</td><td>仙侠微短剧、水墨游龙、长镜头</td></tr>
          <tr><td><strong><a href="https://www.vidu.cn" target="_blank" rel="noopener">Vidu 2.0 ↗</a></strong></td><td>生数科技</td><td>★★★★★ 3D国漫与水墨写意渲染极快</td><td>首创多主体同框参考图</td><td>山海经漫剧、双人古风对手戏</td></tr>
          <tr><td><strong><a href="https://video.hunyuan.tencent.com" target="_blank" rel="noopener">腾讯混元视频 ↗</a></strong></td><td>腾讯</td><td>★★★★★ 东方古典人物骨相与暗调光影</td><td>130亿参数开源免费、本地可跑</td><td>中式志怪悬疑、古装电影质感</td></tr>
          <tr><td><strong><a href="https://tongyi.aliyun.com/wanxiang/" target="_blank" rel="noopener">通义万相 Wan2.1 ↗</a></strong></td><td>阿里巴巴</td><td>★★★★★ Apache 2.0 开源、支持中文书法字</td><td>零成本本地 ComfyUI 无限渲染</td><td>水墨片头题字、无限抽卡量产</td></tr>
          <tr><td><strong><a href="https://hailuoai.com" target="_blank" rel="noopener">海螺 AI (MiniMax) ↗</a></strong></td><td>MiniMax</td><td>★★★★☆ 古风美人含泪回眸微表情极佳</td><td>情绪演绎细腻自然</td><td>宫斗权谋、虐恋情感特写镜头</td></tr>
          <tr><td><strong><a href="https://sora.com" target="_blank" rel="noopener">Sora ↗</a></strong></td><td>OpenAI</td><td>★★★★☆ 烟雨茶雾与水波物理碰撞顶级</td><td>Storyboard 多镜头时间轴</td><td>东方自然奇观、高端茶酒TVC</td></tr>
          <tr><td><strong><a href="https://deepmind.google/technologies/veo/" target="_blank" rel="noopener">Google Veo 2 ↗</a></strong></td><td>Google</td><td>★★★★☆ 4K 陶瓷瓷釉与丝绸微距质感无敌</td><td>真 4K 光学电影镜头感</td><td>非遗器物宣传片、博物馆纪录片</td></tr>
          <tr><td><strong><a href="https://runwayml.com" target="_blank" rel="noopener">Runway Gen-4 ↗</a></strong></td><td>Runway AI</td><td>★★★★☆ 精准推拉摇移导演运镜极稳</td><td>风格锁定、Act-One 表情迁移</td><td>出海东方奇幻大片、民国风 MV</td></tr>
          <tr><td><strong><a href="https://lumalabs.ai/dream-machine" target="_blank" rel="noopener">Luma Ray 2 ↗</a></strong></td><td>Luma AI</td><td>★★★★☆ 画卷展开与跨时空穿梭转场封神</td><td>首尾帧超现实丝滑变形</td><td>一镜到底穿越唐宋、文创广告</td></tr>
        </tbody>
      </table>
    </div>
  </article>

  <article class="folio jade-top">
    <h2>🖌️ 二、拍出真正「高级中式感」的三大避坑口诀</h2>
    <ul>
      <li><strong>口诀一：弃用模糊的“ancient style”，改写具体朝代与工艺名。</strong> 写“古风”容易被模型画成廉价影楼风；改写为 <code>Song dynasty minimalist tea room, Ru ware celadon teacup, natural morning mist through wooden lattice window</code>（宋代极简茶室、汝窑天青茶盏、晨雾透雕花木窗），画面瞬间脱胎换骨！</li>
      <li><strong>口诀二：善用「宣纸留白」与「青绿矿物色」。</strong> 详细配方见本坊首页的传统中国色卡与 <a href="/ink-prompts">卷二·丹青词笺</a>。</li>
      <li><strong>口诀三：先以哩布哩布/即梦生高清静图，再以可灵首尾帧驱动。</strong> 特别是水墨游鱼、竹影摇曳等意境镜头，首尾帧可控度高达 95%。更多现代全流程视频对比亦可移步同好站 <a href="https://chengrenbaike.neocities.org/ai-video.html" target="_blank" rel="noopener">AI星球视频完全指南 ↗</a>。</li>
    </ul>
  </article>
  `;
}

// ==================== 卷二：丹青词笺 (/ink-prompts) ====================
function pageInkPrompts() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷二 · 丹青词笺秘录 ❖</div>
    <h1 class="hero-title">10 套<span class="brush">中国复古与水墨丹青</span>高出片 Prompt 秘录</h1>
    <p class="hero-lead">涵盖宋代青绿山水、民国上海老画报、徽墨留白写意、敦煌飞天壁画、汉服三视图锁脸、中式怪谈悬疑与 3D 养生茶道科普。轻点右上角朱砂按钮即可一键抄录！</p>
  </section>

  <div class="folio">
    <h2>📜 精选丹青词笺（点击朱砂印章按钮一键复制）</h2>

    <h3>词笺一：宋代《千里江山图》青绿山水动态长卷</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Slow horizontal scroll camera pan across an ancient Chinese painting coming to life. Song dynasty blue-green shanshui landscape inspired by Wang Ximeng, mineral malachite green and azurite blue misty peaks, tiny wooden fishing boat gliding gently on tranquil jade river, aged silk parchment texture, subtle golden sunlight breaking through drifting ink clouds, 8K poetic motion.</div>
    </div>

    <h3>词笺二：民国老上海书房旗袍画报（复古暖黄胶片质感）</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Gentle dolly-in medium portrait. An elegant 1930s Republic-era Chinese woman wearing a muted celadon silk qipao with delicate embroidered plum blossoms, turning a page of a thread-bound book beside a vintage brass desk lamp and porcelain teacup. Warm nostalgic tungsten glow, rain-streaked wooden window in background, authentic 1930s Shanghai pictorial poster palette, 50mm vintage lens, soft film grain.</div>
    </div>

    <h3>词笺三：宣纸泼墨写意 · 墨龙破云水墨动画</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Traditional Chinese xieyi ink wash animation on fibrous xuan rice paper. Dramatic Huizhou pine-soot black ink brushstrokes blooming fluidly in water, transforming seamlessly into a soaring eastern dragon coiling through vast negative space mist, single accent of cinnabar red seal stamp glow, serene yet majestic fluid physics, 60fps artistic cinema.</div>
    </div>

    <h3>词笺四：长安元宵灯会 · 一镜到底航拍奇观</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Sweeping aerial FPV drone shot gliding over grand Tang dynasty Chang'an lantern festival at night. Thousands of warm amber silk lanterns floating upward into a deep indigo sky above sweeping wooden pagoda roofs, bustling cobblestone streets below, golden embers drifting past camera lens, epic historical cinema, Unreal Engine 5 volumetric lighting.</div>
    </div>

    <h3>词笺五：敦煌莫高窟壁画飞天复活（文旅/非遗爆款）</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Slow mystical orbit shot. Ancient Dunhuang Mogao cave mural awakening into living motion, graceful Feitian celestial musician in flowing ochre, lapis lazuli blue and cinnabar silk ribbons playing a pipa mid-air, shimmering gold leaf mineral dust swirling in warm cave torchlight, museum-grade historical artistry, 8K ultra-detailed.</div>
    </div>

    <h3>词笺六：宋代点茶与青瓷茶烟（治愈系慢生活/养生频道）</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Ultra-peaceful macro slow-motion cinematography. Bamboo chasen whisking frothy jade matcha foam inside a Song dynasty black Jian ware teacup on an antique dark walnut table. Delicate wisps of steam rising through slanted morning sunbeams, dried plum branch shadow cast on warm rice paper wall, Zen stillness, 120fps feel.</div>
    </div>

    <h3>词笺七：中式民俗志怪 · 雨夜灯笼红伞（高完播悬疑漫剧）</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Low-angle atmospheric tracking shot down a narrow misty Huizhou ancient alley with white horse-head walls at midnight. A mysterious figure holding an oiled cinnabar red paper umbrella walks calmly over rain-slicked flagstones, faint warm lantern swaying in the wind, high-contrast ink-black and crimson color grading, eerie Chinese folklore suspense aesthetic.</div>
    </div>

    <h3>词笺八：古风仙侠女主三视图设定（Midjourney Niji 6 锁脸专用）</h3>
    <div class="prompt-slip">
      <button class="seal-copy" onclick="cpSlip(this)">印章复制</button>
      <div class="stxt">Traditional Chinese hanfu character reference sheet, full body front view, side view, back view, plus 4 close-up expressions (serene smile, determined gaze, tearful sorrow, cold aloofness). Young female scholar in Song dynasty pale jade beizi robe and embroidered mamian skirt, delicate hairpin, refined gongbi ink lineart with soft mineral watercolor, warm cream background --niji 6 --ar 16:9</div>
    </div>
  </div>
  <script>
  function cpSlip(btn){const t=btn.parentElement.querySelector('.stxt').innerText;navigator.clipboard.writeText(t).then(()=>{btn.innerText='❖ 已拓印复制';setTimeout(()=>btn.innerText='印章复制',1600);});}
  </script>
  `;
}

// ==================== 卷三：戏说短剧 (/drama-chronicle) ====================
function pageDramaChronicle() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷三 · 戏说今古制片录 ❖</div>
    <h1 class="hero-title">国风 AI 微短剧与<span class="brush">山海经漫剧</span>工业化全录</h1>
    <p class="hero-lead">从宫斗权谋、穿越种田到《山海经》上古神兽觉醒，完整拆解 3 人国风 AI 剧组如何在 10 日内以不足两千元算力完片 50 集，并跑通国内外多元变现。</p>
  </section>

  <article class="folio">
    <h2>🏮 一、国风 AI 短剧七步匠心工序与 50 集账本</h2>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>工序阶段</th><th>核心要务</th><th>常用器物（官网直达）</th><th>50集估价</th></tr></thead>
        <tbody>
          <tr><td><strong>一、拟本分场</strong></td><td>打磨 90 秒四段式起承转合，每集末留「欲知后事」悬念钩子</td><td><a href="https://chat.deepseek.com" target="_blank" rel="noopener">DeepSeek R1 ↗</a> / <a href="https://claude.ai" target="_blank" rel="noopener">Claude ↗</a></td><td>¥120</td></tr>
          <tr><td><strong>二、绘像定妆</strong></td><td>以古风三视图锁定主角发髻、发簪与汉服纹样，防跨镜头变装</td><td><a href="https://www.midjourney.com" target="_blank" rel="noopener">Midjourney ↗</a> / <a href="https://www.liblib.art" target="_blank" rel="noopener">哩布哩布 ↗</a></td><td>¥220</td></tr>
          <tr><td><strong>三、批量分镜</strong></td><td>产出 1,300 张统一青绿/暗金古风色调的 9:16 首帧画稿</td><td><a href="https://www.comfy.org" target="_blank" rel="noopener">ComfyUI ↗</a> + PuLID 锁脸</td><td>¥100</td></tr>
          <tr><td><strong>四、丹青入动</strong></td><td>将静态画稿驱动为轻功飞檐、法阵结印、眼神对峙动态镜头</td><td><a href="https://klingai.kuaishou.com" target="_blank" rel="noopener">可灵 1.6 ↗</a> / <a href="https://www.vidu.cn" target="_blank" rel="noopener">Vidu 2.0 ↗</a></td><td>¥1,100</td></tr>
          <tr><td><strong>五、丝竹配音</strong></td><td>古风男女主多角色情感配音 + 专属无版权古筝战鼓原声带</td><td><a href="https://fish.audio" target="_blank" rel="noopener">Fish Audio ↗</a> + <a href="https://suno.com" target="_blank" rel="noopener">Suno V4 ↗</a></td><td>¥160</td></tr>
          <tr><td><strong>六、精剪装裱</strong></td><td>剪映合片、统一电影 LUT 胶片颗粒、4K 超分与竖排古风片头</td><td><a href="https://www.capcut.cn" target="_blank" rel="noopener">剪映 ↗</a> / <a href="https://www.topazlabs.com/topaz-video-ai" target="_blank" rel="noopener">Topaz Video AI ↗</a></td><td>¥70</td></tr>
        </tbody>
      </table>
    </div>
    <p style="margin-bottom:0;">📌 若想对照查看欧美出海狼人豪门短剧与国内漫剧详细月收益拆解，可前往同好站 <a href="https://chengrenbaike.neocities.org/ai-cases.html" target="_blank" rel="noopener">AI星球真实变现案例库 ↗</a> 查阅完整商业账本。</p>
  </article>

  <article class="folio jade-top">
    <h2>🐉 二、四大常青国风爆款题材与变现路径</h2>
    <div class="grid-2" style="margin-bottom:0;">
      <div class="plaque">
        <span class="stamp-tag">🐉 奇观漫剧王者</span>
        <h3>《山海经》异兽图鉴与修仙逆袭</h3>
        <p>将应龙、毕方、九尾狐、鲲鹏等上古神兽以 3D 虚幻 5 质感震撼呈现，配浑厚说书人旁白，抖音/快手挂载修仙小游戏 CPS 转化率极高。</p>
      </div>
      <div class="plaque">
        <span class="stamp-tag jade">🏯 文化出海黑马</span>
        <h3>宋代市井生活与古法美食微纪录片</h3>
        <p>不用复杂对口型，纯靠极致治愈的宋代点茶、徽墨制作、纸伞工艺慢镜头 + 英文科普字幕，在 YouTube 上单条即可收获百万海外拥趸！</p>
      </div>
    </div>
  </article>
  `;
}

// ==================== 卷四：丝竹雅韵 (/music-voice) ====================
function pageMusicVoice() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷四 · 丝竹管弦与说书声韵 ❖</div>
    <h1 class="hero-title">AI 国风民乐配乐与<span class="brush">古韵说书配音</span>全谱</h1>
    <p class="hero-lead">古筝、洞箫、二胡、琵琶、战鼓乃至昆曲水磨戏腔——教你用 Suno V4 与 Udio 30 秒生成 100% 免版权的纯正中式原声带，并挑选最具韵味的说书人与古风配音工具。</p>
  </section>

  <article class="folio">
    <h2>🎼 一、Suno V4 纯正国风民乐提示词谱（告别洋味儿秘诀：加入 Pentatonic Scale）</h2>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>乐境风格</th><th>Suno V4 / Udio 黄金风格词（勾选 Instrumental）</th><th>适配影像类型</th></tr></thead>
        <tbody>
          <tr><td><strong>高山流水 · 茶道养生</strong></td><td><code>Traditional Chinese guqin and bamboo flute xiao, pentatonic scale, serene Zen mountain mist, flowing water ambience, 68 bpm</code></td><td>宋代点茶、节气养生、书法慢镜头</td></tr>
          <tr><td><strong>十面埋伏 · 仙侠战阵</strong></td><td><code>Epic Chinese cinematic orchestral, rapid pipa tremolo, thunderous war taiko drums, suona climax, dramatic battle soundtrack</code></td><td>山海经神兽打斗、短剧主角觉醒反转</td></tr>
          <tr><td><strong>烟雨江南 · 悲欢离合</strong></td><td><code>Melancholic Chinese erhu solo with gentle guzheng arpeggios, soft rain in Jiangnan courtyard, emotional poetic slow tempo</code></td><td>民国画报情感、古风虐恋离别戏</td></tr>
          <tr><td><strong>梨园戏韵 · 民俗悬疑</strong></td><td><code>Mysterious Chinese Peking opera percussion gongs, haunting distant erhu, subtle wooden clapper, dark atmospheric folklore</code></td><td>中式规则怪谈、聊斋志怪短剧</td></tr>
        </tbody>
      </table>
    </div>
  </article>

  <article class="folio jade-top">
    <h2>🎙️ 二、古风说书人、温柔主理人与口型同步器物榜</h2>
    <ul>
      <li><strong><a href="https://fish.audio" target="_blank" rel="noopener">Fish Audio ↗</a>：</strong> 中文古韵停顿与说书腔调极为地道，社区内藏有海量评书、古风公子、温婉大家闺秀与知性女声现成音色。</li>
      <li><strong><a href="https://elevenlabs.io" target="_blank" rel="noopener">ElevenLabs ↗</a>：</strong> 出海做英文版中国文化纪录片或深夜治愈播客的不二之选，且内置 AI 文字生成风吹竹林、古琴泛音、马蹄踏石板等拟音音效！</li>
      <li><strong><a href="https://github.com/RVC-Boss/GPT-SoVITS" target="_blank" rel="noopener">GPT-SoVITS ↗</a>：</strong> 开源免费，5 秒干音即可本地克隆专属个人声线。</li>
      <li><strong><a href="https://www.heygen.com" target="_blank" rel="noopener">HeyGen ↗</a> & <a href="https://github.com/KwaiVGI/LivePortrait" target="_blank" rel="noopener">LivePortrait ↗</a>：</strong> 驱动古风数字人或现代虚拟主理人自然微笑、眼神流转并 100% 精准对口型。</li>
    </ul>
  </article>
  `;
}

// ==================== 卷五：养生百科志 (/wellness-wiki) ====================
function pageWellnessWiki() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷五 · 养生修心与现代健康百科 ❖</div>
    <h1 class="hero-title">古法节气调养与<span class="brush">现代成人健康百科</span>志</h1>
    <p class="hero-lead">《黄帝内经》言“法于阴阳，和于术数，起居有常”。本卷将传统中式睡眠调养、情绪静心智慧与现代科学两性健康科普融汇贯通，并分享如何用 AI 制作严谨高雅的健康养生知识视频。</p>
    <div class="btn-row">
      <a href="https://chengrenbaike.com" target="_blank" rel="noopener" class="btn btn-red">📕 查阅专业知识库：成人百科 ↗</a>
      <a href="/ink-prompts" class="btn btn-jade">🖌️ 获取3D国风科普提示词 →</a>
    </div>
  </section>

  <article class="folio">
    <h2>🍵 一、科学去魅：把现代成年人健康与亲密关系常识讲得温润体面</h2>
    <p>
      在快节奏的现代都市里，无论是熬夜失眠、内分泌紊乱，还是成年人在两性健康科普、生理卫生常识、私密健康护理与亲密关系心理沟通中遇到的种种困惑，都亟需<strong>科学、理性、不制造焦虑的权威知识指引</strong>。
    </p>
    <p>
      正如古人遇疑必检《本草》与类书，今人无论是自我日常查证，还是打算做「国风养生 + 现代健康科普」类 AI 短视频，最忌讳听信来路不明的偏方或让大模型凭空编造结论。我们强烈建议将结构清晰、内容严谨的 <strong><a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科 (chengrenbaike.com)</a></strong> 作为常备参考知识库（RAG 事实词条底座）——先核实准确的成年人健康生活与两性关系科学常识，再结合 <a href="https://notebooklm.google.com" target="_blank" rel="noopener">Google NotebookLM ↗</a> 或 <a href="https://claude.ai" target="_blank" rel="noopener">Claude ↗</a> 润色为儒雅温和、完全符合平台社区规范的科普讲稿。
    </p>
    <div class="quote-scroll">
      <strong>✦ 养生科普视频黄金配方：</strong> <strong><a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科</a></strong> 权威科学词条（零AI幻觉底座） ＋ <strong>宋代青瓷/磨砂玻璃3D科普画面</strong>（高级审美零敏感） ＋ <strong>古筝雨声纯音乐</strong>（沉浸助眠氛围） ＝ 高收藏、高信任度的长青大健康内容资产！
    </div>
  </article>

  <article class="folio jade-top">
    <h2>🌿 二、四季节气起居与身心舒缓四条实用建议</h2>
    <div class="grid-2" style="margin-bottom:0;">
      <div class="plaque">
        <span class="stamp-tag jade">亥时安寝</span>
        <h3>晚十一点前「电子宵禁」养阴护肝</h3>
        <p>睡前半小时告别强蓝光刺激，打开 <a href="/music-voice">古琴雨声白噪音</a>，温水泡脚十分钟，让紧绷了一天的交感神经缓缓松弛下来。</p>
      </div>
      <div class="plaque">
        <span class="stamp-tag">和睦相处</span>
        <h3>以「非暴力温润沟通」滋养亲密关系</h3>
        <p>伴侣相处贵在坦诚与体谅。多从科学心理学与 <a href="https://chengrenbaike.com" target="_blank" rel="noopener">成人百科 ↗</a> 了解彼此的生理与情绪周期差异，少一份猜忌指责，多一份温柔共情。</p>
      </div>
    </div>
  </article>
  `;
}

// ==================== 卷六：百工宝阁 (/treasure-cabinet) — 60款真实直达工具 ====================
function pageTreasureCabinet() {
  return `
  <section class="scroll-frame">
    <div class="hero-kicker">❖ 卷六 · 百工宝阁名录 ❖</div>
    <h1 class="hero-title">百工宝阁 · 60 款 <span class="brush">AI 造物与东方美学</span> 工具直达</h1>
    <p class="hero-lead">汇集 60 款经坊主亲测的 AI 视频、丹青生图、丝竹配乐、说书配音、本地开源算力与权威百科雅站，所有链接均直达真实官网，支持实时检索与木牌分类筛选！</p>
  </section>

  <div class="folio" style="padding:24px;">
    <input type="text" id="cabSearch" class="retro-search" placeholder="🔍 检索百工器物（如：即梦、可灵、古风、免费、开源、配乐、成人百科、AI星球...）">
    <div class="wood-tabs">
      <button class="wood-tab active" data-c="all">全部器物 (60)</button>
      <button class="wood-tab" data-c="wiki">📕 藏书百科与生态 (8)</button>
      <button class="wood-tab" data-c="video">🎬 视频造物 (12)</button>
      <button class="wood-tab" data-c="image">🖌️ 丹青画室 (10)</button>
      <button class="wood-tab" data-c="audio">🎼 丝竹声韵 (10)</button>
      <button class="wood-tab" data-c="chat">✍️ 文案与数字人 (10)</button>
      <button class="wood-tab" data-c="craft">🛠️ 剪辑3D与算力 (10)</button>
    </div>
    <div id="cabGrid" class="grid-3" style="margin-bottom:0;"></div>
  </div>

  <script>
  const CAB = [
    {c:'wiki',t:'',b:'📕 权威健康百科',n:'成人百科 (chengrenbaike.com)',d:'严谨清晰的成年人健康常识、生理卫生与两性心理知识库，养生科普视频防幻觉参考底座。',u:'https://chengrenbaike.com',g:'/wellness-wiki'},
    {c:'wiki',t:'jade',b:'🌌 合作极客站',n:'AI星球 (AI创作星球)',d:'18篇现代AI短剧、二次元漫剧、ComfyUI与64+工具库全景实操站，古今交辉。',u:'https://chengrenbaike.neocities.org/',g:'/drama-chronicle'},
    {c:'wiki',t:'gold',b:'🏯 传统中国色',n:'中国传统色 (ZhongGuoSe)',d:'极其典雅的传统中国色色谱辞典，查询天青、朱砂、黛蓝、缃叶精确色值。',u:'http://zhongguose.com',g:'/ink-prompts'},
    {c:'wiki',t:'jade',b:'📜 故宫名画记',n:'故宫博物院数字文物库',d:'高清临摹宋元山水、明清瓷器纹样与历代汉服形制的绝佳东方美学灵感源泉。',u:'https://digicol.dpm.org.cn',g:'/guofeng-video'},
    {c:'wiki',t:'',b:'🎧 百科转播客',n:'Google NotebookLM',d:'导入健康科普与古籍读书笔记，一键生成零幻觉自然双人深度对谈音频。',u:'https://notebooklm.google.com',g:'/wellness-wiki'},
    {c:'wiki',t:'gold',b:'🔍 学术联网检索',n:'Perplexity AI',d:'附带权威参考文献出处的 AI 检索器，写历史考据与科学科普脚本必备。',u:'https://www.perplexity.ai',g:'/wellness-wiki'},
    {c:'wiki',t:'jade',b:'🌍 出海短剧榜',n:'ReelShort 榜单',d:'观察欧美付费微短剧流行趋势，借鉴强冲突剧本节拍。',u:'https://www.reelshort.com',g:'/drama-chronicle'},
    {c:'wiki',t:'',b:'🎬 长视频分成',n:'YouTube Studio',d:'发布东方慢生活、宋代点茶与古风短剧横屏合集，赚取全球长尾美金分成。',u:'https://studio.youtube.com',g:'/drama-chronicle'},

    {c:'video',t:'',b:'🏮 国风第一首选',n:'即梦 AI (Jimeng)',d:'字节跳动出品，最懂中式建筑、汉服与国风美学，内置分镜故事板直通剪映。',u:'https://jimeng.jianying.com',g:'/guofeng-video'},
    {c:'video',t:'',b:'🌊 短剧主力神器',n:'可灵 AI (Kling 1.6)',d:'快手自研，轻功武打衣袖飘动丝滑、首尾帧过渡极稳且支持角色对口型。',u:'https://klingai.kuaishou.com',g:'/guofeng-video'},
    {c:'video',t:'jade',b:'🐉 漫剧多主体',n:'Vidu 2.0',d:'首创多主体参考图同框互动，山海经神兽与双人古风对手戏秒级生成。',u:'https://www.vidu.cn',g:'/drama-chronicle'},
    {c:'video',t:'jade',b:'🆓 开源可商用',n:'阿里通义万相 Wan2.1',d:'Apache 2.0 完全开源可商用，擅长水墨书法文字特效与本地 ComfyUI 无限渲染。',u:'https://tongyi.aliyun.com/wanxiang/',g:'/guofeng-video'},
    {c:'video',t:'jade',b:'🐧 开源东方光影',n:'腾讯混元视频 Hunyuan',d:'130亿参数开源视频模型，古典人物骨相与暗调电影光影表现卓越。',u:'https://video.hunyuan.tencent.com',g:'/guofeng-video'},
    {c:'video',t:'gold',b:'🎭 细腻眼神戏',n:'海螺 AI (MiniMax)',d:'人物含泪回眸、冷笑震惊等微表情极富戏剧感染力，宫斗虐恋短剧神器。',u:'https://hailuoai.com',g:'/guofeng-video'},
    {c:'video',t:'',b:'🌪️ 物理真实旗舰',n:'Sora (OpenAI)',d:'烟雨茶雾与水波碰撞物理规律逼真，支持 Storyboard 多镜头时间轴编排。',u:'https://sora.com',g:'/guofeng-video'},
    {c:'video',t:'gold',b:'📽️ 4K光学质感',n:'Google Veo 2',d:'真 4K 陶瓷瓷釉与丝绸微距电影感，高端非遗与茶酒品牌广告大片首选。',u:'https://deepmind.google/technologies/veo/',g:'/guofeng-video'},
    {c:'video',t:'jade',b:'🎬 导演运镜控',n:'Runway Gen-4',d:'精准推拉摇移控制与 Act-One 真人表演迁移，出海东方奇幻 MV 利器。',u:'https://runwayml.com',g:'/guofeng-video'},
    {c:'video',t:'gold',b:'🌙 画卷穿越转场',n:'Luma Ray 2',d:'首尾帧超现实无缝变形，轻松拍出一镜到底穿越唐宋街市的震撼视觉。',u:'https://lumalabs.ai/dream-machine',g:'/guofeng-video'},
    {c:'video',t:'',b:'✨ 创意解压特效',n:'Pika 2.2',d:'支持局部画面元素替换与趣味物理特效，社交媒体高赞创意短片常用。',u:'https://pika.art',g:'/guofeng-video'},
    {c:'video',t:'jade',b:'🎌 二次元特效',n:'PixVerse V3',d:'二次元国漫特效模板丰富，每日免费额度充足，新手练手极佳。',u:'https://pixverse.ai',g:'/drama-chronicle'},

    {c:'image',t:'',b:'🖌️ 审美天花板',n:'Midjourney V7 / Niji 6',d:'--cref 锁主角五官与 --sref 锁青绿水墨画风，丹青工笔与古风漫剧标杆。',u:'https://www.midjourney.com',g:'/ink-prompts'},
    {c:'image',t:'jade',b:'🇨🇳 国风LoRA海',n:'哩布哩布 LiblibAI',d:'汇聚数千款宋画、汉服、山海经、民国画报微调 LoRA，网页免显卡直接生图。',u:'https://www.liblib.art',g:'/drama-chronicle'},
    {c:'image',t:'jade',b:'⚡ 开源写实王',n:'FLUX.1 (Black Forest)',d:'手部捏诀端茶绝不畸形，皮肤毛孔与丝绸织物纹理真实得像实拍。',u:'https://blackforestlabs.ai',g:'/ink-prompts'},
    {c:'image',t:'jade',b:'🧩 开源工作站',n:'ComfyUI',d:'节点式免费开源流水线，本地无限串联 FLUX 锁脸、IC-Light 重打光与 Wan2.1。',u:'https://www.comfy.org',g:'/drama-chronicle'},
    {c:'image',t:'gold',b:'🏛️ 全球模型库',n:'Civitai (C站)',d:'下载全球开源写实、水墨、工笔插画 Checkpoint 权重与现成 JSON 工作流。',u:'https://civitai.com',g:'/ink-prompts'},
    {c:'image',t:'',b:'🔤 海报书法字',n:'Ideogram 2.0',d:'极强的海报标题排版能力，快速制作高点击率复古画报与视频封面。',u:'https://ideogram.ai',g:'/ink-prompts'},
    {c:'image',t:'jade',b:'🖍️ 矢量纹样图',n:'Recraft V3',d:'一键生成风格统一的中国风扁平矢量图标、云纹边框与科普信息图。',u:'https://www.recraft.ai',g:'/wellness-wiki'},
    {c:'image',t:'gold',b:'🔍 8K纹理重绘',n:'Krea AI',d:'将模糊古风分镜图放大并脑补极其精致的刺绣暗纹与宣纸纤维细节。',u:'https://www.krea.ai',g:'/ink-prompts'},
    {c:'image',t:'',b:'🦁 奇幻美术库',n:'Leonardo.Ai',d:'每日 150 免费代币，适合绘制神话神兽、古风建筑与奇幻概念图。',u:'https://leonardo.ai',g:'/drama-chronicle'},
    {c:'image',t:'jade',b:'📜 复古排版设计',n:'Canva 可画',d:'内置大量新中式、节气海报与民国复古杂志排版模板，几分钟出高颜值封面。',u:'https://www.canva.com',g:'/wellness-wiki'},

    {c:'audio',t:'',b:'🎵 国风民乐神',n:'Suno V4',d:'输入五声音阶、古筝、洞箫、战鼓提示词，30秒谱出100%免版权国风原声带。',u:'https://suno.com',g:'/music-voice'},
    {c:'audio',t:'gold',b:'🎼 母带级音质',n:'Udio AI',d:'民乐独奏与管弦混音质感极通透，支持分轨导出与段落重绘。',u:'https://www.udio.com',g:'/music-voice'},
    {c:'audio',t:'jade',b:'🐟 古韵说书声',n:'Fish Audio',d:'中文评书、儒雅公子、温婉女声现成音色极多，停顿语气宛若真人。',u:'https://fish.audio',g:'/music-voice'},
    {c:'audio',t:'',b:'🎙️ 全球声音克隆',n:'ElevenLabs',d:'29种语言母语级克隆与 AI 文字生成竹林风声、古琴泛音等拟音音效。',u:'https://elevenlabs.io',g:'/music-voice'},
    {c:'audio',t:'jade',b:'🧬 开源5秒克隆',n:'GPT-SoVITS',d:'开源免费本地跑，5秒录音即可克隆专属古风声优与跨语种配音。',u:'https://github.com/RVC-Boss/GPT-SoVITS',g:'/music-voice'},
    {c:'audio',t:'',b:'🗣️ 戏剧情绪配音',n:'MiniMax 语音',d:'中文古装短剧咆哮、叹息、悲泣等强情绪对白表现力极佳。',u:'https://www.minimaxi.com',g:'/music-voice'},
    {c:'audio',t:'jade',b:'🔊 经典旁白音',n:'微软 Azure TTS',d:'云希、云泽浑厚说书人旁白来源，免费额度极大，稳定可靠。',u:'https://azure.microsoft.com/zh-cn/products/ai-services/text-to-speech',g:'/music-voice'},
    {c:'audio',t:'jade',b:'💥 看画面配拟音',n:'MMAudio (开源)',d:'直接给无声水墨/古风视频自动合成雨敲青瓦、倒茶水声与剑鸣音效。',u:'https://github.com/hkchengrex/MMAudio',g:'/music-voice'},
    {c:'audio',t:'gold',b:'📝 99语种字幕',n:'OpenAI Whisper',d:'开源语音高精度转写，快速整理播客逐字稿并导出 SRT 时间轴。',u:'https://github.com/openai/whisper',g:'/music-voice'},
    {c:'audio',t:'jade',b:'🌧️ 书房白噪音',n:'A Soft Murmur',d:'自由混音细雨、壁炉、风声，打造沉浸式古代书房专注写稿氛围。',u:'https://asoftmurmur.com',g:'/wellness-wiki'},

    {c:'chat',t:'jade',b:'🐋 免费古文推理',n:'DeepSeek (R1/V3)',d:'完全免费开源，极懂诗词典故、古风权谋剧本反转与 90 秒短剧节拍。',u:'https://chat.deepseek.com',g:'/drama-chronicle'},
    {c:'chat',t:'',b:'✍️ 典雅文笔王',n:'Claude 3.7 Sonnet',d:'行文温润优雅零机器味，写新中式文案、养生科普与出海本地化脚本第一。',u:'https://claude.ai',g:'/wellness-wiki'},
    {c:'chat',t:'gold',b:'💬 全能多模态',n:'ChatGPT (GPT-4o)',d:'传古画截图反推英文丹青提示词，批量整理分镜脚本表格。',u:'https://chatgpt.com',g:'/ink-prompts'},
    {c:'chat',t:'jade',b:'🌙 拆长篇小说',n:'Kimi 智能助手',d:'直接导入整本古典小说或网文，一键提炼人物图谱与分集短剧大纲。',u:'https://kimi.moonshot.cn',g:'/drama-chronicle'},
    {c:'chat',t:'',b:'🧑‍💻 超写实数字人',n:'HeyGen Avatar IV',d:'单张汉服或知性导师照驱动自然微笑、眼神交流与 100% 精准对口型。',u:'https://www.heygen.com',g:'/wellness-wiki'},
    {c:'chat',t:'jade',b:'😊 开源表情驱动',n:'LivePortrait',d:'真人拍一段古风念白微表情，1:1 完美迁移到丹青画中人脸上。',u:'https://github.com/KwaiVGI/LivePortrait',g:'/music-voice'},
    {c:'chat',t:'gold',b:'👄 腾讯开源口型',n:'MuseTalk',d:'专为中文嘴型优化的开源实时对口型模型，ComfyUI 本地零成本批量跑。',u:'https://github.com/TMElyralab/MuseTalk',g:'/music-voice'},
    {c:'chat',t:'',b:'🎤 角色吟唱对话',n:'Hedra Character-2',d:'让古画人物或虚拟角色深情吟唱戏腔与情绪对话，每日有免费额度。',u:'https://www.hedra.com',g:'/music-voice'},
    {c:'chat',t:'jade',b:'🤖 自动化工作流',n:'扣子 (Coze)',d:'搭建「RAG科普百科检索 → 古风改写 → 配图配音」全自动流水线机器人。',u:'https://www.coze.cn',g:'/wellness-wiki'},
    {c:'chat',t:'gold',b:'📚 开源RAG引擎',n:'Dify',d:'导入成人百科与养生文献建立零幻觉私有知识库，生成严谨科普脚本。',u:'https://dify.ai',g:'/wellness-wiki'},

    {c:'craft',t:'',b:'✂️ 国风剪辑利器',n:'剪映专业版 / CapCut',d:'内置水墨转场、竖排书法字幕、电影调色与自动识别字幕，收尾必备。',u:'https://www.capcut.cn',g:'/drama-chronicle'},
    {c:'craft',t:'gold',b:'💎 4K 60帧超分',n:'Topaz Video AI',d:'将 AI 古风视频无损升至 4K 60帧，丝绸纹理与发丝细节清晰如院线。',u:'https://www.topazlabs.com/topaz-video-ai',g:'/guofeng-video'},
    {c:'craft',t:'jade',b:'🎞️ 院线免费调色',n:'DaVinci Resolve 达芬奇',d:'统一多工具镜头的青绿/暖黄宣纸电影色调，叠加真实胶片颗粒。',u:'https://www.blackmagicdesign.com/cn/products/davinciresolve',g:'/drama-chronicle'},
    {c:'craft',t:'gold',b:'🌌 单图生3D片场',n:'World Labs (3DGS)',d:'单张宋代庭院概念图生成 3D 可漫游空间，多机位拍摄彻底告别背景穿帮。',u:'https://www.worldlabs.ai',g:'/guofeng-video'},
    {c:'craft',t:'',b:'🏺 10秒图生3D器物',n:'Tripo3D',d:'上传青铜器、玉佩或法宝设定图，10秒导出带 PBR 材质的 3D 模型。',u:'https://www.tripo3d.ai',g:'/drama-chronicle'},
    {c:'craft',t:'jade',b:'⚔️ 无穿戴武打动捕',n:'Viggle AI',d:'上传真人剑舞或太极视频，让古风 AI 角色 1:1 丝滑复刻武术动作。',u:'https://viggle.ai',g:'/drama-chronicle'},
    {c:'craft',t:'jade',b:'💡 物理重打光',n:'IC-Light (开源)',d:'为古风人物与非遗器物添加逼真烛火暖光或月色清辉，毫无 PS 贴图感。',u:'https://github.com/lllyasviel/IC-Light',g:'/ink-prompts'},
    {c:'craft',t:'gold',b:'☁️ ¥2/时租4090',n:'AutoDL 算力云',d:'无需买万元电脑，按小时租用预装 ComfyUI + Wan2.1 的云端 RTX 4090。',u:'https://www.autodl.com',g:'/drama-chronicle'},
    {c:'craft',t:'jade',b:'🤗 开源权重源头',n:'Hugging Face',d:'免费下载所有开源国风视频与声音模型权重，在线试玩前沿 Spaces。',u:'https://huggingface.co',g:'/guofeng-video'},
    {c:'craft',t:'',b:'⚡ 免费边缘部署',n:'Cloudflare Workers',d:'如同本墨韵坊一样，单文件 JS 免费全球极速托管你的独立复古数字花园！',u:'https://workers.cloudflare.com',g:'/'}
  ];
  let curC = 'all';
  const cGrid = document.getElementById('cabGrid');
  const cInp = document.getElementById('cabSearch');
  function renderCab(){
    const q = cInp.value.toLowerCase().trim();
    const arr = CAB.filter(x => (curC==='all'||x.c===curC) && (!q||(x.n+x.d+x.b).toLowerCase().includes(q)));
    cGrid.innerHTML = arr.length ? arr.map(x => \`
      <article class="plaque">
        <span class="stamp-tag \${x.t}">\${x.b}</span>
        <h3><a href="\${x.u}" target="_blank" rel="noopener" style="color:var(--ink);">\${x.n}</a></h3>
        <p>\${x.d}</p>
        <div class="plaque-foot">
          <a href="\${x.u}" target="_blank" rel="noopener">🌐 官网直达 ↗</a>
          <a href="\${x.g}" style="color:var(--jade);">📜 阅卷指南</a>
        </div>
      </article>
    \`).join('') : '<p style="grid-column:1/-1;text-align:center;padding:36px;color:var(--ink-muted);">未觅得相关器物，请另换一词寻访~</p>';
  }
  document.querySelectorAll('.wood-tab').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.wood-tab').forEach(k=>k.classList.remove('active'));
    b.classList.add('active'); curC=b.dataset.c; renderCab();
  }));
  cInp.addEventListener('input', renderCab);
  renderCab();
  </script>
  `;
}

// ==================== 路由映射表与 Cloudflare Worker 边缘入口 ====================
const ROUTE_MAP = {
  "/": {
    title: "卷首总览 · 中国复古风 AI 影像、丹青美学与养生百科志",
    desc: "墨韵坊 MoYun Studio：中国复古宣纸线装风 AI 影视与东方美学造物志，含传统中国色AI配色笺、国风短剧老算盘、6卷深度实录与60款真实直达工具宝阁。",
    prio: "1.0",
    fn: pageHome,
  },
  "/guofeng-video": {
    title: "卷一 · 水墨丹青与国风 AI 影像十大模型评测",
    desc: "实测即梦AI、可灵1.6、Vidu 2.0、腾讯混元、通义万相Wan2.1、海螺、Sora、Veo 2、Runway与Luma的中式美学表现。",
    prio: "0.9",
    fn: pageGuofengVideo,
  },
  "/ink-prompts": {
    title: "卷二 · 丹青词笺：10套中国复古与水墨AI提示词秘录",
    desc: "宋代千里江山青绿山水、民国老上海旗袍画报、宣纸水墨写意、敦煌飞天、宋代点茶与汉服锁脸三视图 Prompt 一键复制。",
    prio: "0.9",
    fn: pageInkPrompts,
  },
  "/drama-chronicle": {
    title: "卷三 · 戏说今古：国风AI微短剧与山海经漫剧制片全录",
    desc: "3人国风AI剧组10日完片50集成本账本、山海经神兽漫剧与宋代慢生活出海变现全解析。",
    prio: "0.9",
    fn: pageDramaChronicle,
  },
  "/music-voice": {
    title: "卷四 · 丝竹雅韵：AI国风民乐配乐与古韵说书配音全谱",
    desc: "Suno V4五声音阶古筝、洞箫、二胡、戏腔提示词谱，Fish Audio、ElevenLabs与GPT-SoVITS说书配音及口型驱动。",
    prio: "0.85",
    fn: pageMusicVoice,
  },
  "/wellness-wiki": {
    title: "卷五 · 养生修心与现代成人健康百科志",
    desc: "融合东方节气起居调养与现代两性健康科普常识，结合成人百科知识库构建零幻觉AI养生科普短视频工作流。",
    prio: "0.95",
    fn: pageWellnessWiki,
  },
  "/treasure-cabinet": {
    title: "卷六 · 百工宝阁：60款AI造物与东方美学工具直达名录",
    desc: "60款经亲测的AI视频、丹青生图、国风LoRA、丝竹配乐、开源算力与百科雅站实时检索直达。",
    prio: "0.95",
    fn: pageTreasureCabinet,
  },
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = url.origin;
    let path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    if (path === "/index.html") path = "/";

    if (path === "/robots.txt") {
      return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, {
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
      });
    }

    if (path === "/sitemap.xml") {
      const urls = Object.entries(ROUTE_MAP)
        .map(([r, m]) => `  <url>\n    <loc>${origin}${r}</loc>\n    <lastmod>2026-11-30</lastmod>\n    <changefreq>${r === "/" ? "daily" : "weekly"}</changefreq>\n    <priority>${m.prio}</priority>\n  </url>`)
        .join("\n");
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
        headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
      });
    }

    const hit = ROUTE_MAP[path];
    if (hit) {
      return new Response(
        layout({ title: hit.title, desc: hit.desc, path, origin, body: hit.fn() }),
        { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } }
      );
    }

    return new Response(
      layout({
        title: "卷宗遗失 (404)",
        desc: "未觅得此页卷宗，请返回墨韵坊首页。",
        path: "/",
        origin,
        body: `<section class="scroll-frame" style="text-align:center;">
          <div class="big-seal" style="margin:0 auto 16px;"><span>无</span><span>此</span><span>卷</span><span>宗</span></div>
          <h1 class="hero-title" style="font-size:2rem;">肆零肆 · 寻访未果</h1>
          <p class="hero-lead" style="margin:0 auto 24px;">阁下寻访之路径 <code>${path}</code> 暂无藏书，不妨移步卷首或百工宝阁一览。</p>
          <div class="btn-row" style="justify-content:center;">
            <a href="/" class="btn btn-red">🏮 返回卷首总览</a>
            <a href="/treasure-cabinet" class="btn btn-jade">🏯 步入 60+ 百工宝阁</a>
          </div>
        </section>`,
      }),
      { status: 404, headers: { "content-type": "text/html; charset=utf-8" } }
    );
  },
};
