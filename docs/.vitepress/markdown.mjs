// 保留原生 GitHub Markdown。渲染网页时补充可勾选的项目和窄屏表格列名。
export function enhanceMarkdown(md) {
  // 默认渲染器只输出 tabindex。这里一并保留宽表所需的 class。
  md.renderer.rules.table_open = (tokens, index, options, env, self) => {
    tokens[index].attrSet('tabindex', '0')
    return self.renderToken(tokens, index, options)
  }
  md.core.ruler.after('inline', 'guide-reading', state => {
    const { tokens, Token } = state
    const html = content => Object.assign(new Token('html_inline', '', 0), { content })
    let table, column, labels
    for (const [i, token] of tokens.entries()) {
      if (token.type === 'table_open') {
        table = token
        labels = []
      }
      if (token.type === 'tr_open') column = 0
      if (token.type === 'th_open') {
        labels.push(tokens[i + 1].content)
        token.attrSet('scope', 'col')
      }
      if (token.type === 'thead_close' && labels.length >= 3) table.attrJoin('class', 'wide-table')
      if (token.type === 'td_open' && labels.length >= 3) {
        token.attrSet('data-heading', labels[column++])
        tokens[i + 1].children.unshift(html('<span>'))
        tokens[i + 1].children.push(html('</span>'))
      }

      if (token.type !== 'inline' || tokens[i - 2]?.type !== 'list_item_open') continue
      const first = token.children?.[0]
      const marker = first?.type === 'text' && first.content.match(/^\[([ xX])\]\s+/)
      if (!marker) continue
      first.content = first.content.slice(marker[0].length)
      tokens[i - 2].attrJoin('class', 'task-list-item')
      const checked = marker[1] === ' ' ? '' : ' checked'
      token.children.unshift(html('<label class="task-check"><input type="checkbox"' + checked + '><span>'))
      token.children.push(html('</span></label>'))
    }
  })
}
