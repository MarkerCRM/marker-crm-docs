---
title: Campaigns
description: Design one email, choose who gets it and when, check it and send it now, later or on a repeating schedule.
sidebar:
  order: 1
---

A campaign is one email to an audience you choose, sent now, later or on a repeating schedule. Campaigns live under **Emails → Campaigns**.

![The campaign composer on the Audience step, with the From, To, When, Subject and UTM rows and the Review & send button](/images/placeholder.svg)

## Create a campaign

1. Click **New campaign**.
2. Click **Untitled campaign** in the top bar and type a name. Only your team sees it.
3. On the **Design** step, write the email in the [email editor](/emails/editor/), or click **Templates** to start
   from a [template](/emails/templates/).
4. Click **Next: Audience**.
5. Fill in the rows on the **Audience** step, described below.
6. Click **Review & send** (or **Review & schedule**) and slide to send.

You can click either step in the top bar at any time. Changes save by themselves.

## Fill in the Audience step

| Row | What it does |
|---|---|
| **From** | Sent as [Settings → Email settings](/settings/email/) says. Tick **Use a different sender for this campaign** to set another name, address and reply-to. |
| **To** | Lists, tags or segments, or **Everyone subscribed**. A contact in several gets the email once. Segments <span class="pro-tag">Pro</span> need Pro. |
| **Except** | Click **+ Except** to leave out lists, tags or segments. Anyone in them is left out. |
| **When** | **Send now**, **Schedule** or **Recurring**. See below. |
| **Subject** | The subject line, with a length counter. Add **Preview text** for the line inboxes show after it. |
| **UTM** | Tags every link for your analytics. The unsubscribe and preference links are never tagged. |

The number at the end of **To** is how many people can be emailed. Unsubscribed and suppressed contacts are not
counted.

## Choose when it goes out

Click the **When** row:

- **Send now** goes out when you slide to send.
- **Schedule** sends at the date and time in **Send at**. The time is in your site's time zone, set in WordPress under
  **Settings → General**. Tick **Deliver gradually** and choose a window under **Over** to give each person their own
  time inside it.
- **Recurring** <span class="pro-tag">Pro</span> sends **Daily**, **Weekly** or **Monthly** at **What time**. With
  **Send each one automatically** off, each run waits as a draft for you to send.

## Test the subject line

**A/B** <span class="pro-tag">Pro</span> beside the subject tests up to four subject lines. Set the **Split**, how much
of the audience to **Test on**, **Winner by** (**Opens** or **Clicks**) and **Decide after** (hours). The winner then
goes to everyone not in the test. Open or click tracking must be on in [Email settings](/settings/email/).

## Review and send

Click **Review & send** to see who gets it, when, and a list of checks. **Red items block sending**, such as **Add a subject line**, **Choose who gets this** or
**That send time has already passed**. Other items are warnings, such as **No test sent yet**. Each item has a button
that takes you to the field.

When nothing red is left, drag **Slide to send** (or **Slide to schedule**, or **Slide to start repeating**) to the end.

:::tip
Click **Test email** first and send it to yourself. A test is not counted in the report, and its links are not tracked.
:::

## While it sends and after

Emails go out in batches, at the pace set in [Email settings](/settings/email/). The row menu has **Pause**,
**Resume** and **Cancel sending**. What has gone cannot be recalled.

Once a campaign starts, its name opens the report: **Overview**, **Recipients**, **A/B test**, **Links & UTM**, **Runs**
(recurring only) and **Email**. On **Recipients**, **Tag these people** <span class="pro-tag">Pro</span> and
**Resend to these** <span class="pro-tag">Pro</span> act on a whole group. See [Email reports](/reports/email/).

## Good to know

- A scheduled campaign cannot be edited. Click **Unschedule to edit** to make it a draft again.
- An empty **To** row sends to nobody. "Nothing chosen" never means "everyone".
- Deleting a campaign removes it and its report. The emails stay on each contact's record. Pause or cancel a sending
  campaign before you delete it.
- If Pro is turned off, a campaign that uses a segment or an A/B test cannot be sent until Pro is back.
- SMS and WhatsApp campaigns have their own list. See [SMS and WhatsApp](/messaging/).

## If something goes wrong

- **Sending starts late on a quiet site.** The queue runs on WordPress cron. Set up a server cron in
  [Settings → Tools](/settings/tools/).
