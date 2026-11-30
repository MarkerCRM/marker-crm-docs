---
title: Sequences
description: A series of emails with waits between them, which each contact receives on their own clock from the moment they are added.
sidebar:
  order: 5
  badge:
    text: Pro
    variant: note
---

:::note[Marker CRM Pro]
Sequences need Marker CRM Pro. Without it, **Emails → Sequences** explains what they do. If Pro is turned off, your
sequences are kept, but nobody new is added and anyone part-way through waits until Pro is back on.
:::

A sequence is a series of emails with waits between them: a welcome series, a seven-day course, a follow-up after a
demo. Each contact gets the first email, then the next after its wait, counted from when *they* were added. Sequences
live under **Emails → Sequences**.

Use a sequence when the order of emails is the whole plan. Use an [automation](/automations/) when something should
start it by itself, or when it needs conditions and branches. An automation's **Add to a sequence** step joins the two.

![The sequence editor, a timeline of email cards with the wait before each and the day it lands on](/images/placeholder.svg)

## Create a sequence

1. Click **New sequence**. The editor opens on the first email.
2. Name it in the top bar.
3. Click **Add an email** for each email after the first.
4. Set the **Wait** above each card in **Hours**, **Days** or **Weeks**. The first email can go **Right away**.
5. Click **Edit** on a card to write that email.

Each card shows its subject and the day it is sent. Its menu has **Move up**, **Move down**, **Duplicate** and
**Delete**; an email moves with the wait before it. Changes save themselves.

## Write each email

**Edit** opens the email in the [email editor](/emails/editor/), with these rows:

| Row | What it does |
|---|---|
| **When** | The wait before this email, and the day it lands on. Sequence emails go to subscribed contacts only. |
| **From** | Sent as [Email settings](/settings/email/) says, unless you tick **Use a different sender for this email**. |
| **Subject** | The subject line. **+ Preview text** adds the line inboxes show after it. |
| **Send** | **As soon as it’s reached**, or **Only on certain days and hours**: pick the days, then **All day** or **Between** two times, in the site's time zone (WordPress **Settings → General**). An email that falls outside them waits for the next day and hour allowed. |
| **UTM** | Adds campaign source, medium, name, term and content to the email's links for your analytics. |

A new email starts with the sender, hours and UTM of the one before it. Click **Test email** to try it, then **Done**.

## Decide what happens on re-entry

**If someone is added again** sets what happens to a contact added while in the sequence, or after finishing:

- **Skip them**
- **Let them go through it again once they finish**
- **Let them go through it again after** a number of **days after they last started**
- **Start them over from the first step**

## Turn it on and add contacts

A new sequence is a **Draft**. Click the status beside its name and choose **Active**. **Paused** holds everyone where
they are and sends nothing.

Once it is active, add contacts from:

- The sequence's report: click **Add contacts** and choose lists, tags, segments or **Every contact**.
- The contacts list: select contacts and choose **Add to a sequence**.
- A contact's page: **Add to an automation or sequence**.
- An automation: the **Add to a sequence** step.

:::caution[Editing a sequence people are in]
Changes reach everyone still going through it. A new email at the end is sent to them, and a changed wait counts from
the email before it.
:::

## See how it is doing

The list shows how many are **In progress**, how many **Completed**, and the open rate. Click **Report** in the editor,
or **View report** in the list, for three tabs: **Performance**, **Steps** (each email's numbers) and **Contacts**.

## Good to know

- Sequence emails are marketing email. They go only to subscribed contacts, and unsubscribing takes a contact out of
  every sequence.
- On the report's **Contacts** tab, **Take them out** stops people where they are. **Remove from automation** also
  deletes their history, so they can enter again.
- The **Finishes a sequence** trigger starts an automation when someone has had every email.
- Deleting a sequence removes its emails and report. Emails already sent stay in the [Email log](/emails/log/).
