---
title: Opt-in and unsubscribe
description: Double opt-in, the confirmation email, unconfirmed contacts, what Unsubscribe does, and the pages contacts land on.
sidebar:
  order: 5
---

This screen decides how people join your list and how they leave it. It also holds the pages a
contact sees when they confirm, unsubscribe or choose their lists. Open it from
**Settings → Opt-in & unsubscribe**.

![Settings → Opt-in & unsubscribe, numbered: 1 Edit on the Confirm your subscription row, 2 Contacts who never confirm, 3 Customize pages; with New contacts start as, When someone clicks Unsubscribe and One-click unsubscribe marked Always on](/images/settings/opt-in.png)

## Choose how new contacts start

Under **Double opt-in**, **New contacts start as** has two choices:

- **Subscribed**: no confirmation email is sent. Use it only if you already have their consent
  somewhere else. This is the default.
- **Pending**: new subscribers get an email asking them to confirm. Campaigns skip
  them until they do.

Choose **Pending** to see the confirmation email and **Contacts who never confirm** below it.

A Pending contact confirms by opening the link and pressing the button on the page. Opening the
link alone confirms nothing, so a mail scanner cannot sign someone up. The time and
[part of their IP address](/settings/privacy/) are saved as proof of consent.

## Edit the confirmation email

1. On the **Confirm your subscription** row, click **Edit**.
2. Change the **Subject**, **Preview text** and **What it says**.
3. Keep the **Confirm button** or **Confirm link** in the body. Insert them from the variables
   menu. Without one, nobody can confirm.
4. Preview it to see **What recipients see**, then click **Done**.

![The Confirm your subscription drawer: Subject, Preview text, and What it says in the editor with the {{confirm_button}} variable, then Cancel and Done](/images/settings/opt-in-email.png)

5. Click **Save changes** in the bar at the bottom of the screen.

**Reset to default** brings back the original email. A list can have its own confirmation email,
set under [Contacts → Lists](/contacts/lists/).

## Clean up contacts who never confirm

**Contacts who never confirm** deletes pending sign-ups after **7**, **14**, **30** or **90**
days. The default is **Keep them**. An address nobody confirms is often a typo or fake.
Only sign-ups that were never confirmed are deleted. Someone who had consented before and is asked to confirm again,
such as by ticking a form's box, is never deleted by the clean-up.

## Choose what Unsubscribe does

**When someone clicks Unsubscribe** offers:

- **Let them choose**: the unsubscribe page also offers the
  [preference page](/settings/preference-page/), so people can keep the lists they want.
- **Unsubscribe from everything**: they confirm once and get no more marketing email. This is the
  default.

**One-click unsubscribe** is **Always on**. Gmail and Yahoo show their own **Unsubscribe**
button beside your email, and a click there unsubscribes the contact at once.

## Customize the pages people see

Under **Pages people see**, click **Customize pages**. The editor lists six pages in three groups:
**Confirming**, **Unsubscribing** and **Choosing**.

1. Pick a page on the left. A live preview shows in the middle.
2. Under **Page**, change the **Title**, **Text**, **Button** and link text. Empty fields use the
   default words.
3. Under **Afterwards** (on **Subscription confirmed**, **Unsubscribed** and **Preferences
   saved**), choose **Show this page** or **Send them to a page of your own**, then enter the
   **Page address**.
4. Under **Style for all pages**, click a part of the preview (page, card, title, text or button)
   to change its colours, size and alignment. These styles apply to every page.
5. Click **Save**.

![The page editor on Subscription confirmed, numbered: 1 the page in the list on the left, 2 Afterwards set to Send them to a page of your own with its Page address, 3 the parts under Style for all pages; with Reset page and Save at the top](/images/settings/pages-editor.png)

**Reset page** brings back a page's default words. **Reset style** resets the part you selected.

## Good to know

- With **Unsubscribe from everything**, the link to the preference page is hidden on the
  unsubscribe pages, and a **Manage preferences** link in an email opens the unsubscribe page instead.
- A pending contact with no other subscription left is deleted whole by the clean-up, which
  runs daily.
- Unsubscribing marks the contact **Unsubscribed** for email. Campaigns skip them from then on.
- The confirmation link, and the unsubscribe and preference pages opened without a valid email link, take at most 300
  requests a minute from one IP address. Past that, the visitor gets an empty page with the status `429` and can try
  again a minute later.
