// 将静态预渲染正文按阅读顺序合并。内容、插图、样式和饭桌回答都取自同一批源文件。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { answers, chapters, contribute } from '../docs/.vitepress/guide.mjs'
import { markPastDates } from '../docs/.vitepress/theme/dates.js'
import { setupChecks } from '../docs/.vitepress/theme/checks.js'
import config from '../docs/.vitepress/config.mjs'

const dist = 'docs/.vitepress/dist/'
const read = file => readFileSync(file, 'utf8')
const svg = name => 'data:image/svg+xml;base64,' + readFileSync(dist + name + '.svg').toString('base64')
const source = 'https://guide.invalid' + config.base
const anchor = file => file.replace(/\.html$/, '').replaceAll('/', '-')
function main(file) {
  const html = read(dist + file).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
  if (!html) throw new Error('无法提取网页正文 ' + file)
  return html.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<a class="offline-download"[^>]*>[^<]*<\/a>/g, '')
    .replace(/<a class="header-anchor".*?<\/a>/g, '')
    .replace(/<button title="Copy Code"[^>]*><\/button><span class="lang">[^<]*<\/span>/g, '')
    .replace(/ id="([^"]+)"/g, (all, id) => file === 'index.html' ? all : ' id="' + anchor(file) + '--' + id + '"')
    .replace(/ href="([^"]+)"/g, (all, href) => {
      const url = new URL(href, source + file)
      if (!url.href.startsWith(source)) return all
      let target = url.pathname.slice(config.base.length)
      if (target.endsWith('/')) target += 'index.html'
      return ' href="#' + anchor(target) + (url.hash ? '--' + url.hash.slice(1) : '') + '"'
    })
}
const cover = main('index.html').replace(/src="[^"]*feast\.svg"/, 'src="' + svg('feast') + '"')
const articles = [...chapters.flatMap(group => group.items), contribute].map(({link}) => {
  const file = link.slice(1) + (link.endsWith('/') ? 'index.html' : '.html')
  return '<article class="leaf" id="' + anchor(file) + '">' + main(file) +
    '<p class="back"><a href="#guide-title">返回目录 ↑</a></p></article>'
}).join('\n')
const snippets = answers().map(t => ({...t, id: anchor(t.path)}))
const html = [
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>春节行动指南 · 离线版</title><link rel="icon" href="' + svg('mark') + '">',
  '<style>', read('scripts/offline.css'), read('docs/.vitepress/theme/style.css'), '</style></head>',
  '<body id="start"><header class="bar"><nav aria-label="离线导航">',
  '<a class="brand" href="#start"><img width="26" height="26" src="' + svg('mark') + '" alt="">春节行动指南</a>',
  '<a href="#quick-title">饭桌急用</a><a href="#guide-title">目录</a>',
  '</nav></header><main>',
  '<p class="note">2027 春节离线版 · 生成于 ' + new Date().toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' }) +
    '（北京时间）<br>文件不会自动更新。出发前请联网复核车票、门诊和活动安排。<a href="https://chenjianhui01.github.io/spring-festival-action-guide/">查看最新版</a></p>',
  '<div class="festival">', cover, '</div>',
  '<p class="note">离线版 · 可用浏览器「在页面中查找」搜索全书，外部资料需要联网。<br>《春节行动指南》贡献者 · <a href="https://github.com/chenjianhui01/spring-festival-action-guide">查看更新</a> · <a href="https://github.com/chenjianhui01/spring-festival-action-guide/blob/main/LICENSE.md">原创内容 CC BY-SA 4.0，代码 MIT</a></p>',
  articles, '</main><script>',
  'const topics = ' + JSON.stringify(snippets).replaceAll('<','\\u003c'),
  setupChecks.toString(), "document.querySelectorAll('article.leaf').forEach(page => setupChecks(page, page.id));",
  markPastDates.toString(),
  "markPastDates(); setInterval(markPastDates, 60000); window.addEventListener('pageshow', markPastDates);",
  read('scripts/offline-client.js'), '</script></body></html>'
].join('\n')

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))
for (const [, id] of html.matchAll(/ href="#([^"]+)"/g)) {
  if (!ids.has(decodeURIComponent(id))) throw new Error('离线版中有无效链接 #' + id)
}
if (/\ssrc="(?!data:)/.test(html)) throw new Error('离线版有未嵌入的资源')
mkdirSync('delivery', { recursive: true })
const out = 'delivery/spring-festival-action-guide.html'
writeFileSync(out, html)
writeFileSync(dist + 'spring-festival-action-guide.html', html)
console.log('离线手册已生成 ' + out)
