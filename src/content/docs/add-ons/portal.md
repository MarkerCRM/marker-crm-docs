---
title: Frontend portal
description: Open the whole CRM at an address on your own site, without the WordPress dashboard around it.
sidebar:
  order: 3
---

The frontend portal opens Marker CRM at an address on your site, such as `yoursite.com/markercrm`. It is the same
CRM, with the same data and permissions, on a page of its own: no WordPress menus, toolbar or theme. Use it for a
team who only need the CRM, or when your site keeps some people out of the WordPress dashboard, as many stores and
membership sites do. It is free.


## Turn the portal on

1. Open **Add-ons**.
2. Turn on **Frontend portal**.
3. Click the gear icon (**Configure**) on its card.
4. Under **Address**, type what comes after your site's address, or leave it empty to use `markercrm`.
5. Click **Save changes** in the bar at the bottom.

![The Frontend portal settings: the switch, then Portal address with markers on the Address field and the Copy and open buttons beside Open the portal at](/images/add-ons/portal-settings.png)

1. **Address** is what comes after your site's address.
2. **Copy** puts the full address on your clipboard.
3. The open button, or **Open the frontend portal** under it, opens the portal in a new tab.

Save a new address before you open it: until then the page says **Save to use this address.**

## Give your team access

Anyone who can use the CRM can sign in at the portal.

1. Give each person a WordPress account with access to Marker CRM. See [Users and permissions](/settings/permissions/).
2. Send them the portal's address.

What each person sees in the portal follows their permissions, the same as in the dashboard.

## What people see

- **Not signed in**: they go to the WordPress login page, then back to the portal.
- **Signed in without CRM access**: **Your account does not have access to the CRM. Ask the site owner to give you
  access.**
- **Signed in with CRM access**: the CRM, full screen. While the portal is on, they also find **Open the CRM
  portal** under your site's name in the WordPress toolbar.

## Choose the address

The address is one word, or several joined by hyphens. Letters are made lowercase and spaces become hyphens.

:::caution[Use an address nothing else uses]
If a page or post of your own already sits at that address, your page wins and the portal does not open there.
Choose an address your site does not use.
:::

## Good to know

- The portal needs pretty permalinks. In WordPress, open **Settings → Permalinks** and choose anything but
  *Plain*. With plain permalinks the settings say **Your site uses plain permalinks, so the portal cannot open.**
- Turning the portal off closes the address at once. Nothing in the CRM changes.
- In the dashboard, the **Fullscreen** button at the top right of the CRM gives a similar view without the portal.

## If something goes wrong

- **The address shows a "page not found" page**: check that the add-on is on, that you saved the address, and
  that permalinks are not *Plain*.
- **The address shows one of your own pages**: that page uses the same address. Choose another address.
- **Someone sees the no-access message**: give their WordPress account access to the CRM.
