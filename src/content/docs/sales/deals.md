---
title: Deals
description: Track what you are selling through pipelines of your own stages, from first talk to won or lost.
sidebar:
  order: 1
---

A deal is something you hope to sell: a project, a contract, a renewal. It moves through the stages of a pipeline
until you win or lose it. Deals is a free add-on. Turn it on under **Add-ons** (see [Add-ons](/add-ons/)), and
**Deals** appears in the menu.

![The Deals board for the Wholesale accounts pipeline, with Deals selected in the sidebar and the New deal button pointed out](/images/sales/deals-board.png)

## Create your first pipeline

The first time you open **Deals**, you are asked to **Create your first pipeline**.

1. Pick a ladder of stages from **Start from**, such as **Default sales** or **Services**.
2. Click **Create the pipeline**.

You can change every stage later. To add another pipeline, see [Deal settings](#deal-settings). With more than one
pipeline, a pipeline picker shows at the top of **Deals**.

## Add a deal

1. Click **New deal**. The form opens at the side.
2. Fill in the **Title**: what is being sold, to whom.
3. Check the **Pipeline** and pick a **Stage**. Left empty, the deal starts in the first stage.
4. Enter the **Value** and how often it is paid, such as **One-time**. Add an **Expected close date**.
5. Under **People**, choose the **Contact**, **Company**, **Owner** and **Source**. Tick **Add tags** to tag it.
6. Click **Add**, or press **⌘/Ctrl + Enter**.

![The New deal form, with the Deal, Value & timing and People sections](/images/sales/deal-new.png)

The contact you choose is the primary contact. Add more people from the deal page. Clear the **Owner** to leave the
deal for anyone on the pipeline to claim.

## Work the board and the list

The bar above the deals finds and shapes what you see:

![The Deals toolbar with numbered markers on search, Owner, More filters, Views, the board and list switch and Export](/images/sales/deals-toolbar.png)

1. **Search deals, contacts or companies…** matches as you type.
2. **Owner** shows the deals of the people you pick, or **Unassigned** ones.
3. **More filters** adds **Tag**, **Value**, **Close date** and **Source**. In the list, **Closed deals** also shows won or lost deals.
4. **Views** holds the quick views and your saved views.
5. The switch shows the deals as a **Board** or a **List**.
6. **Export deals** <span class="pro-tag">Pro</span> downloads them as CSV.

**Board** shows a column per stage, with its count, total value and weighted value. Drag a card to move the deal. Each
card shows the company, the next step, the value, the days in the stage and any warning: **Rotting**, **Close date
passed** or **Next step overdue**. The **Won** and **Lost** columns at the end show deals closed in the last 90 days.

![The whole board, with the Won and Lost columns at the end highlighted](/images/sales/deals-closed-columns.png)

**List** shows open deals as a table you can sort. Tick deals to open the bulk bar: **More** has **Move to stage**,
**Set owner**, **Add tag**, **Mark won** and **Mark lost**. **Delete selected** deletes them after you confirm.

![The deals list with three deals ticked and the bulk bar open at the bottom](/images/sales/deals-list.png)

## Use views

Open **Views**. **Quick views** narrow the deals, each with its count: **All deals**, **My deals**, **Needs attention**
(your deals that need a next step, a new close date or work), **Rotting** and **No next step**.

![The Views menu open, with the quick views and their counts above Saved views](/images/sales/deals-views.png)

To keep what you see, choose **Save current view…** under **Saved views**. A view keeps the pipeline, quick view,
filters, search, sort and whether it opens as a board or a list. Turn on **Share with the team** to show it to everyone
who can use Deals. **Manage views…** renames or deletes your own views.

## Read a deal

Click a deal's title to open it.

![A deal page, with the stage bar numbered 1 and Edit numbered 2](/images/sales/deal-record.png)

1. The stage bar shows where the deal is. Click a stage to move the deal there, or **Won** or **Lost** to close it.
2. **Edit** changes the deal. **⋯** holds **Delete deal**.

Change the **Owner**, **Company** and **Tags** in place. **Activity** lists notes, calls, emails, tasks and every stage
change. On the right are the **Next step**, the **People** on the deal with their role, and the value, period, annual
value, expected close date and source.

## Win or lose a deal

Drag the card onto **Won** or **Lost**, choose **Mark won** or **Mark lost** from its menu, or click **Won** or
**Lost** on the stage bar.

- **Mark won** asks for the **Closed date**.
- **Mark lost** asks for the **Closed date** and a **Lost reason**.

![The Mark lost form, with the Closed date and the Lost reason list open](/images/sales/deal-lose.png)

The stage bar of a closed deal then reads **Won** with the date, or **Lost at** the stage it left, with the date.
**Reopen** puts it back in play.

![A lost deal, with the Reopen button pointed out](/images/sales/deal-reopen.png)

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

Open **Add-ons → Deals**. You need permission to manage pipelines.

![The Deals add-on settings on the General tab](/images/sales/deal-settings-general.png)

| Tab | What you set |
|---|---|
| **General** | **Mark the primary contact as a customer** on a win. **Email the new owner when a deal is assigned**. **Send a morning summary**, with **Send it at** and **Who gets it**. **A close date counts as soon when it is within**: the days the summary and the **Close date is near** trigger count as soon. |
| **Pipelines** | **New pipeline**, and each pipeline's stages and rules. |
| **Lost reasons** | The reasons offered when a deal is lost. **New reason** adds one. |
| **Contact roles** | Roles for the people on a deal, such as Decision maker, with how many deals use each. |

Click a pipeline to open it:

![The Wholesale accounts pipeline open, with its stages, Won and Lost, and Team and rules](/images/sales/deal-settings-pipeline.png)

- **Name** and **A deal is rotting after**.
- Under **Stages**, each stage's **Probability**, **Rotting after** and **Forecast** <span class="pro-tag">Pro</span>.
  Drag to reorder, or click **Add stage**. The **Rules and guidance** button sets the fields **Required before a deal
  enters this stage** and the **Guidance** shown on the deal page.
- **Won** and **Lost** are always the last two stages. A deal reaches them only by being won or lost.
- Under **Team and rules**: **Who works this pipeline**, **Lost reasons offered here** and **Move forward one stage at
  a time**.
- **Delete pipeline** is at the bottom. A pipeline with no deals is deleted once you confirm. One with deals asks where to **Move its deals to** first.

![The Lost reasons tab, listing Northwind's reasons, with New reason at the top right](/images/sales/deal-settings-lost-reasons.png)

![The Contact roles tab, listing each role and how many deals use it](/images/sales/deal-settings-roles.png)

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
- **No open deals in this pipeline**: the list hides won and lost deals. Click **Show won and lost**.
