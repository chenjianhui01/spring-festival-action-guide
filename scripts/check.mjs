// 不联网。先检查 GitHub 直接阅读的相对链接，再检查最终 HTML 中的链接、资源和锚点。
import { readdirSync, readFileSync } from 'node:fs'
import { answers, chapters } from '../docs/.vitepress/guide.mjs'
import config from '../docs/.vitepress/config.mjs'

const read = path => readFileSync(path, 'utf8')
const verify = (ok, why) => { if (!ok) throw new Error(why) }
const files = dir => readdirSync(dir, { recursive: true }).map(p => p.replaceAll('\\', '/'))
const pages = files('docs').filter(p => p.endsWith('.md') && !p.startsWith('.'))
const dist = 'docs/.vitepress/dist/'
const base = config.base
const origin = 'https://guide.invalid'
const here = (path, href) => new URL(href.replaceAll('&amp;', '&'), origin + path)

function checkSource() {
  const rootPages = readdirSync('.').filter(f => f.endsWith('.md'))
  const markdown = [...rootPages, ...pages.map(f => 'docs/' + f)]
  const known = new Set([
    ...markdown, ...files('LICENSES').map(f => 'LICENSES/' + f),
    ...files('docs/public').map(f => 'docs/public/' + f),
    ...files('.github').map(f => '.github/' + f), ...files('scripts').map(f => 'scripts/' + f),
    'package.json', 'package-lock.json'
  ])
  const sources = new Map()
  let checked = 0
  for (const file of markdown) {
    const src = read(file).replace(/^\x60{3}[\s\S]*?^\x60{3}.*$/gm, '')
    verify((src.match(/^# .+$/gm) || []).length === 1 || file === 'docs/index.md', file + ' 需要一个一级标题')
    const linked = new Set()
    sources.set(file, linked)
    for (const [, href] of src.matchAll(/\]\(([^)\s]+)/g)) {
      const url = here('/' + file, href)
      if (url.origin !== origin) continue
      const target = decodeURIComponent(url.pathname.slice(1))
      linked.add(target)
      verify(known.has(target), file + ' 链接无效 ' + href)
      checked++
    }
  }
  const menu = new Set(chapters.flatMap(group => group.items.map(({link}) =>
    link.slice(1) + (link.endsWith('/') ? 'index.md' : '.md'))))
  for (const file of pages) {
    if (!file.includes('/')) continue
    verify(menu.has(file), '侧栏缺少 ' + file)
    const intro = file.split('/')[0] + '/index.md'
    if (file !== intro) verify(sources.get('docs/' + intro).has('docs/' + file), intro + ' 目录缺少 ' + file)
  }
  const readme = read('README.md')
  for (const item of answers()) {
    verify(readme.includes(item.replies[0]), '请同步 README 中的首句 ' + item.label)
  }
  console.log('已检查 ' + markdown.length + ' 份 Markdown，' + checked + ' 个相对链接及首页话术。')
}

function checkSite() {
  const built = new Set(files(dist))
  const html = [...built].filter(f => f.endsWith('.html'))
  const ids = new Map(html.map(file => [file, new Set([...read(dist + file).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]))
  for (const file of pages) verify(built.has(file.replace(/\.md$/, '.html')), '未生成 ' + file)
  let checked = 0
  for (const file of html) {
    const src = read(dist + file)
    for (const [, href] of src.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
      const url = here(base + file, href)
      if (url.origin !== origin) continue
      verify(url.pathname.startsWith(base), file + ' 未包含正确的站点前缀 ' + href)
      let target = decodeURIComponent(url.pathname.slice(base.length))
      if (target === '' || target.endsWith('/')) target += 'index.html'
      verify(built.has(target), file + ' 找不到文件 ' + href)
      const id = decodeURIComponent(url.hash.slice(1))
      if (id) verify(ids.get(target)?.has(id), file + ' 找不到锚点 ' + href)
      checked++
    }
  }
  verify(read(dist + 'contribute.html').includes(read('CONTRIBUTING.md').match(/^## (.+)$/m)[1]), '贡献指南未被正确引入')
  verify(read(dist + 'homecoming/packing.html').includes('type="checkbox"'), '行李清单缺少复选框')
  verify(read(dist + 'social/return-gifts.html').includes('class="wide-table"'), '窄屏表格标记缺失')
  console.log('已检查 ' + html.length + ' 份 HTML（含 404 页），' + checked + ' 个站内链接与资源引用。站点前缀 ' + base)
}

if (process.argv.includes('--site')) checkSite()
else checkSource()
