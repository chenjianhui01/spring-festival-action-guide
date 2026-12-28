# 春节行动指南 · Spring Festival Action Guide

**[在线阅读](https://chenjianhui01.github.io/spring-festival-action-guide/)** · [饭桌急用](https://chenjianhui01.github.io/spring-festival-action-guide/#quick-title) · [贡献一条年俗或话术](https://github.com/chenjianhui01/spring-festival-action-guide/issues/new/choose)

**筷子还没拆，二姨已经问到年终奖了。**

这是一份写给海内外华人的春节生存与游玩手册。帮你买票回家、第一次登门不犯愁、在饭桌上守住一点隐私，再凑齐一家人，痛痛快快玩上一场。

## 饭桌急用，先抄一句

| 听见这句 | 可以这样接 |
| --- | --- |
| [「一个月挣多少？」](docs/social/salary.md) | 「具体数我就保密啦。今年学会了一道硬菜，等会儿您给打个分？」 |
| [「什么时候带对象回来？」](docs/social/relationships.md) | 「今天先把我带回来了。下回多添一双筷子，我提前说。」 |
| [「打算什么时候要孩子？」](docs/social/children.md) | 「谢谢您惦记。这事儿我们自己商量，今天就聊到这儿吧。」 |
| [「感情深，一口闷！」](docs/social/toasts.md) | 「感情我认，这杯我喝茶。祝您新年顺心！」 |
| [「给孩子包了多少？」](docs/social/red-envelopes.md) | 「祝福可以大声念，金额就让红包自己保密吧。」 |

如果连一句玩笑都不想开，**「这个我不想聊，咱们换个话题吧」** 就够了。[有人替你解围会更好。](docs/social/index.md)

## 这本手册有什么用

- **一句没接住，还有下一句。** 每个追问都给出接话、被继续追问时的答法和体面离场的办法。
- **分得清「我们家」和「我们那儿」。** 记录具体地方、场合和差异。第一次去别人家过年，可以直接照着问。
- **读完能马上动手。** 有能勾选的行李单，有不用买道具的小游戏，还有一份不靠全家刷半小时预告片的选片单。

## 目录导航 · Table of Contents

| 篇章 | 直接翻到要用的那页 |
| --- | --- |
| [01 返乡攻略](docs/homecoming/index.md) | [抢票与候补](docs/homecoming/tickets.md) · [行李清单](docs/homecoming/packing.md) · [长途自驾](docs/homecoming/driving.md) · [乘车与转机](docs/homecoming/transit.md) |
| [02 各地习俗](docs/customs/index.md) | [南北差异](docs/customs/index.md) · [北京庙会](docs/customs/places/beijing.md) · [广州花市](docs/customs/places/guangzhou.md) · [新加坡捞鱼生](docs/customs/places/singapore.md) · [做客与禁忌](docs/customs/visiting.md) |
| [03 社交生存 · 核心](docs/social/index.md) | [工资](docs/social/salary.md) · [婚恋](docs/social/relationships.md) · [催生](docs/social/children.md) · [酒桌](docs/social/toasts.md) · [红包](docs/social/red-envelopes.md) |
| [04 休闲娱乐](docs/fun/index.md) | [家庭游戏](docs/fun/games.md) · [电影推荐](docs/fun/movies.md) · [破冰话题](docs/fun/icebreakers.md) · [半日出游](docs/fun/outing.md) |
| [05 一起写](CONTRIBUTING.md) | [投稿示例和流程](CONTRIBUTING.md) · [目录设计与网站部署](DEPLOYMENT.md) |

## 快速开始

1. **出发前**，把[打包清单](docs/homecoming/packing.md)复制进备忘录。回程也留半个箱子，家里人通常另有安排。
2. **进门前**，和同行的人约个暗号。比如「橘子在哪儿？」意思是「来救个场」。[接应的人可以这么说](docs/social/index.md)。
3. **吃完饭**，挑个[五分钟的游戏](docs/fun/games.md)。谁洗碗另议，别让做饭的人继续主持全场。

在 GitHub 点上面的链接就能读。想在电脑上预览网站，安装 Node.js 24 后，在仓库根目录运行下面两条命令。

```sh
npm ci
npm run docs:dev
```

打开终端打印的本地地址，搜索「催婚」「候补」「红包」即可找到对应章节。维护者可查看[构建、检查和 GitHub Pages 发布步骤](DEPLOYMENT.md)。

想把整本手册放进行李箱？运行 `npm run docs:offline`，把 `delivery/spring-festival-action-guide.html` 存到手机或电脑。用浏览器打开就能离线翻阅，外部参考资料需要联网。

## 给家乡留个座位

<img src="docs/public/feast.svg" alt="两只饺子举着红包拜年" width="180" align="right" />

你家小年过哪一天？有没有一句话，既接住了长辈的关心，也保住了自己的秘密？

**不会 Git 也可以参加。** 打开[投稿表单](https://github.com/chenjianhui01/spring-festival-action-guide/issues/new/choose)，选择「补一条年俗」或「贡献一句话术」。也欢迎直接改 Markdown，提交 Pull Request。投稿前请看 [贡献指南](CONTRIBUTING.md)，记得把真人真事里能认出当事人的细节删掉。

## 项目进度

- [x] 首版四篇手册共 21 页，含 15 句饭桌应答、三地年俗、三款家庭游戏和五部电影。
- [x] 提供三种 Issue 表单和 PR 模板，欢迎直接投稿。
- [x] [网页版](https://chenjianhui01.github.io/spring-festival-action-guide/)已上线，支持中文搜索。首版首页、21 页手册和投稿页均已通过未登录访问测试。
- [x] 支持导出单文件离线版。合并到 `main` 后，GitHub Actions 会检查并更新网站，可查看[最近一次部署结果](https://github.com/chenjianhui01/spring-festival-action-guide/actions/workflows/pages.yml)。

下一批优先征集更多地区的家宴习惯、方言拜年话和亲自用过的饭桌回答。每年春运前复核出行链接和活动信息。

## 许可

原创手册与插图采用 **CC BY-SA 4.0**，自编代码、样式和配置采用 **MIT**。转载或参与贡献前请看[许可说明与署名示例](LICENSE.md)。
