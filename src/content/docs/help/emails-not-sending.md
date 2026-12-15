---
title: Emails not sending
description: A checklist from "my email did not arrive" to the fix, starting with the Email log.
sidebar:
  order: 1
---

Use this page when a campaign, an automation email or a test did not arrive. Work down the
checks in order. Most problems are found in the first two.

## 1. Find the email in the Email log

1. Go to **Emails → Email log**.
2. Search for the recipient's name or address (1). Use one name at a time, such as *Evelyn*.
3. Read the **Status** (2) of their rows.

![The Email log searched for Evelyn, with the search box (1) and the Status column (2) marked, every row Delivered](/images/help/email-log.png)

| Status | What it means | What to do |
|---|---|---|
| **Scheduled** | It has a send time in the future, such as a scheduled campaign or an automation step that is still waiting. | Nothing. It goes out at its time. |
| **Queued** | It is waiting for the background jobs to send it. | If it stays Queued for more than a few minutes, go to step 2. |
| **Failed** | It could not be sent. The reason is under the status. | Read the reason, then go to step 3. |
| **Sent** | Your mailer accepted it. | The problem is after your site. Go to step 4. |
| **Delivered** | Your email service confirmed it reached the receiving server. Shown only when [bounce handling](/settings/bounce-handling/) is set up. | Ask the recipient to check their spam folder. Go to step 4. |
| **Bounced** | The receiving server refused it. | A hard bounce means the address is wrong or closed, and the contact is now **Bounced**. A soft bounce (a full mailbox) is retried with later emails; three in a row make the contact **Bounced**. |
| **Cancelled** | Its campaign was cancelled. | Nothing was sent. |
| **Received** | A reply that came in, not an email you sent. | Nothing. |

No row at all means the CRM never tried to send it. Go to step 5.

## 2. Check the background jobs

Email goes out in the background, every minute.

1. Go to **Settings → Tools** and open **Background jobs**.
2. Read the status at the top.
   - **Nothing has run the schedule recently** or **Jobs are waiting and nothing is running
     them**: set up a server cron. See [Background jobs and cron](/help/background-jobs/).
   - **Scheduled work is running**: the queue is fine. Look under **Failed jobs** for errors.

## 3. Check your mailer

1. Go to **Settings → SMTP settings**.
2. If the **Mailer** card says **Recommended**, no mailer plugin is installed. Install one and
   connect it to a sending service.
3. If it says **Sends with PHP mail()**, the plugin is installed but sends through your web server. Connect a
   provider in its settings.
4. If it says **Connected**, choose **Configure** and use that plugin's own test and log to
   see why it refused the email.

![SMTP settings with the Mailer card showing SendGrail connected and its Configure button](/images/getting-started/smtp-settings.png)

## 4. Check the From address

Go to **Settings → Email settings** and look at the **From address**.

- Use an address on your own domain, such as `news@yourshop.com`. An address at Gmail, Yahoo
  or Outlook fails the receiving server's checks and lands in spam or nowhere.
- If you send without a sending service, many hosts silently drop mail whose From address is
  not on the site's own domain.
- Your sending service must be set up to send for that domain, with SPF, DKIM and DMARC. See
  [Get your emails into the inbox](/help/deliverability/).

Also ask the recipient to check their spam folder.

## 5. Check who can be emailed

A contact who cannot receive that kind of email is skipped, so usually no row is written for
them.

1. Open the contact from **Contacts**.
2. Look at their **Email status**. Campaigns and automations go to **Subscribed** contacts
   only. Hover a status that stops email to see why it changed.
3. **Bounced** and **Complained** addresses are also on the suppression list. Changing the
   status back asks **Email this contact again?** first.

In a campaign, the review shows how many people were left out. See
[Key ideas](/getting-started/key-ideas/) for what each status receives.

## 6. Check the automation started

1. Go to **Automations → Activity**.
2. Search for the contact, or filter by the automation.
3. No row means they never entered: check the trigger, and that the automation is active.
4. Expand a row to see each step and where they stopped. **Failed** shows the reason.

## Good to know

- A message that failed for a temporary reason is retried before it is marked **Failed**.
- Deal and task emails to your team appear in the log with the source **System**.
- A large campaign sends in batches at the rate set in **Emails per second**, so the last
  people get it later than the first.
