---
title: The dashboard
description: What the dashboard shows, what each warning means, and where to go from it.
sidebar:
  order: 5
---

The dashboard is the first screen you see in Marker CRM. It shows how your contacts and email are doing,
what is running now, and anything that needs your attention. Open it from **Dashboard** in the menu.

![The dashboard: four figures at the top, the Activity chart, recent campaigns and active automations, with the Getting started, Needs attention and Quick actions panels on the right](/images/placeholder.svg)

## Read the figures at the top

| Figure | What it shows |
|---|---|
| **Contacts** | Every contact, how many are subscribed, and how many were added in the last 30 days. |
| **Campaigns** | Every campaign, and how many are sending or scheduled now. |
| **Active automations** | Automations that are switched on, and how many contacts are in one right now. |
| **Emails sent** | Every email sent, and how many in the last 30 days. |

## Read the Activity chart

1. Choose **Contacts** or **Email** above the chart.
2. Pick the dates with the date range. It starts on the last 30 days.

**Contacts** shows contacts added above the line and unsubscribes below it, so you see arrivals against
departures. **Email** shows how many emails were **Sent**, **Opened** and **Clicked**.

## Recent campaigns and active automations

**Recent campaigns** lists your latest campaigns with their status, open rate, click rate and send date. Click
a draft or scheduled campaign to edit it, or a sent one to see its report. **View all** opens
[Campaigns](/emails/campaigns/).

**Active automations** lists the automations that are on, how many contacts are in each, and when the last one
entered. **View all** opens [Automations](/automations/).

## Finish the setup

Until your setup is complete, a **Getting started** panel shows five steps and how many are done:

1. **Add your business details**
2. **Connect a mailer**
3. **Import your contacts**
4. **Create a list**
5. **Send your first campaign**

Click a step to go to its screen, or **Open the setup guide** to do the first ones in a few minutes. The panel
goes away when all five are done. The
[Quick start](/getting-started/quick-start/) walks through each one.

## Act on warnings

**Needs attention** appears only when something is wrong. Click a warning to open the screen that fixes it.

| Warning | What to do |
|---|---|
| **Nothing is running your scheduled work** | Campaigns, automations and imports are waiting. Set up a server cron on **Settings → Tools**. See [Background jobs](/help/background-jobs/). |
| **Bounce rate is …% this week** | Above 2%, mail providers start filtering you. Check where those addresses came from in the [Email log](/emails/log/). |
| **An automation has not run for … days** | It is on, but nobody has entered it. What it waits on may have been renamed or removed. |
| **… emails are waiting to go out** | Emails send in batches. On a quiet site WP-Cron runs rarely, so a server cron sends them on time. |

With **Deals** on, you also see warnings for rotting deals and overdue next steps.

## Good to know

- Each add-on you turn on can add its own panel: **Sales pipeline** (Deals), **My tasks** (Tasks),
  **Messages** (SMS & WhatsApp) and **Store** for each connected shop.
- What you see follows your [permissions](/settings/permissions/). A panel you cannot open is not shown.
- **Quick actions** gives you one-click links to a new campaign, a new contact, an import, a new automation,
  and tags and lists.
- Search reaches any record from the dashboard too. See [Search and shortcuts](/account/search/).

## If something goes wrong

- **The dashboard could not load**: click **Retry**. If it keeps failing, check the
  [system log](/settings/tools/#use-the-system-log).
- **The figures look stuck**: they update as background jobs run. Check **Settings → Tools → Background jobs**.
