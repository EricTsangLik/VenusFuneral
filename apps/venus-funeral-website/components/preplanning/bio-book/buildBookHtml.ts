import { BioForm } from './types'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const toParagraphs = (value: string) =>
  escapeHtml(value || '—')
    .split(/\n{2,}/)
    .map((block) => `<p>${block.replace(/\n/g, '<br />')}</p>`)
    .join('')

export const buildBookHtml = (data: BioForm) => {
  const name = escapeHtml(data.fullName || '未署名')
  const years = escapeHtml(data.years || '')
  const birthPlace = escapeHtml(data.birthPlace || '—')

  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <title>${name}　一生記事</title>
  <style>
    @page {
      size: A4;
      margin: 14mm 16mm 16mm;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #fff;
      color: #1b3643;
      font-family: "Songti SC", "Noto Serif TC", "PMingLiU", "Times New Roman", serif;
    }
    .cover-page {
      width: 100%;
      height: 230mm;
      page-break-after: always;
      break-after: page;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .cover {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 100%;
      height: 100%;
      border: 1px solid #d9cbb8;
      padding: 16mm 14mm;
      text-align: center;
    }
    .cover-kicker {
      letter-spacing: 0.42em;
      font-size: 12px;
      color: #b48650;
    }
    .cover h1 {
      font-size: 40px;
      font-weight: 500;
      margin: 18px 0 10px;
      letter-spacing: 0.18em;
    }
    .years { letter-spacing: 0.2em; color: #5a6d76; }
    .cover-footer {
      font-size: 13px;
      letter-spacing: 0.22em;
      color: #b48650;
    }
    .rule {
      height: 1px;
      background: #b48650;
      border: 0;
      margin: 14px 0 0;
    }
    .story {
      width: 100%;
    }
    .chapter {
      margin: 0 0 10mm;
    }
    h2 {
      font-size: 17px;
      letter-spacing: 0.24em;
      font-weight: 600;
      margin: 0 0 8px;
      page-break-after: avoid;
      break-after: avoid;
    }
    p {
      line-height: 1.9;
      font-size: 14px;
      margin: 0 0 12px;
      text-align: justify;
      orphans: 3;
      widows: 3;
    }
    .meta {
      font-size: 13px;
      color: #5a6d76;
      margin-bottom: 18px;
      text-align: left;
    }
    .footer-mark {
      margin-top: 10mm;
      text-align: center;
      font-size: 11px;
      letter-spacing: 0.2em;
      color: #b48650;
    }
    @media print {
      html, body { background: #fff; }
      .cover-page { height: 230mm; }
    }
  </style>
</head>
<body>
  <section class="cover-page">
    <div class="cover">
      <div>
        <div class="cover-kicker">金星殯儀　生前規劃</div>
        <hr class="rule" />
      </div>
      <div>
        <div class="cover-kicker">一生記事</div>
        <h1>${name}</h1>
        <div class="years">${years}</div>
      </div>
      <div class="cover-footer">謹以此書，留給家人細讀</div>
    </div>
  </section>

  <article class="story">
    <section class="chapter">
      <h2>寫給家人</h2>
      <hr class="rule" />
      <p class="meta">出生地／籍貫：${birthPlace}</p>
      ${toParagraphs(data.opening)}
    </section>

    <section class="chapter">
      <h2>家</h2>
      <hr class="rule" />
      ${toParagraphs(data.family)}
    </section>

    <section class="chapter">
      <h2>立身</h2>
      <hr class="rule" />
      ${toParagraphs(data.career)}
    </section>

    <section class="chapter">
      <h2>路上</h2>
      <hr class="rule" />
      ${toParagraphs(data.milestones)}
    </section>

    <section class="chapter">
      <h2>性情</h2>
      <hr class="rule" />
      ${toParagraphs(data.character)}
    </section>

    <section class="chapter">
      <h2>留下來的話</h2>
      <hr class="rule" />
      ${toParagraphs(data.message)}
    </section>

    <section class="chapter">
      <h2>交代</h2>
      <hr class="rule" />
      ${toParagraphs(data.wishes)}
    </section>

    <section class="chapter">
      <h2>讀後</h2>
      <hr class="rule" />
      ${toParagraphs(data.closing)}
    </section>

    <div class="footer-mark">金星殯儀　一生記事</div>
  </article>
</body>
</html>`
}

export const printBookHtml = (html: string) => {
  const win = window.open('', '_blank', 'width=900,height=1200')
  if (!win) {
    return
  }
  win.document.write(html)
  win.document.close()
  win.focus()
  setTimeout(() => {
    win.print()
  }, 350)
}
