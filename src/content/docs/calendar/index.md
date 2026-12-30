---
title: Calendar
description: See the campaigns going out, the tasks due and the deals closing on the days they happen, and move them by dragging.
sidebar:
  order: 1
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
The Calendar is a Pro add-on. Turn it on under **Add-ons** (see [Add-ons](/add-ons/)); **Calendar** then appears in
the menu after **Automations**. Turning it off hides it and changes nothing else: it keeps no data of its own.
:::

The Calendar shows what is happening when: the campaigns that go out, the tasks that are due and the deals that should
close, on the days they happen. Use it to plan your week, spot two sends on one day, or move something to another day.

![The Calendar in Month view, with campaigns, tasks and deals on their days, and the Filter and New buttons at the top](/images/placeholder.svg)

## What it shows

| Type | Day it sits on | Shown when |
|---|---|---|
| **Campaigns** | The day it was sent, or is scheduled. Email, SMS and WhatsApp. | You may see campaigns. SMS and WhatsApp while they are turned on. |
| **Recurring runs** | Every day a [recurring campaign](/emails/recurring/) will run, marked **Next run**. | The recurring campaign is turned on. |
| **Tasks** | The day it is due. Yours, unless you choose **Everyone's tasks**. | The Tasks add-on is on and you may see tasks. |
| **Deals** | Its expected close date. | The Deals add-on is on, in the pipelines you may see. |

Something you may not see is never shown. Automations, sequences and emails to one contact are not on the calendar:
they go to each contact at their own time, not on one day.

## Change the view

- **‹** and **›** move a period back or forward. **Today** comes back to the period holding today; it is greyed out when
  you are already there.
- Click the month or year name to jump to another.
- **Month** shows a grid of weeks, with up to three items a day, then **+ N more**. Past days are greyed and today is
  outlined.
- **Quarter** and **Year** show small months, each day shaded by how much it holds, from **Fewer** to **More**.

Click a day to open its panel. Each item shows its time, what it is and its status; click its name to open it.

## Filter what you see

Click **Filter**:

| Filter | Choices |
|---|---|
| **Type** | **Campaigns**, **Recurring runs**, **Tasks**, **Deals**. |
| **Channels** | Email, SMS, WhatsApp. |
| **Status** | **Draft**, **Upcoming**, **Done** (sent, completed or won), **Cancelled or lost**, and **Drafts with no date**, which puts drafts never given a date on the day they were made. |
| **Whose tasks** | **Everyone's tasks**. Only for people allowed to manage all tasks. |

Your view and filters are remembered in this browser.

## Plan something new

Click **New** at the top, or **+** on a day from today on: **Email campaign**, **Recurring campaign**, **SMS
campaign**, **WhatsApp campaign** or **New task**. A campaign started from a day is scheduled for that day at 09:00;
a task is due that day. The day panel has the same choices under **New on this day**.

## Move something to another day

Drag an item to another day, or open the day panel and pick a date in **Move to**. A message confirms the move.

- **A scheduled campaign** keeps its time. A draft or a sent one cannot move.
- **A task** keeps its due time, if it has one. A done task stays where it is.
- **A deal** moves its expected close date. A won or lost deal stays where it is.
- **A recurring run** cannot be dragged: change the recurring campaign's schedule instead.

Nothing moves to a day already gone. Moving needs the right to send campaigns, edit tasks or edit deals.

## Good to know

- Days follow your site's time zone, set in WordPress under **Settings → General**.
- Anything still upcoming on a day already gone is marked **Overdue**.
- If someone changed a deal while you were dragging it, the move is refused; reload and try again.
