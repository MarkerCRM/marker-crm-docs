---
title: Automation reports
description: Read an automation's report to see who entered, where they drop off and what each email did, and add contacts by hand.
sidebar:
  order: 7
---

Every automation that has been turned on has a report: how many contacts entered, where they are now, how far they get, and what each email did. Open it by clicking a live or paused automation on the **Automations** list, from **View report** in a row's menu, or from **Reports** in the builder.

Until someone enters, the report reads **Nobody has entered yet**.

![An automation report on the Performance tab, with the Where they are, Goals and Emails cards above the How far they get chart](/images/placeholder.svg)

## Read the Performance tab

- **Where they are** shows everyone who entered, split into **In progress**, **Completed**, and any **Left**, **Taken out** or **Failed**. Click a row to list those contacts.
- **Goals** shows the share who reached a goal. Shown when the flow has goals.
- **Emails** shows **Opened**, **Clicked** and **Unsubscribed** across every email in the flow.
- **How far they get** has a bar for each step, in order, with how many reached it and their share of everyone who entered. Click a bar to see who reached it.
- **A/B split** <span class="pro-tag">Pro</span> puts the two paths of each split side by side: their contacts, **Emails sent**, **Opened**, **Clicked** and **Unsubscribed** across the emails on each path, and **Reached the goal** when the flow has one. Put a wait before the goal, so contacts have time to reach it while still inside. Once both paths have 30 contacts, the one that reaches the goal more often (then clicks, then opens) is marked **Leading**. Nothing changes on its own: to send everyone down the leader, set its weight to 100 in the builder.

## Find where people drop off

Open the **Steps** tab. Each step shows how many contacts **Reached** it, how many are waiting there, and how many it **skipped** (an email to someone not subscribed, for example). When a step reaches fewer people than the one before, the drop shows beside it, in red when a quarter or more fall away.

Switch to **Emails** to see only the email steps. Each email has a preview and a list of who got it, with their opens and clicks.

## Look at one contact

Open the **Contacts** tab to list every run, with its **Status**, **Current step** and **Next**. Use **Search contacts…** and **Any status** to narrow it. Click a row to see that run's history, oldest first, and what is **Still ahead**.

- **Take them out** stops a run that is still going. Their history stays.
- **Remove from automation** deletes a finished run and its history, so the contact can enter again.

To work across all automations at once, use [Activity](/automations/activity/).

## Add contacts by hand

<span class="pro-tag">Pro</span> Available while the automation is **Active**.

1. Click **Add contacts** at the top of the report.
2. Under **Who**, choose lists, tags or segments, or **Every contact**.
3. Check the count. It shows how many will join, and how many are already in it or kept out by its re-entry setting.
4. Click **Add** *N* **contacts**.

They start at the first step. They skip the trigger's **Only if** rules, but the re-entry setting still applies. Large selections are added in the background.

You can also add one contact from their record: open the contact, go to the **Automations** tab, and add them to an automation that is on.

## Good to know

- Open and click rates leave out mail scanners and privacy proxies, and emails sent while tracking was off.
- A contact who enters twice has two runs, and counts twice in **Entered**.
- The step-by-step history of finished runs is cleared after the time set in **Automation history** under [Settings → Privacy](/settings/privacy/). The run still counts in the totals.
- Emails sent stay in the [Email log](/emails/log/) even after their run is removed.
