---
title: Triggers
description: Every event that can start an automation, grouped by where it comes from, and how to narrow who gets in.
sidebar:
  order: 3
---

The trigger is the event that puts a contact into an automation. Each automation has one, at the top of the canvas. When it fires for a contact and the automation is **Active**, they start at the first step.

To change it, click the trigger card, then **Change**. The automation cannot go live until the trigger's required settings are filled in.

![The trigger picker, with CRM, WordPress and store integrations on the left rail and a search box at the top](/images/placeholder.svg)

## Contact

| Trigger | Starts when |
|---|---|
| **Added to a list** | A contact joins one of the chosen lists. |
| **Contact is created** | A new contact is added, however they arrive. |
| **Confirms their subscription** | A contact confirms their email subscription. |
| **Tag is added** <span class="pro-tag">Pro</span> | One of the chosen tags is added. Without Pro it works as a goal only. |
| **Tag is removed** <span class="pro-tag">Pro</span> | One of the chosen tags is taken off. Without Pro it works as a goal only. |
| **Removed from a list** <span class="pro-tag">Pro</span> | A contact leaves one of the chosen lists. Without Pro it works as a goal only. |
| **Unsubscribes** <span class="pro-tag">Pro</span> | A contact unsubscribes, and optionally when an email bounces or they report spam. |
| **A date on the contact** <span class="pro-tag">Pro</span> | Each year on a date the contact carries, such as their birthday, or days before or after it. |
| **Clicks an action link** <span class="pro-tag">Pro</span> | A contact clicks one of the chosen [action links](/settings/action-links/). |
| **Joins a company** / **Leaves a company** <span class="pro-tag">Pro</span> | A contact is added to or removed from a company. Shown while Companies is on. |
| **Task is created** / **Task is completed** | A task about a contact is added, or marked done. Shown while Tasks is on. |
| **Message received** <span class="pro-tag">Pro</span> | A contact texts you on SMS or WhatsApp. |

## Email and automations

| Trigger | Starts when |
|---|---|
| **Opens an email** <span class="pro-tag">Pro</span> | A contact opens any email, or one you choose. Needs **Track opens** on. |
| **Clicks a link in an email** <span class="pro-tag">Pro</span> | A contact clicks a link in an email. Needs **Track clicks** on. |
| **Finishes an automation** <span class="pro-tag">Pro</span> | A contact reaches the end of one of the chosen automations. |
| **Finishes a sequence** <span class="pro-tag">Pro</span> | A contact has been sent every email in one of the chosen [sequences](/emails/sequences/). |

Leave **Ignore automated opens** and **Ignore automated clicks** on, so mail scanners do not start the automation.

## WordPress

| Trigger | Starts when |
|---|---|
| **New user signs up** | Someone registers a WordPress account. **New contacts join as** sets their email status. |
| **User logs in** <span class="pro-tag">Pro</span> | A WordPress user signs in: every login, their first, or after a number of days away. |

## Deals

<span class="pro-tag">Pro</span> Shown while Deals is on: **Deal is created**, **Deal changes stage**, **Deal is won**, **Deal is lost**, **Deal is reopened**, **Deal starts rotting**, **Deal changes owner**, **Close date is near** and **Close date has passed**.

A deal trigger runs for the deal's primary contact. A deal with no contact is skipped, and a note on the deal's activity says so.

## Forms, stores, memberships and courses

<span class="pro-tag">Pro</span> Each plugin's triggers show on the rail while that plugin is active.

| Plugin | Triggers |
|---|---|
| Contact Form 7, WPForms, Ninja Forms, Fluent Forms, Kadence Blocks | **Submits a form** |
| WooCommerce | **New order (paid)**, **Order completed**, **Order status changed**, **Order refunded**, **Product reviewed**, subscription triggers |
| FluentCart, Easy Digital Downloads, SureCart, Voxel | **New order (paid)** or **Order placed**, refunds, and subscription or license triggers where the plugin has them |
| Any store | **No order in a while**, **Lifetime value reached**, **Abandons a cart** |
| Membership plugins | **Joins a membership level**, **Membership renewal paid**, **Membership cancelled**, **Membership expired**, **Membership payment failed**, **Membership expiring soon** |
| Course plugins | **Enrols in a course**, **Leaves a course**, **Completes a lesson**, **Completes a course**, **Reaches part of a course**, **Has stopped making progress** |

:::caution[A purchase or sign-up is not consent]
**New user signs up** and store triggers do not subscribe anyone to marketing. A **Marketing** email skips contacts who never subscribed. Use an **Account** email for receipts and account messages.
:::

## Only if

<span class="pro-tag">Pro</span> Below the trigger's settings, click **Add rules** to narrow who gets in. Rules work like [segment](/contacts/segments/) rules and are checked the moment the trigger fires. Anyone who doesn't match is passed over and not counted.

## Good to know

- Re-entry decides what happens when a trigger fires twice for one contact. See [If someone triggers it again](/automations/#if-someone-triggers-it-again).
- **A date on the contact** is checked once a day. A contact without that date is skipped.
- Most triggers also work as a goal, a **Wait for an event**, or a **Stop early** event. See [Steps](/automations/steps/).
