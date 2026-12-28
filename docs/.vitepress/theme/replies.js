const topics = [
  ['salary', '工资', '一个月挣多少？'],
  ['relationships', '催婚', '什么时候带对象回来？'],
  ['children', '催生', '打算什么时候要孩子？'],
  ['toasts', '劝酒', '感情深，一口闷！'],
  ['red-envelopes', '红包', '给孩子包了多少？']
]

export function readReplies(load) {
  return topics.map(([slug, label, question]) => {
    const content = load(slug)
    const replies = [...content.matchAll(/^> (.+)$/gm)].slice(0, 3).map(match => match[1].trim())
    if (replies.length !== 3 || replies.some(line => !line)) {
      throw new Error(slug + ' 需要三段独立的饭桌话术')
    }
    return { label, question, replies, path: 'social/' + slug + '.html' }
  })
}
