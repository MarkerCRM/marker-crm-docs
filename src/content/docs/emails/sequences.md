---
title: Sequences
description: A series of emails with waits between them, which each contact receives on their own clock from the moment they are added.
sidebar:
  order: 5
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

![The Sequences list with two active sequences, how many are in progress and completed, and the New sequence button](/images/emails/sequences-list.png)

The list shows each sequence's name and number of emails, a switch and its **Status**, how many are **In progress**, how many **Completed** (with the share of everyone who entered) and the open rate under **Opened**. The row menu has **Edit**, **View report**, **Duplicate**, **Pause** (or **Activate**) and **Delete**.

## Create a sequence

1. Click **New sequence**. The editor opens on the first email.
2. Click the pencil beside the name at the top and type a name.
3. Click **Add an email** for each email after the first.
4. Set the **Wait** above each email in **Hours**, **Days** or **Weeks**. The first email goes **Right away** unless you click **add a wait**.
5. Click **Edit** on an email to write it.

![The sequence editor with numbered markers on If someone is added again, the status, a wait, an email's Edit button and Add an email](/images/emails/sequence-editor.png)

1. **If someone is added again**: see below.
2. The status: **Draft**, **Active** or **Paused**.
3. The wait before the next email.
4. **Edit** opens the email. The eye previews it.
5. **Add an email** adds one at the end.

Each email shows its subject, the day it is sent (**Right away**, **Day 3**, **Day 10**…) and its **Sent**, **Opened**, **Clicked** and **Unsubscribed** numbers. Its **⋮** menu has **Move up**, **Move down**, **Duplicate** and **Delete**; an email moves with the wait before it. Changes save themselves, and the top bar says **Saving…**, **Saved** or **Not saved**.

## Write each email

**Edit** opens the email in the [email editor](/emails/editor/). **Email details** at the top shows or hides these rows:

![A sequence email open for editing, with When, From, Subject, Preview text, Send and UTM above the email](/images/emails/sequence-email.png)

| Row | What it does |
|---|---|
| **When** | The wait **after the previous email** (or **after they are added** for the first), the day it lands on, and a reminder that it goes **to subscribed contacts only**. |
| **From** | Sent as [Email settings](/settings/email/) says, unless you set a sender here. The next email you add starts with the same one. |
| **Subject** | The subject line, with a length counter. |
| **Preview text** | The line inboxes show after the subject. |
| **Send** | **As soon as it’s reached**, or **Only on certain days and hours**: pick the days, then **All day** or **Between** two times, in the site's time zone (WordPress **Settings → General**). An email that falls outside them waits for the next day and hour allowed. |
| **UTM** | Adds campaign source, medium, name, term and content to the email's links for your analytics. |

A new email starts with the sender, hours and UTM of the one before it. Click **Test email** to try it, then **Done** (or **Cancel** to leave it as it was).

## Decide what happens on re-entry

**If someone is added again** sets what happens to a contact added while in the sequence, or after finishing:

- **Skip them**
- **Let them go through it again once they finish**
- **Let them go through it again after** a number of **days after they last started**
- **Start them over from the first step**

## Turn it on and add contacts

A new sequence is a **Draft**: nobody can be added yet. Click the status beside its name and choose **Active**. **Paused** holds everyone where they are and sends nothing.

Once it is active, add contacts from:

- The sequence's report: click **Add contacts**, choose lists, tags or segments under **Who**, and click **Add contacts**.
- The contacts list: select contacts and choose **More → Add to email sequence**.
- A contact's page: **Add to an automation or sequence**.
- An automation: the **Add to a sequence** step.

:::caution[Editing a sequence people are in]
The editor says how many contacts are in the sequence. Changes reach them too: a new email at the end is sent to
everyone still going, and a changed wait counts from when they got the email before it.
:::

## See how it is doing

Click the chart icon in the editor, or **View report** in the list.

![A sequence's report on the Performance tab: 238 entered, in progress and completed, opens and clicks, and How far they get](/images/emails/sequence-report.png)

| Tab | What it shows |
|---|---|
| **Performance** | **Where they are** (entered in the last 30 days, **In progress**, **Completed**), the emails' **Opened**, **Clicked** and **Unsubscribed**, and **How far they get**, the number who reached each step. |
| **Steps** | Each email's numbers. |
| **Contacts** | Everyone who entered, where they are and when. |

![The Add contacts drawer on a sequence's report, with Who and Choose lists, tags or segments](/images/emails/sequence-add-contacts.png)

## Good to know

- Sequence emails are marketing email. They go only to subscribed contacts, and unsubscribing takes a contact out of
  every sequence.
- On the report's **Contacts** tab, **Take them out** stops people where they are. **Remove from automation** also
  deletes their history, so they can enter again.
- The **Finishes a sequence** trigger starts an automation when someone has had every email.
- Deleting a sequence removes its emails and report; anyone part-way through gets nothing more. Emails already sent stay in the [Email log](/emails/log/).
