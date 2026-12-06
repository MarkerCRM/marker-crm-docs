---
title: Campaigns
description: Design one email, choose who gets it and when, check it and send it now, later or on a repeating schedule.
sidebar:
  order: 4
---

A campaign is one email to an audience you choose, sent now, later or on a repeating schedule. Campaigns live under **Emails → Campaigns**.

![The Campaigns list with each campaign's status, audience, recipients, opens and clicks, and the New campaign button and Status filter pointed out](/images/emails/campaigns-list.png)

The list shows each campaign's name and subject, its **Status** (with the send date, or when a draft was last edited), the **Audience**, and how many **Recipients**, **Opened** and **Clicked**. **Search campaigns…** finds one by name, and **Status** shows only the statuses you pick.

## Create a campaign

1. Click **New campaign**. The composer opens on the **Design** step.
2. Click the pencil beside **Untitled campaign** and type a name. Only your team sees it.
3. Write the email in the [email editor](/emails/editor/), or click **Templates** in its toolbar to start from a [template](/emails/templates/).
4. Click **Next: Audience**.
5. Fill in the rows on the **Audience** step, described below.
6. Click **Review & send** (or **Review & schedule**) and slide to send.

![The composer on the Design step, with the campaign name, the Design and Audience steps and the Next: Audience button pointed out](/images/emails/campaign-design.png)

You can click either step at the top at any time. Changes save by themselves; **Saving…** or **Unsaved changes** shows beside the name while they do.

## Fill in the Audience step

![The Audience step with numbered markers on From, To, Except, When, the A/B button and UTM](/images/emails/campaign-audience.png)

1. **From**: sent as [Settings → Email settings](/settings/email/) says. Open it and tick **Use a different sender for this campaign** to set another name, address and reply-to.
2. **To**: click **+ Add** to choose lists, tags, segments <span class="pro-tag">Pro</span> or **Everyone subscribed**. A contact in several gets the email once. The green number at the end of the row is how many people can be emailed; unsubscribed and suppressed contacts are not counted.
3. **+ Except**: leaves out lists, tags or segments. Anyone in them is left out.
4. **When**: **Send now**, **Schedule** or **Recurring**. See below.
5. **Subject**: the subject line, with a length counter (such as **34 · good length**), **{ }** to insert a variable and **A/B** to test subject lines. **Preview text** below it is the line inboxes show after the subject.
6. **UTM**: tick **Add UTM parameters to links** to tag every link for your analytics. The unsubscribe and preference links are never tagged.

An empty **To** row sends to nobody. "Nothing chosen" never means "everyone".

## Choose when it goes out

Click the **When** row:

- **Send now** goes out when you slide to send in the review.
- **Schedule** sends at the **Send at** date and time. Pick the date, then a time from the list, which goes in 15-minute steps. The note under it names your site's time zone and the time there now; change the zone in WordPress under **Settings → General**. Tick **Deliver gradually** and choose a window under **Over** to give each person their own time inside it, so a large list does not arrive in one burst.
- **Recurring** <span class="pro-tag">Pro</span> sends **Daily**, **Weekly** (pick **Which day**) or **Monthly** (pick the **Day of the month**), at **What time**. A month too short for the day sends on its last day. With **Send each one automatically** off, each run waits as a draft for you to look at and send.

![The When row open on Schedule, with a date and time picked, Deliver gradually ticked and Over set to 2 hours](/images/emails/campaign-schedule.png)

![The When row open on Recurring, set to Weekly, every Monday at 09:00, with Send each one automatically ticked](/images/emails/campaign-recurring.png)

## Test the subject line

**A/B** <span class="pro-tag">Pro</span> beside the subject adds **Subject B** and **Preview B** (leave it empty to use A's). **Add variant** adds more, up to four.

![The Audience step with the A/B test open: Subject A and B, Split, Add variant, Test on, Winner by and Decide after](/images/emails/campaign-ab.png)

| Setting | What it does |
|---|---|
| **Split** | The share of the test group each version gets. |
| **Test on** | How much of the audience gets the test. **Everyone (compare only)** sends every version to everyone and only compares them. |
| **Winner by** | **Opens** or **Clicks**. Open or click tracking must be on in [Email settings](/settings/email/). |
| **Decide after** | How many hours to wait before the winner goes to everyone not in the test. |

The line under the settings says in words what will happen, with the number of people.

## Review and send

Click **Test email** first, type an address in **Send to** and click **Send**. A test shows what is on screen now; it is not counted in the report and its links are not tracked. A test goes to your own address, or to a teammate's if you have the **Send** permission; see [Preview and test](/emails/editor/#preview-and-test).

Then click **Review & send**. The panel says how many **will receive this**, when, from whom and how many are left out, then lists the checks. A red dot on the button means something blocks sending.

![The review panel: 254 will receive this, three checks with Send test and Add buttons, and Slide to send](/images/emails/campaign-review.png)

- **Red items block sending**: **Add a subject line**, **Write the email**, **Set a From address**, **Choose who gets this**, **Nobody in this audience can be emailed**, **Complete the UTM parameters**, **Pick a date and time to schedule**, **That send time has already passed**, **A link has no address**, and **Give every version a subject** in an A/B test.
- **Warnings** do not block: **No test sent yet**, **No preview text**, **There is nothing to click**, **The subject line will be cut off**, **The subject line uses a merge tag**, **The subject line reads as shouting**, **Some links are not secure**, **No postal address in the footer**, **This is a large send**, and A/B tests with too few people or tracking off.

Each item has a button that takes you to the field. When nothing red is left, drag **Slide to send** (or **Slide to schedule**, or **Slide to start repeating**) to the end.

## While it sends and after

Emails go out in batches, at the pace set in [Email settings](/settings/email/). The row menu (**⋮**) in the list has **Edit**, **View report**, **Pause**, **Resume**, **Cancel sending**, **Unschedule**, **Stop repeating**, **Duplicate** and **Delete**, depending on the campaign's status. What has gone cannot be recalled.

Once a campaign starts, its name opens the report. The tiles at the top (**Sent**, **Opened**, **Clicked**, **Unsubscribed**, **Failed**) open the matching recipients. The **Recipients** tab, and opening recipients from a tile, need the **View** permission for **Contacts**; without it you see the numbers only.

![A sent campaign's report: the tiles, the Overview, Recipients, Links & UTM and Email tabs, and What was sent](/images/emails/campaign-report.png)

| Tab | What it shows |
|---|---|
| **Overview** | **What was sent** (subject, preview text, from, audience, UTM), **Opens after sending** and **Links clicked**. |
| **Recipients** | Everyone it went to, with their status. **Show** narrows to **Opened**, **Clicked**, **Did not open**, **Unsubscribed**, **Failed** or **Not sent yet**. |
| **A/B test** <span class="pro-tag">Pro</span> | Each version's numbers, the winner and **Can you trust this result?** Only for A/B tested campaigns. |
| **Links & UTM** | Every link with its clicks and people, and the UTM parameters used. |
| **Runs** <span class="pro-tag">Pro</span> | Each run of a recurring campaign. |
| **Email** | The email as it was sent. |

![The Recipients tab showing only people who opened, with Tag these people at the right](/images/emails/campaign-recipients.png)

With a group shown, **Tag these people** <span class="pro-tag">Pro</span> and **Resend to these** <span class="pro-tag">Pro</span> act on all of them, not just one page. On a row, the eye shows what that person got and the arrow sends it again. **Resend to … who didn’t open** <span class="pro-tag">Pro</span> at the top of a sent campaign sends the same email again to everyone it reached who has not opened it. See also [Email reports](/reports/email/).

## Good to know

- A scheduled campaign cannot be edited. Click **Unschedule to edit** to make it a draft again.
- Deleting a campaign removes it and its report. The emails stay on each contact's record. Pause or cancel a sending campaign before you delete it.
- If Pro is turned off, a campaign that uses a segment or an A/B test cannot be sent until Pro is back.
- SMS and WhatsApp campaigns have their own list. See [SMS and WhatsApp](/messaging/).

## If something goes wrong

- **Review & send has a red dot.** Something blocks sending. Open the review and click the button beside the red item.
- **Sending starts late on a quiet site.** The queue runs on WordPress cron. Set up a server cron in [Settings → Tools](/settings/tools/).
