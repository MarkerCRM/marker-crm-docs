---
title: General
description: How dates and amounts read in the CRM, and what a WordPress user account does to its contact.
sidebar:
  order: 3
---

The General screen sets how dates and amounts read across the CRM, and how WordPress user
accounts and contacts stay linked. Open it from **Settings → General settings**.

![The General settings screen, with Dates and times, Currency, WordPress users and Tags by role](/images/placeholder.svg)

## Choose how dates read

| Setting | What it does |
|---|---|
| **Date format** | **WordPress setting** (the default, from **Settings → General** in WordPress) or a fixed format such as `M j, Y`, `Y-m-d`, `d/m/Y` or `d.m.Y`. Each choice shows an example. |
| **Time format** | **WordPress setting** (the default), **12-hour** or **24-hour**. |
| **In lists, show** | **Date** (the default), **Date and time**, or **Time ago** (such as "3 days ago"). |

Month and day names come from the site's language. Dates on screen change as soon as you pick a
format, so you can see the result before you save.

## Set your currency

These settings control how amounts read in Deals: deal values, reports and emails.

| Setting | What it does |
|---|---|
| **Currency** | The one currency the CRM uses. Default US dollar. |
| **Symbol position** | **Left** ($100), **Right** (100$), **Left with space** ($ 100) or **Right with space** (100 $). |
| **Thousand separator** | The character between thousands, such as `,` in 1,000. |
| **Decimal separator** | The character before the decimals, such as `.` in 10.50. |
| **Number of decimals** | From 0 to 4. Default 2. |

:::caution[Changing the currency converts nothing]
If amounts are already recorded, changing **Currency** relabels every one of them. The screen
warns you before you save.
:::

## Link WordPress users and contacts

Changes go one way: WordPress changes the contact, but editing a contact never changes the user
account. All switches are off by default.

| Setting | What it does |
|---|---|
| **Create a contact when somebody registers** | Every new WordPress account gets a contact. This runs for every account the site creates, including ones an admin adds and store customer accounts. |
| **Add to lists**, **Add tags** | Shown when the switch above is on. Puts new contacts on these lists and gives them these tags. |
| **Keep names and email in step** | A change to a user's name or email in their profile is copied to their contact. |
| **Delete the contact when the user is deleted** | Deleting a WordPress user also deletes their contact, with its timeline, custom fields and subscriptions. There is no undo. |

A contact created at registration is not subscribed. Joining a list sends them nothing until they
subscribe, and tags are only labels.

## Tag contacts by role

Give a WordPress role its own tags. They are added when somebody registers and again when their
role changes: the old role's tags come off and the new role's go on. Tags you added by hand stay.

1. Choose a role from **Add a role**.
2. In its row, pick tags under **Choose tags**.
3. Click **Save changes** in the bar at the top.

To stop tagging a role, click the **×** (**Remove this role**) on its row.

## Good to know

- Role tags only reach users who have a contact, for example ones made by **Create a contact
  when somebody registers**.
- Store amounts, such as WooCommerce orders, always show in the store's own currency and format.
- Tag a role such as `customer`, then start an [automation](/automations/) when that tag is added.
- **Discard** in the top bar undoes unsaved changes.
