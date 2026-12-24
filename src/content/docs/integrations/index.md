---
title: Integrations
description: Connect Marker CRM to your store, forms, courses and memberships, and see where each connection stands.
sidebar:
  order: 1
---

An integration connects Marker CRM to another plugin on your site. While it runs, the people in that plugin become
contacts, and you get automation triggers, segment rules and merge tags built on what they do there. Open
**Settings → Integrations**.

![Settings → Integrations, with Integrations selected in the settings menu, numbered markers on the search box and the category menu, and a Manage button pointed out](/images/integrations/integrations-list.png)

1. **Search integrations…** finds one by name or description.
2. The category menu, **All categories** to begin with, shows one kind at a time, such as **E-commerce**, **Forms**,
   **LMS** or **Membership**. The number beside each says how many it holds.

Integrations that need attention come first, then those running on this site, then those you could use, and last
the plugins this site does not have.

## What an integration adds

- **Contacts.** Buyers, form submitters, students or members become contacts, with the lists, tags and status you
  choose. Contacts already in the CRM are matched by email, never duplicated.
- **Triggers and steps.** Automations that start on an order, a form or a course, and steps that act in the other
  plugin.
- **Segment rules.** Filters such as **Total spent** or **Enrolled in**.
- **Merge tags.** Values such as `{{order.total}}` or `{{course.title}}` in your emails.

Each integration's own page, linked below, lists what it adds.

## Turn an integration on

1. Install and activate the other plugin in WordPress.
2. Open **Settings → Integrations**. Search by name, or choose a category.
3. Most integrations start on their own as soon as the plugin is active. Click **Manage** to choose their settings,
   then **Save changes** in the bar at the bottom of the screen.
4. When there are people from before, the **Manage** page says how many are not imported yet. Click **Import now**
   to bring them in.

An integration with nothing to set, such as Voxel, has no **Manage** button.

![The Integrations list filtered to E-commerce: WooCommerce Active with its Manage button, and Easy Digital Downloads, FluentCart, SureCart and Voxel Not active](/images/integrations/integrations-ecommerce.png)

## What each row says

| Status | What it means |
|---|---|
| **Active** | The integration is running. |
| **Not installed** | The plugin is not on this site. Install it and the integration starts on its own. |
| **Not active** | The plugin is installed but switched off. Activate it under **Plugins**. |
| **In Pro** | It needs Marker CRM Pro. |
| **Paused** | You clicked **Pause syncing**. Nothing new comes in until you click **Resume syncing**. |
| **Needs attention** | It failed ten times in a row. Click **Fix** to see why, then **Try again**. |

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
| [WhatsApp (Meta)](/integrations/whatsapp/) <span class="pro-tag">Pro</span> | Messaging | Send WhatsApp messages and templates, and get replies in the inbox |

:::tip[Your site keeps working]
A failure in an integration never stops the other plugin. A checkout goes through even if Marker CRM cannot record
it. The failure goes to the integration's log instead.
:::

## Good to know

- **Pause syncing** stops syncing and the automations the integration starts. Everything synced so far stays, and
  can still be read.
- **Elsewhere in Settings**, on a **Manage** page, links to other Settings pages the integration adds options to.
- **Add-ons that use it**, on a **Manage** page, lists the [add-ons](/add-ons/) that run on the integration, such as
  Abandoned carts, each with its own switch. The same add-ons show as chips under the integration's row.
- Moving from another tool, such as Mailchimp or FluentCRM? Use [Import](/contacts/import/) instead.

## If something goes wrong

- **Needs attention**: click **Fix**, read the error, correct it in the other plugin, and try again.
- **The integrations could not be read**: click **Try again**. If it keeps failing, check that you are still
  signed in.
