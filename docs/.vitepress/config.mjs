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
  // 精确场景只给对应小节一个独立词，避免同一页的多个片段挤掉答案。
  // 紧急情况排在一般出行、红包和宠物之前。此函数还会单独序列化到浏览器。
  const routes = [
    [/叫不醒.*酒|喝.*叫不醒|酒精中毒|喝醉|喝多了?(?:怎么办|咋办)?$/, '有人喝完叫不醒'],
    [/呼吸困难|叫不醒|紧急就医|紧急救护/, '春节就医与生活服务'],
    [/中风|卒中|口角歪|突然.*(?:说不清|一侧无力|说话含)/, '老人突然说不清话'],
    [/发烧|发热|儿科急诊|高烧|抽搐/, '小孩发烧'],
    [/[狗猫犬].{0,5}[抓咬]|[抓咬].{0,4}[狗猫犬]|狂犬|鱼刺|烫伤/, '饭桌上和走亲戚时'],
    [/追尾|剐蹭|刮蹭|撞车|车祸|出事故|抛锚|爆胎|车坏了?(?:怎么办)?$/, '自驾遇到车祸'],
    [/被骗|转错账|钱转错|已.*转账|止付/, '已经转了，先做哪几件事'],
    [/红包.*(?:诈骗|骗局|链接|银行卡)|(?:诈骗|假|可疑).*红包/, '红包点开，怎么还要填银行卡'],
    [/诈骗|陌生链接|退票骗局/, '春节反诈'],
    [/坐过了?站|睡过了?站|误乘|误降|上错车|下错站|坐错(?:车|高铁|火车)/, '坐过站或上错车'],
    [/(?:孩子|家人|同行|同伴|小孩|父母|老人).*(?:没上车|没赶上|落在车)|下车.*车开|(?:高铁|车站|火车).*走散/, '同行人没上车'],
    [/快递|驿站|物流停|包裹滞留/, '快递停运和驿站放假'],
    [/买短乘长|买短补长/, '为什么 12306 没票'],
    [/堵车|高速拥堵|堵在高速/, '堵车时怎么等'],
    [/孩子.*(?:走失|不见|走散)|小孩走丢/, '走散了，先分清两种情况'],
    [/催生|生二胎|^二胎$|什么时候生|为什么不生|丁克/, '催生和二胎怎么挡'],
    [/催婚|逼婚|拒绝相亲|什么时候结婚|被安排相亲/, '催婚、相亲和带对象回家'],
    [/不回老家|异地独处|独自过年|一个人过年|想自己过年|留在出租屋/, '出租屋里的春节'],
    [/不想回(?:老)?家|今年不回家|不回家过年|过年不回家|^不回家$/, '今年不想回家'],
    [/独自带娃|一个人带(?:娃|宝宝|孩子)|婴儿车|母婴室/, '一个人带宝宝坐高铁'],
    [/带对象回家|带(?:男|女)朋友回家/, '带对象回家的人先做什么'],
    [/压岁钱.*(?:代管|保管|上交|没收|收走)|上交压岁钱/, '压岁钱要上交吗'],
    [/(?:爸妈|父母|亲戚|家长|我爸|我妈).*(?:答应|承诺)|替我答应/, '钱给够了就该帮吗'],
    [/兄弟姐妹.*(?:养老|照护|分担|出钱)|赡养费/, '兄弟姐妹怎么分担才公平'],
    [/陪床|陪护|医院换班/, '春节住院怎么换班'],
    [/年夜饭.*(?:菜单|做什么|吃什么)|[一二两三四1234]人.*年夜饭/, '小家庭年夜饭菜单'],
    [/节后.*(?:账单|对账)|过年花多了/, '节后账单怎么复盘'],
    [/返城失落|节后失落|出租屋.*失落/, '回到出租屋突然很失落']
  ]
  const topic = heading => '@' + heading + '@'
  if (!field) {
    const target = routes.find(([test]) => test.test(String(value).replace(/\s/g, '')))
    if (target) return [topic(target[1])]
  }
  if (!field) {
    const query = String(value).trim().replace(/[？?！!。]+$/u, '')
      .replace(/^(?:请问|想问一下|如何|怎么才能|怎样)/u, '')
      .replace(/(?:了?怎么办|怎么处理|怎么应对|该咋办|了)$/u, '')
    const intents = [
      [/^(?:我|家人|爸妈)?(?:已|已经|刚)?(?:骗|上当|转账给骗子|转账|转了钱|转错钱)$/, '报警止付'],
      [/^2027(?:年)?$/, '2027 春节日历'],
      [/丢(?:了)?手机|手机.*(?:丢|遗失|被偷)/, '手机丢了'],
      [/不想喝酒|被劝酒|拒酒|逼酒|强灌酒/, '劝酒'],
      [/(?:父母|爸妈).*(?:离异|离婚)|离异家庭/, '父母离异后成年子女'],
      [/重组家庭|继父|继母|继子女|改口叫|^改口$|丧偶|离婚后回家/, '离婚再婚和重组家庭'],
      [/(?:父母|爸妈|爸爸|妈妈).*(?:老了?$|变老|衰老)|帮爸妈查扣费/, '回家发现父母老了'],
      [/一年.*回.*一次|陪陪爸妈|陪父母做什么/, '一年只回家一次'],
      [/老照片|录.*乡音|家庭记忆|老相册|全家福复刻/, '老照片全家福和家乡话'],
      [/磕头|跪拜|祭祖|不想守岁|不会说.*(?:家乡话|方言)/, '拜年要磕头吗'],
      [/(?:回|去)(?:谁|哪一?)家|两边父母.*过年/, '婚后回谁家过年'],
      [/(?:春节|过年|初[一二三四五六七八]|除夕).*加班|三倍工资|补班/, '春节值班'],
      [/(?:抢|买)不到.*票|没抢到.*票|没票/, '抢票与候补'],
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
  if (field === 'title') {
    for (const [, heading] of routes) if (value.startsWith(heading)) terms.add(topic(heading))
  }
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
            noResultsText: '没找到相关内容。试试「就医」「车站」「人情」或从首页按处境查找',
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
