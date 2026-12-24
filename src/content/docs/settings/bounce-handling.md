---
title: Bounce handling
description: Let your email service tell Marker CRM when an address bounces, is reported as spam, unsubscribes or receives your email.
sidebar:
  order: 3
---

Bounce handling lets your email service report back what happened to each email: it bounced, the
person marked it as spam, they unsubscribed through the service's own link, or it was delivered.
Marker CRM then stops emailing addresses that cannot or should not receive it, which protects
your sending reputation. Set it up once, after your [email sending](/settings/email/) works.

## Set it up

1. Go to **Settings → SMTP settings** and find **Bounce handling**.
2. Choose your service under **Email service provider** and click **Save changes**. Save before
   you test: from then on each email carries an ID your service sends back, so Marker CRM knows
   exactly which email a report is about.
3. Copy the **webhook URL** that appears, with the copy button at its end.

   ![The Bounce handling card: 1 Email service provider set to Mailgun, 2 the copy button beside the Mailgun webhook URL](/images/settings/smtp-bounce.png)

4. In your email service, add a webhook with that URL and turn on the events in the table below.
5. Send a test campaign to an address you own. When your service reports it, its row in
   **Emails → Email log** changes from **Sent** to **Delivered**.

:::caution[Keep the webhook URL private]
The URL has a secret key in it. Anyone who has it can report bounces for your site.
:::

## Events to turn on

Turn on every event your service offers from this list. Names can differ slightly in your
service's screens.

| Service | Bounces | Spam complaints | Unsubscribes | Delivered |
|---|---|---|---|---|
| **Amazon SES** | Bounce | Complaint | – | Delivery |
| **Mailgun** | Permanent and temporary failure | Spam complaint | Unsubscribe | Delivered |
| **SendGrid** | Bounce, Dropped | Spam report | Unsubscribe | Delivered |
| **Postmark** | Bounce | Spam complaint | – | Delivery |
| **SparkPost** | Bounce, Out of band | Spam complaint | – | Delivery |
| **Brevo** | Hard bounce, Soft bounce, Invalid email, Blocked | Spam / Complaint | Unsubscribed | Delivered |
| **Elastic Email** | Failed | Abuse report | Unsubscribed | Sent |
| **SMTP2GO** | Bounce | Spam | Unsubscribe | Delivered |
| **Resend** | `email.bounced` | `email.complained` | – | `email.delivered` |
| **Postal Server** | Message delivery failed, Message delayed, Message bounced | – | – | Message sent |
| **PepiPost** | Bounced, Invalid | Spam | Unsubscribed | – |

Without the Delivered event, emails stay **Sent** in the log, which is fine: bounces and
complaints still work.

### Amazon SES

SES reports through Amazon SNS, not a webhook of its own:

1. In Amazon SNS, create a topic, or use the one your SES bounces already go to.
2. Add a subscription to it: protocol **HTTPS**, endpoint the webhook URL from Marker CRM. Marker
   CRM confirms the subscription by itself.
3. In SES, open your sending domain's notification settings and send **Bounce**, **Complaint**
   and **Delivery** notifications to that topic.
4. Turn on **Include original headers**. Without it, Marker CRM matches a report to the latest
   email sent to that address rather than the exact one.

## What happens to the contact

| Report | The email in the log | The contact |
|---|---|---|
| **Hard bounce**: the address does not exist or is closed | **Bounced** | Status becomes **Bounced**, and no email goes to that address again. |
| **Soft bounce**: a full mailbox or a server that is down for a while | **Bounced** | Keeps receiving email. After 3 soft bounces in a row, status becomes **Bounced**. |
| **Spam complaint** | Stays as it was | Status becomes **Complained**, and no email goes to that address again. |
| **Unsubscribed** through the service's own link | Stays as it was | Status becomes **Unsubscribed**. They can subscribe again later. |
| **Delivered** | **Delivered** | Nothing changes. |

A **Bounced** or **Complained** address goes on a do-not-email list that outlives the contact.
Deleting the contact and adding them again does not clear it: campaigns, automations, direct
emails and opt-in confirmations all skip the address. To email them again, open the contact and change their status. Marker
CRM warns you first, because emailing an address that bounced or complained can hurt your
sending reputation.

## Good to know

- With Pro, a bounce or complaint can start an [automation](/automations/) with the
  **Unsubscribes** trigger: choose the reasons under **Because they**.
- Many reports at once, such as after a large campaign, are handled in the background, so your
  [background jobs](/help/background-jobs/) must be running.
- "Delivered" means the receiving server accepted the email. It may still land in spam: see
  [Get your emails into the inbox](/help/deliverability/).

## If something goes wrong

- **Nothing changes after a bounce**: check the right service is chosen and saved, the URL is
  pasted whole, and the bounce events are on. Your service's webhook screen usually shows each
  call and the answer it got.
- **The service says the URL returned 404**: the URL changed, for example after a site move.
  Copy it again from **Bounce handling** and replace it in your service.
- **Nothing ever shows as Delivered**: turn on the Delivered event. PepiPost does not send one.
- **Someone was stopped by mistake**: open the contact, change their status, and confirm the
  warning.
