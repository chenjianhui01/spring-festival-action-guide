# 目录设计与网站部署

**推荐 VitePress + GitHub Actions + GitHub Pages。** 读者在 GitHub 可以直接读 Markdown，网站提供中文搜索、手机目录、三种饭桌答法、购票日历和行李清单。维护者合并一篇稿件，网站随主分支一起更新。

## 目录怎么分

一级目录按「返乡出行、了解年俗、处理社交、一起娱乐」分。遇到交叉问题，按读者要完成的动作确定正文位置。例如，红包怎么发放在社交篇，做客篇只放链接。年俗按地点拆分，方便本地贡献者维护。

```text
spring-festival-action-guide/
├── README.md                         GitHub 首页、饭桌速查、全书导航
├── CONTRIBUTING.md                   投稿示例、编辑规则、PR 流程
├── SOURCES.md                        匿名样本和取材方法
├── REFERENCES.md                     外部指南使用说明
├── CHANGELOG.md                      更新记录
├── ROADMAP.md                        年度复核和后续选题
├── DEPLOYMENT.md                     本文
├── LICENSE.md                        内容和代码的许可范围及署名示例
├── LICENSES/                         CC BY-SA 4.0 和 MIT 的完整文本
├── docs/
│   ├── index.md                      网站首页
│   ├── homecoming/                   01 返乡攻略
│   │   ├── index.md                  行程总览
│   │   ├── firsts.md                 第一次这样过年
│   │   ├── reverse.md                反向过年与接父母
│   │   ├── spending.md               春节消费避坑
│   │   ├── calendar.md               2027 日历与购票提醒
│   │   ├── budget.md                 往返和人情预算
│   │   ├── channels.md               买票平台与避坑
│   │   ├── tickets.md                抢票与候补
│   │   ├── changes.md                退票、改签与停运
│   │   ├── family.md                 带娃与陪长辈
│   │   ├── pets.md                   宠物留守、寄养与托运
│   │   ├── care.md                   春节就医与生活服务
│   │   ├── packing.md                行李清单
│   │   ├── leaving.md                离开出租屋前一小时
│   │   ├── goods.md                  年货与限带物品
│   │   ├── station.md                证件、错站与失物
│   │   ├── transit.md                乘车与换乘
│   │   ├── last-mile.md              从车站回村
│   │   ├── flight.md                 航班变化与跨境转机
│   │   ├── driving.md                长途自驾与堵车
│   │   ├── ev.md                     新能源车返乡与充电
│   │   ├── snow.md                   冰雪天气与行程中断
│   │   ├── accident.md               车祸、抛锚与报警
│   │   ├── scams.md                  春节反诈与紧急止付
│   │   └── after-holiday.md          节后重启与返工
│   ├── customs/                      02 各地习俗
│   │   ├── index.md                  南北差异与地方索引
│   │   ├── year.md                   从腊八到元宵
│   │   ├── kinship.md                亲戚怎么叫
│   │   ├── greetings.md              进门拜年与回信
│   │   ├── visiting.md               做客与禁忌
│   │   ├── choice.md                 拜年、祭祖与习俗分歧
│   │   └── places/                   地方年俗，每个地点一页
│   │       ├── beijing.md            北京 · 逛地坛庙会
│   │       ├── caidian.md            湖北武汉蔡甸 · 炸圆子、摊豆丝、煨藕汤
│   │       ├── changle.md            福建福州长乐 · 第一次看游神和塔骨
│   │       ├── chengdu.md            成都 · 正月初七，人日游草堂
│   │       ├── guangzhou.md          广州 · 过年前行花街
│   │       ├── harbin.md             哈尔滨 · 冻梨要先「缓一缓」
│   │       ├── hong-kong.md          香港大埔 · 林村许愿，认清三处地方
│   │       ├── kaifeng.md            河南开封 · 在朱仙镇年画里找一对门神
│   │       ├── nanfeng.md            江西抚州南丰 · 石邮村的跳傩
│   │       ├── nanjing.md            南京 · 秦淮看灯，带一盏回家
│   │       ├── pujiang.md            浙江金华浦江 · 板凳怎么连成一条龙
│   │       ├── puning.md             广东普宁 · 锣鼓响起看英歌
│   │       ├── quanzhou.md           福建泉州 · 年兜蒸碗糕
│   │       ├── san-francisco.md      美国旧金山 · 唐人街新春巡游
│   │       ├── shanghai.md           上海 · 从四喜烤麸到八宝饭
│   │       ├── shantou.md            广东汕头 · 桃形的红桃粿是甜的吗
│   │       ├── singapore.md          新加坡 · 大家一起捞鱼生
│   │       ├── suide.md              陕西绥德 · 看秧歌先找伞头
│   │       ├── sydney.md             澳大利亚悉尼 · 在夏天的禧市过年
│   │       ├── taipei.md             台北 · 迪化街办年货
│   │       ├── tianjin.md            天津 · 除夕包一顿素饺子
│   │       ├── vancouver.md          加拿大温哥华 · 在华埠看新春大游行
│   │       ├── wendeng.md            山东威海文登 · 过年蒸花饽饽
│   │       └── yuxian.md             河北蔚县 · 暖泉元宵看打树花
│   ├── social/                       03 社交生存
│   │   ├── index.md                  饭桌急用
│   │   ├── hard-year.md              不那么顺利的春节
│   │   ├── conflict.md               和父母吵架怎么办
│   │   ├── pushback.md               连续追问怎么回
│   │   ├── meet-family.md            第一次去对象家过年
│   │   ├── reunion.md                同学聚会与发小重逢
│   │   ├── missing.md                亲人离世后的第一个春节
│   │   ├── relatives.md              亲戚走动和免费帮忙
│   │   ├── distance.md               断亲与选择性走动
│   │   ├── car.md                    借车与顺路带人
│   │   ├── parents.md                父母红包和照护分工
│   │   ├── aging.md                  发现父母老了
│   │   ├── two-homes.md              父母离异后去哪家
│   │   ├── stages.md                 离婚、再婚和重组家庭
│   │   ├── ties.md                   人情世故与边界
│   │   ├── salary.md                 工资和年终奖
│   │   ├── relationships.md          催婚和相亲
│   │   ├── children.md               催生和二胎
│   │   ├── toasts.md                 敬酒与劝酒
│   │   ├── red-envelopes.md          红包礼仪
│   │   ├── first-pay.md              刚工作要不要发红包
│   │   ├── return-gifts.md           孩子数量不同怎么回礼
│   │   ├── gifts.md                  走亲戚和登门送礼
│   │   ├── gift-money.md             父母随礼与份子钱
│   │   ├── dinner-bill.md            聚餐买单与分账
│   │   ├── work.md                   找工作与转行
│   │   ├── holiday-work.md           春节值班、加班与年终奖
│   │   ├── housing.md                买房与房贷
│   │   ├── study.md                  成绩和攀比
│   │   ├── appearance.md             胖瘦和穿衣
│   │   ├── loans.md                  借钱与担保
│   │   ├── repayment.md              催还钱与分期对账
│   │   ├── visits.md                 婚后回谁家过年
│   │   ├── hosting.md                亲戚留宿与接待
│   │   ├── favors.md                 求内推与托人情
│   │   ├── connections.md            托关系、递话与旧人情
│   │   ├── kids.md                   孩子不想表演
│   │   ├── photos.md                 拍照、直播和转发
│   │   └── chores.md                 年夜饭谁来收尾
│   ├── fun/                          04 休闲娱乐
│   │   ├── index.md                  从备菜到散场
│   │   ├── dinner.md                 八人家宴与订桌
│   │   ├── leftovers.md              留饭、收菜与忌口
│   │   ├── icebreakers.md            聚会破冰
│   │   ├── once.md                   一年回家一次的 30 件小事
│   │   ├── memory.md                 老照片与家乡话
│   │   ├── games.md                  九种家庭游戏
│   │   ├── gambling.md               春节赌博骗局与拒赌
│   │   ├── fireworks.md              烟花爆竹与禁放
│   │   ├── riddles.md                十八道灯谜
│   │   ├── party.md                  半小时家庭春晚
│   │   ├── outing.md                 半日出游
│   │   ├── travel.md                 春节旅行与家庭出游
│   │   ├── remote.md                 视频拜年
│   │   ├── rental.md                 出租屋里的春节
│   │   └── solo.md                   一个人过年与值班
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
- **查找方便。** [VitePress 本地搜索](https://vitepress.dev/zh/reference/default-theme-search)在浏览器内查询索引。索引按连续中文双字切分。高频口语问题在 `config.mjs` 的 `indexTerms` 中指向具体小节，修改相关标题时同步检查 `routes` 和 `scripts/check.mjs` 的搜索样例。其他查询允许部分词匹配，优先匹配标题和多个词。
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

`npm run check` 先校验相对链接、GitHub 小节标题、目录页数和饭桌速查，再构建网页，最后检查 HTML 的链接、锚点、静态资源、搜索首条结果和离线版本。它不访问外部链接，投稿引用和年度活动安排仍需人工核对。只构建时用 `npm run docs:build`，输出在 `docs/.vitepress/dist/`。

### 在线和离线共用一份内容

- `npm run check`、`npm run docs:build` 和 `npm run docs:offline` 都会生成 `delivery/spring-festival-action-guide.html`，并将同一份文件放进网站构建目录。正式站首页有「下载离线版」，开发服务器下请先构建，再运行 `npm run docs:preview` 测试下载。
- 清单按年份和页面保存在浏览器本地，网页和离线版共用 `docs/.vitepress/theme/checks.js`。新年度换存储键前缀，并更新离线版年份。
- 离线版包含正文、图标、插图、原生折叠谜底和饭桌交互。用支持脚本的浏览器打开，可用「在页面中查找」检索全书。外部资料需要联网。某些文件预览器会限制脚本，遇到无法切换话术时，改用浏览器打开，或者直接翻正文。
- 新增饭桌问答时同步 `docs/.vitepress/theme/replies.js` 中的当面被问的问题和 `docs/social/index.md` 的速查表。首页前五题还需同步 README。回答只在相应文章的独立引用行里维护。年度更新时检查 `calendar.md` 的日期、首页日历链接文字、侧栏和搜索示例。如预售期调整，请重新核算每一行提醒日期。
- 需要到期提示的时间可写成 `<span data-until="2027-02-04T22:00+08:00" data-past="原定时段已过">2027 年 2 月 4 日 22 点收市</span>`。到指定时刻开始显示提示。只知道最后一天时，取当地次日零点，写明活动当天的时区偏移。更新活动总表时，同步更新地方页。GitHub 和禁用脚本的浏览器只显示原文，请始终在正文写清年份。
- 离线文件通过 `scripts/offline.mjs` 从构建后的页面提取正文并重写锚点。不要把 `dist/` 或 `delivery/` 提交到仓库。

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
- 上线后试搜「误车」「视频拜年」「食物过敏」，点开一个地方条目，复制一句拒酒话术，再从贡献页打开投稿表单。手机上检查行李清单能否勾选，下载离线文件并断网检查日历、预算、灯谜和文内链接。每年春运前再核对交通规定、活动安排和外部链接。
