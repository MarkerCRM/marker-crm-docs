---
title: Key ideas
description: Contact statuses and consent, lists versus tags versus segments, campaigns versus sequences versus automations, and what site time means.
sidebar:
  order: 4
---

A few ideas run through the whole CRM. Read this once and the rest of the screens make sense.

## A contact's status decides what they get

Every contact has an email status. It records consent, and the CRM checks it before every
send.

| Status | What it means | Campaigns and automations | Account and one-to-one email |
|---|---|---|---|
| **Subscribed** | They agreed to hear from you. | Yes | Yes |
| **Pending** | They have not yet clicked the link in your confirmation email. | No | Account email only |
| **Transactional** | A customer or user who never opted in to marketing. | No | Yes |
| **Unsubscribed** | They opted out. | No | No |
| **Bounced** | Their address bounced. | No | No |
| **Complained** | They marked your email as spam. | No | No |
| **Spammed** | Marked as a spam sign-up. | No | No |

Bounced and complained addresses also go on a suppression list, so they are not emailed again
by mistake. Contacts with a phone number have a separate SMS status, which adds **No consent**.

:::caution[Consent is not implied]
A purchase or a form entry is not permission to send marketing email. Bring such people in as
**Transactional**, or ask them to opt in.
:::

Change a status from the contact's header, or for many at once with **Status** in the bulk bar. See [Contacts](/contacts/#email-statuses).

## Lists, tags and segments

All three group contacts. They differ in who decides.

| | Use it for | Who is in it |
|---|---|---|
| **List** | Something people subscribe to, such as a newsletter | People you or they add. Leaving marks them unsubscribed from it, and the history is kept. |
| **Tag** | A private label, such as *VIP* or *Webinar attendee* | People you or an automation tag. Contacts never see tags. |
| **Segment** <span class="pro-tag">Pro</span> | A saved filter, such as *customers in Germany who opened last month* | Anyone who matches the rules right now. You never add people by hand. |

Rule of thumb: if a contact should be able to leave it, make it a [list](/contacts/lists/). If
it is a note to yourself, make it a [tag](/contacts/tags/). If it is described by facts about
the contact, make it a [segment](/contacts/segments/).

## Campaigns, sequences and automations

| | What it is | Use it for |
|---|---|---|
| **Campaign** | One email to an audience, sent now or at a set time | News, offers, a monthly newsletter |
| **Sequence** <span class="pro-tag">Pro</span> | A series of emails with waits between them, timed from when each person is added | A seven-day course, a follow-up after a demo |
| **Automation** | A flow that starts when something happens to one contact, then waits, checks and acts | A welcome series, tagging buyers, following up on a click |

A campaign goes to everyone at once. Sequences and automations move one contact at a time, on
their own clock. See [Campaigns](/emails/campaigns/), [Sequences](/emails/sequences/) and
[Automations](/automations/).

## Site time

Every date and time in the CRM is your **site time**: the time zone set in WordPress under
**Settings → General**. A campaign scheduled for 09:00 goes out at 09:00 in that zone, wherever
you or your server are. When you pick a send time, a note under it names the site's time zone and the
time there now.

Check that zone before you schedule anything. If it is wrong, sends and morning emails arrive
at the wrong hour.

## Good to know

- Each email address belongs to one contact. Adding the same address again updates that
  contact.
- Unsubscribed, bounced and suppressed contacts are left out of every campaign automatically.
- A contact's type, **Lead** or **Customer**, is a label for you. It does not change what they
  are sent.
- Turning an add-on or Pro off hides its screens. The data stays and comes back when you turn
  it on again.
