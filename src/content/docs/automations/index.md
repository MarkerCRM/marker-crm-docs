---
title: Automations
description: What an automation is, how to start one from a recipe or from scratch, what Draft, Active and Paused mean, and what happens when someone triggers it twice.
sidebar:
  order: 1
---

An automation moves one contact at a time through steps you draw. Something happens to a contact (they join a list, sign up, buy), and they start the flow: send an email, wait three days, check what they did, tag them.

Each automation has one [trigger](/automations/triggers/), a flow of [steps](/automations/steps/), and settings for re-entry and leaving early. You draw it in [the builder](/automations/builder/).

![The Automations list, with each automation's trigger under its name, its status, and how many contacts are in progress](/images/placeholder.svg)

## Start an automation

1. Go to **Automations** and click **New automation**.
2. Under **How do you want to start?**, click **Start from scratch**, or pick a card under **Or start from a recipe**.
3. From scratch: choose a trigger in **What starts this automation?** Use the rail on the left or **Search triggers…** to find one.
4. The builder opens on a new draft. Click the title at the top to rename it.

A recipe arrives with its steps and emails written. Anything only you can decide, like which list or tag, is left empty and shows in the builder's checklist as something to fix.

| Recipe | What it does |
|---|---|
| **Welcome series** | Three emails over a week for everyone who joins a list. |
| **Thanks for confirming** | A welcome the moment someone confirms their subscription. |
| **New member onboarding** | Tags new WordPress users and welcomes them to their account. |
| **Follow up on a tag** | Two emails a few days apart when a contact gets a tag. |
| **Follow up on a click** <span class="pro-tag">Pro</span> | Tags contacts who click a link in an email, and follows up a day later. Needs click tracking on. |
| **Birthday greeting** | An email on each contact's birthday. |

A recipe only shows when everything it uses is available on your site.

## Draft, Active and Paused

| Status | What it means |
|---|---|
| **Draft** | Still being built. Nobody starts it. |
| **Active** | Contacts start it when the trigger fires. |
| **Paused** | Nobody starts it. Anyone inside waits where they are. |

Turning an automation on always goes through a review first. See [Go live and edit safely](/automations/going-live/).

## Manage the list

**Automations** lists every automation with its trigger under its name.

- Filter by **All**, **Draft**, **Active** or **Paused**, or search by name.
- **Tags** and **Lists** find the automations that use a tag or list anywhere in them.
- Click a row to open it. A draft opens in the builder; anything else opens its [report](/automations/reports/).
- Each row's menu has **Edit**, **View report**, **Duplicate**, **Activate** or **Pause**, and **Delete**.
- Tick several rows to activate, pause or delete them together.

To see every contact's run across all automations, open the **Activity** tab. See [Activity](/automations/activity/).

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
A birthday automation fires every year, but with **Skip them** each contact only gets the first one. Choose **Let them go through it again once they finish**.
:::

## Good to know

- Deleting an automation removes its flow and history. Anyone part-way through stops where they are. This cannot be undone.
- **Duplicate** makes a draft copy named "… (copy)" and opens it in the builder.
- **Activate** from the list runs the same checks as the builder. If something is unfinished, the message names it.
- An automation that uses a trigger or step from a deactivated plugin cannot be turned on until that plugin is back.
