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
be active first.

On a multisite network, each site gets its own CRM with its own tables and contacts.

## Use the setup guide

The first time you open Marker CRM, a setup guide fills the screen. It takes about five minutes:

1. **Welcome**: what Marker CRM does. Choose **Get started**.
2. **Move in**: shown only when FluentCRM or Jetpack CRM is on your site with contacts. Choose what comes
   across and **Move and continue**. It runs in the background while you finish, and any business details and
   sender it brings fill the next steps. **Not now** passes it by; [Import](/contacts/import/#move-from-fluentcrm)
   does the same later.
3. **Business**: business name, email address, postal address and logo, which go in your email footer.
4. **Sending**: the **From name** and **From email** people see (they start as your business details), where
   replies go, and the mailer plugin WordPress sends through, with **Install** when there is none. To send a test
   email, use your mailer plugin's own settings.
5. **Preferences**: date format, time format, currency and where its symbol goes, and **Add new WordPress users
   as contacts**. Your time zone comes from WordPress.

**Finish** offers **Import your contacts**, **Send your first campaign** and **Welcome new contacts**, or
**Go to dashboard**. **Skip setup** closes the guide. Either way it does not open by itself again; the
dashboard's **Getting started** panel has **Open the setup guide** for later. The guide sets the same settings as
the sections below, so use either.

## Add your business details

Marketing email has to carry your business name and a real postal address.

1. Go to **Settings → Business profile**.
2. Fill in **Business name**, the address fields and, if you have one, the **Company logo**.
3. Save.

## Set your sender

1. Go to **Settings → Email settings**.
2. Under **From and reply-to**, fill in **From name** and **From address**. Use an address on
   your own domain that your mailer is set up to send from.
3. Set a **Reply-to address** that someone reads.

More: [Email settings](/settings/email/).

## Connect a mailer

1. Go to **Settings → SMTP settings**.
2. If the **Mailer** card says **Recommended**, choose **Install**, then set up that plugin
   with your sending service.
3. When the card says **Connected**, choose **Configure** to check the plugin's own settings.
4. Set **Emails per second** to the rate your sending service allows.

![The SMTP settings screen, with the Mailer card showing a connected plugin and the sending speed fields](/images/placeholder.svg)

## Run the background jobs every minute

Campaigns, automations and imports run in the background. WordPress cron only runs when
someone visits your site, so on a quiet site email goes out late. A server cron fixes this.

1. Go to **Settings → Tools** and open the **Background jobs** tab.
2. Choose the copy button beside the command.
3. In your hosting panel, add a cron job, set it to run **every minute**, and paste the
   command you copied. The panel asks for the timing in its own fields, so paste the command
   alone.
4. Add `define('DISABLE_WP_CRON', true);` to `wp-config.php`.
5. Wait a minute, reload **Background jobs**, and check that the status says
   **Scheduled work is running**.

If you edit a crontab file instead, start the line with `* * * * *` and then the command.
See [Background jobs and cron](/help/background-jobs/).

## Send a test email

1. Go to **Emails → Campaigns** and choose **New campaign**.
2. Write a line of text, then choose **Test email** at the top right.
3. Enter your own address under **Send to** and choose **Send**.
4. Check your inbox and the spam folder.

If nothing arrives, see [Emails not sending](/help/emails-not-sending/).

## Good to know

- The **Getting started** panel on the **Dashboard** ticks off each setup step as you finish
  it, and disappears when all five are done.
- Administrators can use every part of the CRM. Give other users access under
  **Settings → Users and permissions**.
- Deactivating the plugin stops its background jobs. Your data stays.
- Deleting the plugin keeps your data unless **Delete all CRM data when the plugin is
  uninstalled** is on under [Privacy and data](/settings/privacy/).
- Deals need the PHP `bcmath` extension, which most hosts have on.
