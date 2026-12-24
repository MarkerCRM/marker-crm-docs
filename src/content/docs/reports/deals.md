---
title: Deal reports
description: Your forecast, win rate, why deals are lost, how deals move through each stage, and who is closing them.
sidebar:
  order: 3
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
Deal reports need Marker CRM Pro and the [Deals](/sales/deals/) add-on. Without Pro, the **Deals** tab under
**Reports** shows what the report would add.
:::

The deal report shows where your sales stand. Open **Reports → Deals**.

![The deal report for the Wholesale accounts pipeline: the Open pipeline, Weighted forecast, Won value, Win rate and Average sales cycle cards, then the Forecast by close month and Won and lost by month charts](/images/reports/deals-report.png)

## Choose what to read

1. Pick a pipeline at the top, or keep **Every pipeline**.
2. Pick the dates with the date range. It starts at the last 30 days.

Open deals are read as they are now, whatever the dates. Closed deals are read over the range.

## Read the cards

| Card | What it shows |
|---|---|
| **Open pipeline** | The annual value of every open deal, and how many there are. |
| **Weighted forecast** | Each open deal's value times its stage's probability. |
| **Won value** | The value of deals won in the range, with the average deal. |
| **Win rate** | Won deals, out of all deals closed in the range. |
| **Average sales cycle** | Days from created to closed, for won deals. |

## See the forecast

**Forecast by close month** groups open deals by their expected close month.

- **Weighted** splits each month into weighted value and the rest of the annual value.
- **By category** splits it by each stage's forecast category: **Pipeline**, **Best case**, **Commit** or
  **Omitted**. Set the category per stage in the **Forecast** column under **Add-ons → Deals → Pipelines** (see
  [Deal settings](/sales/deals/#deal-settings)).

Open deals without an expected close date are not in this chart.

**Won and lost by month** shows the annual value of deals closed in the range.

## See why deals are lost and who wins them

- **Why deals are lost** counts lost deals **By reason** or **Lost at stage**, with their value.
- **Win rate** lists the win rate and won deals **By owner** (with **Won value**) or **By source**.

## See how deals move through stages

These cards need one pipeline chosen at the top.

| Card | What it shows |
|---|---|
| **Stage conversion** | For each stage, how many deals **Entered** it and how many **Reached** the next. |
| **Time in stage** | Average days in each stage, and how many deals and how much value are **Stalled**. |
| **Stalled deals** | Deals that have been in their stage 20% longer than usual. |
| **Slipped deals** | Deals whose close date was pushed back twice or more. |

## Good to know

- All values use the annual value, so a monthly deal counts twelve times its monthly value.
- You see only the deals you are allowed to see.
- Opening the report needs permission to view reports and to view deals.
- Lost reasons are only as useful as the reasons people pick. Keep the list short under **Lost reasons** in the
  deal settings.
