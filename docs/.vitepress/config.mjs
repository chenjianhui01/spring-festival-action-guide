import { defineConfig } from 'vitepress'
import { enhanceMarkdown } from './markdown.mjs'
import { chapters, contribute } from './guide.mjs'

const repo = process.env.GITHUB_REPOSITORY || ''
const [owner, slug] = repo.split('/')
const project = slug && slug.toLowerCase() !== (owner + '.github.io').toLowerCase()
const base = process.env.DOCS_BASE || (project ? '/' + slug + '/' : '/')
if (!/^\/(?:[\w.-]+\/)*$/.test(base)) throw new Error('DOCS_BASE 应形如 / 或 /仓库名/（英文路径）')

// 中文以相邻双字建索引，查询也用同一规则。英文、数字按词匹配。
function indexTerms(value) {
  const terms = new Set()
  for (const word of String(value).match(/\p{Script=Han}+|[A-Za-z0-9]+/gu) || []) {
    if (!/^\p{Script=Han}/u.test(word) || word.length < 2) {
      terms.add(word)
    } else {
      for (let i = 1; i < word.length; i++) terms.add(word.slice(i - 1, i + 1))
    }
  }
  return [...terms]
}

const landing = group => group.items[0].link
export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '春节行动指南',
  description: '买票回家、走亲访友、接住饭桌追问、陪全家玩上一场。一本随手能翻的中文春节手册。',
  appearance: false,
  markdown: { config: enhanceMarkdown },
  // VitePress 1.x 在热更新中带前导斜杠，Vite 6 要求使用同一虚拟模块标识。
  vite: { resolve: { alias: { '/@localSearchIndex': '@localSearchIndex' } } },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'mark.svg' }],
    ['meta', { name: 'theme-color', content: '#fffaf0' }]
  ],
  themeConfig: {
    logo: '/mark.svg',
    nav: [...chapters.map(group => ({ text: group.text, link: landing(group), activeMatch: '^' + landing(group) })), contribute],
    sidebar: [...chapters, contribute],
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    skipToContentLabel: '跳到正文',
    externalLinkIcon: true,
    notFound: { title: '这一页走亲戚去了', quote: '回首页找找，也许刚好开饭。', linkLabel: '返回首页', linkText: '回到春节行动指南' },
    ...(repo ? {
      repoUrl: 'https://github.com/' + repo,
      socialLinks: [{ icon: 'github', link: 'https://github.com/' + repo, ariaLabel: '在 GitHub 查看仓库' }],
      editLink: {
        pattern: 'https://github.com/' + repo + '/edit/main/docs/:path',
        text: '在 GitHub 上编辑此页'
      }
    } : {}),
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        miniSearch: { options: { tokenize: indexTerms }, searchOptions: { fuzzy: false, combineWith: 'AND', boost: { title: 8, titles: 1.5, text: 1 } } },
        translations: {
          button: { buttonText: '搜索手册', buttonAriaLabel: '搜索手册' },
          modal: {
            displayDetails: '切换详细列表', resetButtonTitle: '清空', backButtonTitle: '关闭搜索',
            noResultsText: '没找到相关内容，试试更短的关键词',
            footer: {
              selectText: '打开', selectKeyAriaLabel: '回车', navigateText: '切换',
              navigateUpKeyAriaLabel: '上移', navigateDownKeyAriaLabel: '下移',
              closeText: '关闭', closeKeyAriaLabel: '退出'
            }
          }
        }
      }
    }
  }
})
