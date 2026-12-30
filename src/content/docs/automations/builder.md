---
title: Build an automation
description: Use the builder canvas to add steps, set each one up, split contacts into paths, and check the flow before it goes live.
sidebar:
  order: 4
---

The builder is where you draw an automation. The trigger sits at the top, steps run down the canvas, and the panel on the right shows whatever you select. Every change saves on its own; the label beside the state reads **Saving…**, then **Saved**.

![The builder for a Birthday greeting draft: numbered markers on the state menu, the Test, Stats, Settings, Reports and Review buttons, the Add step button and a + on the canvas](/images/automations/builder-canvas.png)

1. The state menu: **Draft**, **Active** or **Paused**. Choosing **Active** opens the review.
2. **Test** walks the flow for one contact without sending anything.
3. **Stats** shows on each card how many contacts reached it and are waiting there.
4. **Settings** holds re-entry (**If someone triggers it again**) and **Stop early**.
5. **Reports** opens the automation's [report](/automations/reports/).
6. **Review** opens the checks and **Slide to activate**. On a live automation it appears, as **Publish changes**, only once you have unpublished changes.
7. **Add step** (or <kbd>B</kbd>) adds a step at the end of the flow.
8. A **+** on the canvas adds a step at that point.

The arrows icon beside **Test** is **Full screen**, which hides the WordPress admin around the builder. The **⋮** menu has **Delete automation**.

## Add a step

1. Click a **+** on the canvas: at the end of the flow, on any line between two steps, on a path, or where paths rejoin. You can also click **Add step** in the bottom toolbar, or press <kbd>B</kbd>.
2. **Add a step** opens on the right, saying where the step goes. Pick a tab (**Actions**, **Goals**, **Conditions**, **All**), type in **Search steps**, or narrow it with **All types**.
3. Click the step, or move to it with the arrow keys and press <kbd>Enter</kbd>. Its settings open in the panel.

![The Add a step panel open after the last step, with the Actions, Goals, Conditions and All tabs outlined and the chosen + highlighted on the canvas](/images/automations/builder-add-step.png)

See [Steps](/automations/steps/) for every step you can add. A step marked **Pro** needs Marker CRM Pro.

## Set up a step

Click a card to open its settings. Every step has an **Internal name** (shown on the card) and an **Internal description** only your team sees. **Next step** at the bottom jumps to whatever follows, and **Delete step** removes it.

![The settings of a Send an email step: Internal name, the email's subject with Edit the email and Send a test, and Next step](/images/automations/builder-step-settings.png)

A card with a warning triangle still needs something; hover over the triangle to see what. For an email step, **Write the email** (or **Edit the email** once it has content) opens the email editor, **Send a test** sends it to any address you type in **Send to** (if the address belongs to a contact, their details fill the merge tags), and the eye icon previews it.

## Split contacts into paths

Paths are on the **Conditions** tab.

- **If / else** <span class="pro-tag">Pro</span> checks the contact's data when they arrive. Each path but the last has its own rules, and a contact goes down the first path whose rules they match; **Everyone else**, always last, takes the rest. Rules work like [segment](/contacts/segments/) rules: **Contacts matching** **All** or **Any**, then **Add condition** or **Add group**.
- **A/B split** <span class="pro-tag">Pro</span> sends each contact down **Path A**, **Path B** or **Path C** at random, in the shares you set. With two paths, change one share and the other takes the rest. With three, **Share evenly** sets them back to 34, 33 and 33. A contact stays on the path they drew. The report compares the paths; see [Automation reports](/automations/reports/).

Both start with two paths. In the step's settings, click **Add a path** for a third, up to three in all; on If / else it is added above **Everyone else**. The bin icon on a path deletes it with its steps; a step keeps at least two paths, and **Everyone else** cannot be deleted. Adding or deleting a split path shares the contacts evenly again.

![An If / else step named Coffee club member?, with a Coffee club path where Tags is any of Coffee club, and Everyone else below](/images/automations/builder-condition.png)

Paths sit side by side and rejoin at a **+**. Anything added after that **+** runs for everyone. A path with no steps is allowed: contacts on it go straight to whatever follows the split.

## Check it

Click an empty part of the canvas to see the overview: the automation's **Description**, its **Checklist**, **Helpful resources** and **Shortcuts**. The checklist counts what is left:

- **to fix** (red): these stop the automation going live, such as an email with no content or a trigger that still needs setting up.
- **to review** (amber): these may surprise you, such as **The first email sends immediately**.

Click **Fix** or **Show** on an item to jump to it. The same list appears under **Review**. See [Go live and edit safely](/automations/going-live/).

To see how a live automation is doing, click **Stats**:

![The Thanks for confirming builder with Stats on: the trigger card shows how many entered and the email card how many it reached](/images/automations/builder-stats.png)

## Edit the flow

- **Move a card** by dragging it. Where a card sits is only a picture; contacts follow the lines.
- **Change the order** from a card's **⋮** menu: **Move earlier** or **Move later**.
- **Duplicate** (<kbd>⌘/Ctrl</kbd> + <kbd>D</kbd>) or **Delete** a step from the same menu. Deleting tells you how many contacts are waiting on it; they move on to the next step.
- **Tidy up** (the wand in the toolbar) lays the flow out neatly again.
- **Undo** (<kbd>⌘/Ctrl</kbd> + <kbd>Z</kbd>) and **Redo** (<kbd>⌘/Ctrl</kbd> + <kbd>⇧</kbd> + <kbd>Z</kbd>) step through your last 100 edits.
- The toolbar also has the zoom menu, **Select** and **Pan** (<kbd>V</kbd> and <kbd>H</kbd>).

## Good to know

- Press <kbd>1</kbd> to fit the whole flow on screen.
- Duplicating a step that has paths copies the paths and their steps too.
- If the label reads **Not saved**, see [If something goes wrong](/automations/going-live/#if-something-goes-wrong).
