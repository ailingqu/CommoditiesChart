<!-- 語言切換 / Language Switcher -->
<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

# CommoditiesChart - 大宗商品資料研究平台

專注為長期投資者提供有價值的資料研究服務。

- 覆蓋 10+ 類別（能源、金屬、農業、債券）
- 覆蓋 20+ 主要經濟體的即時全球市場資料
- 50+ 年核心資料（價格、庫存、產量）
- 500+ 關鍵指標
- 2000+ 專業視覺化圖表

基礎資料來源：LutouSP；後續可擴充更多資料源。

網站：`https://commoditieschart.net/`

## 專案概覽
CommoditiesChart 追蹤全球大宗商品資料，涵蓋能源（原油、天然氣）、金屬（銅、鋁、鎳、鋅、鉛、錫、金、銀、鉑、鈀）、農業（玉米、大豆、小麥）與債券等板塊，資料每日更新。

## 核心特性
- 能源、金屬、農業、債券儀表板
- 即時與歷史市場資料
- 長週期趨勢圖與曲線
- 依國家之產量/消費/進出口視圖
- 每週庫存、鑽機數量與關鍵指標更新

## 精選頁面
- LME 銅價：<https://commoditieschart.net/metals/copper/lme-copper-usd-prices>
- 現貨黃金（10 年視圖）：<https://commoditieschart.net/metals/gold/global-gold-usd-prices>
- 美國聯邦基金目標利率（長期歷史）：<https://commoditieschart.net/bonds/us-Funds-Target-rate-60-year-daily-historical-chart>
- Baker Hughes Rig Count：<https://commoditieschart.net/rig-count>
- 原油產量（OPEC 與美國）：<https://commoditieschart.net/crude-production>

SEO 關鍵詞：baker hughes rig count，us oil production，opec crude，opec production，gold prices last 10 years，LME Copper Prices。

## 安裝
環境需求：Node.js 16+

安裝：
```bash
npm install
```

常用指令：
- `npm run extract:notes` 自 CHANGELOG 擷取最新釋出說明
- `npm run release:print` 產生並列印釋出說明

## 幫助
- English Help: `docs/HELP.md`
- 簡體中文幫助：`docs/HELP.zh-CN.md`

## 發布
本倉庫採用基於 CHANGELOG 的釋出流程。更新 `CHANGELOG.md` 與 `package.json` 版本號後，推送標籤 `vX.Y.Z`，CI 將自動建立 GitHub Release 並使用變更日誌作為釋出說明。詳見 `RELEASING.md`。

## 貢獻
請參閱 `CONTRIBUTING.md` 與 `CODE_OF_CONDUCT.md`。歡迎 Issue 與 PR。

## 安全
安全問題請依 `SECURITY.md` 回報流程提交。

## 授權
MIT，參見 `LICENSE`。

## 聯絡
Email: `lzyuan1006@gmail.com`

## 致謝
- 開源風格參考：`https://github.com/ailingqu/marketanalysis`
- 站點內容靈感：`https://commoditieschart.net/`
