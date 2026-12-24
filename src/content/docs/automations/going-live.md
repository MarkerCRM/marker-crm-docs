---
title: Go live and edit safely
description: Test an automation with a real contact, turn it on through the review, publish changes to a live automation, and know what happens to contacts already inside.
sidebar:
  order: 5
---

An automation does nothing until it is **Active**. Turning it on always goes through a review, and edits to a live automation wait in a draft until you publish them.

## Test with a contact

1. Click **Test** at the top of the builder. **Test with a contact** opens on the right.
2. Pick someone in **Contact** (type to search).
3. Click **Run test**.

![Test with a contact run for one contact: the panel lists Coffee club member? taking Everyone else, Birthday email Runs, Wait, and the reminder; the canvas marks the same path](/images/automations/test-run.png)

Nothing is sent or changed. The panel lists each step they would reach, and the canvas marks the same steps, dimming the path they would not take. Click a step in the list to find it on the canvas. It tells you when an email would not be sent and why, which path an **If / else** would take, and when a step is not set up yet. If the contact would not get in at all (the **Only if** rules leave them out, or they have been through it already), it says so.

## Turn it on

1. Click **Review** at the top right, or choose **Active** from the state menu beside the title.
2. Read the list. Red items (**to fix**) must be fixed; the slider reads **Fix the red items to go live** until they are. Amber items (**to review**) are warnings you can go live with.
3. Click **Fix** or **Show** beside an item to jump to it.
4. When nothing is red, drag **Slide to activate** to the end.

![The review with one red item, Birthday offer reminder: The email has no content yet, and its Fix button; the slider reads Fix the red items to go live](/images/automations/review-to-fix.png)

Once the red items are fixed, the slider unlocks:

![The review with only an amber item left and the Slide to activate control ready](/images/automations/review-ready.png)

**Activate** on the Automations list runs the same checks. If something is unfinished, the automation stays off and the message names what to finish.

![The state menu open: Draft, Active and Paused, each with a line saying what it means](/images/automations/state-menu.png)

## Edit a live automation

Edit it the same way as a draft. Your changes go to a draft copy, and the label reads **Draft saved**. A banner says **This automation has unpublished changes.** Contacts keep following the live version.

![A live automation with unpublished changes: Draft saved beside the state, the banner with Discard and Publish changes, and Publish changes at the top right](/images/automations/live-draft.png)

- **Publish changes** opens the review. Drag **Slide to publish** to make the draft live.
- **Discard** throws away every change since the last publish, after you confirm.

![The publish review with one amber item and the Slide to publish control](/images/automations/publish-review.png)

Publishing is all or nothing. If the new version could not run, nothing is published and the live automation stays as it was.

## What happens to contacts already inside

When you publish, people part-way through move onto the new flow. Nobody goes back to the start, and nobody repeats a step.

| You changed | What happens to them |
|---|---|
| Deleted the step they are on | They move on to the next step that still exists. |
| Deleted an email step | Emails it queued but had not sent are cancelled. |
| Changed a wait's length | Rescheduled from when they arrived at the wait, not from now. |
| Changed a wait's date or day | They wait for the new moment. |
| Added a step above them | It never runs for them. |
| Added a step below them | They reach it when the flow leads there. |

## Pause

Choose **Paused** from the state menu, turn off the switch on the Automations list, or choose **Pause** in a row's menu. Nobody new enters. Anyone inside stays where they are, and waits keep counting. Set it back to **Active** and everyone carries on; anyone whose wait ended moves on straight away.

A paused or draft automation saves edits directly, with no separate draft. When contacts are inside, a banner says how many and reminds you the changes apply to them too.

:::caution[Changes to a paused automation apply at once]
There is no publish step while it is paused. Anyone inside follows the new flow as soon as it saves.
:::

## Good to know

- The test does not fire the trigger. It starts from the moment the contact enters.
- An **A/B split** in a test shows one path, not the one a real run would pick.
- If a step breaks after going live (the tag it adds is deleted, say), contacts who reach it fail there. Check [Activity](/automations/activity/) for **Failed** runs.
- You can change the trigger of a live automation. See [Triggers](/automations/triggers/#good-to-know).

## If something goes wrong

- **The slider stays locked**: a red item is left. Open the overview's **Checklist** and click **Fix**.
- **"It uses what is not available right now"**: a plugin a trigger or step needs is deactivated, or a feature such as click tracking is off. Turn it back on, or replace the step.
- **The label reads Not saved**: someone else saved this automation after you opened it. Reload the page and make your changes again.
