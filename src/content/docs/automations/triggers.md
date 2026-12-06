---
title: Triggers
description: Every event that can start an automation, grouped by where it comes from, which ones need Pro, and how to narrow who gets in.
sidebar:
  order: 2
---

The trigger is the event that puts a contact into an automation. Each automation has one, at the top of the canvas. When it fires for a contact and the automation is **Active**, they start at the first step.

## Choose or change the trigger

You choose the trigger when you click **Start from scratch**. The picker groups triggers by where they come from: **CRM**, **WordPress**, and each active plugin, with a count beside each. **All** lists everything, and **Search triggers…** finds one by name.

![The What starts this automation? picker, with All, CRM, WordPress, form plugins and WooCommerce on the left rail and the Contacts triggers listed](/images/automations/trigger-picker.png)

To change it later, click the trigger card on the canvas, then **Change**. Its settings open in the panel; fields marked with a red star must be filled in before the automation can go live.

![The settings of the A date on the contact trigger, with Change and Add rules pointed out](/images/automations/trigger-settings.png)

## Contact

| Trigger | Starts when |
|---|---|
| **Added to a list** | A contact joins one of the chosen lists. |
| **Contact is created** | A new contact is added, however they arrive. |
| **Confirms their subscription** | A contact confirms their email subscription. |
| **Tag is added** <span class="pro-tag">Pro</span> | One of the chosen tags is added. **When** chooses **Any of them is added** or **They have all of them**. Without Pro it works as a goal only. |
| **Tag is removed** <span class="pro-tag">Pro</span> | One of the chosen tags is taken off. Without Pro it works as a goal only. |
| **Removed from a list** <span class="pro-tag">Pro</span> | A contact leaves one of the chosen lists. Without Pro it works as a goal only. |
| **Unsubscribes** <span class="pro-tag">Pro</span> | A contact stops getting email: they unsubscribe, an email bounces or they report spam. |
| **A date on the contact** <span class="pro-tag">Pro</span> | Each year on a date the contact carries, such as their birthday, or a number of days before or after it, at the time in **At**. |
| **Clicks an action link** <span class="pro-tag">Pro</span> | A contact clicks one of the chosen [action links](/settings/action-links/). |
| **Joins a company** / **Leaves a company** <span class="pro-tag">Pro</span> | A contact is added to or removed from a company. Shown while Companies is on. |
| **Task is created** / **Task is completed** | A task about a contact is added, or marked done. Shown while Tasks is on. |
| **Message received** <span class="pro-tag">Pro</span> | A contact texts you on SMS or WhatsApp. |

## Email and automations

| Trigger | Starts when |
|---|---|
| **Opens an email** <span class="pro-tag">Pro</span> | A contact opens any email, or one of **Any of these emails**. Needs open tracking on. |
| **Clicks a link in an email** <span class="pro-tag">Pro</span> | A contact clicks a link in an email, or only links in **Only links containing**. Needs click tracking on. |
| **Finishes an automation** <span class="pro-tag">Pro</span> | A contact reaches the end of one of the chosen automations. |
| **Finishes a sequence** <span class="pro-tag">Pro</span> | A contact has been sent every email in one of the chosen [sequences](/emails/sequences/). |

Leave **Ignore automated opens** and **Ignore automated clicks** on, so mail scanners do not start the automation.

## WordPress

| Trigger | Starts when |
|---|---|
| **New user signs up** | Someone registers a WordPress account. **New contacts join as** sets their email status. |
| **User logs in** <span class="pro-tag">Pro</span> | A WordPress user signs in: **Every login**, **Their first login**, or **After being away** a number of days. **Only these roles** narrows it. |

## Deals

<span class="pro-tag">Pro</span> Shown while Deals is on: **Deal is created**, **Deal changes stage**, **Deal is won**, **Deal is lost**, **Deal is reopened**, **Deal starts rotting**, **Deal changes owner**, **Close date is near** and **Close date has passed**.

A deal trigger runs for the deal's primary contact. A deal with no contact is skipped, and a note on the deal's activity says so.

## Forms, stores, memberships and courses

<span class="pro-tag">Pro</span> Each plugin's triggers show on the rail while that plugin is active.

| Plugin | Triggers |
|---|---|
| Contact Form 7, WPForms, Ninja Forms, Fluent Forms, Kadence Blocks | **Submits a form** (any connected form, or **Any of these forms**) |
| WooCommerce | **New order (paid)**, **Order completed**, **Order status changed**, **Order refunded**, **Product reviewed**, **No order in a while**, **Lifetime value reached**. With WooCommerce Subscriptions: **Subscription started**, **Subscription renewal paid**, **Subscription renewal failed**, **Subscription cancelled**, **Subscription expired** |
| FluentCart | **New order (paid)**, **Order refunded**, **Order cancelled**, **Order shipped**, **Order delivered**, **No order in a while**, **Lifetime value reached**, **Subscription started**, **Subscription renewal paid**, **Subscription cancelled**, **Subscription expired** |
| Easy Digital Downloads | **New order (paid)**, **Order refunded**, **Subscription renewal paid** and **Subscription expired** (EDD Recurring Payments), **License expired** (EDD Software Licensing) |
| SureCart | **New order (paid)**, **Purchase revoked** |
| Voxel | **Order placed** |
| Any store the [Abandoned carts](/add-ons/abandoned-carts/) add-on keeps carts for | **Abandons a cart** |
| MemberPress, Paid Memberships Pro, Restrict Content Pro, SureMembers | **Joins a membership level**, **Membership renewal paid**, **Membership cancelled**, **Membership expired**, **Membership payment failed**, **Membership expiring soon** (where the plugin has them) |
| LearnDash, LearnPress, LifterLMS, MasterStudy, Tutor LMS, FluentCommunity | **Enrols in a course**, **Leaves a course**, **Completes a lesson**, **Completes a course**, **Reaches part of a course**, **Has stopped making progress** (where the plugin has them) |

A trigger a plugin cannot fire on your site, such as the subscription triggers without WooCommerce Subscriptions, shows greyed out.

:::caution[A purchase or sign-up is not consent]
**New user signs up** and store triggers do not subscribe anyone to marketing. A **Marketing** email skips contacts who never subscribed. Use an **Account** email for receipts and account messages.
:::

## Only if

<span class="pro-tag">Pro</span> Below the trigger's settings, click **Add rules** to narrow who gets in. Rules work like [segment](/contacts/segments/) rules and are checked the moment the trigger fires. Everyone else is passed over and not counted.

## Good to know

- Re-entry decides what happens when a trigger fires twice for one contact. See [If someone triggers it again](/automations/#if-someone-triggers-it-again).
- **A date on the contact** is checked once a day. A contact without that date is skipped.
- Most contact and email triggers also work as a goal, a **Wait for an event**, or a **Stop early** event. See [Steps](/automations/steps/).
- You can change the trigger of a live automation. The change waits in the draft until you publish it.
