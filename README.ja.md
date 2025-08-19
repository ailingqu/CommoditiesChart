<!-- 言語切替 / Language Switcher -->
<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

# CommoditiesChart - コモディティデータ研究プラットフォーム

長期投資家に価値あるデータリサーチを提供します。

- 10+ カテゴリ（エネルギー、金属、農業、債券）
- 20+ 主要経済のリアルタイム市場データ
- 50+ 年の基礎データ（価格、在庫、生産）
- 500+ 主要指標
- 2000+ プロフェッショナル可視化チャート

基本データソース：LutouSP。今後さらに拡張予定。

サイト：`https://commoditieschart.net/`

## プロジェクト概要
エネルギー（原油、天然ガス）、金属（銅、アルミ、ニッケル、亜鉛、鉛、錫、金、銀、プラチナ、パラジウム）、農業（トウモロコシ、大豆、小麦）、債券など、世界のコモディティデータを追跡。データは毎日更新。

## 主な機能
- エネルギー、金属、農業、債券のダッシュボード
- リアルタイムおよび過去の市場データ
- 長期トレンドチャート
- 国別の生産/消費/輸出入ビュー
- 週次の在庫、リグカウント、主要指標

## 注目ページ
- LME 銅価格：<https://commoditieschart.net/metals/copper/lme-copper-usd-prices>
- スポット金（10年ビュー）：<https://commoditieschart.net/metals/gold/global-gold-usd-prices>
- 米国 FF ターゲットレート（長期）：<https://commoditieschart.net/bonds/us-Funds-Target-rate-60-year-daily-historical-chart>
- Baker Hughes リグカウント：<https://commoditieschart.net/rig-count>
- 原油生産（OPEC と米国）：<https://commoditieschart.net/crude-production>

SEO キーワード：baker hughes rig count、us oil production、opec crude、opec production、gold prices last 10 years、LME Copper Prices。

## インストール
要件：Node.js 16+

```bash
npm install
```

スクリプト：
- `npm run extract:notes` CHANGELOG から最新リリースノート抽出
- `npm run release:print` リリースノート生成と表示

## ヘルプ
- English Help: `docs/HELP.md`
- 简体中文帮助：`docs/HELP.zh-CN.md`

## リリース
CHANGELOG 駆動のリリース。`CHANGELOG.md` と `package.json` を更新し、タグ `vX.Y.Z` をプッシュ。CI が GitHub Release を作成。詳細は `RELEASING.md`。

## コントリビューション
`CONTRIBUTING.md` と `CODE_OF_CONDUCT.md` を参照。Issue/PR 歓迎。

## セキュリティ
`SECURITY.md` に従い報告してください。

## ライセンス
MIT（`LICENSE`）。

## 連絡先
Email: `lzyuan1006@gmail.com`

## 謝辞
- リファレンス：`https://github.com/ailingqu/marketanalysis`
- サイト：`https://commoditieschart.net/`
