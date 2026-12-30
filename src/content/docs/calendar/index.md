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

![The Calendar in Month view for January 2027, with campaigns, recurring runs, tasks and deals on their days, and numbered markers on New, the period controls, the views, Filter, and the + on January 8 with its menu open](/images/calendar/calendar-month.png)

1. **New** starts a campaign or a task.
2. **‹** **›**, **Today** and the month name move through time.
3. **Month**, **Quarter** and **Year** change the view.
4. **Filter** chooses what to show.
5. **+** on a day plans something new for that day. It shows when you point at a day, from today on.

The line under the title counts what the period holds: upcoming and done, then each type.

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
  Each month counts its campaigns, recurring runs, tasks and deals. Click a day to open it in the month.

![The Quarter view: January, February and March 2027 as small months, busy days shaded green, with the Fewer to More key pointed out](/images/calendar/calendar-quarter.png)

Click **+ N more** on a busy day, or a day in **Quarter** or **Year**, to open its panel. Each item shows its time,
what it is and its status.

![The panel for Thursday, January 7, 2027: an email campaign and a deal, each with its status and a Move to date, with the campaign's name and its Move to date pointed out](/images/calendar/calendar-day.png)

1. Click a name to open the campaign, task or deal.
2. **Move to** picks another day for it (see below).

## Filter what you see

Click **Filter**:

![The Filter menu open on the Calendar, with Type, Channels, Status and Whose tasks](/images/calendar/calendar-filter.png)

| Filter | Choices |
|---|---|
| **Type** | **Campaigns**, **Recurring runs**, **Tasks**, **Deals**. |
| **Channels** | Email, SMS, WhatsApp. |
| **Status** | **Draft**, **Upcoming**, **Done** (sent, completed or won), **Cancelled or lost**, and **Drafts with no date**, which puts drafts never given a date on the day they were made. |
| **Whose tasks** | **Everyone's tasks**. Only for people allowed to manage all tasks. |

Your view and filters are remembered in this browser.

## Plan something new

Point at a day, from today on, and click the **+** in its corner:

![The + on January 8 with its menu open: Email campaign, SMS campaign, WhatsApp campaign and New task](/images/calendar/calendar-plus.png)

- **Email campaign**, **SMS campaign** or **WhatsApp campaign** opens a new campaign scheduled for that day at
  09:00. SMS and WhatsApp show while they are turned on.
- **New task** opens a task due that day.

The day panel offers the same under **New on this day**. **New** at the top of the page has the same choices plus
**Recurring campaign**, which runs on a schedule rather than on one day.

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
