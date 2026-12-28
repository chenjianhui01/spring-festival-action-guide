const select = s => document.querySelector(s)
const questions = [...document.querySelectorAll('.questions button')]
const stages = [...document.querySelectorAll('.stages button')]
const speech = select('.response blockquote')
const copy = select('.tools button')
let current = 0
function show(index, stage) {
  current = index
  const topic = topics[index]
  questions.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)))
  stages.forEach((b, i) => b.setAttribute('aria-pressed', String(i === stage)))
  select('.question').textContent = '「' + topic.question + '」'
  speech.textContent = topic.replies[stage]
  select('.tools a').href = '#' + topic.id
  copy.lastChild.textContent = ' 复制这句'
}
const toggle = select('.more-topics')
toggle.onclick = () => {
  const expanded = select('.questions').classList.toggle('expanded')
  toggle.setAttribute('aria-expanded', String(expanded))
  toggle.textContent = expanded ? '收起话题 −' : '全部 ' + topics.length + ' 题 ＋'
  if (!expanded && current >= 5) show(0, 0)
}
questions.forEach((button, index) => button.onclick = () => show(index, 0))
stages.forEach((button, index) => button.onclick = () => show(current, index))
copy.onclick = async () => {
  const text = speech.textContent
  try {
    await navigator.clipboard.writeText(text)
    if (text === speech.textContent) copy.lastChild.textContent = ' 已复制'
  } catch {
    if (text !== speech.textContent) return
    const range = document.createRange()
    range.selectNodeContents(speech)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    copy.lastChild.textContent = ' 请手动复制'
  }
}
