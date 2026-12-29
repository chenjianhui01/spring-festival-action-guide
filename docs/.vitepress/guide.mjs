import { readReplies } from './theme/replies.js'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const docs = fileURLToPath(new URL('../', import.meta.url))
const placesDir = join(docs, 'customs/places')
const places = readdirSync(placesDir).filter(name => name.endsWith('.md')).sort().map(name => {
  const heading = readFileSync(join(placesDir, name), 'utf8').match(/^# (.+)$/m)?.[1]
  if (!heading) throw new Error('地方条目缺少标题 ' + name)
  return [name.slice(0, -3), heading]
})

export function answers() {
  return readReplies(slug => readFileSync(join(docs, 'social', slug + '.md'), 'utf8'))
}

const group = (folder, title, items) => ({
  text: title,
  collapsed: true,
  items: items.map(([slug, text]) => ({ text, link: '/' + folder + '/' + slug }))
})

export const chapters = [
  group('homecoming', '返乡攻略', [
    ['', '行程总览'],
    ['firsts', '第一次这样过年'],
    ['reverse', '反向过年与接父母'],
    ['spending', '春节消费避坑'],
    ['calendar', '2027 日历与购票提醒'],
    ['budget', '往返和人情预算'],
    ['channels', '买票平台与避坑'],
    ['tickets', '抢票与候补'],
    ['changes', '退票、改签与停运'],
    ['family', '带娃与陪长辈'],
    ['pets', '宠物留守、寄养与托运'],
    ['care', '春节就医、快递与生活服务'],
    ['packing', '行李清单'],
    ['leaving', '离开出租屋前一小时'],
    ['goods', '年货与限带物品'],
    ['station', '误乘、走散、证件与失物'],
    ['transit', '乘车与换乘'],
    ['last-mile', '从车站回村'],
    ['flight', '航班变化与跨境转机'],
    ['driving', '长途自驾与堵车'],
    ['ev', '新能源车返乡与充电'],
    ['snow', '冰雪天气与行程中断'],
    ['accident', '车祸、抛锚与报警'],
    ['scams', '春节反诈与紧急止付'],
    ['after-holiday', '节后重启与返工']
  ]),
  group('customs', '各地习俗', [
    ['', '南北差异与地方索引'],
    ['year', '从腊八到元宵'],
    ['kinship', '亲戚怎么叫'],
    ['greetings', '进门拜年与回信'],
    ['visiting', '做客与禁忌'],
    ['choice', '拜年、祭祖与习俗分歧'],
    ...places.map(([slug, text]) => ['places/' + slug, text])
  ]),
  group('social', '社交生存', [
    ['', '饭桌急用'],
    ['hard-year', '不那么顺利的春节'],
    ['conflict', '和父母吵架怎么办'],
    ['pushback', '连续追问怎么回'],
    ['meet-family', '第一次去对象家过年'],
    ['reunion', '同学聚会与发小重逢'],
    ['missing', '亲人离世后的第一个春节'],
    ['relatives', '亲戚走动和免费帮忙'],
    ['distance', '断亲与选择性走动'],
    ['car', '借车与顺路带人'],
    ['parents', '父母红包和照护分工'],
    ['aging', '发现父母老了'],
    ['two-homes', '父母离异后去哪家'],
    ['stages', '离婚、再婚和重组家庭'],
    ['ties', '人情世故与边界'],
    ['salary', '工资和年终奖'],
    ['relationships', '催婚和相亲'],
    ['children', '催生和二胎'],
    ['toasts', '敬酒与劝酒'],
    ['red-envelopes', '红包礼仪'],
    ['first-pay', '刚工作要不要发红包'],
    ['return-gifts', '孩子数量不同怎么回礼'],
    ['gifts', '走亲戚和登门送礼'],
    ['gift-money', '父母随礼与份子钱'],
    ['dinner-bill', '聚餐买单与分账'],
    ['work', '找工作与转行'],
    ['holiday-work', '春节值班、加班与年终奖'],
    ['housing', '买房与房贷'],
    ['study', '成绩和攀比'],
    ['appearance', '胖瘦和穿衣'],
    ['loans', '借钱与担保'],
    ['repayment', '催还钱与分期对账'],
    ['visits', '婚后回谁家过年'],
    ['hosting', '亲戚留宿与接待'],
    ['favors', '求内推与托人情'],
    ['connections', '托关系、递话与旧人情'],
    ['kids', '孩子不想表演'],
    ['photos', '拍照、直播和转发'],
    ['chores', '年夜饭谁来收尾']
  ]),
  group('fun', '休闲娱乐', [
    ['', '从备菜到散场'],
    ['dinner', '小家庭、八人年饭与订桌'],
    ['leftovers', '留饭、收菜与忌口'],
    ['icebreakers', '聚会破冰'],
    ['once', '一年回家一次的 30 件小事'],
    ['memory', '老照片与家乡话'],
    ['games', '九种家庭游戏'],
    ['gambling', '春节赌博骗局与拒赌'],
    ['fireworks', '烟花爆竹与禁放'],
    ['riddles', '十八道灯谜'],
    ['party', '半小时家庭春晚'],
    ['outing', '半日出游'],
    ['travel', '春节旅行与家庭出游'],
    ['remote', '视频拜年'],
    ['rental', '出租屋里的春节'],
    ['solo', '一个人过年与值班']
  ])
]

export const contribute = { text: '参与贡献', link: '/contribute' }
