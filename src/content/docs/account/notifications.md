---
title: Notifications
description: Choose which CRM emails you get about your own deals and tasks, from the Notifications item in your user menu.
sidebar:
  order: 1
---

Notifications are emails the CRM sends to you, not to your contacts: a deal assigned to you,
a morning summary of your deals, your tasks for the day. You choose them for yourself, and
your choices do not change anyone else's.

## Open your notifications

1. Click your name at the bottom left of the sidebar.
2. Choose **Notifications**.

![The user menu open above your name, with Profile, Notifications, Settings and Sign out, and Notifications marked](/images/account/user-menu.png)

A panel opens with one section for each part of the CRM that sends notifications. The top of
the panel shows the address they go to: the email address on your WordPress account.

![The Notifications panel with A deal is assigned to me and Morning summary under Deals, and Morning task list under Tasks, all switched on](/images/account/notifications.png)

The same menu has **Profile**, **Settings** (for people who can manage them) and **Sign out**.
**Profile** opens your own contact: the one linked to your WordPress user, or else the one with your
email address. Without one, or without permission to view contacts, it opens your WordPress profile.

## Turn a notification on or off

Click its switch. Each switch saves at once, and a message confirms it. There is no save
button.

If a switch is greyed out and says **Turned off for the whole team in the deal settings**, an
administrator has turned that email off for everyone. Ask them to turn it back on under
**Add-ons → Deals**.

## What you can get

| Section | Notification | What the email contains |
|---|---|---|
| **Deals** | **A deal is assigned to me** | Sent when someone else makes you the owner of a deal. It names the deal and its pipeline and links to it. Assigning many deals at once sends one email with the count. You get nothing when you assign a deal to yourself. |
| **Deals** | **Morning summary** | Sent each morning after the hour your team set (07:00 unless changed). Counts of your deals going cold, overdue next steps, deals past or near their close date, and deals waiting for an owner, with a link to your deals. Not sent on a quiet day. |
| **Tasks** | **Morning task list** | Sent each morning after 08:00. Lists your open tasks that are overdue or due today, up to twenty, with a count of the rest and a link to your tasks. Not sent when you have none. |

All of these are on until you turn them off. Times are in your site's time zone. See
[Key ideas](/getting-started/key-ideas/#site-time).

## Good to know

- The **Notifications** item shows only when an add-on that sends them is on, such as
  [Deals](/sales/deals/) or [Tasks](/sales/tasks/), and you may view its records. A section shows
  only for those you can see.
- The emails go out through your mailer like any other. They appear in the
  [Email log](/emails/log/) with the source **System**.
- Administrators can change the words of the deal emails, and switch them off for everyone, in
  the deal settings.
- Morning emails need the background jobs to run. On a quiet site without a server cron they
  can arrive late. See [Background jobs and cron](/help/background-jobs/).

## If something goes wrong

- **No Notifications item in the menu**: neither Deals nor Tasks is on, or your role cannot
  view them. Ask an administrator.
- **A switch flips back with an error**: the change was not saved. Try again; if it keeps
  failing, reload the page and check you are still signed in.
- **The emails never arrive**: check the address on your WordPress profile, then see
  [Emails not sending](/help/emails-not-sending/).
