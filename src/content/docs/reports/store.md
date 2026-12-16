---
title: Store reports
description: Revenue, orders, customers, customer stages and what your emails sold, from WooCommerce, Easy Digital Downloads or FluentCart.
sidebar:
  order: 4
---

:::note[Marker CRM Pro]
Store reports need Marker CRM Pro and the store's integration turned on under
[Settings → Integrations](/integrations/). Without Pro, the **WooCommerce** tab shows what the report would
add.
:::

A store report, **Customers & revenue**, shows which customers are new, returning, at risk or gone, and what your
emails sold. Open **Reports** and choose your store's tab: **WooCommerce**, **EDD** or **FluentCart**. Every store
shows the same report. The differences are below.

![The Customers & revenue report for a WooCommerce store: all-time cards for revenue, orders, average order, customers, spend per customer and email revenue, the revenue chart against the previous period, the comparison by day, top selling products and the customer stages](/images/reports/store-report.png)

## Read the totals

The cards at the top cover all time, whatever dates you choose.

| Card | What it shows |
|---|---|
| **Revenue** | Every paid order, net of refunds. |
| **Orders** and **Average order** | The same orders, and revenue per order. |
| **Customers** | Customers who are contacts, and how many ordered more than once. |
| **Spend per customer** | What a customer spends on average. |
| **Active subscriptions** | With subscriptions: active now, and what they bring in a month. |
| **Email revenue** | What was ordered after a click in one of your emails, and its share of all revenue. |

When syncing is paused, a notice says so, and new orders are not counted until it resumes. Click **Resume syncing**.

## Read the chart

1. Pick **Revenue**, **Orders**, **Customer growth** or, with subscriptions, **Subscriptions**.
2. Choose the period with the date range.
3. Pick what to compare with from **vs**: **Previous period**, **Same days last month**, **Same days last quarter**,
   **Same days last year**, **A range I choose** or **No comparison**.
4. To narrow revenue and orders, pick products from **All products**, or, with subscriptions, a kind of order.

**Comparison** lists the same numbers by day, week or month. **Export CSV** downloads it.

Below, **Email revenue**, **Top selling products** and **Subscriptions** each have a date range of their own.

## Use customer stages

Every customer is in one stage: **New**, **Repeat**, **Top**, **At risk**, **Lapsed** or **One-time**. Click a stage
to open its customers as a segment in **Contacts**, such as *WooCommerce: Customers at risk*. It stays up to date as
orders come in, so you can email it or start an automation.

To change where stages start, click **Stage cut-offs** on the card and set **At risk after**, **Lapsed after** and
**Top customers**. You need permission to manage settings.

**Customer health** shows the repeat rate, lifetime value, the usual wait for a second order, and customers by
lifetime value.

## WooCommerce

- Guest checkouts are not counted as customers unless **Include guest checkouts** is on for the integration.
  **Revenue** always counts every order.
- With WooCommerce Subscriptions, the subscription card, chart and kinds of order appear.

## Easy Digital Downloads

- Every buyer counts, with or without an account.
- **Revenue** counts completed orders and renewals, net of refunds.
- There is no **Email revenue** card yet.
- With EDD Recurring Payments, subscriptions appear. A subscription ends on its expiration date once it is
  cancelled or expired.
- With EDD Software Licensing, **Valid licences** (with activated sites) and **Expiring licences** (in 30 days) appear.

## FluentCart

- Every buyer counts, with or without an account.
- **Revenue** counts orders paid, partly paid or partly refunded, net of refunds.
- **Refunded** shows everything refunded, and its share of sales.
- A subscription ends on the day it is cancelled, or on its expiry once it has expired.

## Good to know

- Each stage's segment is named after the store, so stores never mix.
- Active subscriptions show a monthly amount: a yearly $120 counts as $10.
- What each email sold also shows on the campaign's and the automation's own report.
- See [Abandoned carts](/add-ons/abandoned-carts/) for carts left at checkout.
