---
title: Lists
description: Create the lists contacts subscribe to, show them on the preference page, and give a list its own opt-in email.
sidebar:
  order: 4
---

A list is something a contact subscribes to, such as your newsletter or product updates. Unlike a [tag](/contacts/tags/), contacts can leave a list, and the CRM keeps a record that they did. Go to **Contacts → Lists**.

![The Lists screen: each list's name, an On preference page badge, its contact count and its unsubscribed count](/images/placeholder.svg)

Each row shows the **Name**, the **Contacts** in the list now, how many **Unsubscribed** from it, and when it was **Created**. A badge shows **On preference page** or **Own opt-in** when they apply. Choose a name or count to see those contacts.

## Create a list

1. Choose **New list**.
2. Enter a **Name**. The **Slug** fills itself in. It cannot be changed after saving.
3. Add a **Description** if you like. Contacts see it when they choose which emails to receive.
4. Turn on **Show on the preference page** if contacts may join or leave the list from the link in your emails.
5. Choose **Add**.

You can also type a new list name wherever you pick lists, such as the contact form or the import options.

## Add contacts to a list

- **One contact:** choose **Add to lists** in their record's header.
- **Many contacts:** tick them on **Contacts** and choose **Lists** in the bulk bar.
- **On import:** pick lists under **Add to lists** in the [import options](/contacts/import/).
- **New WordPress users:** **Settings → General settings** can add everyone who registers to chosen lists.
- **In an automation:** the **Add to a list** and **Remove from a list** steps.

:::note[On a list is not the same as emailable]
A campaign to a list reaches only members whose status is **Subscribed**. See [Email statuses](/contacts/#email-statuses).
:::

## Give a list its own opt-in email

When double opt-in is on under **Settings → Opt-in & unsubscribe**, new contacts get the site's confirmation email. To use different words for one list, such as a course or an event:

1. Open the list's row menu and choose **Double opt-in**.
2. Under **Which confirmation email this list sends**, choose **Its own email and thank-you**.
3. Write the **Subject**, **Preview text** and **What it says**. Keep `{{confirm_button}}`: it is the button they confirm with.
4. Under **Once they confirm**, choose **Show a message** or **Send them to a page**.
5. Choose **Save**.

Choose **The site's confirmation email** to go back to the shared one.

## Edit or delete a list

**Edit** changes the name, description and preference page setting. **Delete** removes the list from every contact, with its subscription history. The contacts stay. To delete several lists, tick them and choose **Delete selected**.

:::caution
Deleting a list cannot be undone. Its unsubscribe history goes with it.
:::

## Good to know

- Removing a contact from a list marks them unsubscribed from it. The history is kept.
- One confirmation covers the contact's email address, so one email is sent however many lists they join.
- A list's own opt-in email is used only when it is the only list with its own email that the contact joins. Otherwise the site's email is sent.
- If double opt-in is off for the site, what you set for a list is kept and used once it is turned on.
- The **Unsubscribed** column also shows the rate: those who left, out of everyone who has been in the list.
