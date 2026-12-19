---
title: Automations
description: What an automation is, how to start one from a recipe or from scratch, what Draft, Active and Paused mean, and what happens when someone triggers it twice.
sidebar:
  order: 1
---

An automation moves one contact at a time through steps you draw. Something happens to a contact (they join a list, sign up, buy), and they start the flow: send an email, wait three days, check what they did, tag them.

Each automation has one [trigger](/automations/triggers/), a flow of [steps](/automations/steps/), and settings for re-entry and leaving early. You draw it in [the builder](/automations/builder/).

## The Automations list

Open **Automations** in the sidebar. Each row shows the automation's name with its trigger underneath, its **Status**, how many contacts are **In progress**, how many **Completed** (with their share of everyone who entered), and the **Last entry**.

![The Automations list with New automation outlined, and numbered markers on the on/off switch, a row menu and the Activity tab](/images/automations/automations-list.png)

1. The switch beside the status turns a live automation off (**Paused**) or back on. A draft has no switch: it goes live through its review.
2. The row menu (**⋮**) has **Edit**, **View report** (not for drafts), **Duplicate**, **Export**, **Activate** or **Pause**, and **Delete**.
3. **Activity** lists every contact's run across all automations. See [Activity](/automations/activity/).

Above the table:

- **Search automations…** finds them by name.
- **Status** shows only **Draft**, **Active** or **Paused** automations.
- **Tags** and **Lists** find the automations that use a tag or list anywhere in them.
- **Columns** adds **Entered**, **Opened**, **Clicked** and **Updated**, or hides the others.

Click a row to open it. A draft opens in the builder; anything else opens its [report](/automations/reports/). Tick several rows to **Change status** (to **Active** or **Paused**) or **Delete selected**.

## Start an automation

1. Go to **Automations** and click **New automation**.
2. Under **How do you want to start?**, click **Start from scratch**, or pick a card under **Or start from a recipe**.
3. From scratch: choose a trigger in **What starts this automation?** Use the rail on the left or **Search triggers…** to find one.
4. The builder opens on a new draft. Click the pencil beside the title to rename it.

![The New automation screen: Start from scratch at the top and recipe cards grouped under Onboarding, Nurture and Engagement](/images/automations/automation-start.png)

A recipe arrives with its steps and emails written. Anything only you can decide, like which list or tag, is left empty and shows in the builder's checklist as something to fix. Each card says which trigger it uses and how many steps it has.

| Recipe | What it does |
|---|---|
| **Welcome series** | Three emails over a week for everyone who joins a list. |
| **Thanks for confirming** | A welcome the moment someone confirms their subscription. |
| **New member onboarding** | Tags new WordPress users and welcomes them to their account. |
| **Follow up on a tag** <span class="pro-tag">Pro</span> | Two emails a few days apart when a contact gets a tag. |
| **Follow up on a click** <span class="pro-tag">Pro</span> | Tags contacts who click a link in an email, and follows up a day later. Needs click tracking on. |
| **Birthday greeting** <span class="pro-tag">Pro</span> | An email on each contact's birthday. |
| **Abandoned cart reminder** <span class="pro-tag">Pro</span> | Three emails over three days to shoppers who left a cart, one recipe per store. Shown while the [Abandoned carts](/add-ons/abandoned-carts/) add-on is on. |

A recipe only shows when everything it uses is available on your site.

## Export and import

**Export**, in a row's menu or the builder's **⋮**, saves the automation as a `.json` file: its trigger, steps, emails and settings. Contacts, runs and reports stay behind, and a webhook's secret header goes out blank.

**Import** <span class="pro-tag">Pro</span>, beside **New automation**, brings such a file in, from this site or another. Drop the file on **Import an automation**, and it opens in the builder as a draft named "… (imported)". Nothing runs until you check it and turn it on.

- Tags, lists and anything else it picked are matched by name, capital letters aside. Nothing is created for you.
- A step whose tag, list or other required choice your site does not have is kept with that choice empty. The builder's checklist shows it, and the automation cannot be turned on until you pick one.
- A rule (**Only if**, an **If / else** path, **Stop early**), or an optional choice such as **Only these roles**, that names something your site does not have stops the import, and the message names them. Create them, then import again: left out, they would let everyone through.
- A file that uses a trigger or step your site cannot run, such as one from a plugin that is not active, is not imported. The message names what it needs.

## Draft, Active and Paused

| Status | What it means |
|---|---|
| **Draft** | Still being built. Nobody starts it. |
| **Active** | Contacts start it when the trigger fires. |
| **Paused** | Nobody starts it. Anyone inside waits where they are. |

Turning an automation on always goes through a review first. See [Go live and edit safely](/automations/going-live/).

## If someone triggers it again

Open **Settings** in the builder header and choose **If someone triggers it again**:

| Option | What happens |
|---|---|
| **Skip them** | Each contact goes through once, ever. This is the default. |
| **Let them go through it again once they finish** | They can enter again after their last run has ended. |
| **Let them go through it again after** *N* **days** | They can enter again once that many days have passed and they have finished. |
| **Start them over from the first step** | A run still going is ended and a fresh one starts at the top. |

The setting also applies when another automation starts this one, or when you add contacts by hand.

:::tip[Yearly emails need re-entry]
A birthday automation fires every year, but with **Skip them** each contact only gets the first one. The checklist warns **Runs once per contact, not every year.** Choose **Let them go through it again once they finish**.
:::

## Good to know

- Deleting an automation removes its flow and history. Anyone part-way through stops where they are. This cannot be undone.
- **Duplicate** makes a draft copy named "… (copy)" and opens it in the builder.
- **Activate** from the list runs the same checks as the builder. If something is unfinished, the automation stays off and the message names what to finish.
- An automation that uses a trigger or step from a deactivated plugin cannot be turned on until that plugin is back.
- If that plugin, or Marker CRM Pro, is turned off while contacts are in the automation, each one waits at the step that needs it, and its run says **Waiting** and why. They go on from that step when it is back. To let them go on without it, remove the step: everyone waiting there moves to the next one.
