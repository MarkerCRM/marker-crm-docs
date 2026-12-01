---
title: Steps
description: Every action, wait, goal and path you can add to an automation, how to time emails, and how Stop early takes contacts out.
sidebar:
  order: 4
---

Steps are what happens to a contact after the trigger. Click any **+** on the canvas and pick one in **Add a step**. Its tabs are **All**, **Actions**, **Goals** and **Conditions**.

![The Add a step panel on the Actions tab, with Contact, Email and Timing sections](/images/placeholder.svg)

## Contact actions

| Action | What it does |
|---|---|
| **Add a tag** / **Remove a tag** | Puts the chosen tags on the contact, or takes them off. |
| **Add to a list** / **Remove from a list** | Adds the contact to the chosen lists, or takes them off. Never re-adds someone who unsubscribed from a list. |
| **Add to a company** / **Remove from a company** | Links or unlinks a company. Shown while Companies is on. |
| **Create a task** / **Complete tasks** | Adds a task for the contact's owner or someone you choose, or marks their open tasks done. Shown while Tasks is on. |
| **Change contact email status** <span class="pro-tag">Pro</span> | Sets whether the contact can be emailed. Never resubscribes someone who unsubscribed, bounced or complained. |
| **Update contact fields** <span class="pro-tag">Pro</span> | Writes new values into fields. Values can use merge tags. |
| **Add a note or activity** <span class="pro-tag">Pro</span> | Leaves a note, call or meeting on the contact's timeline. |

## Messages

| Action | What it does |
|---|---|
| **Send an email** | Sends an email you write in this step. |
| **Send a campaign's email** <span class="pro-tag">Pro</span> | Sends an existing campaign's email. Skips anyone who already had it. |
| **Add to a sequence** / **Take out of a sequence** <span class="pro-tag">Pro</span> | Starts or stops a [sequence](/emails/sequences/) for the contact. |
| **Send an SMS** / **Send a WhatsApp message** <span class="pro-tag">Pro</span> | Messages the contact, if their SMS or WhatsApp status is **Subscribed**. See [SMS settings](/settings/sms/). |

For **Send an email**, click **Write the email**. Choose **Kind of email**: **Marketing — subscribed contacts only**, or **Account — logins, receipts, onboarding** for messages about their account. Nobody who unsubscribed gets either kind.

## Automation and other actions

| Action | What it does |
|---|---|
| **Start another automation** <span class="pro-tag">Pro</span> | Puts the contact into another automation at its first step. |
| **Take them out of other automations** <span class="pro-tag">Pro</span> | Ends the contact's runs in the chosen automations. |
| **End the automation** <span class="pro-tag">Pro</span> | Takes the contact out here. They count as **Completed**. |
| WordPress actions <span class="pro-tag">Pro</span> | **Create a WordPress user**, **Change their WordPress role**, **Remove a WordPress role**, **Update WordPress user meta**. They act only on the WordPress account linked to the contact, never on one that just shares their email, and never touch an administrator. Adding them needs the WordPress right to manage users. |
| **Send a webhook** <span class="pro-tag">Pro</span> | Sends the contact's details to an address you choose. Adding it needs the **Export** permission for **Contacts**. |
| Deal actions <span class="pro-tag">Pro</span> | **Create a deal**, **Move the deal**, **Mark the deal won**, **Mark the deal lost**, **Update the deal value**, **Assign the deal**, **Set the next step**. |
| Store, membership and course actions <span class="pro-tag">Pro</span> | Such as **Create a coupon**, **Add order note**, **Change order status**, **Give a membership level**, **Enrol in a course**. Shown while that plugin is active. |

## Timing

| Step or setting | What it does |
|---|---|
| **Wait** | Holds the contact for **A length of time**, until **A date and time**, until **The next day of the week**, or until **A date on the contact**. |
| **Wait for an event** <span class="pro-tag">Pro</span> | Holds them until they do something, for at most **Give up after**. If it already happened since they entered, they move on at once. |
| **Send** (in an email step) | **As soon as it's reached**, **Only on certain days and hours** (the days, then **All day** or **Between** two times), or **On a specific date**. For a date, choose **Send right away** or **Skip this email** if it has passed. |

Times are in your site's timezone. A contact whose date is missing or past does not wait.

## Goals

A goal marks what the automation is for. Pick one from the **Goals** tab, such as **Tag is added**. When a contact does the goal's event while they are above it in the flow, they jump to the goal and skip the steps in between.

Under **Someone who gets here without having done it**, choose **Carries on** or **Waits here until they do it**.

## Paths

**If / else** <span class="pro-tag">Pro</span> and **A/B split** <span class="pro-tag">Pro</span> are on the **Conditions** tab. See [Split contacts into paths](/automations/builder/#split-contacts-into-paths).

## Stop early

Open **Settings** in the builder header. Under **Stop early**:

- **When they do something**: pick an event, such as **Unsubscribes**. The moment it happens, their run ends.
- **When they match rules** <span class="pro-tag">Pro</span>: rules checked before every step.

Contacts taken out this way count as **Left**.

:::tip[Unsubscribing does not end the run]
A marketing email to a contact who is not subscribed (unsubscribed, bounced or not yet confirmed) is skipped, but the other steps still run. Add **Unsubscribes** under **Stop early** if they should leave altogether.
:::

## Good to know

- A step that cannot apply, such as adding a list someone left, is skipped. It does not fail: their history marks it **Passed without doing it**, the step's report counts it as skipped, and the [system log](/settings/tools/#use-the-system-log) keeps the reason while recording is on.
- A step that fails three times in a row stops the run as **Failed**. Find these on [Activity](/automations/activity/).
- Automations cannot send a contact round in a loop.
