// 不联网。先检查 GitHub 直接阅读的相对链接，再检查最终 HTML 中的链接、资源和锚点。
import { readdirSync, readFileSync } from 'node:fs'
import MiniSearch from 'minisearch'
import { pathToFileURL } from 'node:url'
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
  // 源文件使用 GitHub 标题片段。网站按最终生成的 HTML 单独核对。
  const headings = new Map(markdown.map(file => {
    const titles = new Set()
    for (const [, title] of read(file).matchAll(/^#{1,6} (.+)$/gm)) {
      const slug = title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N} _-]/gu, '').replaceAll(' ', '-')
      let id = slug
      for (let i = 1; titles.has(id); i++) id = slug + '-' + i
      titles.add(id)
    }
    return [file, titles]
  }))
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
      if (url.hash && headings.has(target)) {
        verify(headings.get(target).has(decodeURIComponent(url.hash.slice(1))), file + ' GitHub 小节不存在 ' + href)
      }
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
  verify(readme.includes('四篇共 **' + menu.size + ' 页**'), 'README 总页数不一致')
  for (const group of chapters) {
    verify(readme.includes(group.text + ' · ' + group.items.length + ' 页'), 'README 页数不一致 ' + group.text)
  }
  const places = pages.filter(name => name.startsWith('customs/places/')).length
  verify(readme.includes(places + ' 地年俗'), 'README 地方条目数不一致')
  const topics = answers()
  verify(readme.includes(topics.length + ' 个饭桌问题和 ' + topics.length * 3 + ' 种答法'), 'README 话术数量不一致')
  const table = read('docs/social/index.md')
  for (const [i, item] of topics.entries()) {
    for (const line of [item.question, ...item.replies.slice(0, 2)]) {
      verify(table.includes(line), '请同步社交速查表 ' + item.label)
      if (i < 5) verify(readme.includes(line), '请同步 README 示例 ' + item.label)
    }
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
    for (const [tag] of src.matchAll(/<span\b[^>]*\bdata-until=[^>]*>/g)) {
      const value = tag.match(/data-until="([^"]+)"/)?.[1] || ''
      const date = new Date(value.slice(0, 10))
      verify(/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d[+-]\d\d:\d\d$/.test(value)
        && Number.isFinite(Date.parse(value)) && date.toISOString().startsWith(value.slice(0, 10))
        && /data-past="[^"]+"/.test(tag), file + ' 到期时间、时区或过期提示有误 ' + tag)
    }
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

async function checkSearch() {
  const directory = dist + 'assets/chunks/'
  const name = readdirSync(directory).find(file => file.startsWith('@localSearchIndexroot.') && file.endsWith('.js'))
  verify(name, '找不到本地中文搜索索引')
  const index = (await import(pathToFileURL(directory + name).href)).default
  const { options, searchOptions } = config.themeConfig.search.options.miniSearch
  const db = MiniSearch.loadJSON(index, {
    fields: ['title', 'titles', 'text'], storeFields: ['title', 'titles'],
    searchOptions: { prefix: true, ...searchOptions }, ...options
  })
  const tests = {
    被狗咬了: 'care', 小孩发烧: 'care', 过年回家堵车: 'driving', 被催生怎么办: 'children',
    新能源车追尾: 'accident', 聚会喝醉了: 'toasts', 红包诈骗: 'scams', 年夜饭菜单: 'dinner',
    过年不想回家: 'rental', 坐过站: 'station', 快递停运: 'care', 买短乘长: 'channels',
    亲戚催婚怎么办: 'relationships', 婴儿车: 'family', 老人突然说不清话: 'care',
    同伴没上车: 'station', 车站走散: 'station', 住院陪护: 'aging', 兄弟姐妹分担: 'parents',
    父母替我答应了: 'ties', 压岁钱要上交吗: 'return-gifts', 节后账单: 'after-holiday',
    回到出租屋失落: 'after-holiday', 带对象回家: 'meet-family', 退票诈骗: 'scams',
    喝多了怎么办: 'toasts', 孩子走散了: 'outing', 一个人过年: 'rental', 想自己过年: 'rental',
    紧急就医: 'care', 烫伤: 'care', 列车停运: 'changes', 过年回家堵车追尾: 'accident',
    被骗了怎么办: 'scams', 丢手机: 'station', 不想喝酒: 'toasts', 过年回谁家: 'visits',
    夫妻结婚之后回哪家过年: 'visits', 不回家过年: 'rental', 春节加班费: 'holiday-work',
    抢不到票: 'tickets', 车祸怎么办: 'accident', 手机丢了: 'station', 回谁家: 'visits',
    被催婚: 'relationships', 抢票: 'tickets', 初一加班: 'holiday-work', 喝多了: 'toasts',
    孩子走失: 'outing', 寄养: 'spending', 给父母多少钱: 'parents', 断亲: 'distance',
    借车: 'car', 不想参加同学会: 'reunion', 见家长: 'meet-family', 和爸妈吵架: 'conflict',
    被连续追问: 'pushback', 接爸妈来过年: 'reverse', 回村: 'last-mile', 充电排队: 'ev',
    大雪封路: 'snow', 带猫回家: 'pets', 离家检查: 'leaving', 春节看病: 'care', 带父母旅游: 'travel',
    '2027': 'calendar', 紧急止付: 'scams', 改口: 'stages', 不会说家乡话: 'choice', 帮爸妈查扣费: 'aging',
    父母离异过年回谁家: 'two-homes', 重组家庭: 'stages', 爸妈老了: 'aging',
    一年只回家一次: 'once', 整理老照片: 'memory', 不想磕头: 'choice', 祭祖: 'choice',
    花饽饽: 'wendeng', 蔡甸: 'caidian', 塔骨: 'changle', 板凳龙: 'pujiang', 石邮: 'nanfeng',
    悉尼: 'sydney', 旧金山: 'san-francisco',
    失业回家: 'hard-year', 亲人离世: 'missing', 普宁英歌: 'puning', 打树花: 'yuxian'
  }
  for (const [query, article] of Object.entries(tests)) {
    const results = db.search(query)
    const first = results[0]?.id
    if (options.tokenize(query)[0]?.startsWith('@')) {
      verify(results.length === 1, '精确场景应有唯一目标小节 ' + query + ' ' + results.map(r => r.id))
    }
    verify(first?.split('#')[0].endsWith('/' + article + '.html'), '搜索「' + query + '」首条不符 ' + first)
  }
  console.log('搜索首条结果已核对 ' + Object.keys(tests).length + ' 组。')
}

if (process.argv.includes('--site')) {
  checkSite()
  await checkSearch()
}
else checkSource()
