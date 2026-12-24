---
title: The dashboard
description: What the dashboard shows, what each warning means, and where to go from it.
sidebar:
  order: 5
---

The dashboard is the first screen you see in Marker CRM. It shows how your contacts and email are doing,
what is running now, and anything that needs your attention. Open it from **Dashboard** in the sidebar.

![The dashboard: four figures at the top, the Activity chart with Recent campaigns under it, and the side column with Needs attention, Store and Sales pipeline](/images/getting-started/dashboard.png)

- The figures at the top.
- The **Activity** chart, with **Recent campaigns** and **Active automations** under it.
- The side column: **Getting started** while your setup is unfinished, **Needs attention**, a panel for each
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

**Contacts** shows contacts added as bars above the line and unsubscribes below it, so you see arrivals against
departures. **Email** shows how many emails were **Sent**, **Opened** and **Clicked** each day. A long range is
grouped by week or month.

## Recent campaigns and active automations

**Recent campaigns** lists your five latest campaigns with their status, open rate, click rate and send date.
Click a draft or scheduled campaign to edit it, or a sent one to see its report. **View all** opens
[Campaigns](/emails/campaigns/).

**Active automations** lists the automations that are on, what starts each one, how many contacts are in it,
and when the last one entered. A date in red means nobody has entered it for 14 days. **View all** opens
[Automations](/automations/).

With nothing to show, each card says so and offers **New campaign** or **New automation**.

**Recent campaigns** needs the **View** permission for **Campaigns & templates**, and **Active automations** needs
**View** for **Automations**. Without it, that card is left out; without **Automations → View**, so is the
**An automation has not run for … days** alert.

## Finish the setup

Until your setup is complete, a **Getting started** panel shows five steps and how many are done:

1. **Add your business details**: a business name under **Settings → Business profile**.
2. **Connect a mailer**: ticked once a from address is set under **Settings → Email settings**. Clicking it opens **SMTP settings**.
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
- What you see follows your [permissions](/settings/permissions/). A panel you cannot open is not shown.
- Search reaches any record from the dashboard too. See [Search and shortcuts](/account/search/).

## If something goes wrong

- **The dashboard could not load**: click **Retry**. If it keeps failing, check the
  [system log](/settings/tools/#use-the-system-log).
- **The figures look stuck**: they update as background jobs run. Check **Settings → Tools → Background jobs**.
