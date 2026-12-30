---
title: Install and set up
description: Install Marker CRM, add your business details and sender, connect a mailer, and set up a server cron so email goes out on time.
sidebar:
  order: 2
---

Do this once, when you add Marker CRM to a site. It takes about fifteen minutes, and most of
it is the mailer and the cron job.

## What you need

- **WordPress 6.4** or newer and **PHP 8.0** or newer.
- **A mailer plugin** that connects a real sending service, such as SendGrail, FluentSMTP,
  WP Mail SMTP, Post SMTP or Easy WP SMTP. Mail sent by your web server alone is usually
  blocked or marked as spam.
- **Access to your hosting panel**, to add a cron job.

## Install Marker CRM

1. In WordPress, go to **Plugins → Add New Plugin**.
2. Choose **Upload Plugin**, select the Marker CRM `.zip` file and choose **Install Now**.
3. Choose **Activate Plugin**.
4. Open **Marker CRM** in the admin menu.

To add Marker CRM Pro, install and activate its `.zip` the same way. Pro needs Marker CRM to
be active first. Then activate your license key under [Settings → License](/settings/license/) to get updates.

On a multisite network, each site gets its own CRM with its own tables and contacts.

## Use the setup guide

The first time you open Marker CRM, a setup guide fills the screen. The steps are listed on the left, and
**Skip setup** at the top right closes it. It takes about five minutes.

![The setup guide's Welcome step, with the steps listed on the left and Skip setup marked at the top right](/images/getting-started/setup-welcome.png)

It has four steps.

1. **Welcome**: what Marker CRM does. Choose **Get started**.

   When FluentCRM or Jetpack CRM is on your site with contacts, and you may import contacts, a **Moving from
   FluentCRM?** card sits above the four cards. It lists what comes across, such as the contacts, tags, lists,
   notes and settings, each with its count, and what stays in FluentCRM. **Move everything and finish setup**
   starts the move in the background and closes the guide: your business details, sender and other settings come
   with it, filling only what is still empty here, so there is no other step. To choose what comes across, use
   [Import](/contacts/import/#move-from-fluentcrm) instead.

   ![The Welcome step with the Moving from FluentCRM? card: what comes across with each count, what stays in FluentCRM, and Move everything and finish setup](/images/getting-started/setup-welcome-move.png)
2. **Business**: **Logo**, **Business name**, **Email address**, **Street address**, **City**, **Postcode** and
   **Country**. They go in your email footer. Name and email address are required.

   ![The Business step filled in for Northwind Coffee Roasters, with the logo, name, email and Portland address](/images/getting-started/setup-business.png)

3. **Sending**: the **From name** and **From email** people see (they start as your business details),
   **Replies go to**, and the mailer plugin WordPress sends through, with **Install** when there is none. To send
   a test email, use your mailer plugin's own settings.

   ![The Sending step with the from name and email, Replies go to, and the mailer card showing SendGrail connected](/images/getting-started/setup-sending.png)

4. **Preferences**: **Date format**, **Time format**, **Currency** and **Symbol position**, and **Add new
   WordPress users as contacts**. Your time zone comes from WordPress and is shown here. Choose **Finish**.

   ![The Preferences step with date and time format, currency, symbol position, the time zone note and the new-users switch](/images/getting-started/setup-preferences.png)

Each step saves when you choose **Continue**, and **Back** returns to the one before. The last screen offers
**Import your contacts**, **Send your first campaign** and **Welcome new contacts**, or **Go to dashboard**.

![The You're all set screen with the three next steps and Go to dashboard](/images/getting-started/setup-finish.png)

Finished or skipped, the guide does not open by itself again. The dashboard's **Getting started** panel has
**Open the setup guide** for later. The guide sets the same settings as the sections below, so use either.

## Add your business details

Marketing email has to carry your business name and a real postal address.

1. Go to **Settings → Business profile**.
2. Fill in **Business name**, the address fields and, if you have one, the **Company logo**.
3. Choose **Save changes**.

## Set your sender

1. Go to **Settings → Email settings**.
2. Under **Senders**, click **Add a sender** and fill in **From name** and **From address**. Use an address on
   your own domain that your mailer is set up to send from.
3. Set a **Reply-to address** that someone reads, and click **Save**.

More: [Email settings](/settings/email/).

## Connect a mailer

1. Go to **Settings → SMTP settings**.
2. Read the **Mailer** card:
   - **Recommended**: no mailer plugin is installed. Choose **Install**, then set up that plugin with your
     sending service.
   - **Sends with PHP mail()**: a mailer plugin is installed but not connected to a provider. Connect one in its
     settings.
   - **Connected**: email goes out through that plugin. **Configure** opens its settings.
3. Set **Emails per second** to the rate your sending service allows. Leave **Emails per hour** at 0 unless your
   host limits outgoing mail.

![SMTP settings with the Mailer card showing SendGrail connected, the Emails per second and Emails per hour fields, and Bounce handling below](/images/getting-started/smtp-settings.png)

**Bounce handling** on the same screen tells Marker CRM when an address bounces or reports spam. See
[Email settings](/settings/email/#smtp).

## Run the background jobs every minute

Campaigns, automations and imports run in the background. WordPress cron only runs when
someone visits your site, so on a quiet site email goes out late. A server cron fixes this.

1. Go to **Settings → Tools** and open the **Background jobs** tab.
2. Copy the cron command and add it as a cron job that runs **every minute** in your hosting
   panel. [Background jobs and cron](/help/background-jobs/#add-a-server-cron) has each step.
3. Wait a minute, reload the page, and check that the **Scheduled tasks** card says **Running**.

## Send a test email

Send yourself a test from a new campaign, as in step 3 of the [Quick start](/getting-started/quick-start/#3-design-the-email).
A test is not counted in the campaign's report. If nothing arrives, see
[Emails not sending](/help/emails-not-sending/).

## Good to know

- Administrators can use every part of the CRM. Give other users access under
  **Settings → Users and permissions**.
- Deactivating the plugin stops its background jobs. Your data stays.
- Deleting the plugin keeps your data unless **Delete all CRM data when the plugin is
  uninstalled** is on under [Privacy and data](/settings/privacy/).
- Deals need the PHP `bcmath` extension, which most hosts have on.
