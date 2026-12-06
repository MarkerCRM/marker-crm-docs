---
title: Activity
description: See every contact's run across all your automations, follow one run step by step, take contacts out, and delete finished runs.
sidebar:
  order: 6
---

**Automations → Activity** lists every run across all your automations, newest activity first. A run is one contact going through one automation. Use it to check what happened to someone, or to find runs that failed.

## Find a run

1. Go to **Automations** and open the **Activity** tab.
2. Type a name or email in **Search contacts…**.
3. Click **Status** to see only runs with that status. Each status shows its count.
4. Click **Automation** to see only one automation's runs.

![The Activity tab with numbered markers on Search contacts, Status and Automation above the list of runs](/images/automations/activity-list.png)

Each row shows the **Contact**, the **Automation**, the **Status**, **Where** they are (with when they move on, if they are waiting), and **Last activity**. A failed run shows its error under the status.

| Status | What it means |
|---|---|
| **Active** | Still going, on a step right now. |
| **Waiting** | Still going, held by a wait until the time under **Where**. |
| **Completed** | Reached the end, or an **End the automation** step. |
| **Failed** | A step failed three times in a row. The run stopped there. |
| **Left** | Taken out by a **Stop early** event or rule. |
| **Taken out** | Stopped by hand, by another automation, or by a restart. |

## See a run's timeline

Click a row (or its arrow), or choose **View run** from its menu. The row opens to show what happened, oldest first: when they entered, each step they passed and the path it took, what each email did (opened, clicked, unsubscribed, with **View in Email log**), and where they are now. **Still ahead** lists the steps they will still pass.

![One run opened: Entered, the Welcome email, a Wait, Getting started, In progress with when it moves on, and Still ahead listing a Wait and Check in](/images/automations/activity-run.png)

To go to the person, click their name or choose **Open contact**.

## Take contacts out

1. Tick the runs that are still going, or open one row's menu.
2. Click **Take them out** in the bar at the bottom.
3. Confirm with **Take them out**.

![Two runs ticked and the bulk bar showing 2 selected and Take them out](/images/automations/activity-bulk.png)

They stop where they are and receive nothing further from that automation. The run stays on the list as **Taken out**, so what already ran for them is still on record. Finished runs in your selection are left alone.

## Delete runs

1. Tick finished runs (completed, failed, left or taken out), or open one row's menu and choose **Delete**.
2. Click **Delete selected**, then confirm with **Delete runs**.

The run and its history are deleted, so the contact can enter that automation again, even if it lets each contact through once. Runs still going are left alone. The emails they got stay in the [Email log](/emails/log/).

:::caution[Deleting runs cannot be undone]
A deleted run no longer counts in the automation's report. To stop someone and keep the record, use **Take them out** instead.
:::

## Good to know

- You need permission to edit automations to take contacts out, and permission to delete automations to delete runs. Without either, the tick boxes do not show.
- A run whose contact was deleted shows **Deleted contact**.
- The step-by-step history of finished runs is cleared after the time set in **Automation history** under [Settings → Privacy](/settings/privacy/).
- For one automation's numbers, use its [report](/automations/reports/).

## If something goes wrong

- **A run shows Failed**: read the error under the status, fix the step in the builder, then delete the failed run so the contact can enter again.
- **Nobody shows up**: the list reads **Nothing has run yet** until someone enters an **Active** automation.
