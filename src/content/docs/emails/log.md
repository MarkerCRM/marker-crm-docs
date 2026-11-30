---
title: Email log
description: Every email Marker CRM has sent or is about to send, with its status, what it said, and who opened and clicked it.
sidebar:
  order: 6
---

The email log lists every email Marker CRM sends, one row per person. Use it to answer "did this person get that
email?", to see exactly what went out, and to send something again. Open **Emails → Email log**.

![The email log, with the contact, message, source, status and time of each email, and the status and source filters](/images/placeholder.svg)

## Find an email

The log shows emails sent in the date range at the top right, which starts at the last 30 days. Emails still waiting
to go out are always listed. Each row shows the **Contact**, the **Message** (subject), the **Source**, the **Status**
and the **Time**. Turn on **Engagement** in the column picker to see opens and clicks.

To narrow the list:

- **Search name or address…** finds a contact.
- The status filter shows one status, with a count for each.
- **Source** shows one kind of sender.

| Source | What sent it |
|---|---|
| **Campaign** | A [campaign](/emails/campaigns/). |
| **Automation** | An [automation](/automations/) or [sequence](/emails/sequences/) email. |
| **Sent by hand** | An email written to one contact. |
| **System** | Double opt-in confirmations, and emails to your team, such as task reminders and deal notifications. |
| **Reply received** | A message a contact sent in. |

## Statuses

| Status | Means |
|---|---|
| **Queued** | Waiting in the queue, or paused with its campaign. |
| **Scheduled** | Waiting for its time: a scheduled campaign, a gradual delivery, or an automation step not yet reached. |
| **Sent** | Your mailer accepted it. |
| **Delivered** | Your sending service confirmed it reached the inbox. Shown only when bounce handling in [Email settings](/settings/email/) reports deliveries. |
| **Bounced** | The receiving server rejected it. The reason shows under the status. |
| **Failed** | It could not be sent. Hover over the reason to read it all. |
| **Cancelled** | Not sent, because its campaign was cancelled. |

A message that fails for a temporary reason is tried again before it is marked **Failed**.

## See what was sent

Click the eye (**See what we sent**) on a row. The email opens as that contact got it, with its merge tags filled, even
if the campaign has changed since. Beside it you see the status, opens and the links clicked. Queued and scheduled
emails have nothing to show yet.

## Send an email again

1. Click **Send it again** (the circular arrow) on a row, or select rows and click **Resend**.
2. Confirm.

The email is queued again to the same person. Contacts who have since unsubscribed, or whose address is suppressed,
are skipped.

## Delete records

Select rows and click **Delete selected**. The records leave the log, the contact's history and the campaign's report.
This is useful for clearing out test sends. Nothing is unsent.

:::caution
Only emails that have gone out can be deleted or sent again. To stop one still **Queued** or **Scheduled**, pause or
cancel its campaign, or take the contact out of its automation.
:::

## Good to know

- Emails are kept for the **Email history** period in [Settings → Privacy and data](/settings/privacy/), two years by
  default. Older ones are deleted each day with their opens and clicks.
- Campaign totals are saved before old emails are deleted, so reports keep their numbers.
- Opens are approximate. Some mail apps open every email automatically.
- Text messages have their own log. See [SMS log](/messaging/log/).
