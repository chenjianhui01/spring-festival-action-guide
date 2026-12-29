<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { readReplies } from './replies.js'

const files = import.meta.glob('../../social/!(index).md', { query: '?raw', import: 'default', eager: true })
const topics = readReplies(slug => files['../../social/' + slug + '.md'])

const chapters = [
  { path: 'homecoming', name: '返乡攻略', text: '买得到票，也赶得上最后一班车',
    links: [['买票避坑', 'channels'], ['候补', 'tickets'], ['退改签', 'changes'], ['坐过站', 'station#坐过站或上错车'], ['行李', 'packing'], ['回村', 'last-mile'], ['就医', 'care'], ['宠物', 'pets'], ['堵车', 'driving'], ['事故报警', 'accident'], ['消费避坑', 'spending'], ['节后重启', 'after-holiday']] },
  { path: 'customs', name: '各地习俗', text: '认亲戚、说吉利话、尝家乡味',
    links: [['年俗日历', 'year'], ['亲戚称呼', 'kinship'], ['拜年话', 'greetings'], ['登门礼数', 'visiting'], ['磕头祭祖', 'choice'], ['地方年俗', '#选一站-跟着当地人过年']] },
  { path: 'social', name: '社交生存', text: '被问得太细，想怼就怼，想拒就拒',
    links: [['被追问', 'pushback'], ['人情世故', 'ties'], ['红包', 'red-envelopes'], ['回礼', 'return-gifts'], ['送礼', 'gifts'], ['借钱', 'loans'], ['托关系', 'connections'], ['回谁家', 'visits'], ['给父母', 'parents'], ['父母老了', 'aging'], ['亲戚走动', 'relatives']] },
  { path: 'fun', name: '休闲娱乐', text: '摆得下一桌，也过得好一个人',
    links: [['年夜饭', 'dinner'], ['旅行', 'travel'], ['陪家人', 'once'], ['老照片', 'memory'], ['游戏', 'games'], ['灯谜', 'riddles'], ['识破赌局', 'gambling'], ['烟花安全', 'fireworks'], ['出租屋过年', 'rental'], ['值班', 'solo']] }
]
function chapterUrl(folder, name = '') {
  const suffix = name.replace(/^[^#]+/, '$&.html')
  return withBase('/' + folder + '/' + suffix)
}

const stages = ['直接回怼', '明确拒绝', '婉转回绝']
const canDownload = import.meta.env.PROD
const expanded = ref(false)
const selected = ref(0)
const stage = ref(0)
const topic = computed(() => topics[selected.value])
const reply = computed(() => topic.value.replies[stage.value])
const copyState = ref('')
const speech = ref(null)
function choose(index, step = stage.value) {
  selected.value = index
  stage.value = step
  copyState.value = ''
}
function toggleTopics() {
  expanded.value = !expanded.value
}
async function copyReply() {
  const text = reply.value
  try {
    await navigator.clipboard.writeText(text)
    if (reply.value === text) copyState.value = '已复制'
  } catch {
    if (reply.value !== text) return
    const range = document.createRange()
    range.selectNodeContents(speech.value)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    copyState.value = '请手动复制'
  }
}
</script>

<template>
  <main class="festival">
    <section class="masthead" aria-labelledby="book-title">
      <div>
        <p class="kicker" lang="en">Spring Festival Action Guide</p>
        <h1 id="book-title">春节<span>行动指南</span></h1>
        <p class="intro">从抢票回家到年夜饭，陪你过个自在年。</p>
        <div class="read-tools">
          <a :href="chapterUrl('homecoming', 'calendar')"><span data-until="2027-02-21T00:00+08:00" data-past="往年">2027 放假与购票日历</span> <span aria-hidden="true">→</span></a>
          <a v-if="canDownload" class="offline-download" download="spring-festival-action-guide.html"
            :href="withBase('/spring-festival-action-guide.html')" title="将整本手册保存为单个 HTML 文件">下载离线版 ↓</a>
        </div>
      </div>
      <img :src="withBase('/feast.svg')" width="480" height="268" alt="两只饺子举着红包拜年" />
    </section>
    <nav class="urgent" aria-label="紧急情况">
      <strong>紧急情况</strong>
      <a :href="chapterUrl('homecoming', 'care')">紧急就医</a>
      <a :href="chapterUrl('homecoming', 'accident')">车祸事故</a>
      <a :href="chapterUrl('homecoming', 'scams') + '#已经转了-先做哪几件事'">被骗止付</a>
      <a :href="chapterUrl('homecoming', 'station') + '#手机丢了-先护住账户'">手机丢失</a>
      <a :href="chapterUrl('fun', 'outing') + '#走散了-先分清两种情况'">孩子走失</a>
      <a :href="chapterUrl('social', 'toasts') + '#有人喝完叫不醒-别等他自己醒'">饮酒过量</a>
    </nav>
    <section class="quick" aria-labelledby="quick-title">
      <div class="quick-top">
        <div class="quick-head">
          <h2 id="quick-title">饭桌急用</h2>
          <button class="more-topics" type="button" :aria-expanded="expanded"
            aria-controls="talk-topics" @click="toggleTopics">{{ expanded ? '收起话题 −' : '全部 ' + topics.length + ' 题 ＋' }}</button>
        </div>
        <div id="talk-topics" class="questions" :class="{ expanded }" role="group" aria-label="现在聊到哪一题">
          <button v-for="(item, i) in topics" :key="item.label" type="button"
            :aria-pressed="selected === i" @click="choose(i)">{{ item.label }}</button>
        </div>
      </div>
      <div class="answer">
        <div class="response" aria-live="polite" aria-atomic="true">
          <p class="question">「{{ topic.question }}」</p>
          <blockquote ref="speech">{{ reply }}</blockquote>
        </div>
        <div class="answer-actions">
          <div class="stages" role="group" aria-label="选择回应方式">
            <button v-for="(label, i) in stages" :key="label" type="button"
              :aria-pressed="stage === i" @click="choose(selected, i)">{{ label }}</button>
          </div>
          <div class="tools">
            <a :href="withBase('/' + topic.path)">更多回答 <span aria-hidden="true">↗</span></a>
            <button class="copy" type="button" @click="copyReply" aria-live="polite">
              <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7">
                <path d="M6 5V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2"/>
                <rect x="3" y="6" width="10" height="12" rx="1.3"/>
              </svg>
              {{ copyState || '复制这句' }}
            </button>
          </div>
        </div>
      </div>
    </section>
    <section class="paths" aria-labelledby="paths-title">
      <div class="section-head">
        <h2 id="paths-title">今年怎么过？</h2>
        <a :href="chapterUrl('homecoming', 'firsts')">十种第一次 →</a>
      </div>
      <nav aria-label="按处境查找">
        <a :href="chapterUrl('homecoming')">回老家</a>
        <a :href="chapterUrl('social', 'meet-family') + '#带对象回家的人先做什么'">带对象回家</a>
        <a :href="withBase('/customs/')"><span data-until="2027-02-22T00:00+08:00" data-past="往年">2027 地方活动公告</span></a>
        <a :href="chapterUrl('social', 'meet-family')">去对象家</a>
        <a :href="chapterUrl('homecoming', 'reverse')">接父母来</a>
        <a :href="chapterUrl('fun', 'rental')">独自留城</a>
        <a :href="chapterUrl('social', 'holiday-work')">值班加班</a>
        <a :href="chapterUrl('fun', 'rental') + '#今年不想回家'">不想回家</a>
        <a :href="chapterUrl('homecoming', 'spending')">消费避坑</a>
      </nav>
    </section>
    <section class="chapters" aria-labelledby="guide-title">
      <div class="section-head">
        <h2 id="guide-title">按篇查找</h2>
        <a :href="withBase('/contribute.html')">我来补一条 <span aria-hidden="true">→</span></a>
      </div>
      <div class="shelf">
        <article v-for="(chapter, i) in chapters" :key="chapter.path">
          <h3>
            <a :href="chapterUrl(chapter.path)">
              <span aria-hidden="true">0{{ i+1 }}</span>{{ chapter.name }}
            </a>
          </h3>
          <p>{{ chapter.text }}</p>
          <div class="shortcuts">
            <a v-for="[name, path] in chapter.links" :key="path" :href="chapterUrl(chapter.path, path)">{{ name }}</a>
          </div>
        </article>
      </div>
    </section>
    <aside class="wish">
      <p>愿你有回家的期待，也有不回家的自由。</p>
      <a :href="chapterUrl('social', 'hard-year')">写给这一年不太顺利的你</a>
      <a :href="chapterUrl('social', 'missing')">今年想念的人</a>
    </aside>
  </main>
</template>
