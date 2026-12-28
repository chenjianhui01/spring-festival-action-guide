---
editLink: false
---

<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
</script>

# 贡献指南 · 给家乡加一道菜

<p v-if="theme.repoUrl">
  <a :href="theme.repoUrl + '/issues/new/choose'">打开投稿表单</a> ·
  <a :href="theme.repoUrl + '/blob/main/CONTRIBUTING.md'">查看仓库贡献指南</a>
</p>

<!--@include: ../CONTRIBUTING.md{3,}-->
