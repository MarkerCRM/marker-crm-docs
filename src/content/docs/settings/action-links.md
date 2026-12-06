---
title: Action links
description: Links that tag or list the contact who clicks them, then send them on to a page you choose.
sidebar:
  order: 6
---

An action link does something before it takes the reader anywhere. When a contact clicks one in
an email, they get the tags and lists you chose, then land on your page. Use them to let readers
sort themselves, for example "Interested in the webinar? Click here" adds a `webinar` tag that an
[automation](/automations/) can follow up on.

![Settings → Action links with Action links selected in the menu and New action link pointed out; two links, Join the coffee club and Interested in wholesale, with their Action URL, Target URL and Clicks](/images/settings/action-links.png)

## Create an action link

1. Go to **Settings → Action links** and click **New action link**.
2. Under **Where it goes**, enter a **Name** (only you see it) and the **Target URL**, starting
   with `http://` or `https://`.
3. Under **What it does**, choose any of **Add tags**, **Remove tags**, **Add to lists** and
   **Remove from lists**.
4. Optionally add **Notes** for your team.
5. Click **Add**.

![The New action link drawer: Where it goes with Name and Target URL, What it does with Add tags, Remove tags, Add to lists and Remove from lists, and Notes](/images/settings/action-link-new.png)

A link that changes nothing still works as a plain redirect. The list calls it **Redirect only**.

## Put it in an email

1. In the email editor, select some text or a button.
2. Click the **Link to an email or action link** button in the toolbar.
3. Search for the link and pick it under **Action links**.

You can also click the **Action URL** in the list, or use **Copy link** in the row's menu, and
paste the address anywhere.

## Who gets tagged

In an email, the link carries a code that says which contact it was sent to. When they click, they
get the tags and lists, and the click is saved on their record.

Without that code, for example on a web page, the CRM uses the signed-in WordPress user's contact.
If it cannot tell who clicked, the link still redirects but tags nobody. The click counts as
**from the public**.

:::caution[Forwarded emails]
The link in an email belongs to the person it was sent to. If they forward it and someone else
clicks, the tags go on the original recipient.
:::

## See results

Click a link's **Name** to see what it does and its **Clicks**, split into **from contacts** and
**from the public**. **Edit** at the bottom opens the form. Each row's menu has **Edit**, **Copy link** and **Delete**.

![The Join the coffee club panel: Action URL and Target URL with copy buttons, Lists added (Coffee club members), Clicks 118 from contacts and 11 from the public, then Close and Edit](/images/settings/action-link-detail.png)

## Good to know

- A link cannot add and remove the same tag or list. If you try, it is not saved and you see an
  error.
- The link's address never changes when you edit it, so you can change its target or tags at any
  time.
- If you delete a link, emails already sent with it send readers to your home page and tag nobody.
- One IP address can follow action links up to 300 times a minute. Past that, the visitor gets an empty page with the
  status `429` and can try again a minute later. A developer can change the number with the
  [`marker_crm/public_route_rate`](/developers/reference/hooks/) filter.
- Managing action links needs the **Settings** permission. Inserting them into emails needs
  permission to edit campaigns or automations. See [Users and permissions](/settings/permissions/).
