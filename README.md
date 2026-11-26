[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jinsw96/kettle-and-coin/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jinsw96/kettle-and-coin/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Kettle & Coin is a thoughtful monthly household budget for two people building a life together. Five connected pages cover the overview, category budgets, transaction ledger, fixed bills, and savings goals. Built with plain HTML, CSS, and JavaScript, system fonts, and hand-drawn SVGs. No dependencies or external requests; changes persist locally on your device.

## Run it

Use Node.js 22 or later:

```sh
node serve.ts --port 8099
```

Open http://localhost:8099/index.html.

The November 2026 example includes 60 transactions, two incomes totaling ₩5,570,000, fixed costs of ₩2,026,000, variable costs of ₩1,410,000, and savings of ₩1,450,000. The remaining ₩684,000 can be allocated to emergency savings (50%), investments (30%), and travel (20%). Allocation records contributions, raises those category limits, and updates savings goals.

Edit category limits, add or delete transactions, filter the ledger by month and category, mark bills paid, or add savings deposits. Twelve bills cover the nine fixed-cost categories: mobile, insurance, and loan interest each have two payments. Bill checkmarks track payment status separately from recorded expenses. Goal balances include amounts saved before November, and deposits are recorded in the November ledger. Budget and goal calculations use the displayed November reporting period; the ledger can browse other months.

Data is stored under `kettle-and-coin:v1` in localStorage. Clear that key in your browser to restore the original example. If browser storage is unavailable, the app indicates that changes are temporary.
