---
title: SureCart
description: Bring SureCart buyers into the CRM and start automations when they buy or lose access.
sidebar:
  order: 5
---

:::note[Marker CRM Pro]
The SureCart integration comes with Marker CRM Pro. Without Pro, its row shows **In Pro**.
:::

The SureCart integration turns everyone who pays into a contact and starts automations when they buy, or when
SureCart takes a purchase back. It starts on its own while SureCart is active.

## Set it up

1. Open **Settings → Integrations** and click **Manage** on **SureCart**.
2. Under **Customers**, choose **Default lists** and **Default tags**. They are added to every buyer, contacts
   already in the CRM included.
3. Choose **Status for new contacts**: **Subscribed**, **Transactional: order emails only** (the default),
   **Pending: sent a double opt-in email** or **Unsubscribed**.
4. Click **Save changes** in the bar at the bottom of the screen.

![Settings → Integrations filtered to E-commerce, listing WooCommerce, Easy Digital Downloads, FluentCart, SureCart and Voxel with their status](/images/integrations/integrations-ecommerce.png)

:::caution[A purchase is not consent]
Choose **Subscribed** only if buying from you means agreeing to marketing email. Contacts already in the CRM keep
their status and their name. A purchase only fills in what is missing.
:::

## What syncs

- **New buyers** become contacts when an order is paid, with their name, email and phone. The phone number is kept
  with no consent to text.
- **The contact's Purchases tab** lists their SureCart orders, read from SureCart when you open it: number, date,
  status and total, with a link to the order for people who can edit SureCart orders.

SureCart does not add lifetime value, segment rules or store merge tags.

## Triggers

| Trigger | When it runs |
|---|---|
| **New order (paid)** | When someone pays for an order, once per order however many products it has. |
| **Purchase revoked** | When SureCart revokes a purchase, after a refund or when a subscription ends. Only for someone already in the CRM. |

Narrow either one with **With any of these products**. Leave it empty for any product.

**New order (paid)** also has **Who**: **Anyone**, or **Only people new to the CRM**, for a welcome meant only for
first-time customers.

## Good to know

- Whether someone can go through the automation again is the automation's **Re-entry** setting.
- Emails in the automation go only to contacts whose status allows them.
- **Pause syncing** on the **Manage** page stops new orders coming in. Contacts already created stay.
- A failure in Marker CRM never stops a SureCart checkout. It is written to the integration's log.
