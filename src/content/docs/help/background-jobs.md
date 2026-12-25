---
title: Background jobs and cron
description: What Marker CRM runs in the background, why it needs a server cron every minute, how to add one, and how to read and retry failed jobs.
sidebar:
  order: 3
---

Marker CRM does its slow work in the background, one batch a minute, so your screens stay fast.
Use this page to make sure that work runs on time, and to fix a job that failed.

## What runs in the background

- **Sending email**: campaigns, automation emails and confirmation emails, in batches at the
  rate your mailer allows.
- **Automations**: each step, and each wait that ends.
- **Imports**: contacts are read and saved a chunk at a time.
- **Daily maintenance**: removes finished jobs, old log entries and old import and export files.
- **Morning emails** to your team, such as the task list and the deal summary.

## WP-Cron or a server cron

WordPress has its own scheduler, WP-Cron. It only runs when someone visits your site. On a
quiet site, a scheduled campaign or an automation wait can run minutes or hours late.

A server cron is a job on your hosting account that calls your site every minute, whether or
not anyone visits. Use one on every live site.

## Add a server cron

1. Go to **Settings → Tools** and open the **Background jobs** tab. If the command is hidden, choose
   **Show the cron command**.
2. Choose the copy button beside the command. It runs all of WordPress's scheduled tasks,
   Marker CRM's included.
3. In your hosting panel (cPanel, Plesk, Hostinger and similar), open **Cron Jobs** and add a new one.
4. Set it to run **every minute**. The panel asks for the timing in its own fields.
5. Paste the copied command as the command, on its own.
6. Add `define('DISABLE_WP_CRON', true);` to `wp-config.php`. The cron job works without it, but
   visitors would keep starting WordPress cron as well.

![A hosting panel's Create a New Cron Job form, here Hostinger's: the copied command in Command to Run, and every minute, hour, day, month and weekday chosen below it](/images/help/cron-job-hosting-panel.png)

If you can't edit `wp-config.php`, choose **Can't edit wp-config.php?** and use the command it
shows instead, then skip step 6. That command runs only Marker CRM, so WordPress cron stays as it
is for other plugins.

**Already have a server cron?** If your host or another plugin already calls `wp-cron.php` every
minute, Marker CRM's jobs run with it and there is nothing to add. With WordPress cron off in
`wp-config.php`, the tab shows only the `wp-cron.php` command, because nothing else would run it.

If you edit a crontab file instead, put the timing in front of the command:

```
* * * * * <the command you copied>
```

## Read the status

The **Scheduled tasks** card above the tabs says how things are, with the last run under it:

| Status | What it means |
|---|---|
| **Running** | Jobs are running. |
| **Waiting** | Jobs have waited more than fifteen minutes and nothing runs them. Add a server cron. |
| **Late** | Nothing has run in the last five minutes. Campaigns, automations and imports are waiting. |

The other cards show the **Sending queue** (how many emails wait, and whether any failed),
**Delivery** (your mailer and whether it is connected) and the **Server** (PHP and WordPress
versions, and memory).

On the **Background jobs** tab:

- **Scheduled work** lists **Background jobs** and **Maintenance**, with when each runs next.
  **Run now** runs one straight away.
- **Queues** shows, for each queue, how many jobs are **Waiting**, **Running** and **Failed**,
  and when the **Oldest** was added.

The **Dashboard** also warns you when nothing is running your scheduled work.

## Failed jobs and retry

Most jobs that hit an error are tried again, with a longer wait each time, up to three times
in all. If one still fails, it moves to **Failed jobs** on the **Background jobs** tab, with its **Error**
and **Attempts**.

1. Read the **Error** to see what went wrong, and fix the cause if you can, such as a mailer
   that lost its connection.
2. Choose **Retry** on one job, or **Retry all**.

Sending picks up only emails that have not gone out yet, so a retry does not email someone a
second time.

## Good to know

- Deactivating Marker CRM removes its scheduled tasks. Activating it again adds them back.
- Without a mailer plugin, the **Delivery** card on **Settings → Tools** shows
  **WordPress default** and warns you.
- Some hosts limit how often a cron job may run. If yours does not allow every minute, use the
  shortest interval it allows.

## If something goes wrong

- **Status stays at Nothing has run the schedule recently**: check the cron job is saved and
  set to every minute, and that the command was pasted without the timing.
- **WP-Cron is disabled and nothing runs**: the server cron is missing or wrong. Fix it, or
  remove the `DISABLE_WP_CRON` line until it works.
