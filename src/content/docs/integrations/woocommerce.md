---
title: WooCommerce
description: What Marker CRM does with your WooCommerce store, free and with Pro.
sidebar:
  order: 2
---

The WooCommerce integration brings your customers and their orders into the CRM, so you can segment them, email
them and start automations on what they buy. Some of it is free; syncing, automations and reports need Marker CRM
Pro. It starts on its own while WooCommerce is active.

## What works without Pro

- **Purchase history.** A contact's **Purchases** tab lists their WooCommerce orders, guest orders with the same
  email included, beside a summary of what they have spent. Orders also show on the contact's timeline.
- **New accounts become contacts** when **Create a contact when somebody registers** is on under
  [General settings](/settings/general/).
- **Billing addresses** a customer saves in their account are copied to their contact.
- **The Product block** puts one product in an email, with its picture, price and a button.
- **Import** has a **WooCommerce** source for customers who paid. See [Import](/contacts/import/).

## Set it up with Pro

1. Open **Settings → Integrations** and click **Manage** on **WooCommerce**.
2. Under **Customers**, choose **Default lists**, **Default tags** and **Status for new contacts**.
3. Tick **Include guest checkouts** to bring in customers without an account, matched by billing email.
4. Under **Checkout**, set up the consent box (below).
5. Click **Save changes**.
6. Click **Import now** to bring in past customers.

From then on, a customer becomes a contact the first time an order of theirs is paid. Contacts already in the CRM
keep their status.

![The WooCommerce Manage page: Customers, Checkout and Customer stages settings](/images/placeholder.svg)

## Ask for consent at checkout

| Setting | What it does |
|---|---|
| **Ask for consent at checkout** | Adds a box to the classic and block checkout. |
| **Label** | The box's words, such as "Email me news and offers". |
| **Ticked to begin with** | Leave it off. |
| **Leave it out for customers already subscribed** | Hides the box from people who already agreed. |
| **Add them to these lists** / **Add these tags** | Applied when they tick the box. |
| **Fill in checkout for people who came from an email** | Fills in name and email for a visitor who clicked one of your emails. |

:::caution[A purchase is not consent]
A customer who ticks the box is subscribed, or asked to confirm first when double opt-in is on. One who leaves it
unticked is not subscribed. In much of the world the box must start unticked.
:::

## Triggers and steps

Triggers <span class="pro-tag">Pro</span>: **New order (paid)**, **Order completed**, **Order status changed**,
**Order refunded**, **No order in a while**, **Lifetime value reached**, **Product reviewed**, and the
**Abandons a cart** trigger of [Abandoned carts](/add-ons/abandoned-carts/). With WooCommerce Subscriptions:
**Subscription started**, **Subscription renewal paid**, **Subscription renewal failed**, **Subscription
cancelled** and **Subscription expired**.

Steps <span class="pro-tag">Pro</span>: **Create a coupon** (a code for each contact), **Change order status** and
**Add order note**.

## Segment rules and merge tags

Segment rules <span class="pro-tag">Pro</span>, under **WooCommerce**: **Is a customer**, **Number of orders**,
**Total spent**, **Average order value**, **First order date**, **Last order date**, **Bought products**, **Bought
from categories**, **Bought products tagged**, **Used coupons**, and **Has an active subscription to**. Ready
segments: **WooCommerce customers**, **Repeat customers** and **Active subscribers**.

Merge tags <span class="pro-tag">Pro</span>, under **Store**: `{{customer.total_spent}}`,
`{{customer.order_count}}`, `{{customer.last_order_date}}`, `{{order.number}}`, `{{order.date}}`,
`{{order.total}}`, `{{order.items}}`, `{{order.items_html}}`, `{{order.reviews_html}}`, `{{coupon.code}}` and
the link `##order_url##`. The **Products** block shows the newest, best-selling, on-sale or category products.

## Good to know

- Each product has a **Marker CRM** tab with **Add tags** and **Remove tags** for when it is bought, refunded, or
  its subscription fails, is cancelled or expires.
- Revenue from people who clicked an email is credited to that email, on campaign and automation reports and the
  dashboard.
- See the [WooCommerce report](/reports/store/#woocommerce) for revenue and customer stages. **At risk after**,
  **Lapsed after** and **Top customers** on the **Manage** page set those stages.
- **Pause syncing** stops new orders coming in. What was synced stays.
- A failure in Marker CRM never stops a checkout. It is written to the integration's log.
