---
title: Steps
description: Every action, wait, goal and path you can add to an automation, which ones need Pro, how to time emails, and how Stop early takes contacts out.
sidebar:
  order: 3
---

Steps are what happens to a contact after the trigger. Click any **+** on the canvas and pick one in **Add a step**. Its tabs are **Actions**, **Goals**, **Conditions** and **All**. Actions are grouped under **Contact**, **Email**, **SMS**, **Timing**, **Automation** and **WordPress & developer**, followed by a group for each add-on or plugin that brings its own (Deals, WooCommerce and so on).

![The Add a step panel on the Actions tab, with the Contact actions listed](/images/automations/builder-add-step.png)

## Contact

| Action | What it does |
|---|---|
| **Add a tag** / **Remove a tag** | Puts the chosen tags on the contact, or takes them off. |
| **Add to a list** / **Remove from a list** | Adds the contact to the chosen lists, or takes them off. Never re-adds someone who left a list themselves. |
| **Add to a company** / **Remove from a company** | Links or unlinks a company; **Make it their primary company** is optional. Shown while Companies is on. |
| **Create a task** / **Complete tasks** | Adds a task (title, type, priority, **Due in days**, **Assigned to** the contact's owner or someone else), or marks their open tasks done. Shown while Tasks is on. |
| **Change contact email status** <span class="pro-tag">Pro</span> | Sets whether the contact can be emailed. Never resubscribes someone who unsubscribed, bounced or complained. |
| **Update contact fields** <span class="pro-tag">Pro</span> | Writes new values into contact or custom fields: set, replace, increase or decrease. Values can use merge tags. |
| **Add a note or activity** <span class="pro-tag">Pro</span> | Leaves a note, call or meeting on the contact's timeline. |

## Email and SMS

| Action | What it does |
|---|---|
| **Send an email** | Sends an email you write in this step. |
| **Send a campaign’s email** <span class="pro-tag">Pro</span> | Sends an existing campaign's email. Skips anyone who already had it. |
| **Add to a sequence** / **Take out of a sequence** <span class="pro-tag">Pro</span> | Starts or stops a [sequence](/emails/sequences/) for the contact. |
| **Send an SMS** / **Send a WhatsApp message** <span class="pro-tag">Pro</span> | Messages the contact, if their SMS or WhatsApp status is **Subscribed**. With **Send to a custom number**, it messages that number instead, such as your own, for a notice; one step sends at most 20 a minute, and any more are skipped with the reason. See [SMS settings](/settings/sms/). |

For **Send an email**, choose **To**: **The contact**, or **Other people** (addresses separated by commas; each copy ends with a link to the contact in the CRM). Fill in **Subject** and **Preview text**, then choose **Kind of email**: **Marketing — subscribed contacts only**, or **Account — logins, receipts, onboarding** for messages about their account. Nobody who unsubscribed gets either kind. The **From** row uses your primary sender, marked **Default**; open it to pick another [saved sender](/settings/email/#add-your-senders). Click **Write the email** to open the editor.

## Timing

| Step or setting | What it does |
|---|---|
| **Wait** | Holds the contact for **A length of time**, until **A date and time**, until **The next day of the week**, or until **A date on the contact** (with **Days before or after** and **Wait for the next anniversary**). |
| **Wait for an event** <span class="pro-tag">Pro</span> | Holds them until they do something (**Choose an event**), for at most **Give up after**. If it already happened since they entered, they move on at once. Turn on **Do something different if it doesn’t happen** to get two paths: **It happened** and **Time ran out**. |
| **Send** (in an email step) | **As soon as it’s reached**, **Only on certain days and hours** (the days, then **All day** or **Between** two times), or **On a specific date**. For a date, choose **Send right away** or **Skip this email** if it has passed. |

![The settings of a Wait step set to A length of time, 5 Days](/images/automations/builder-wait.png)

Times are in your site's timezone. A contact whose date is missing or past does not wait.

## Automation, WordPress and developer

| Action | What it does |
|---|---|
| **Start another automation** <span class="pro-tag">Pro</span> | Puts the contact into another automation at its first step. |
| **Take them out of other automations** <span class="pro-tag">Pro</span> | Ends the contact's runs in the chosen automations. |
| **End the automation** <span class="pro-tag">Pro</span> | Takes the contact out here. They count as **Completed**. |
| **Create a WordPress user**, **Change their WordPress role**, **Remove a WordPress role**, **Update WordPress user meta** <span class="pro-tag">Pro</span> | Act only on the WordPress account linked to the contact, never on one that only shares their email, and never touch an administrator. A role is given, and user meta written, only once the account has confirmed its email address (or paid, in the run that started from that order); until then the step is skipped with the reason. |
| **Send a webhook** <span class="pro-tag">Pro</span> | Sends the contact's details to an address you choose. Header values are blank to anyone who could not add this step. |

## Deals, stores, memberships and courses

<span class="pro-tag">Pro</span> Each group shows while that add-on or plugin is active.

| Group | Actions |
|---|---|
| Deals | **Create a deal**, **Move the deal**, **Mark the deal won**, **Mark the deal lost**, **Update the deal value**, **Assign the deal**, **Set the next step** |
| WooCommerce | **Change order status**, **Add order note** (optionally **Send it to the customer**), **Create a coupon** |
| FluentCart | **Create a coupon**, **Add order note** |
| Membership plugins | **Give a membership level**, **Remove a membership level**; MemberPress also has **Create a discount code** |
| Course plugins | **Enrol in a course**, **Remove from a course** (a group or space in FluentCommunity) |

A coupon or discount code step gives each contact their own code. Paste the tag shown in **Use in emails** into a later email.

## Who can add a step

Adding a step needs the same permission as doing the same thing by hand. The steps not listed here need only **Automations → Edit**.

| Steps | Also needs |
|---|---|
| Tag, list, **Change contact email status**, **Update contact fields**, **Add a note or activity** | **Contacts → Edit** |
| **Add to a company** / **Remove from a company** | **Companies → Edit** |
| **Create a task** / **Complete tasks** | **Tasks → Edit** |
| Every deal step | **Deals → Edit** |
| **Send a campaign’s email**; **Send an email** to **Other people** or from a sender other than the primary; an SMS or WhatsApp message to **Send to a custom number** | **Campaigns & templates → Send** |
| **Send a webhook** | **Contacts → Export** |
| The WordPress user steps | The WordPress right to create users or change roles |
| WooCommerce steps | The WordPress right to edit orders, or coupons for **Create a coupon** |
| FluentCart steps | A WordPress administrator |
| Membership and course steps | The right that plugin asks for to manage its members or students |

If an automation already holds a step you could not add, you can open it and see its report, but saving, publishing, discarding a draft, duplicating, adding contacts and activating are refused with **This automation has steps that need permissions you do not have:** followed by the steps' names. It keeps running as it is.

## Goals

A goal marks what the automation is for. Pick one from the **Goals** tab, such as **Tag is added**. When a contact does the goal's event while they are above it in the flow, they jump to the goal and skip the steps in between.

- **Someone who gets here without having done it**: **Carries on** or **Waits here until they do it**.
- **Let others join here**: someone who does it without being in the automation joins at this goal and gets the steps after it.

## Paths

**If / else** <span class="pro-tag">Pro</span> and **A/B split** <span class="pro-tag">Pro</span> are on the **Conditions** tab. See [Split contacts into paths](/automations/builder/#split-contacts-into-paths).

## Stop early

Open **Settings** in the builder header. Under **Stop early**:

- **When they do something**: pick an event, such as **Unsubscribes**. The moment it happens, their run ends.
- **When they match rules** <span class="pro-tag">Pro</span>: rules checked before every step.

![Automation settings: If someone triggers it again set to Skip them, and Stop early with When they do something and When they match rules](/images/automations/builder-settings.png)

Contacts taken out this way count as **Left**.

:::tip[Unsubscribing does not end the run]
A marketing email to a contact who is not subscribed (unsubscribed, bounced or not yet confirmed) is skipped, but the other steps still run. Add **Unsubscribes** under **Stop early** if they should leave altogether.
:::

## Good to know

- Without Pro, a Pro step shows a **Pro** badge in **Add a step** and cannot run.
- A step that cannot apply, such as adding a list someone left, is skipped. It does not fail: their history marks it **Passed without doing it**, the step's report counts it as skipped, and the [system log](/settings/tools/#use-the-system-log) keeps the reason while recording is on.
- A step that fails three times in a row stops the run as **Failed**. Find these on [Activity](/automations/activity/).
- Automations cannot send a contact round in a loop.
