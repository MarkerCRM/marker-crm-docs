---
title: The dashboard
description: What the dashboard shows, what each warning means, and where to go from it.
sidebar:
  order: 5
---

The dashboard is the first screen you see in Marker CRM. It shows how your contacts and email are doing,
what is running now, and anything that needs your attention. Open it from **Dashboard** in the sidebar.

![The dashboard with the four figures (1), the Activity chart (2) and the side column of panels (3) marked](/images/getting-started/dashboard.png)

1. The figures at the top.
2. The **Activity** chart, with **Recent campaigns** and **Active automations** under it.
3. The side column: **Getting started** while your setup is unfinished, **Needs attention**, a panel for each
   add-on you use, and **Quick actions**.

## Read the figures at the top

| Figure | What it shows |
|---|---|
| **Contacts** | Every contact, how many are subscribed, and how many were added in the last 30 days. |
| **Campaigns** | Every campaign, and how many are sending or scheduled now. |
| **Active automations** | Automations that are switched on, and how many contacts are in one right now. |
| **Emails sent** | Every email sent to a contact, and how many in the last 30 days. |

Large numbers are shortened, so 2,480 contacts reads **2.5K**.

## Read the Activity chart

1. Choose **Contacts** or **Email** above the chart.
2. Pick the dates with the date range. It starts on the last 30 days.

![The Activity chart on the Email view, with the Contacts and Email switch (1) and the date range (2) marked](/images/getting-started/dashboard-email-chart.png)

**Contacts** shows contacts added as bars above the line and unsubscribes below it, so you see arrivals against
departures. **Email** shows how many emails were **Sent**, **Opened** and **Clicked** each day. A long range is
grouped by week or month.

## Recent campaigns and active automations

**Recent campaigns** lists your five latest campaigns with their status, open rate, click rate and send date.
Click a draft or scheduled campaign to edit it, or a sent one to see its report. **View all** opens
[Campaigns](/emails/campaigns/).

![Recent campaigns: two drafts, one scheduled campaign and two sent ones with their open and click rates](/images/getting-started/dashboard-campaigns.png)

**Active automations** lists the automations that are on, what starts each one, how many contacts are in it,
and when the last one entered. A date in red means nobody has entered it for 14 days. **View all** opens
[Automations](/automations/).

![Active automations, each with its trigger, the number of contacts in progress and the last entry date](/images/getting-started/dashboard-automations.png)

With nothing to show, each card says so and offers **New campaign** or **New automation**.

**Recent campaigns** needs the **View** permission for **Campaigns & templates**, and **Active automations** needs
**View** for **Automations**. Without it, that card is left out; without **Automations → View**, so is the
**An automation has not run for … days** alert.

## Finish the setup

Until your setup is complete, a **Getting started** panel shows five steps and how many are done:

![The Getting started panel at 3 of 5, with Create a list and Send your first campaign still to do, and Open the setup guide marked](/images/getting-started/dashboard-setup.png)

1. **Add your business details**: a business name under **Settings → Business profile**.
2. **Connect a mailer**: a from address under **Settings → Email settings**.
3. **Import your contacts**: at least one contact.
4. **Create a list**: at least one list.
5. **Send your first campaign**: one campaign sent.

Each step ticks itself off when what it asks for exists. Click a step to go to its screen, or
**Open the setup guide** to do the first ones in a few minutes (see
[Install and set up](/getting-started/installation/#use-the-setup-guide)). The panel goes away when all five are
done, and only people who can manage settings see it.

## Act on warnings

**Needs attention** appears only when something is wrong, with the number of warnings. Click a warning to open
the screen that fixes it.

![Needs attention with three deal warnings: a rotting deal, overdue next steps and deals past their close date](/images/getting-started/dashboard-attention.png)

| Warning | What to do |
|---|---|
| **Nothing is running your scheduled work** | Campaigns, automations and imports are waiting. Set up a server cron on **Settings → Tools**. See [Background jobs](/help/background-jobs/). |
| **Bounce rate is …% this week** | More than 2% of this week's emails bounced. Mail providers start filtering you. Check where those addresses came from in the [Email log](/emails/log/). |
| **An automation has not run for … days** | It is on, but nobody has entered it for 14 days or more. What it waits on may have been renamed or removed. |
| **… emails are waiting to go out** | Emails send in batches. On a quiet site WP-Cron runs rarely, so a server cron sends them on time. |

With **Deals** on, you also see warnings for your rotting deals, overdue next steps and deals past their close
date.

## Good to know

- Each add-on you turn on can add its own panel: **Sales pipeline** (Deals), **My tasks** (Tasks),
  **Messages** (SMS & WhatsApp) and **Store** for each connected shop. Each links to its own screen.
- **Quick actions** links to **New campaign**, **New contact**, **Import contacts**, **New automation** and
  **Manage tags and lists**, and to this documentation.

  ![The Quick actions panel with its five links and the Documentation link](/images/getting-started/dashboard-quick-actions.png)

- What you see follows your [permissions](/settings/permissions/). A panel you cannot open is not shown.
- Search reaches any record from the dashboard too. See [Search and shortcuts](/account/search/).

## If something goes wrong

- **The dashboard could not load**: click **Retry**. If it keeps failing, check the
  [system log](/settings/tools/#use-the-system-log).
- **The figures look stuck**: they update as background jobs run. Check **Settings → Tools → Background jobs**.
