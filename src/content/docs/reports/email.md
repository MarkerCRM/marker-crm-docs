---
title: Email reports
description: How much email went out in a period, how much was delivered, opened and clicked, the best time to send, and every campaign side by side.
sidebar:
  order: 2
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
Reports need Marker CRM Pro. Without it, **Reports** shows what they would add. Each campaign's own report stays
free.
:::

The email report adds up the emails you sent to contacts in a period, and compares them with an earlier one. Open
**Reports → Email**.

![The email report for the last 30 days: the Sent, Delivered, Open rate, Click rate, Bounce rate and Unsubscribe rate cards, then the Email activity chart with All email chosen](/images/reports/email-report.png)

## Choose the period

1. Pick the dates with the date range at the top right. It starts at the last 30 days.
2. Pick what to compare with: **Previous period**, **Same period last year** or **No comparison**.

An email belongs to the day it was sent.

## Read the cards

| Card | What it shows |
|---|---|
| **Sent** | Emails sent to contacts in the period. |
| **Delivered** | Accepted by your mailer, out of sent. |
| **Open rate** | Opened, out of delivered emails with open tracking. |
| **Click rate** | Clicked, out of delivered emails with click tracking. |
| **Bounce rate** | Bounced, out of sent. |
| **Unsubscribe rate** | Unsubscribed, out of delivered. |

The change under each rate is in points against the compared period. When tracking was off for every email, the card
says **Open tracking is off** or **Click tracking is off** instead of showing zero.

:::caution[Opens are approximate]
An open is recorded when the email's images load. Some mail apps and security scanners load every email's images by
themselves, and others block them. A click also counts as an open. Clicks are the more reliable number.
:::

## See campaigns or automations alone

**Email activity** charts **Sent**, **Opened** and **Clicked** over the period. Choose **All email**, **Campaigns**
or **Automations** to see one kind. The cards follow the same choice.

## Find the best time to send

**Best time to send** shows when your contacts open, by weekday and hour, from opens in the last 90 days on your
site's clock. Opens by mail scanners are left out. Point at a cell to see its count. Until there are enough opens,
it says **Not enough opens yet to show a pattern.**

## Compare campaigns

The **Campaigns** table lists the email campaigns sent in the period, with **Sent**, **Delivered**, **Open rate**,
**Click rate** and **Unsubscribed**.

![The Campaigns table, listing three Northwind campaigns with their sent count and rates](/images/reports/email-campaigns.png)

- Click **Sent**, **Open rate**, **Click rate** or **Unsubscribed** to sort by it.
- Use **Search campaigns…** to find one by name.
- Click a name to open the campaign. See [Campaigns](/emails/campaigns/) for its own report.

## Good to know

- The report counts emails to contacts only. Emails to your team are not included.
- Each email is one entry in [the email log](/emails/log/), so a new open or click shows at once.
- Emails sent while tracking was off are left out of the open and click rates, not counted as unopened.
- Past the **Email history** period in [Settings → Privacy and data](/settings/privacy/), sent emails are deleted,
  and older periods come back empty. Each campaign keeps its own totals.
