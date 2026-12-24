---
title: Privacy and data
description: What the CRM records about contacts, how long it keeps history, how it answers data requests, and what uninstalling removes.
sidebar:
  order: 9
---

This screen controls the extra personal data the CRM keeps, how long history is kept, whether
the CRM answers WordPress data requests, and what is removed when you delete the plugin. Open it
from **Settings → Privacy and data**.

![Settings → Privacy and data: Data collection with Store only part of the IP address and Show contact photos from Gravatar, Data retention with its five periods, Data requests with Include CRM data in exports and Erase CRM data on request, and the red Delete all CRM data when the plugin is uninstalled switch](/images/settings/privacy.png)

## Choose what is collected

| Setting | What it does |
|---|---|
| **Store only part of the IP address** | On by default. IP addresses are kept as proof of consent and read for the country in reports. On, only three of the four parts are stored: the country stays, the person does not. |
| **Show contact photos from Gravatar** | Off by default. On, photos are looked up on Gravatar by email address. Off, contacts show their initials and nothing leaves your site. Gravatar must also be on under **Settings → Discussion** in WordPress. |

## Set how long history is kept

The daily maintenance run deletes old data, oldest first. Contacts are never deleted by these
settings.

| Setting | Choices | Default | What is deleted |
|---|---|---|---|
| **Finished jobs** | 1 day to 1 year | 7 days | Background jobs that already ran. Failed jobs are kept longer. |
| **System logs** | 1 day to 1 year | 30 days | Entries in the [system log](/settings/tools/), written only while **Recording** is on there. |
| **Uploaded files** | 1 hour to 30 days | 24 hours | Import and export files, which hold everything about their contacts. |
| **Email history** | 30 days to 10 years, or **Forever** | 1 year | Who each email went to, and who opened and clicked it. |
| **Automation history** | 30 days to 10 years | 1 year | The steps a finished automation run went through. |

When email history is deleted, each campaign keeps its totals, link clicks and opens over time, so
reports stay correct. For automations, the run and whether a contact may enter again are kept.

## Answer data requests

WordPress handles requests under **Tools → Export Personal Data** and **Tools → Erase Personal
Data**. The CRM finds the contact by the email address in the request.

| Setting | What it does |
|---|---|
| **Include CRM data in exports** | On by default. Adds the person's CRM contact to the export. |
| **Erase CRM data on request** | Off by default. Running an erase request deletes the contact and everything filed under it. |

:::danger[Erasing cannot be undone]
With **Erase CRM data on request** on, an erase request deletes the contact for good, with their
timeline, custom fields, subscriptions and history. Check each request before you run it.
:::

## Remove everything on uninstall

**Delete all CRM data when the plugin is uninstalled** is off by default. Off, your contacts stay
if you delete the plugin and install it again. Deactivating never removes anything.

When you turn it on, the screen lists what uninstalling would remove: every contact with their
tags, lists and custom field values; every log entry and background job; all CRM settings; and the
CRM's settings on products, coupons, orders and reviews. Your WordPress users, posts and settings
are not touched.

## Good to know

- Click **Save changes** in the bar at the bottom of the screen to keep your changes.
- To run the clean-up now, use **Run now** on **Maintenance** in [Tools](/settings/tools/).
- Export your contacts before you turn on the uninstall switch if you might need them.
