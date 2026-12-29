// 同一函数嵌入离线版。按条目文字保存，新增或移动一项不会勾错其他行。
export function setupChecks(page, id) {
  if (!page || page.querySelector('.check-tools')) return
  const boxes = [...page.querySelectorAll('.task-check input')]
  if (!boxes.length) return
  const key = 'spring-guide:2027:' + id
  const labels = boxes.map(box => box.parentElement.textContent.trim())
  const bar = document.createElement('div')
  bar.className = 'check-tools'
  const status = document.createElement('span')
  status.setAttribute('aria-live', 'polite')
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.textContent = '重置本页清单'
  bar.append(status, reset)
  boxes[0].closest('ul').before(bar)
  let available = true
  function update(save) {
    const done = labels.filter((_, i) => boxes[i].checked)
    status.textContent = '已勾选 ' + done.length + '/' + boxes.length
    try {
      if (save) {
        localStorage.setItem(key, JSON.stringify(done))
        available = true
      }
    } catch {
      available = false
    }
    status.textContent += !available ? ' · 暂时无法保存' : done.length ? ' · 已存到本机' : ''
    reset.disabled = !done.length
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) boxes.forEach((box, i) => { box.checked = saved.includes(labels[i]) })
  } catch { available = false }
  boxes.forEach(box => box.addEventListener('change', () => update(true)))
  reset.onclick = () => {
    boxes.forEach(box => { box.checked = false })
    update(true)
  }
  update(false)
}
