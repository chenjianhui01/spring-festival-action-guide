<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { readReplies } from './replies.js'

const files = import.meta.glob('../../social/!(index).md', { query: '?raw', import: 'default', eager: true })
const topics = readReplies(slug => files['../../social/' + slug + '.md'])

const chapters = [
  { path: 'homecoming', name: '返乡攻略', text: '先把回家的路安排好', links: [['抢票候补', 'tickets'], ['打包清单', 'packing'], ['自驾', 'driving'], ['乘车', 'transit']] },
  { path: 'customs', name: '各地习俗', text: '第一次登门，知道怎么问', links: [['南北差异', ''], ['拜年礼数', 'visiting'], ['地方年俗', '#选一站-跟着当地人过年']] },
  { path: 'social', name: '社交生存', text: '接得住关心，也守得住隐私', links: [['问工资', 'salary'], ['催婚', 'relationships'], ['催生', 'children'], ['劝酒', 'toasts'], ['红包', 'red-envelopes']] },
  { path: 'fun', name: '休闲娱乐', text: '饭后一起玩，谁也不冷场', links: [['游戏', 'games'], ['电影', 'movies'], ['破冰', 'icebreakers'], ['半日游', 'outing']] }
]
function chapterUrl(folder, name = '') {
  const suffix = name && !name.startsWith('#') ? name + '.html' : name
  return withBase('/' + folder + '/' + suffix)
}

const stages = ['先接一句', '继续追问', '想结束']
const selected = ref(0)
const stage = ref(0)
const topic = computed(() => topics[selected.value])
const reply = computed(() => topic.value.replies[stage.value])
const copyState = ref('')
const speech = ref(null)
function choose(index, step = 0) {
  selected.value = index
  stage.value = step
  copyState.value = ''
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
      </div>
      <img :src="withBase('/feast.svg')" width="480" height="268" alt="两只饺子举着红包拜年" />
    </section>
    <section class="quick" aria-labelledby="quick-title">
      <div class="quick-top">
        <h2 id="quick-title">饭桌急用</h2>
        <div class="questions" role="group" aria-label="现在聊到哪一题">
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
  </main>
</template>
