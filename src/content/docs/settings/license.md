---
title: License
description: Activate Marker CRM Pro on your site with its license key, see when it expires, check it and move it to another site.
sidebar:
  order: 11
---

:::note[Marker CRM Pro]
The License screen comes with Marker CRM Pro. It appears once Pro is installed and active.
:::

Your license key turns on updates and support for Marker CRM Pro on this site. Pro's features work without one; the
key is what brings new versions to your **Plugins** screen. Open it from **Settings → License**, the last item in the
Settings menu.

## Activate your license

You get the key by email when you buy Marker CRM Pro.

![Settings → License before a key is entered: License selected at the bottom of the Settings menu, and the Key field (1) beside the Activate button (2)](/images/settings/license.png)

1. Paste the key into **Key**.
2. Click **Activate**, or press Enter.

The screen then shows your key with its middle hidden, and the message **License activated** appears. Each
activation uses one of the sites your license allows.

No key yet? **Get Marker CRM Pro** under the field opens the pricing page.

If the key is not accepted, the reason from the license server shows under the field, and nothing is saved:

![A key that was not accepted: the field still holds the key, and License not found shows in red under it](/images/settings/license-refused.png)

| Message | What to do |
|---|---|
| **License not found** | Check the key for a missing or extra character. Copy it again from your purchase email. |
| A message about the site limit | Your license is active on as many sites as it allows. Deactivate it on a site you no longer use, or upgrade your plan. |
| **Enter your license key.** | The field was empty. Paste the key first. |
| **The license server could not be reached. Try again in a minute.** | Your site could not connect to the license server. Try again; if it keeps happening, ask your host whether outgoing connections are blocked. |

## Read your license

![An active license: Check status (1) with when it was last checked under it, the hidden key with its Active status (2), Deactivate (3), and Expires Dec 3, 2027 · Sites: 2 of 5 underneath](/images/settings/license-active.png)

1. **Check status** asks the license server about your key now. Under it, **Checked** says when it was last asked.
   Marker CRM Pro also checks on its own once a day.
2. The status beside your key:
   - **Active**: everything works, and updates come through.
   - **Active, server unreachable**: the last check could not reach the license server. Pro keeps working as active
     for up to seven days while it tries again.
   - **Expired**: the license ran out. Renew it to get updates again.
   - **Suspended** or **Invalid**: the license server no longer accepts this key. Contact support.
   - **Not activated**: no key is active on this site.
3. **Deactivate** removes the key from this site and frees the site for use elsewhere.

Under the key you see when it expires, or **Lifetime license**, and how many of your sites it is active on, such as
**Sites: 2 of 5**.

When the license stops working, the license server's reason shows under **Problem**:

![An expired license: the Expired status beside the key, and under Problem, This license has expired. Renew it to keep receiving updates.](/images/settings/license-expired.png)

## Move your license to another site

1. On the old site, open **Settings → License** and click **Deactivate**.
2. On the new site, install Marker CRM Pro and activate the same key.

If the old site is already gone, activate the key on the new one. If you reach your site limit, contact support to
free the old site.

## Get updates

With an active license, new versions of Marker CRM Pro appear on your WordPress **Plugins** screen, the same as any
other plugin, and you update with **Update now**. Automatic updates work too, if you turn them on for Pro. Its row on
the Plugins screen has **View details** with what changed, and **Check for updates** to look again right away.

## Good to know

- Your key is stored encrypted, and the full key is never shown again after you activate it.
- Deactivating Marker CRM Pro stops the daily check. Your key stays saved, so activating Pro again picks it up.
- If **Deactivate** cannot reach the license server, the key is still removed from this site. The message says so, and
  the site may still count toward your limit. Contact support to free it.
- Only people who can manage settings can activate, check or deactivate the license. See
  [Users and permissions](/settings/permissions/).
