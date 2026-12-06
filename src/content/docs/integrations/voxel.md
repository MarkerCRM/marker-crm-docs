---
title: Voxel
description: Start an automation when a contact places an order in Voxel.
sidebar:
  order: 8
---

:::note[Marker CRM Pro]
The Voxel integration comes with Marker CRM Pro. Without Pro, its row shows **In Pro**.
:::

The Voxel integration starts an automation when a customer places an order in Voxel. It turns on by itself while
Voxel is your theme. There is nothing to set up, so its row on **Settings → Integrations** has no **Manage** button.

![Settings → Integrations filtered to E-commerce, listing WooCommerce, Easy Digital Downloads, FluentCart, SureCart and Voxel with their status](/images/integrations/integrations-ecommerce.png)

## Start an automation on a Voxel order

1. Open **Automations** and create an automation.
2. Choose the **Order placed** trigger, under **Voxel**.
3. Under **With any of these product types**, choose product types, or leave it empty for any order.
4. Add the steps you want, such as an email, and turn the automation on.

## Who it runs for

**Order placed** runs only for a customer who is already a contact. They are matched by the email on their
WordPress account.

:::caution[Voxel orders add no one]
A Voxel order does not create a contact. To reach new customers, bring them in first, for example with
**Create a contact when somebody registers** under [General settings](/settings/general/).
:::

## Good to know

- Voxel adds no segment rules, merge tags or purchase history.
- Whether someone can go through the automation again is the automation's **Re-entry** setting.
- The row on **Settings → Integrations** shows **Not active** while Voxel is installed but not your active theme.
