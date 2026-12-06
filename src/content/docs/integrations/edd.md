---
title: Easy Digital Downloads
description: Bring Easy Digital Downloads customers into the CRM with their orders, tags per download and automation triggers.
sidebar:
  order: 3
---

:::note[Marker CRM Pro]
The Easy Digital Downloads integration comes with Marker CRM Pro. Without Pro, its row shows **In Pro**.
:::

The Easy Digital Downloads integration turns your buyers into contacts, keeps what each one has spent, and starts
automations on their orders, renewals and licenses. It starts on its own while Easy Digital Downloads is active.

## Set it up

1. Open **Settings → Integrations** and click **Manage** on **Easy Digital Downloads**.
2. Under **Customers**, choose **Default lists**, **Default tags** and **Status for new contacts**.
3. Under **Customer stages**, set **At risk after**, **Lapsed after** and **Top customers** for the
   [Easy Digital Downloads report](/reports/store/#easy-digital-downloads).
4. Click **Save changes** in the bar at the bottom of the screen.
5. If the page says past customers are not imported yet, click **Import now**. It runs in the background and starts
   no automations for their past orders.

![Settings → Integrations filtered to E-commerce, listing WooCommerce, Easy Digital Downloads, FluentCart, SureCart and Voxel with their status](/images/integrations/integrations-ecommerce.png)

From then on, everyone whose order is completed becomes a contact.

| Status for new contacts | What it means |
|---|---|
| **Subscribed** | They get your marketing emails. |
| **Transactional: order emails only** | They get only emails about their orders. This is the default. |
| **Pending: sent a double opt-in email** | They are asked to confirm first. |
| **Unsubscribed** | They get no marketing emails. |

:::caution[A purchase is not consent]
Choose **Subscribed** only if buying from you means agreeing to marketing email. Otherwise use **Transactional** or
**Pending**. Contacts already in the CRM keep their status either way.
:::

## What syncs

- **Orders, lifetime value, and first and last order**, net of refunds and with renewals counted.
- **The contact's Purchases tab**: number, date, status and total of each order, with a link to the order for
  people who can edit payments in Easy Digital Downloads.
- **Name** from the Easy Digital Downloads customer.

## Tag buyers of a download

1. In WordPress, open **Downloads** and edit a download.
2. In the **Marker CRM** box, choose **Add tags** and **Remove tags** under **When it is bought**.
3. Do the same under **When the order is refunded in full**.
4. Update the download.

A partial refund changes no tags. The **Marker CRM** box shows only to people with the **Edit** permission for
**Tags, lists & segments**.

## Triggers

- **New order (paid)** runs when an order is completed. **Who** can limit it to people new to the CRM, and **Which
  orders** to a first or a repeat order.
- **Order refunded** runs on a full or partial refund.
- **Subscription renewal paid** and **Subscription expired**, with EDD Recurring Payments.
- **License expired**, with EDD Software Licensing.

Narrow each with **With any of these products**. **New order (paid)** and **Subscription renewal paid** also take
**Or a product in these categories**.

## Segment rules and merge tags

Segment rules, under **Easy Digital Downloads**: **Is a customer**, **Number of orders**, **Total spent**,
**Average order value**, **First order date**, **Last order date**, **Bought products** and **Bought from
categories**.

Merge tags, under **Store**: `{{customer.total_spent}}`, `{{customer.order_count}}`,
`{{customer.last_order_date}}`, `{{order.number}}`, `{{order.date}}`, `{{order.total}}` and `{{order.items}}`.

## Good to know

- Refund, renewal, expiry and license triggers run only for someone already in the CRM.
- The renewal and license triggers appear only while their Easy Digital Downloads add-on is active.
- See the [Easy Digital Downloads report](/reports/store/#easy-digital-downloads) for revenue and customer stages.
- **Pause syncing** on the **Manage** page stops new orders coming in. What was synced stays.

## If something goes wrong

- **The row says Not active and there is no Manage button**: activate Easy Digital Downloads under **Plugins**. Until then its
  **Manage** page says so, and the integration starts on its own once the plugin is on.

![The Easy Digital Downloads Manage page while the plugin is switched off: Not active, and "Install and activate it, and this integration starts on its own."](/images/integrations/edd-not-active.png)
