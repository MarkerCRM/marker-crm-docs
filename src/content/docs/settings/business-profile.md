---
title: Business profile
description: Your business name, contact details, logo and postal address, used in email footers and merge tags.
sidebar:
  order: 1
---

The business profile says who your email is from. Your name, logo and address appear in email
footers, in the opt-in confirmation email and in merge tags. Fill it in before you send anything.

![Settings → Business profile, with Business profile selected in the settings menu: the Northwind Coffee Roasters logo with Remove logo, Business name, Email address, Phone and Website, then the Address card](/images/settings/business-profile.png)

## Fill in your business details

1. Go to **Settings → Business profile**.
2. Under **Business profile**, add your **Company logo**, **Business name** and **Email address**.
3. Under **Address**, fill in your postal address.
4. Click **Save changes** in the bar at the bottom of the screen.

| Setting | What it does |
|---|---|
| **Company logo** | Your logo. Use a square PNG or JPG, 512×512px. **Remove logo** takes it off. |
| **Business name** | Required. Used by `{{business.name}}` and the default footer. |
| **Email address** | Required. Your public business email. The sender address is set separately in [Email and SMTP](/settings/email/). |
| **Phone** | Optional. The dialling code follows the **Country** you pick. |
| **Website** | Optional. The full address, starting with `https://`. |
| **Street address**, **City**, **State or region**, **Postcode**, **Country** | Your postal address. **State or region** is optional. |

## Why the address matters

Anti-spam laws ask every marketing email to carry a real postal address. Email without one is
more likely to land in spam.

The address fields are joined into the `{{business.address}}` merge tag. Empty fields are left
out. The default email footer uses this tag.

:::caution[No address, no address in the footer]
If you leave the address empty, `{{business.address}}` is empty too. Your emails still get an
unsubscribe link, but not the postal address the law asks for.
:::

## Use your logo in emails

- `{{business.logo}}` gives the logo's URL. Use it as the source of an Image block.
- `{{business.logo_html}}` gives a ready image. When you have no logo, it gives your business
  name instead.

## Good to know

- Changes are not saved as you type. Leave the screen without **Save changes** and they are lost.
  **Discard** undoes them.
- The logo and name also show at the top of the pages contacts land on, such as the unsubscribe
  page. You can hide them in [Opt-in and unsubscribe](/settings/opt-in/#customize-the-pages-people-see).
- Next, set your sender in [Email and SMTP](/settings/email/) and choose how people subscribe in
  [Opt-in and unsubscribe](/settings/opt-in/).
