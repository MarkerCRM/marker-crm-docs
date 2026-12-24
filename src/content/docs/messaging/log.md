---
title: SMS log
description: Every SMS and WhatsApp message sent to or received from a contact, with its status and what it said.
sidebar:
  order: 2
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
The SMS log comes with the **SMS & WhatsApp** add-on in Marker CRM Pro. See [SMS and WhatsApp](/messaging/) to set it
up.
:::

The SMS log lists every text message sent to a contact, and every reply they sent, one row per message. Use it to check
whether a text arrived, read what it said, or send it again. Open **Messaging → Activity**.

![The Activity tab before any text has gone out, with the search, Status, Source and Channel filters and the date range](/images/messaging/sms-log.png)

Until a text goes out, the log says **Nothing went out**.

## Find a message

The log shows messages from the date range at the top right, which starts at the last 30 days. Messages still waiting
to go out are always listed. Each row shows the **Contact**, the **Message** with its channel, the **Source**, the
**Status** and the **Time**.

To narrow the list:

- **Search name or address…** finds a contact by name or phone number.
- The status filter shows one status, with a count for each.
- **Source** shows one kind of sender: **Campaign**, **Automation**, **Sent by hand**, **System** or
  **Reply received**.
- **Channel** shows **SMS** or **WhatsApp**, when both are on.

## Statuses

| Status | Means |
|---|---|
| **Queued** | Waiting in the queue to go out. |
| **Scheduled** | Waiting for its time, such as a scheduled campaign. |
| **Sent** | Your provider accepted it. |
| **Delivered** | Your provider reported that it reached the phone. |
| **Failed** | It could not be sent. The reason shows under the status. |
| **Cancelled** | Not sent, because its campaign was cancelled. |
| **Received** | A message the contact sent you. |

Delivery reports come back through the webhook address in [SMS & WhatsApp settings](/settings/sms/). Without it,
messages stay **Sent**.

## See what was sent

Click the eye (**See what we sent**) on a row to read the message as the contact got it, with who sent it, the number
it went to and when.

## Send a message again

1. Click **Send it again** (the circular arrow) on a row, or select rows and click **Resend**.
2. Confirm.

The message is queued again to the same number. Replies a contact sent cannot be resent.

## Delete records

Select rows and click **Delete selected**. The records leave the log, the contact's history and the campaign's report.
Nothing is unsent.

:::caution
Only messages that have gone out can be deleted or sent again. To stop one still **Queued** or **Scheduled**, pause or
cancel its campaign, or take the contact out of its automation.
:::

## Good to know

- A contact who has since replied **STOP** is not texted again, even if you resend.
- A WhatsApp message with no approved template, sent to someone outside the 24-hour window, fails, and the log says why.
- Each contact's **Messages** tab shows the same messages as one conversation.
- Emails have their own log. See [Email log](/emails/log/).
