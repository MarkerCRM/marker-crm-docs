---
title: Recurring campaigns
description: One email that goes out every day, week or month, with what you published since the last one, skipped when there is nothing new.
sidebar:
  order: 5
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
Recurring campaigns need Marker CRM Pro. Without it, **Emails → Recurring campaigns** explains what they do. If Pro
is turned off, your recurring campaigns are kept but send nothing until Pro is back on.
:::

A recurring campaign is one email you set up once that goes out on a schedule: a weekly digest of your blog, a monthly
roundup of new products. Each time it runs, it makes a new campaign with what was published since the last one, and
sends it or keeps it as a draft for you to check. When nothing new was published, that run is skipped.

## Create a recurring campaign

![The Recurring campaigns list with Weekly blog roundup active and Monthly product picks paused, and numbered markers on New recurring campaign, a Status switch and the Broadcasts column](/images/emails/recurring-list.png)

1. Go to **Emails → Recurring campaigns** and click **New recurring campaign**.
2. Click the pencil beside the name, type one and click **Save**. Only your team sees it.
3. Fill in the three steps at the top, described below: **Settings**, **Audience** and **Design**.
4. Click **Save & close**.
5. In the list, turn the **Status** switch on (**2** above). A new recurring campaign starts **Paused**, so nothing goes
   out until you say so.

## Settings: when it runs

![The Settings step of Weekly blog roundup: the three steps at the top, Schedule set to Weekly, Every Monday, 09:00, sent automatically, and the Condition Posts published in the last 7 days](/images/emails/recurring-settings.png)

Under **Schedule**:

| Setting | What it does |
|---|---|
| **How often** | **Daily**, **Weekly** or **Monthly**. |
| **Which day** | For weekly: the day it goes out. |
| **Day of the month** | For monthly. A month too short for the day sends on its last day, so no month is skipped. |
| **What time** | The time it goes out, in your site's time zone. |
| **Send each one automatically** | On, each email goes out at that time. Off, each one waits as a draft and whoever made the campaign gets an email to look it over and send it. |

Under **Condition**, tick **Only send when something new was published** to skip a run when there is nothing to
share. Choose what to look for, such as **Posts** published in the last **7** days, and **+ Add a condition** for more
types, such as products. **Send when** **any** or **all** of these are true. Left off, an email goes out every time.

## Audience and Design

**Audience** works like a normal campaign's: **From**, **To**, **+ Except**, **Subject** and **Preview text**. See
[Fill in the Audience step](/emails/campaigns/#fill-in-the-audience-step). Two merge tags fill the subject with this
run's posts: `{{latest_posts.count}}` (how many) and `{{latest_posts.first_title}}` (the newest one's title).

**Design** is the [email editor](/emails/editor/). Add the **Latest posts** block where the new posts should go.

## The Latest posts block

Each run, the block shows what was published since the previous run, so no post is sent twice. In a test email or the
preview it shows the newest posts today. A block with nothing new is left out of the email, and if it is the only
reason to send, the run is skipped.

![The Latest posts block selected in the editor, showing three posts with a Read more button each, and its Posts settings at the side](/images/emails/recurring-latest-posts.png)

Its settings are in five panels at the side:

| Panel | What it sets |
|---|---|
| **Posts** | **Show**: the post type, such as posts, pages or products; **Categories**, when the type has them; **Order** (**Newest first**, **Oldest first** or **Random**); **At most** how many; **Skip the first** few; **Only from the last (days)**, empty for any age. |
| **Layout** | **Large**, **Beside**, **Columns**, **Featured**, **Thumbnails** or **Titles**, then **Text alignment**, **Title size** and **Space between posts**. |
| **Show** | **Image**, with **Image fit** (**Fill a shape, cropping the edges** with its **Shape**, or **Whole image**), **Image width (%)** and **Image corners**; **Excerpt** and its **Excerpt length (words)**; **Date**, **Author**, **Price** for products; **Border around each post** and **Line between posts**. |
| **Button** | **Filled**, **Outline**, **Plain link** or **No button**, and the **Button text** (**Read more** when empty). |
| **Colours** | **Background of each post**, **Title**, **Text**, **Button** and **Button text**. |

## Follow how it is doing

Click a recurring campaign's name to open its page. The tiles at the top add up every email it has sent.

![The page of Weekly blog roundup: Sent, Opened, Clicked, Unsubscribed and Failed tiles, the Overview tab with How it runs, and numbered markers on Test email and Edit, the Active switch and the History tab](/images/emails/recurring-overview.png)

- **Overview** shows **How it runs**: the schedule, the condition, the audience, the subject, the sender and the
  **Last email**.
- **History** lists each email it sent, with its status, recipients, opens and clicks. Click one to open its report.
  When a run was skipped, a line at the top says when and why: **nothing new was published**, **nobody to send it
  to** or **the email is empty**.

**Test email** sends the email as it is now to any address, with the posts it would show today. **Edit** opens the
steps again; what you change applies from the next run.

## Good to know

- Each run is a normal campaign under **Emails → Campaigns**, named after the recurring one and the day it ran.
  Deleting a recurring campaign stops it; the emails it already sent stay.
- While a run waits as a draft, the next one is skipped, and what is published meanwhile goes in the email after.
- The **Broadcasts** column in the list counts the emails it has sent. **Next email** says when the next one is due.
- The coming runs show on the [Calendar](/calendar/) as **Next run**.

## If something goes wrong

- **Nothing went out on the day.** Open **History**: the line at the top says why. A paused campaign sends nothing;
  turn its **Status** switch on.
- **It goes out late.** Runs start from the background queue. Set up a server cron in
  [Settings → Tools](/settings/tools/).
