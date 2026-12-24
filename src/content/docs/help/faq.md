---
title: FAQ
description: Short answers to the questions people ask most about Marker CRM, from import limits to what happens on uninstall.
sidebar:
  order: 4
---

Short answers to common questions. Each links to the page with the details.

## Where is my data stored?

In your own WordPress database, in Marker CRM's own tables. Import and export files go in your
uploads folder. Nothing is sent to an outside service unless you connect one, such as a
mailer, an SMS provider or an AI provider.

## Does Marker CRM send email itself?

No. It sends through whatever WordPress uses, so you need a mailer (SMTP) plugin connected to
a sending service. See [Install and set up](/getting-started/installation/#connect-a-mailer).

## How many contacts can I import?

Marker CRM sets no row limit. The import runs in the background, a chunk at a time, so files
of tens of thousands of rows are fine. The largest file you can upload is set by your server's
upload limit. Files must be `.csv`. See [Import contacts](/contacts/import/).

## Can I move from another email tool?

Yes. **Contacts → Import** reads from Mailchimp, Kit, MailerLite and ActiveCampaign, from
FluentCRM and Jetpack CRM on the same site, and from WordPress users and WooCommerce customers.
Any other tool works through a CSV export.

## Does it work with my form plugin?

With Marker CRM Pro, submissions from Contact Form 7, WPForms, Fluent Forms, Ninja Forms and
Kadence forms become contacts, and each form can start an automation. Without Pro, send form
data to an [incoming webhook](/integrations/webhooks/) if your form plugin can post to a URL.

## Does it work on multisite?

Yes. Each site in the network gets its own CRM with its own tables and contacts. Nothing is
shared across sites. A site added later gets its tables when it is created.

## Can I answer GDPR export and erase requests?

Yes, through WordPress's own **Tools → Export Personal Data** and **Tools → Erase Personal
Data**. Exports include the CRM contact by default. Erasing is off until you turn on **Erase
CRM data on request** under [Privacy and data](/settings/privacy/), because it deletes the
contact for good.

## Who will receive my campaigns?

Only contacts whose email status is **Subscribed**. Everyone else, and any address on the
suppression list, is left out. See [Key ideas](/getting-started/key-ideas/).

## What happens when I deactivate the plugin?

Its background jobs stop and its screens disappear. Your data stays in the database, and
everything comes back when you activate it again.

## What happens when I delete the plugin?

Your data stays, unless **Delete all CRM data when the plugin is uninstalled** is on under
[Privacy and data](/settings/privacy/). With it on, deleting the plugin removes every Marker
CRM table and file for good.

:::caution[Back up before you uninstall]
With that switch on, there is no undo. Export your contacts first if you might need them.
:::

## What happens if I turn Pro off?

Pro's features are hidden, and the data they made is kept. Sequences and segments you saved,
for example, come back as they were when Pro is active again.

## What else do I need on my server?

WordPress 6.4 or newer and PHP 8.0 or newer. Deals need the PHP `bcmath` extension, which
most hosts have on. The AI Assistant's **WordPress AI** provider needs WordPress 7.0 or newer; the
other providers work with an API key.

## Good to know

- Still stuck on email? Use [Emails not sending](/help/emails-not-sending/).
- Scheduled sends running late? See [Background jobs and cron](/help/background-jobs/).
