---
title: FluentCart
description: Bring FluentCart customers into the CRM with their orders and subscriptions, ask for consent at checkout, and start automations.
sidebar:
  order: 4
---

:::note[Marker CRM Pro]
The FluentCart integration comes with Marker CRM Pro. Without Pro, its row shows **In Pro**.
:::

The FluentCart integration turns everyone who pays into a contact, keeps what they have spent, and starts
automations on their orders and subscriptions. It starts on its own while FluentCart is active.

## Set it up

1. Open **Settings → Integrations** and click **Manage** on **FluentCart**.
2. Under **Customers**, choose **Default lists**, **Default tags** and **Status for new contacts**: **Subscribed**,
   **Transactional: order emails only** (the default), **Pending: sent a double opt-in email** or **Unsubscribed**.
3. Under **Checkout**, choose whether to ask for consent (below).
4. Under **Customer stages**, set **At risk after**, **Lapsed after** and **Top customers** for the
   [FluentCart report](/reports/store/#fluentcart).
5. Click **Save changes** in the bar at the bottom of the screen.
6. If the page says past customers are not imported yet, click **Import now**. Their past orders start no
   automations.

Contacts already in the CRM keep their status and their name.

![Settings → Integrations filtered to E-commerce, listing WooCommerce, Easy Digital Downloads, FluentCart, SureCart and Voxel with their status](/images/integrations/integrations-ecommerce.png)

## Ask for consent at checkout

Turn on **Ask for consent at checkout** to add a box labelled "Email me news and offers" to the checkout. It starts
unticked, and customers already subscribed do not see it. A customer who ticks the box is subscribed when the order
is placed, or asked to confirm first when double opt-in is on. With the setting off, the box is ignored even if it
is still on the checkout. Ticking it never brings back someone who unsubscribed, bounced or complained. **Fill in checkout for people who came from an
email** fills in name and email for a visitor who clicked one of your emails. See
[WooCommerce](/integrations/woocommerce/#ask-for-consent-at-checkout) for how both behave.

## Lists and tags per product

FluentCart edits products in its own screens, so lists and tags per product are set there.

1. Open **FluentCart → Integrations → Add Integration → Marker CRM**, for every order or for one product.
2. Choose **Add to lists**, **Add tags**, **Remove from lists** and **Remove tags**, and the **Event Trigger**.
3. Tick **Take the added lists and tags off again on a refund or when a subscription's access ends** to undo them.
4. Save the feed.

Saving a feed needs the **Edit** permission for **Contacts** and for **Tags, lists & segments** in Marker CRM.
Without them, the feed lists no lists or tags, and FluentCart shows **Saving a Marker CRM feed needs permission to
edit contacts and segments in Marker CRM.** Feeds saved earlier keep running.

:::caution[A purchase is not consent]
**Subscribe the buyer to marketing emails** in the feed is off to begin with. Tick it only where buying is how
people sign up, such as a free download. It works like the checkout box: it never brings back someone who
unsubscribed, and with double opt-in on, the buyer is asked to confirm first.
:::

## What syncs

- **Orders, lifetime value, and first and last order**, net of refunds and with renewals counted.
- **The contact's Purchases tab** with their orders and FluentCart subscriptions. **Re-sync** works them out again.

## Triggers and steps

Triggers: **New order (paid)**, **Order refunded**, **Order cancelled**, **Order shipped**, **Order delivered**,
**No order in a while**, **Lifetime value reached**, **Subscription started**, **Subscription renewal paid**,
**Subscription cancelled**, **Subscription expired**, and **Abandons a cart** while
[Abandoned carts](/add-ons/abandoned-carts/) is on for FluentCart. **New order (paid)** can be narrowed by **Who**,
**Which orders**, products, categories and **Order total at least**.

Steps: **Create a coupon**, a FluentCart coupon for each contact, and **Add order note**.

## Segment rules and merge tags

Segment rules, under **FluentCart**: **Is a customer**, **Number of orders**, **Total spent**, **Average order
value**, **First order date**, **Last order date**, **Bought products**, **Bought from categories** and **Used
coupons**. Ready segments: **FluentCart customers** and **FluentCart repeat customers**.

Merge tags, under **Store**: `{{customer.total_spent}}`, `{{customer.order_count}}`,
`{{customer.last_order_date}}`, `{{order.number}}`, `{{order.date}}`, `{{order.total}}`, `{{order.items}}`, and
`{{coupon.code}}` after a **Create a coupon** step.

## Good to know

- An order event brings its buyer in as a contact when they are not one yet, with the status, lists and tags above.
- Revenue from people who clicked an email is credited to that email on campaign and automation reports.
- See the [FluentCart report](/reports/store/#fluentcart) for revenue and customer stages.
- **Pause syncing** on the **Manage** page stops new orders coming in. What was synced stays.
- **Add-ons that use it**, on the **Manage** page, turns [Abandoned carts](/add-ons/abandoned-carts/) on or off for FluentCart.
