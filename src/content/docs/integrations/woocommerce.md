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
- **Billing addresses** a customer saves in their account fill the address fields their contact has empty. An
  address already on the contact is never replaced, and a contact linked to another WordPress account is left alone.
- **The Product block** puts one product in an email, with its picture, price and a button.
- **Import** has a **WooCommerce** source for customers who paid. See [Import](/contacts/import/).

## Set it up with Pro

1. Open **Settings → Integrations** and click **Manage** on **WooCommerce**.
2. Under **Customers**, choose **Default lists**, **Default tags** and **Status for new contacts**: **Subscribed**,
   **Transactional: order emails only** (the default), **Pending: sent a double opt-in email** or **Unsubscribed**.
3. Turn on **Include guest checkouts** to bring in customers without an account, matched by billing email.
4. Under **Checkout**, choose whether to ask for consent (below).
5. Click **Save changes** in the bar at the bottom of the screen.
6. If the page says past customers are not imported yet, click **Import now**.

![The WooCommerce Manage page: the Active badge, the Pause syncing button pointed out, and the Customers settings with Default lists, Default tags, Status for new contacts and Include guest checkouts](/images/integrations/woocommerce-customers.png)

From then on, a customer becomes a contact the first time an order of theirs is paid. Default lists and tags are
added to every customer, contacts already in the CRM included. Those contacts keep their status.

Further down the page:

![The lower part of the WooCommerce Manage page, numbered: 1 Checkout, 2 Customer stages with At risk after, Lapsed after and Top customers, 3 Add-ons that use it with the Abandoned carts switch](/images/integrations/woocommerce-checkout.png)

1. **Checkout**: the consent box and pre-filling, below.
2. **Customer stages**: **At risk after** and **Lapsed after** (days without an order) and **Top customers** (the
   share who spent most) decide where the [WooCommerce report](/reports/store/#woocommerce) puts each customer.
3. **Add-ons that use it**: turn [Abandoned carts](/add-ons/abandoned-carts/) on or off from here.

## Ask for consent at checkout

| Setting | What it does |
|---|---|
| **Ask for consent at checkout** | Adds a box to the classic and block checkout, labelled "Email me news and offers". A customer who ticks it is subscribed, or, with double opt-in on in [Settings → Opt-in](/settings/opt-in/), asked to confirm by email first. The box starts unticked, and customers already subscribed do not see it. |
| **Fill in checkout for people who came from an email** | Fills in name and email for a visitor who is not signed in and clicked a link in one of your emails. Anyone the email was forwarded to would see them too. |

:::caution[A purchase is not consent]
A customer who leaves the box unticked is not subscribed. In much of the world the box must start unticked.
:::

Ticking the box only ever moves a contact up from **Transactional** or no status. Someone who unsubscribed, bounced or
complained stays that way, gets no confirmation email and is not added to the checkout's lists or tags. A name
already on the contact is kept.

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
`{{order.total}}`, `{{order.items}}`, `{{order.items_html}}`, `{{order.reviews_html}}`, `{{coupon.code}}`,
`{{coupon.amount}}`, `{{coupon.expires}}` and the link `##order_url##`. The **Products** block shows the newest, best-selling, on-sale or category products.

## Good to know

- Each product has a **Marker CRM** tab with **Add tags** and **Remove tags** for when it is bought, refunded, or
  its subscription fails, is cancelled or expires. The tab shows only to people with the **Edit** permission for
  **Tags, lists & segments**, so a shop manager without it cannot see or change these rules.
- Revenue from people who clicked an email is credited to that email, on campaign and automation reports and the
  dashboard.
- See the [WooCommerce report](/reports/store/#woocommerce) for revenue and customer stages.
- **Pause syncing** stops new orders coming in. What was synced stays.
- A failure in Marker CRM never stops a checkout. It is written to the integration's log.
