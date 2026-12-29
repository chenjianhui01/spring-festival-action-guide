// 网页和单文件版共用。只比较公告里的原定时间，不推断活动是否实际举办。
export function markPastDates() {
  const now = Date.now()
  for (const item of document.querySelectorAll('[data-until]')) {
    const past = now >= Date.parse(item.dataset.until)
    const badge = item.querySelector('.past-label')
    if (past && !badge) {
      const label = document.createElement('strong')
      label.className = 'past-label'
      label.textContent = '〔' + item.dataset.past + '〕'
      item.prepend(label)
    } else if (!past && badge) {
      badge.remove()
    }
  }
}
