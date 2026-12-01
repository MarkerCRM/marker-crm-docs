---
title: Build an automation
description: Use the builder canvas to add steps, split contacts into paths, add waits, and check the flow before it goes live.
sidebar:
  order: 2
---

The builder is where you draw an automation. The trigger sits at the top, steps run down the page, and the panel on the right shows whatever you select. Every change saves on its own; the label beside the title reads **Saving…**, then **Saved**.

![The automation builder, with the trigger at the top of the canvas, an If / else splitting into two paths, and the overview panel on the right](/images/placeholder.svg)

## Add a step

1. Click a **+** on the canvas: at the end of the flow, on any line between two steps, or where paths rejoin. You can also click **Add step** in the bottom toolbar, or press <kbd>B</kbd>.
2. **Add a step** opens on the right. Pick a tab (**All**, **Actions**, **Goals**, **Conditions**) or type in the search box.
3. Click the step. Its settings open in the panel.
4. Fill in the settings. A card with a warning triangle still needs something; hover over the triangle to see what.

See [Steps](/automations/steps/) for every step you can add.

## Split contacts into paths

Paths are on the **Conditions** tab.

- **If / else** <span class="pro-tag">Pro</span> checks the contact's data when they arrive. Those who match the first path's rules go one way. **Everyone else** goes the other. Rules work like [segment](/contacts/segments/) rules.
- **A/B split** <span class="pro-tag">Pro</span> sends each contact down path A or path B at random, in the shares you set. Change one share and the other takes the rest, so they always add up to 100%. A contact stays on the path they drew. To see which path does better, open the automation's report: **Performance** compares the two paths. With a goal, put a wait before it so contacts have time to reach it while still inside. See [Automation reports](/automations/reports/).

Paths sit side by side and rejoin at a **+**. Anything you add after that **+** runs for everyone. A path with no steps is allowed: contacts on it go straight to whatever follows the split.

## Add a wait

Waits are under **Timing** on the **Actions** tab.

- **Wait** holds the contact for a length of time, until a date, until the next chosen weekday, or until a date on the contact.
- **Wait for an event** <span class="pro-tag">Pro</span> holds them until they do something, such as click or get a tag, up to a time limit set in **Give up after**. Turn on **Do something different if it doesn't happen** to get two paths: **It happened** and **Time ran out**.

## Edit the flow

- **Move a card** by dragging it. Where a card sits is only a picture; contacts follow the lines.
- **Change the order** from a card's three-dot menu: **Move earlier** or **Move later**.
- **Duplicate** or **Delete** a step from the same menu. Deleting tells you how many contacts are waiting on it; they move on to the next step.
- **Tidy up** (the wand in the toolbar) lays the flow out neatly again.
- **Undo** and **Redo** step through your last 100 edits.

## Check it with the review panel

Click an empty part of the canvas to see the overview. Its **Checklist** lists:

- **Red items (to fix)**: these stop the automation going live, such as an email with no content or a path with no rules.
- **Amber items (to review)**: these may surprise you, such as an email that sends the moment someone enters.

Click **Fix** or **Show** on an item to jump to it. The same list appears when you click **Review** at the top right. See [Go live and edit safely](/automations/going-live/).

## Header buttons

| Button | What it does |
|---|---|
| **Full screen** | Hides the WordPress admin around the builder. |
| **Test** | Walks the flow for one contact without sending anything. |
| **Stats** | Shows on each card how many contacts reached it and are waiting there. |
| **Settings** | Re-entry (**If someone triggers it again**) and **Stop early**. |
| **Reports** | Opens the automation's [report](/automations/reports/). |
| **Review** | Opens the checks and **Slide to activate**. On a live automation with changes it reads **Publish changes**. |

## Good to know

- Press <kbd>1</kbd> to fit the whole flow on screen.
- Duplicating a step that has paths copies the paths and their steps too.
- If someone else saved the same automation after you opened it, your save is refused and the label reads **Not saved**. Reload the page, then make your changes again.
