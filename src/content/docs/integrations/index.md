---
title: Integrations
description: Connect Marker CRM to your store, forms, courses and memberships, and see where each connection stands.
sidebar:
  order: 1
---

An integration connects Marker CRM to another plugin on your site. While it runs, the people in that plugin become
contacts, and you get automation triggers, segment rules and merge tags built on what they do there. Open
**Settings → Integrations**.

![The Integrations screen: WooCommerce under E-commerce, marked Active, with its Manage button](/images/placeholder.svg)

## What an integration adds

- **Contacts.** Buyers, form submitters, students or members become contacts, with the lists, tags and status you
  choose. Contacts already in the CRM are matched by email, never duplicated.
- **Triggers and steps.** Automations that start on an order, a form or a course, and steps that act in the other
  plugin.
- **Segment rules.** Filters such as **Total spent** or **Enrolled in**.
- **Merge tags.** Values such as `{{order.total}}` or `{{course.title}}` in your emails.

An integration's **Manage** page lists all of this under **What it adds**.

## Turn an integration on

1. Install and activate the other plugin in WordPress.
2. Open **Settings → Integrations**. Search by name, or choose a **Category**.
3. Most integrations start on their own as soon as the plugin is active. Click **Manage** to choose their settings.
4. To bring in people from before, click **Import now** on the **Manage** page.

## What each row says

| Status | What it means |
|---|---|
| **Active** | The integration is running. |
| **Not installed** | The plugin is not on this site. Install it and the integration starts on its own. |
| **Not active** | The plugin is installed but switched off. Activate it under **Plugins**. |
| **In Pro** | It needs Marker CRM Pro. Click **Upgrade**. |
| **Not connected** | It needs its keys first. Click **Connect**. |
| **Off** | It has a switch on its row, and the switch is off. |
| **Paused** | You clicked **Pause syncing**. Nothing new comes in until you click **Resume syncing**. |
| **Needs attention** | It failed ten times in a row. Click **Fix** to see why. |

## Available integrations

| Integration | Category | What it does |
|---|---|---|
| [WooCommerce](/integrations/woocommerce/) | E-commerce | Purchase history free; customers, triggers and reports <span class="pro-tag">Pro</span> |
| [Easy Digital Downloads](/integrations/edd/) <span class="pro-tag">Pro</span> | E-commerce | Customers, orders, download tags and triggers |
| [FluentCart](/integrations/fluentcart/) <span class="pro-tag">Pro</span> | E-commerce | Customers, orders, checkout consent and triggers |
| [SureCart](/integrations/surecart/) <span class="pro-tag">Pro</span> | E-commerce | Customers, orders and purchase triggers |
| [Voxel](/integrations/voxel/) <span class="pro-tag">Pro</span> | E-commerce | An order trigger |
| [Form plugins](/integrations/forms/) <span class="pro-tag">Pro</span> | Forms | Contact Form 7, WPForms, Ninja Forms, Fluent Forms, Kadence Blocks |
| [LMS and membership](/integrations/lms-membership/) <span class="pro-tag">Pro</span> | LMS, Membership | LearnDash, LearnPress, LifterLMS, MasterStudy LMS, Tutor LMS, FluentCommunity, MemberPress, Paid Memberships Pro, Restrict Content Pro, SureMembers |
| [Incoming webhooks](/integrations/webhooks/) | — | Any other tool sends contacts to a private URL |

SMS and WhatsApp providers also show here, under **SMS and messaging**, with Marker CRM Pro.

:::tip[Your site keeps working]
A failure in an integration never stops the other plugin. A checkout goes through even if Marker CRM cannot record
it. The failure goes to the integration's log instead.
:::

## Good to know

- **Pause syncing** stops syncing and the automations the integration starts. Everything synced so far stays, and
  can still be read.
- **Elsewhere in Settings**, on a **Manage** page, links to other Settings pages the integration adds options to.
- **Add-ons that use it** lists the [add-ons](/add-ons/) that run on the integration, such as Abandoned carts.
- Moving from another tool, such as Mailchimp or FluentCRM? Use [Import](/contacts/import/) instead.

## If something goes wrong

- **Needs attention**: click **Fix**, read the error, correct it in the other plugin, and try again.
- **The integrations could not be read**: click **Try again**. If it keeps failing, check that you are still
  signed in.
