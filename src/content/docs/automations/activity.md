---
title: Activity
description: See every contact's run across all your automations, follow one run step by step, take contacts out, and delete finished runs.
sidebar:
  order: 5
---

**Automations → Activity** lists every run across all your automations, newest activity first. A run is one contact going through one automation. Use it to check what happened to someone, or to find runs that failed.

![The Activity tab, with one row expanded to show a contact's run timeline under the Contact, Automation, Status and Where columns](/images/placeholder.svg)

## Find a run

1. Go to **Automations → Activity**.
2. Type a name or email in **Search contacts…**.
3. Pick a status from **Any status**. Each status shows its count.
4. Pick an automation from **Any automation** to see only its runs.

Each row shows the **Contact**, the **Automation**, the **Status**, **Where** they are (with **Next** and when they move on, if they are waiting), and **Last activity**. A failed run shows its error under the status.

| Status | What it means |
|---|---|
| **Active** | Still going, on a step right now. |
| **Waiting** | Still going, held by a wait until the time under **Next**. |
| **Completed** | Reached the end, or an **End the automation** step. |
| **Failed** | A step failed three times in a row. The run stopped there. |
| **Left** | Taken out by a **Stop early** event or rule. |
| **Taken out** | Stopped by hand, by another automation, or by a restart. |

## See a run's timeline

Click a row, or choose **View run** from its menu. The row opens to show what happened, oldest first: how they came in, each step they passed and the path it was on, what each email did (opened, clicked, unsubscribed), and where they are now. **Still ahead** lists the steps they will still pass.

To go to the person, click their name or choose **Open contact**.

## Take contacts out

1. Tick the runs that are still going, or open one row's menu.
2. Click **Take them out**.
3. Confirm with **Take them out**.

They stop where they are and receive nothing further from that automation. The run stays on the list as **Taken out**, so what already ran for them is still on record. Finished runs in your selection are left alone.

## Delete runs

1. Tick finished runs (completed, failed, left or taken out), or open one row's menu and choose **Delete**.
2. Click **Delete selected**, then confirm.

The run and its history are deleted, so the contact can enter that automation again, even if it lets each contact through once. Runs still going are left alone. The emails they got stay in the [Email log](/emails/log/).

:::caution[Deleting runs cannot be undone]
A deleted run no longer counts in the automation's report. To stop someone and keep the record, use **Take them out** instead.
:::

## Good to know

- You need permission to edit automations to take contacts out, and permission to delete automations to delete runs. Without either, the tick boxes do not show.
- A run whose contact was deleted shows **Deleted contact**.
- The automation filter only appears once something has run.
- The step-by-step history of finished runs is cleared after the time set in **Automation history** under [Settings → Privacy](/settings/privacy/).
- For one automation's numbers, use its [report](/automations/reports/).

## If something goes wrong

- **A run shows Failed**: read the error under the status, fix the step in the builder, then delete the failed run so the contact can enter again.
- **Nobody shows up**: the list reads **Nothing has run yet** until someone enters an **Active** automation.
