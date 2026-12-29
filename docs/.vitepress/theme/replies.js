const topics = [
  ['salary', '工资', '一个月挣多少钱？一万总有吧？'],
  ['relationships', '催婚', '这岁数还不结婚，老了怎么办？'],
  ['children', '催生', '你们只管生，我给你们带，还怕什么？'],
  ['toasts', '劝酒', '不喝就是不给我面子？'],
  ['red-envelopes', '红包', '人家都包那么多，你怎么才给这点？'],
  ['work', '工作', '工作还没着落？你怎么就不去考编？'],
  ['housing', '买房', '都工作几年了，怎么还租房？'],
  ['study', '成绩', '这回考第几？你表姐可考得不错。'],
  ['appearance', '胖瘦', '又胖了吧，怎么还吃？'],
  ['loans', '借钱', '你挣那么多，借我点钱怎么了？'],
  ['visits', '回谁家', '结了婚，除夕当然得回我们家吧？'],
  ['favors', '内推', '你把表弟弄进你们公司不就行了？'],
  ['kids', '表演', '给大家表演一个，表演完才有红包！'],
  ['photos', '拍照', '全家福我直接发朋友圈了啊？'],
  ['chores', '家务', '你去厨房忙吧，我们先吃了。'],
  ['first-pay', '刚工作', '都领工资了，不给每个孩子发个红包？'],
  ['return-gifts', '回礼', '你家孩子收了两百，我家俩，怎么一人就一百？'],
  ['gifts', '送礼', '第一次去对象家，就拎这点东西？'],
  ['repayment', '催还钱', '大过年的，哪有上门要钱的？'],
  ['hosting', '留宿', '来你家住几天，睡沙发还不行吗？'],
  ['conflict', '父母', '回家就得听我的。你还把这儿当家吗？'],
  ['reunion', '同学会', '就你不来，混好了瞧不起老同学了？'],
  ['meet-family', '见家长', '人都带回来了，今天就把婚期定了吧？'],
  ['car', '借车', '车停着也是停着，借我儿子开几天怎么了？'],
  ['distance', '断亲', '你今年不来，以后也别认这门亲了！'],
  ['two-homes', '两边跑', '你去那边吃年夜饭，心里还有我吗？'],
  ['stages', '改口', '都一家人了，怎么还不改口叫爸妈？']
]

export function readReplies(load) {
  return topics.map(([slug, label, question]) => {
    const content = load(slug)
    if (!content) throw new Error('缺少社交专题 ' + slug)
    const replies = [...content.matchAll(/^> (.+)$/gm)].slice(0, 3).map(match => match[1].trim())
    if (replies.length !== 3 || replies.some(line => !line)) {
      throw new Error(slug + ' 需要三段独立的饭桌话术')
    }
    return { label, question, replies, path: 'social/' + slug + '.html' }
  })
}
