<!-- Language Switcher / 语言切换 -->
<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

# CommoditiesChart - Commodities Data Research Platform

Focused on delivering valuable data research services for long-term investors.

- 10+ categories (energy, metals, agriculture, bonds)
- 20+ major economies with real-time global market data
- 50+ years of core data (price, inventory, production)
- 500+ key indicators for major commodities
- 2000+ professional visualization charts

Base data source: LutouSP; Additional sources may be integrated.

Website: `https://commoditieschart.net/`

## Project Overview
CommoditiesChart is a comprehensive platform tracking global commodities data across energy (crude oil, natural gas), metals (copper, aluminium, nickel, zinc, lead, tin, gold, silver, platinum, palladium), agriculture (corn, soybean, wheat), and bonds. Daily updates.

## Core Features
- Energy, Metals, Agriculture, Bonds dashboards
- Real-time and historical market data
- Long-horizon trend charts and curves
- Country-level production/consumption/import/export views
- Weekly updates on inventories, rig counts, and key market indicators

## Featured Pages
- LME Copper Prices: <https://commoditieschart.net/metals/copper/lme-copper-usd-prices>
- Spot Gold (10-year view): <https://commoditieschart.net/metals/gold/global-gold-usd-prices>
- US Federal Funds Target Rate (long-run): <https://commoditieschart.net/bonds/us-Funds-Target-rate-60-year-daily-historical-chart>
- Baker Hughes Rig Count: <https://commoditieschart.net/rig-count>
- Crude Oil Production (OPEC & US): <https://commoditieschart.net/crude-production>

SEO keywords: baker hughes rig count, us oil production, opec crude, opec production, gold prices last 10 years, LME Copper Prices.

## Installation
Requirements:
- Node.js 16+

Clone and install:
```bash
npm install
```

Useful scripts:
- `npm run extract:notes` Extract latest release notes from CHANGELOG
- `npm run release:print` Generate and print release notes to console

## Help
- English Help: `docs/HELP.md`
- 简体中文帮助：`docs/HELP.zh-CN.md`

## Releases
This repo uses CHANGELOG-driven releases. Update `CHANGELOG.md`, bump version in `package.json`, then push a tag `vX.Y.Z`. CI will publish a GitHub Release with notes from the changelog. See `RELEASING.md`.

## Contributing
See `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md`. We welcome issues and pull requests.

## Security
Please report security issues via `SECURITY.md`.

## License
MIT. See `LICENSE`.

## Contact
Email: `lzyuan1006@gmail.com`

## Acknowledgments
- Reference open-source style: `https://github.com/ailingqu/marketanalysis`
- Site content inspiration: `https://commoditieschart.net/`
