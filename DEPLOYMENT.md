# 目录设计与网站部署

**推荐 VitePress + GitHub Actions + GitHub Pages。** 读者在 GitHub 可以直接读 Markdown，网站则提供中文搜索、手机目录、饭桌话术切换和可勾选的行李单。维护者合并一篇稿件，网站随主分支一起更新。

## 目录怎么分

一级目录按「返乡出行、了解年俗、处理社交、一起娱乐」分。遇到交叉问题，按读者要完成的动作确定正文位置。例如，红包怎么发放在社交篇，做客篇只放链接。年俗按地点拆分，方便本地贡献者维护。

```text
spring-festival-action-guide/
├── README.md                         GitHub 首页、饭桌速查、全书导航
├── CONTRIBUTING.md                   投稿示例、编辑规则、PR 流程
├── DEPLOYMENT.md                     本文
├── LICENSE.md                        内容和代码的许可范围及署名示例
├── LICENSES/                         CC BY-SA 4.0 和 MIT 的完整文本
├── docs/
│   ├── index.md                      网站首页
│   ├── homecoming/                   01 返乡攻略
│   │   ├── index.md                  行程时间表和接站消息
│   │   ├── tickets.md                抢票、候补和备选方案
│   │   ├── packing.md                随身与托运行李清单
│   │   ├── driving.md                长途自驾
│   │   └── transit.md                火车、大巴和转机
│   ├── customs/                      02 各地习俗
│   │   ├── index.md                  南北差异与地区索引
│   │   ├── visiting.md               初次登门和禁忌
│   │   └── places/
│   │       ├── beijing.md            北京地坛庙会
│   │       ├── guangzhou.md          广州行花街
│   │       └── singapore.md          新加坡捞鱼生
│   ├── social/                       03 社交生存
│   │   ├── index.md                  饭桌速查和帮人解围
│   │   ├── salary.md                 工资和年终奖
│   │   ├── relationships.md          恋爱、相亲和催婚
│   │   ├── children.md               催生和二胎
│   │   ├── toasts.md                 敬酒、拒酒与散席
│   │   └── red-envelopes.md          红包礼仪和预算
│   ├── fun/                          04 休闲娱乐
│   │   ├── index.md                  按时间和人数选活动
│   │   ├── games.md                  家庭游戏
│   │   ├── movies.md                 选片和观影提醒
│   │   ├── icebreakers.md            聚会破冰
│   │   └── outing.md                 半日出游和备用方案
│   ├── contribute.md                 网站投稿页，引用根目录贡献指南
│   ├── public/                       灯笼图标与饺子插画
│   └── .vitepress/                   网站配置、导航、Markdown 扩展和主题
├── .github/
│   ├── ISSUE_TEMPLATE/               年俗、话术、报错三种表单
│   ├── PULL_REQUEST_TEMPLATE.md      投稿自查
│   └── workflows/pages.yml           自动检查与部署
├── scripts/
│   ├── check.mjs                     源文件和网页链接检查
│   ├── offline.mjs                   汇总各篇，生成单文件离线版
│   ├── offline.css                   离线版排版
│   └── offline-client.js             离线话术切换和复制
├── package.json                      命令与直接依赖
└── package-lock.json                 可复现安装的依赖版本
```

## 为什么选这套工具

