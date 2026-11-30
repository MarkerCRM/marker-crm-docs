---
title: Add-ons
description: Turn optional parts of Marker CRM on and off, and open their settings.
sidebar:
  order: 1
---

Add-ons are optional parts of Marker CRM. Turn on the ones your team uses, so the menus show only what you need.
Every add-on is off on a new site. Open **Add-ons** in the Marker CRM menu. You need permission to manage settings.

![The Add-ons page: a card for each add-on with its icon, name, a short description and a switch](/images/placeholder.svg)

## What you can turn on

| Add-on | What it adds |
|---|---|
| **Companies** | The businesses your contacts work for. See [Companies](/contacts/companies/). |
| **Deals** | Pipelines of your own stages for what you are selling. See [Deals](/sales/deals/). |
| **Tasks** | To-dos with a due date and an owner, on contacts, companies and deals. See [Tasks](/sales/tasks/). |
| **Files** | Files on contacts, companies and deals, with previews and share links. See [Files](/add-ons/files/). |
| **Frontend portal** | The whole CRM at an address on your site, without the WordPress dashboard. See [Frontend portal](/add-ons/portal/). |
| **AI Assistant** | Writes and improves emails, and summarises records. See [AI Assistant](/add-ons/ai/). |
| **SMS & WhatsApp** <span class="pro-tag">Pro</span> | Text messages from campaigns, automations and a contact's page. See [SMS & WhatsApp](/settings/sms/). |
| **Abandoned carts** <span class="pro-tag">Pro</span> | Reminders for shoppers who leave a cart. Needs WooCommerce or FluentCart. See [Abandoned carts](/add-ons/abandoned-carts/). |

## Turn an add-on on or off

1. Open **Add-ons**.
2. Find the card. Type in **Search add-ons…** to narrow the list.
3. Click the switch on the card.

Turning an add-on on adds its menus, tabs and screens. Some add-ons reload the page first. Turning one off hides
all of it again.

:::note[Nothing is deleted]
Turning an add-on off only hides it. Its data stays in your database and comes back when you turn it on again.
:::

## Change an add-on's settings

An add-on with settings shows a gear icon (**Configure**) on its card while it is on.

1. Turn the add-on on.
2. Click the gear icon on its card.
3. Change the settings and click **Save changes** in the bar at the bottom.

The settings page opens under **Add-ons**, with the add-on's name as its title. **Settings** also has an
**Add-ons** group, with **Manage add-ons** to come back to this page.

## Pro add-ons and add-ons that need a store

- A Pro add-on shows the **Pro** tag and an **Upgrade** button until Marker CRM Pro is active.
- An add-on that needs another plugin, such as Abandoned carts, shows **Needs** and what it is waiting for. Click
  **Set it up** to open [Integrations](/integrations/) and connect a store first.
- Once it runs, the card says **Runs on** and names the integrations it uses.

## Good to know

- Each add-on is a switch for the whole site. It is not set per user.
- An integration's **Manage** page lists the add-ons that use it under **Add-ons that use it**. You can turn them on
  there too.
- Add-ons are parts of Marker CRM. Connections to other plugins, such as WooCommerce or a form plugin, are
  [integrations](/integrations/).

## If something goes wrong

- **The add-ons could not be read**: click **Try again**. If it keeps failing, check that you are still signed in.
- **The switch is greyed out**: the add-on needs something first. Read the **Needs** line on its card.
