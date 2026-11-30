---
title: Deals
description: Track what you are selling through pipelines of your own stages, from first talk to won or lost.
sidebar:
  order: 1
---

A deal is something you hope to sell: a project, a contract, a renewal. It moves through the stages of a pipeline
until you win or lose it. Deals is a free add-on. Turn it on under **Add-ons** (see [Add-ons](/add-ons/)), and
**Deals** appears in the menu.

![The Deals board, with a column per stage, each showing its total and weighted value](/images/placeholder.svg)

## Create your first pipeline

The first time you open **Deals**, you are asked to **Create your first pipeline**.

1. Pick a ladder of stages from **Start from**, such as **Default sales** or **Services**.
2. Click **Create the pipeline**.

You can change every stage later. To add another pipeline, open **Settings → Add-ons → Deals**, go to the
**Pipelines** tab and click **New pipeline**.

Each pipeline ends with **Won** and **Lost**. A deal reaches them only by being won or lost.

## Add a deal

1. Click **New deal**.
2. Fill in the **Title**, then the **Value** and **How often it is paid**.
3. Choose the **Stage**, **Owner**, **Contact**, **Company** and **Expected close date** if you know them.
4. Click **Add**.

The contact you choose is the primary contact. Add more people from the deal page.

## Work the board and the list

**Board** shows a column per stage, with its total and weighted value. Drag a card to move the deal. **List** shows
the same deals as a table you can sort and select.

**Quick views** narrow the deals: **All deals**, **My deals**, **Needs attention** (your deals that need a next
step, a new close date or work), **Rotting** and **No next step**. Filters narrow further.

To keep what you see, open **Views** and choose **Save current view…**. Turn on **Share with the team** to show it
to everyone who can use Deals.

In the list, tick deals to move, win, lose or delete them at once. **Export deals** <span class="pro-tag">Pro</span>
downloads them as CSV.

## Win or lose a deal

Drag the card onto **Won** or **Lost**, or choose **Mark won** or **Mark lost** from its menu. On the deal page,
click the stage bar. Confirm the **Closed date**. For a lost deal, choose a **Lost reason**. **Reopen** on a closed
deal puts it back in play.

:::tip[Won and lost deals are hidden]
The board and list show open deals only. Add **Won** or **Lost** under the **Closed deals** filter to see them.
When a pipeline has no open deals, click **Show won and lost**. The board's closed columns show the last 90 days.
:::

## Next steps and rotting

A next step is what you will do next, with a date. Set it on the deal page with **Edit next step**. Click **Mark
done** when it is done.

A deal is **Rotting** when nobody has worked it for longer than its stage's **Rotting after** days. Each pipeline
counts this under **A deal is rotting after**:

| Setting | What it does |
|---|---|
| **Days without activity** | Any note, call, file, one-to-one email, next-step edit or stage change resets the clock. A future next step holds it. |
| **Days in the stage** | Counts from the day the deal entered its stage. Only moving the deal resets it. |

## Deal settings

Open **Settings → Add-ons → Deals**.

| Tab | What you set |
|---|---|
| **General** | **Mark the primary contact as a customer** on a win. **Email the new owner when a deal is assigned**. **Send a morning summary**, with **Send it at** and **Who gets it**. |
| **Pipelines** | Each stage's **Probability**, **Rotting after** and **Forecast** <span class="pro-tag">Pro</span>. Under **Rules and guidance**, the fields **Required before a deal enters this stage**. Under **Team and rules**, **Who works this pipeline** and **Move forward one stage at a time**. |
| **Lost reasons** | The reasons offered when a deal is lost. |
| **Contact roles** | Roles for the people on a deal, such as Decision maker. |

Each person turns their own deal emails on or off under **Notifications** in the menu under their name.

## Good to know

- Required fields are checked only when a person moves a deal, never for automations or imports.
- Totals use the annual value: a monthly deal counts twelve times.
- Deal automations run for the deal's primary contact. A deal with no contact is skipped, and a note on the deal
  says so.
- Deleting a deal deletes its contact links, history, notes and files. Its contacts, company and tasks stay.
- See [Deal reports](/reports/deals/) for forecast, win rate and lost reasons.

## If something goes wrong

- **Deals need the PHP bcmath extension**: ask your host to enable it.
- **No pipelines yet**: someone who manages pipelines must create the first one.
