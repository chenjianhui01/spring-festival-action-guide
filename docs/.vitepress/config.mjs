import { defineConfig } from 'vitepress'
import { enhanceMarkdown } from './markdown.mjs'
import { chapters, contribute } from './guide.mjs'

const repo = process.env.GITHUB_REPOSITORY || ''
const [owner, slug] = repo.split('/')
const project = slug && slug.toLowerCase() !== (owner + '.github.io').toLowerCase()
const base = process.env.DOCS_BASE || (project ? '/' + slug + '/' : '/')
if (!/^\/(?:[\w.-]+\/)*$/.test(base)) throw new Error('DOCS_BASE 应形如 / 或 /仓库名/（英文路径）')

// 中文以相邻双字建索引，查询也用同一规则。英文、数字按词匹配。
function indexTerms(value, field) {
  // 只简化查询。正文保持原词，复合问题仍可用其他线索匹配。
  if (!field) {
    const query = String(value).trim().replace(/[？?！!。]+$/u, '')
      .replace(/^(?:请问|想问一下|如何|怎么才能|怎样)/u, '')
      .replace(/(?:了?怎么办|怎么处理|怎么应对|该咋办|了)$/u, '')
    const intents = [
      [/^(?:我|家人|爸妈)?(?:已|已经|刚)?(?:骗|被骗|上当|遇到诈骗|转账被骗|被骗转账|转账给骗子|转账|转了钱|转错钱|怎么止付)$/, '报警止付'],
      [/^(?:紧急|被骗|银行|怎么)?止付$/, '报警止付'],
      [/^2027(?:年)?$/, '2027 春节日历'],
      [/丢(?:了)?手机|手机.*(?:丢|遗失|被偷)/, '手机丢了'],
      [/不想喝酒|被劝酒|拒酒|逼酒|强灌酒/, '劝酒'],
      [/喝.*叫不醒|喝多|酒精中毒/, '叫不醒'],
      [/孩子.*(?:走失|不见|走散)|小孩走丢/, '走散'],
      [/(?:父母|爸妈).*(?:离异|离婚)|离异家庭/, '父母离异后成年子女'],
      [/重组家庭|继父|继母|继子女|改口叫|^改口$|丧偶|离婚后回家/, '离婚再婚和重组家庭'],
      [/(?:父母|爸妈|爸爸|妈妈).*(?:老了?$|变老|衰老)|帮爸妈查扣费/, '回家发现父母老了'],
      [/一年.*回.*一次|陪陪爸妈|陪父母做什么/, '一年只回家一次'],
      [/老照片|录.*乡音|家庭记忆|老相册|全家福复刻/, '老照片全家福和家乡话'],
      [/磕头|跪拜|祭祖|不想守岁|不会说.*(?:家乡话|方言)/, '拜年要磕头吗'],
      [/(?:回|去)(?:谁|哪一?)家|两边父母.*过年/, '婚后回谁家过年'],
      [/不回家过年|不回老家|异地独处|独自过年/, '出租屋'],
      [/(?:春节|过年|初[一二三四五六七八]|除夕).*加班|三倍工资|补班/, '春节值班'],
      [/(?:抢|买)不到.*票|没抢到.*票|没票/, '抢票与候补'],
      [/^(?:被|父母|亲戚)?(?:催婚|逼婚)$|拒绝相亲/, '催婚相亲'],
      [/亲戚打牌|拒绝牌局|拒赌/, '赌博骗局'],
      [/断亲/, '少走两家算断亲吗'],
      [/借车|蹭车/, '亲戚借车'],
      [/同学会|老同学|同学聚会/, '同学聚会'],
      [/见家长|去对象家|去对方家/, '第一次去对象家过年'],
      [/(?:家里|爸妈|父母|回家).*吵/, '回家第三天就吵架'],
      [/一直问|追问|问个不停/, '还在追问怎么办'],
      [/反向过年|接(?:爸妈|父母)来/, '反向过年'],
      [/回村|末班车|县城打不到车/, '到县城怎么回村'],
      [/新能源车|充电排队|高速充电/, '新能源车返乡'],
      [/大雪|冻雨|封路/, '大雪冻雨和封路'],
      [/宠物|猫咪|带猫|带狗/, '带宠物过年'],
      [/离家检查|离开出租屋|出门前检查/, '离开出租屋前一小时'],
      [/看病|续药|异地就医|春节医院|春节就医/, '春节就医'],
      [/春节旅行|旅游过年|带(?:爸妈|父母)旅游/, '春节旅行'],
      [/不想走亲戚|免费帮忙/, '亲戚走动'],
      [/^(?:失业|被裁).*过年|不敢回家/, '失业回家'],
      [/^(?:亲人|父母|妈妈|爸爸).*(?:离世|去世|走后)|丧亲/, '亲人离世'],
      [/春节消费|酒店涨价|寄养|开锁|订金/, '消费避坑']
    ]
    value = intents.find(([pattern]) => pattern.test(query))?.[1] || query || value
  }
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
        miniSearch: { options: { tokenize: indexTerms }, searchOptions: { fuzzy: false, combineWith: 'OR', boost: { title: 8, titles: 1.5, text: 1 } } },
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
