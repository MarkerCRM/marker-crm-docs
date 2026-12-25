---
title: Tools
description: Check that background work is running, retry failed jobs, copy the system report, repair the database and read the system log.
sidebar:
  order: 11
---

Tools is where you check that the CRM is healthy: whether background work runs, what failed, what
your server looks like, and what the CRM logged. Open it from **Settings → Tools**.

![Settings → Tools: the Scheduled tasks, Sending queue, Delivery and Server cards above the Background jobs tab, which shows Scheduled work is running, the cron command with its copy button, Scheduled work with Run now pointed out, and Queues](/images/settings/tools.png)

## Read the status cards

| Card | What it shows |
|---|---|
| **Scheduled tasks** | **Running**, **Waiting** (jobs wait and nothing runs them) or **Late** (nothing ran the schedule recently), with the last run. |
| **Sending queue** | How many jobs are waiting, and how many failed. |
| **Delivery** | The mailer plugin sending your email, or **WordPress default** if there is none. See [Email and SMTP](/settings/email/#smtp). |
| **Server** | PHP and WordPress versions, and memory used against the limit. |

## Keep background jobs running

Campaigns, automations, imports and exports run in the background. The **Scheduled tasks** card
shows whether that works: **Running**, **Waiting** (jobs are waiting and nothing runs them) or
**Late** (nothing has run the schedule recently).

WordPress cron only runs when someone visits your site, so timed sends can go out late. To fix it,
on the **Background jobs** tab:

1. Click **Copy** beside the command.
2. In your hosting panel, add a cron job that runs every minute and paste the command.
3. Add `define('DISABLE_WP_CRON', true);` to `wp-config.php`. If you can't, choose
   **Can't edit wp-config.php?** and use Marker CRM's own command instead, with nothing else to change.

Your site already has a server cron that runs `wp-cron.php` every minute? Then there is nothing to do.

Once WordPress cron is off in `wp-config.php` and the schedule still runs, these steps fold away.
**Show the cron command** brings them back.

For the full steps, see [Background jobs](/help/background-jobs/).

## Run scheduled work and retry failed jobs

**Scheduled work** lists two tasks with their next run and a **Run now** button:

- **Background jobs**: sends what is waiting, a batch at a time.
- **Maintenance**: runs daily and deletes finished jobs, old log entries and uploaded files, as
  set in [Privacy and data](/settings/privacy/).

**Queues** shows each queue's **Waiting**, **Running** and **Failed** jobs and the **Oldest** one.
If anything failed, **Failed jobs** lists it with its **Error** and **Attempts**. Fix the cause
first, then click **Retry** on a job or **Retry all**.

## Check the system and database

On the **Diagnostics** tab:

![The Diagnostics tab: the System box with plugin, database, WordPress and PHP versions, memory, time, timezone, WP-Cron and Private files, with the copy button at its corner, then Database health marked Healthy with Re-check](/images/settings/tools-diagnostics.png)

- **System** lists your server and site details. Click the copy button (**Copy system report**)
  and paste the result into a support request.
- **Database health** checks the CRM's tables and indexes. It says **Healthy**, or how many items are left
  **to repair**; each missing table or index is marked **Missing**. Click **Repair** to recreate what is missing. Your records are kept. **Re-check**
  reads them again.
- In **System**, the **Private files** row says whether the folders holding imports, exports and uploaded files are shut off from the web.
  Marker CRM saves a test file in each and tries to open it from outside. **Closed** means it could not. **Open**
  means anyone with a file's address can download it, and **Not checked** means the site could not reach its own
  uploads folder; both give the nginx line to add to your server's configuration. The answer is kept for a day, an
  hour when it could not be checked; **Check again** under [Files settings](/add-ons/files/#files-settings) asks
  again.

## Use the system log

1. On the **System log** tab, turn on **Recording**, at the right of the toolbar.
2. Click **Save changes** in the bar at the bottom of the screen.
3. Repeat the problem, then read the log. Use **Level** to show only errors, warnings or info, or
   **Search the log…**.

![The System log tab: Search the log…, the Level filter and the Recording switch, above Nothing logged yet](/images/settings/tools-log.png)

**Clear** deletes every entry. While **Recording** is off, nothing is added and the log says so.

## Good to know

- The log records failures the CRM would otherwise hide. It never records message content.
- Log entries are deleted after the time set under **System logs** in
  [Privacy and data](/settings/privacy/).
- Turn logging off again when you are done.
- An interrupted upgrade or a site move can lose a table or an index. Until you repair it, the
  parts named on the tab are slow or fail.
