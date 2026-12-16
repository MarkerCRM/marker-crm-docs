---
title: Abandoned carts
description: Remind shoppers who leave items in their WooCommerce or FluentCart cart, and see which carts you win back.
sidebar:
  order: 4
---

:::note[Marker CRM Pro]
Abandoned carts comes with Marker CRM Pro. Without Pro, its card on the Add-ons page shows the **Pro** tag and no switch.
:::

Abandoned carts follows shoppers who give their email at checkout and leave without buying. An automation reminds
them, and stops the moment they order. It works with **WooCommerce** and **FluentCart**.

## Turn it on

1. Connect WooCommerce or FluentCart under [Integrations](/integrations/).
2. Open **Add-ons** and turn on **Abandoned carts**.
3. Click the gear icon (**Configure**) on its card.
4. Check that **Keep abandoned carts for WooCommerce** (or FluentCart) is ticked on each store's card.
5. Click **Save changes** in the bar at the bottom of the screen.
6. Set up a reminder. Open **Reports → Abandoned carts**: while no automation reminds shoppers, it says **No reminder
   is set up for abandoned carts**. Click **Use the ready-made reminder** (with two stores, one button per store), or
   **Build your own** to start an automation with the store's **Abandons a cart** trigger. See
   [Triggers](/automations/triggers/).

![The notice No reminder is set up for abandoned carts, with Use the ready-made reminder and Build your own pointed out](/images/add-ons/carts-reminder.png)

If no store is keeping carts, the report says **No store is keeping carts** instead, with **Open settings**.

## How a cart is followed

1. **Kept.** A cart is kept once the shopper is known: they are signed in, or they type their email at checkout.
2. **Abandoned.** Left untouched for **A cart is abandoned after**, it counts as abandoned. The shopper becomes a
   contact if they were not one, and the **Abandons a cart** trigger runs.
3. **Recovered.** When they pay for an order, the automation stops, and the abandoned and lost lists and tags come
   off. The order counts in **Carts won back** on the dashboard.
4. **Lost.** Abandoned for **A cart is lost after** without an order, it can no longer be won back.

In a reminder email, the **Restore the cart** link (`##cart_restore_url##`) puts the cart back as they left it and
opens the checkout with their details filled in. `{{cart.items}}`, `{{cart.items_html}}` and `{{cart.total}}` show
what was in it.

## Read the report

**Reports → Abandoned carts** shows how much was left behind and how much came back, for the dates you choose at the
top right.

![The Abandoned carts report for a WooCommerce store: Recovered $1,285.00 from 15 carts, Waiting to be recovered, Lost, a 57.7% Recovery rate, the Carts left chart by day, the products Left behind most, and the list of carts with their shopper, items, total and status](/images/add-ons/carts-report.png)

- **Recovered**, **Waiting to be recovered** and **Lost**: what those carts were worth, and how many there were.
- **Recovery rate**: recovered carts out of recovered and lost ones. Carts still waiting do not count yet.
- **Still being filled**: carts whose shopper is still at the checkout.
- **Carts left**: each day's carts, coloured by what became of them.
- **Left behind most**: the products in the most carts, a hint at what to put in a reminder or an offer.

Below, every cart lists the shopper, what was in it, the reminder that ran for it, its total with the store's icon,
its status and when. A recovered cart links to its order. Search by name or email, or filter by **Status**: **In
progress**, **Abandoned**, **Recovered**, **Lost**, **Left out** or **Opted out**. To delete carts, tick them and
click **Delete selected**: they leave the report for good, and any reminder still running for them stops.

## Settings

![The top of the Abandoned carts settings: the add-on switch, the WooCommerce card with Keep abandoned carts for WooCommerce and A cart is recovered when its order is, then Timing](/images/add-ons/carts-settings.png)

On each store's card:

| Setting | What it does |
|---|---|
| **Keep abandoned carts for…** | Keeps that store's carts. Off, its **Abandons a cart** trigger cannot start. |
| **A cart is recovered when its order is** | The order statuses that win a cart back. Tick **On hold** if you take bank transfers, cheques or other offline payments. |

Shared by every store:

![The lower Abandoned carts settings: Privacy with Tell shoppers at checkout and its Message, Leave out with Signed-in users with these roles, and Contacts with Status for new contacts and the lists and tags for abandoned and lost carts](/images/add-ons/carts-contacts.png)

| Setting | What it does |
|---|---|
| **A cart is abandoned after** | Minutes a cart can sit untouched. 30 to begin with. |
| **A cart is lost after** | Days an abandoned cart can still be won back. 10 to begin with. |
| **Cool-off after an order** | Someone who ordered this recently is not reminded. 0 reminds everyone. |
| **Tell shoppers at checkout, with a way to opt out** | A line under the checkout's email field, with a **No thanks** link. |
| **Message** | The line's words. `{{opt_out label="No thanks"}}` places the opt-out link. |
| **Signed-in users with these roles** | Their carts are never kept, such as your staff testing the store. |
| **Status for new contacts** | **Transactional: cart reminders only** or **Subscribed**. |
| **Add to these lists / Tag them when a cart is abandoned** and **… is lost** | Taken off again when they order. |

:::caution[Leaving a cart is not consent]
Keep **Status for new contacts** on **Transactional** unless shoppers agreed to marketing. Cart reminders still
reach transactional contacts.
:::

## Good to know

- A cart starts one automation. When several fit, the one with the highest **Priority** in its trigger runs. **Cart
  total at least** limits a trigger to larger carts.
- A shopper who opts out has that cart dropped, and no other cart is kept on that browser.
- Someone who comes back with a fresh cart still wins the old cart back when they pay with the same email.
- Carts from every store show together under **Reports → Abandoned carts**. Who the shopper is, and searching by
  name or email, need the **View** permission for **Contacts**; without it each row reads **A shopper**, with its
  items, total and status. **Copy the restore link** in a row's menu also needs **Automations → Edit**.
- Contacts already in the CRM keep their status. What a shopper types at checkout is kept on the cart, and is
  written to an existing contact only when the shopper is signed in to that contact's own account, and then only
  into empty fields.

## If something goes wrong

- **The card says Needs a connected store**: click **Set it up** and connect WooCommerce or FluentCart.
- **No carts are kept**: check that the store's **Keep abandoned carts** box is ticked, and that the shopper's role
  is not left out.
- **Reminders go to people who already paid offline**: tick **On hold** under **A cart is recovered when its order
  is**.
