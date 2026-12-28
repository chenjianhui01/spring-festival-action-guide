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
  items: items.map(([slug, text]) => ({ text, link: '/' + folder + '/' + slug }))
})

export const chapters = [
  group('homecoming', '返乡攻略', [
    ['', '行程总览'], ['tickets', '抢票与候补'], ['packing', '行李清单'],
    ['driving', '长途自驾'], ['transit', '乘车与转机']
  ]),
  group('customs', '各地习俗', [
    ['', '南北差异'], ['visiting', '做客与禁忌'],
    ...places.map(([slug, text]) => ['places/' + slug, text])
  ]),
  group('social', '社交生存', [
    ['', '饭桌急用'], ['salary', '工资和年终奖'], ['relationships', '催婚和相亲'],
    ['children', '催生和二胎'], ['toasts', '敬酒与劝酒'], ['red-envelopes', '红包礼仪']
  ]),
  group('fun', '休闲娱乐', [
    ['', '饭后时间表'], ['games', '家庭游戏'], ['movies', '电影推荐'],
    ['icebreakers', '破冰话题'], ['outing', '半日出游']
  ])
]

export const contribute = { text: '参与贡献', link: '/contribute' }
