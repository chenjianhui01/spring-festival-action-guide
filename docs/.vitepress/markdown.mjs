// 保留原生 GitHub Markdown。渲染网页时补充可勾选的项目和窄屏表格列名。
// GitHub 删除中文标点，VitePress 将其转换成连字符。保留已发布的网站地址。
const siteFragments = new Map([
  '走散了-先分清两种情况', '除夕夜-选你最想要的那一种安静', '在家做-先按锅排菜单',
  '有人喝完叫不醒-别等他自己醒', '手机丢了-先护住账户', '视频里像本人-也要回拨核实', '亲戚借卡-代收或帮忙走流水',
  '已经转了-先做哪几件事', '红包点开-怎么还要填银行卡', '年终奖和节后跳槽-别在饭桌上拍板'
].map(id => [id.replaceAll('-', ''), id]))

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

      if (token.type === 'inline') {
        for (const child of token.children) {
          if (child.type !== 'link_open') continue
          const [page, fragment] = child.attrGet('href').split('#')
          if (!fragment || (page && !page.endsWith('.md'))) continue
          const alias = siteFragments.get(decodeURIComponent(fragment))
          if (alias) child.attrSet('href', page + '#' + alias)
        }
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
