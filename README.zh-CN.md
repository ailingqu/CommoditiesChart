<!-- 语言切换 / Language Switcher -->
<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

# CommoditiesChart - 大宗商品数据研究平台

专注为长期投资者提供有价值的数据研究服务。

- 覆盖 10+ 类别（能源、金属、农业、债券）
- 覆盖 20+ 主要经济体的实时全球市场数据
- 50+ 年核心数据（价格、库存、产量）
- 500+ 关键指标
- 2000+ 专业可视化图表

基础数据源：LutouSP；后续可扩展更多数据源。

网站：`https://commoditieschart.net/`

## 项目概览
CommoditiesChart 跟踪全球大宗商品数据，涵盖能源（原油、天然气）、金属（铜、铝、镍、锌、铅、锡、金、银、铂、钯）、农业（玉米、大豆、小麦）与债券等板块，数据每日更新。

## 核心特性
- 能源、金属、农业、债券看板
- 实时与历史市场数据
- 长周期趋势图与曲线
- 分国家的产量/消费/进出口视图
- 每周库存、钻机数量与关键指标更新

## 精选页面
- LME 铜价：<https://commoditieschart.net/metals/copper/lme-copper-usd-prices>
- 现货黄金（支持 10 年视图）：<https://commoditieschart.net/metals/gold/global-gold-usd-prices>
- 美国联邦基金目标利率（长期历史）：<https://commoditieschart.net/bonds/us-Funds-Target-rate-60-year-daily-historical-chart>
- Baker Hughes Rig Count：<https://commoditieschart.net/rig-count>
- 原油产量（OPEC 与美国）：<https://commoditieschart.net/crude-production>

SEO 关键词：baker hughes rig count，us oil production，opec crude，opec production，gold prices last 10 years，LME Copper Prices。

## 安装
环境要求：Node.js 16+

克隆并安装依赖：
```bash
npm install
```

常用脚本：
- `npm run extract:notes` 从 CHANGELOG 提取最新发布说明
- `npm run release:print` 生成并打印发布说明

## 帮助
- English Help: `docs/HELP.md`
- 简体中文帮助：`docs/HELP.zh-CN.md`

## 发布
本仓库采用基于 CHANGELOG 的发布方式。更新 `CHANGELOG.md` 与 `package.json` 版本号后，推送标签 `vX.Y.Z`，CI 将自动创建 GitHub Release 并使用变更日志作为发布说明。详见 `RELEASING.md`。

## 贡献
参阅 `CONTRIBUTING.md` 与 `CODE_OF_CONDUCT.md`。欢迎 Issue 与 PR。

## 安全
安全问题请按 `SECURITY.md` 报告流程提交。

## 许可协议
MIT，参见 `LICENSE`。

## 联系方式
Email: `lzyuan1006@gmail.com`

## 致谢
- 开源风格参考：`https://github.com/ailingqu/marketanalysis`
- 站点内容灵感：`https://commoditieschart.net/`