- **写作门槛低。** 正文用标准 Markdown 标题、表格、引用、任务列表和相对链接。Vue 只承担网页交互。根目录贡献指南和网站投稿页共享一份正文。
- **查找方便。** [VitePress 本地搜索](https://vitepress.dev/zh/reference/default-theme-search)在浏览器内查询索引。配置将连续中文拆成相邻双字，输入「催婚」「行花街」可查到文章里的词，不需要单独配置检索服务。
- **适合一起维护。** 目前是一本以中文为主、持续更新的手册。VitePress 已能覆盖目录、搜索和少量交互。后续若要同时维护多个历史版本，可再评估 [Docusaurus 版本管理](https://docusaurus.io/docs/versioning)。团队已有 Python 文档流程时，[MkDocs](https://www.mkdocs.org/) 也是备选。
- **构建与托管分开。** Actions 运行构建，Pages 只托管生成的静态文件。发布流程见 [VitePress 部署指南](https://vitepress.dev/zh/guide/deploy) 和 [GitHub Pages 自定义工作流](https://docs.github.com/zh/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 本地运行

使用 Node.js 24 和自带的 npm。在仓库根目录运行。

```sh
npm ci
npm run docs:dev
```

打开终端显示的本地地址即可预览。修改正文后网页通常会自动更新。若新词暂时搜不到，或侧栏还没有新加的地方条目，在运行开发服务的交互式终端按 `r` 重启，再刷新页面。正式构建会重新生成索引。

结束预览时按 Ctrl+C。交稿前再执行下面两条命令。

```sh
npm run check
npm run docs:preview
```

`npm run check` 先校验源文件的相对链接、章节入口和饭桌首句，再构建网页，最后检查 HTML 的链接、锚点和静态资源。它不访问外部链接，投稿引用和年度活动安排仍需人工核对。只构建时用 `npm run docs:build`，输出在 `docs/.vitepress/dist/`。

需要一份随身版时，运行 `npm run docs:offline`。它会生成 `delivery/spring-festival-action-guide.html`，把正文、图标、插图和交互放到同一个文件里，浏览器直接打开即可。

本项目使用 VitePress 1.6.4。默认依赖树在初次安装时触发了 npm 审计警告，因此在 `package.json` 里将构建工具 Vite 固定为 6.4.6。这超出该版 VitePress 声明的默认范围。升级时先检查上游依赖范围，再决定是否去掉 `overrides`，并重新运行 `npm audit`、`npm run check` 和开发预览。

## 首次发布到 GitHub

本项目使用 [chenjianhui01/spring-festival-action-guide](https://github.com/chenjianhui01/spring-festival-action-guide) 仓库，站点入口为[春节行动指南](https://chenjianhui01.github.io/spring-festival-action-guide/)。本仓库已经配置了 Pages。以下步骤适合在自己的账号下发布副本。

1. **核对许可。** 原创内容和插图使用 CC BY-SA 4.0，自编代码和配置使用 MIT。发布副本时请阅读[许可说明](LICENSE.md)，保留必要的署名、声明和改编说明。
2. **准备仓库。** Fork 本项目或使用自己的空仓库，默认分支设为 `main`。同步调整 README、贡献指南和本文中的站点及投稿地址，保留原项目的署名。
3. **设置发布源。** 在副本中启用 Actions，进入 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。[官方设置步骤](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)可用于核对界面。
4. **推送和验收。** 将更新推送到自己的 `main` 分支，或在 **Actions → 检查手册与发布 Pages → Run workflow** 手动运行。打开发布任务给出的地址，检查首页、中文搜索和投稿入口。

公开前请核对 `.github/workflows/pages.yml`、`docs/.vitepress/`、`package-lock.json` 都在清单中。`node_modules/`、构建缓存、工作目录和交付压缩包由 `.gitignore` 排除。无需把个人密码、访问令牌或私钥放进文档、远端地址或工作流。

## 发布路径和日常更新

- 默认项目地址为 `https://chenjianhui01.github.io/spring-festival-action-guide/`。最新发布结果见[工作流记录](https://github.com/chenjianhui01/spring-festival-action-guide/actions/workflows/pages.yml)。
- 站点从 Actions 的 `GITHUB_REPOSITORY` 推导项目路径和编辑链接。更改仓库名或 Fork 后重新构建即可。若部署在自定义域名根路径，可将仓库的 Actions 变量 `DOCS_BASE` 设为 `/`。部署到其他子目录时使用首尾都有斜杠的路径。
- 想在本机模拟项目路径，可以运行 `GITHUB_REPOSITORY=chenjianhui01/spring-festival-action-guide npm run check`。恢复本地根路径预览前再运行一次普通的 `npm run check`。
- PR 只构建和检查。推送到 `main` 或在该分支手动运行工作流才会发布。发布任务单独获得 Pages 和身份令牌写入权限。GitHub 官方 Actions 以完整提交号固定，版本标在行尾。
- 上线后试搜「候补」，点开一个地方条目，复制一句拒酒话术，再从贡献页打开投稿表单。手机端记得检查行李清单能否勾选。每年春运前再核对交通规定、活动安排和外部链接。
