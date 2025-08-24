# 五子棋网页游戏

本项目是一个基于 HTML、CSS 和 JavaScript 实现的五子棋人机对战游戏，支持三种难度（简单、中等、困难）。玩家通过点击棋盘在浏览器中与 AI 对战。适合部署在任何静态网页托管服务上，例如 GitHub Pages、Vercel 或 Netlify。

## 文件结构

```
gomoku_web/
├── index.html   —— 页面主体和控件
├── style.css    —— 页面样式
├── gomoku.js    —— 游戏逻辑脚本
└── README.md    —— 使用说明
```

## 运行方法

直接用浏览器打开 `index.html` 即可游玩。建议使用现代浏览器（Chrome/Firefox/Edge），并开启 JavaScript。

## 部署到 GitHub Pages

如果您想将游戏部署到 GitHub Pages，让他人通过链接访问，可以按照以下步骤操作：

1. 在 GitHub 上新建一个仓库，例如 `gomoku-game`。
2. 将本目录下的所有文件（`index.html`、`style.css`、`gomoku.js` 和 `README.md`）上传到该仓库的根目录。
3. 在仓库设置（Settings）中，找到 **Pages** 选项。
4. 在 **Source** 栏选择 `main` 分支并保存。GitHub 会自动发布 `index.html` 作为网站首页。
5. 片刻后，页面会提供一个类似 `https://用户名.github.io/gomoku-game/` 的访问链接，打开即可试玩。

您也可以选择其他静态托管服务进行部署，例如 Vercel 或 Netlify，只需将本目录作为项目根目录上传或连接即可。

## 难度说明

* **简单**：AI 随机从可落子点中选择位置，几乎不具备策略。
* **中等**：AI 会优先选择能够直接取胜的位置，其次会阻挡玩家马上获胜的位置，仍带有随机性。
* **困难**：AI 使用启发式评分系统评估每个候选位置，对己方连子数和对手连子数进行综合考虑，选择评分最高的位置，相比简单和中等更具挑战性。

## 许可证

此游戏示例代码在 MIT 许可证下发布，可自由修改和使用。