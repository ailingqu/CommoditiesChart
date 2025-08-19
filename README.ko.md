<!-- 언어 전환 / Language Switcher -->
<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

# CommoditiesChart - 원자재 데이터 리서치 플랫폼

장기 투자자를 위한 가치 있는 데이터 리서치를 제공합니다.

- 10+ 카테고리(에너지, 금속, 농업, 채권)
- 20+ 주요 경제권의 실시간 글로벌 시장 데이터
- 50+ 년의 핵심 데이터(가격, 재고, 생산)
- 500+ 핵심 지표
- 2000+ 전문 시각화 차트

기본 데이터 소스: LutouSP.

웹사이트: `https://commoditieschart.net/`

## 개요
에너지(원유, 천연가스), 금속(구리, 알루미늄, 니켈, 아연, 납, 주석, 금, 은, 플래티넘, 팔라듐), 농업(옥수수, 대두, 밀), 채권 등 글로벌 원자재 데이터를 추적. 일일 업데이트.

## 주요 기능
- 에너지/금속/농업/채권 대시보드
- 실시간 및 과거 시장 데이터
- 장기 추세 차트
- 국가별 생산/소비/수출입
- 주간 재고, 리그 카운트, 핵심 지표

## 추천 페이지
- LME 구리가격: <https://commoditieschart.net/metals/copper/lme-copper-usd-prices>
- 금 현물(10년 보기): <https://commoditieschart.net/metals/gold/global-gold-usd-prices>
- 미 연방기금 목표금리(장기): <https://commoditieschart.net/bonds/us-Funds-Target-rate-60-year-daily-historical-chart>
- Baker Hughes 리그 카운트: <https://commoditieschart.net/rig-count>
- 원유 생산(OPEC & 미국): <https://commoditieschart.net/crude-production>

SEO 키워드: baker hughes rig count, us oil production, opec crude, opec production, gold prices last 10 years, LME Copper Prices.

## 설치
요구 사항: Node.js 16+

```bash
npm install
```

스크립트:
- `npm run extract:notes` CHANGELOG에서 최신 릴리스 노트 추출
- `npm run release:print` 릴리스 노트 생성 및 출력

## 도움말
- English Help: `docs/HELP.md`
- 简体中文帮助: `docs/HELP.zh-CN.md`

## 릴리스
CHANGELOG 기반 릴리스. `CHANGELOG.md`와 `package.json` 버전을 업데이트하고 `vX.Y.Z` 태그를 푸시하면 CI가 GitHub Release를 생성합니다. `RELEASING.md` 참고.

## 기여
`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` 참고. Issue/PR 환영.

## 보안
`SECURITY.md`를 통해 보고하십시오.

## 라이선스
MIT(`LICENSE`).

## 연락처
Email: `lzyuan1006@gmail.com`

## 감사
- 레퍼런스: `https://github.com/ailingqu/marketanalysis`
- 사이트: `https://commoditieschart.net/`
