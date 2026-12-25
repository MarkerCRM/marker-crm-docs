---
title: SMS and WhatsApp
description: Text contacts from campaigns, templates and automations, and read and answer their replies in one inbox.
sidebar:
  order: 1
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
SMS and WhatsApp come with Marker CRM Pro, as the **SMS & WhatsApp** add-on. Without Pro, or with the add-on off, the
**Messaging** menu does not appear.
:::

Use SMS and WhatsApp to send short messages to contacts who agreed to them: offers, reminders, order news. You send
campaigns, start from saved templates, and answer replies from one inbox. Everything is under **Messaging**.

![The Messaging campaigns list with two SMS drafts, and the New campaign button pointed out](/images/messaging/text-campaigns.png)

## Set it up

1. Open **Add-ons** and turn on **SMS & WhatsApp**.
2. Turn on **Send SMS**, **Send WhatsApp messages** or both, and fill in your provider's details. SMS uses **Twilio**
   or **Amazon (AWS End User Messaging)**. WhatsApp uses **WhatsApp Business (Meta Cloud API)** or **Twilio**.
3. Click **Test connection**, then save.

Every setting is explained in [SMS & WhatsApp settings](/settings/sms/). Connecting WhatsApp through Meta, step by step:
[WhatsApp (Meta)](/integrations/whatsapp/).

:::caution
A contact is texted only when their SMS or WhatsApp status is **Subscribed**. Set it on their **Messages** tab. Consent
to email, SMS and WhatsApp is separate.
:::

## Send a text campaign

1. Open **Messaging → Campaigns** and click **New campaign**.
2. With both channels on, choose **SMS** or **WhatsApp** and click **Continue**.

   ![The New campaign dialog asking which channel the campaign goes out on: SMS or WhatsApp](/images/messaging/text-campaign-channel.png)

3. Name it in the top bar.
4. Choose who gets it under **To**, and anyone to leave out under **Except**.
5. Set **When**: send now or at a time you pick.
6. Write the message, or choose **Start from a template**. Merge tags such as `{{contact.first_name}}` work.
7. Click **Review**, fix any red items, and slide to send.

![An SMS campaign being written: From, To and When at the top, the message with its character count, and a phone preview, with Review pointed out](/images/messaging/text-composer.png)

For SMS, the counter shows how many texts a long message is split into. Each one is billed. For WhatsApp, choose
**Approved template** to reach everyone, or **Custom message** to reach only those who wrote to you in the last 24
hours.

After it sends, the report shows **Overview**, **Recipients** (**Delivered**, **Read** for WhatsApp, **Clicked**,
**Replied**, **Opted out**, **Failed**), **Links** and **Message**.

## Save text templates

Open **Messaging → Templates** and click **New template**. Choose the **Channel**, give it a **Name** and write the
**Message**.

![The Templates list with four SMS templates, numbered 1 on Sync WhatsApp templates and 2 on New template](/images/messaging/text-templates.png)

- An SMS template is sent as written. No approval is needed.
- A WhatsApp template must be approved by WhatsApp. Set its **Category** and **Language**, add a **Header**, **Footer**
  or **Buttons** if you need them, fill in each **Example for review**, and click **Send for review**. Its badge shows
  **In review**, **Approved** or **Rejected**.
- **Sync WhatsApp templates** brings in every template in your WhatsApp account with its status (**In review**, **Approved** or **Rejected**), and says how many it added or
  updated, or that it found none. A template that is no longer in the account (deleted at Meta, or left in another account
  after you moved to a new number) goes back to **Draft**: it is kept, is no longer offered for sending, and can be
  submitted again.
- Deleting a WhatsApp template also deletes it from your WhatsApp account. If WhatsApp refuses, the template is kept and
  the message says why.

![An SMS template open, with its body, the character count, Add opt-out line and a phone preview](/images/messaging/text-template.png)

In an SMS template, **Add opt-out line** adds "Reply STOP to opt out" to the end of the message.

## Answer replies in the Inbox

**Messaging → Inbox** lists conversations from the last 90 days, the latest first. Filter by **All**, **WhatsApp**,
**SMS** or **Unread**, or search. A blue dot marks a conversation with a message you have not opened yet; opening
it clears the dot. Pick one to read the conversation and reply. Click **+** (**New conversation**) to write to a
contact first.

![The Inbox before any texts, with No conversations yet and the New conversation button pointed out](/images/messaging/inbox-empty.png)

Outside WhatsApp's 24-hour window, the reply box offers **Send a template** instead of free text.

Replying and starting a conversation need the **Send** permission under **Campaigns & templates**, as emailing a
contact does. Without it the inbox is read-only.

## Good to know

- To import WhatsApp-only contacts from a CSV file, turn on **Allow contacts with only a phone number** on the settings' **Contacts** tab. A contact needs an email **or** a phone number then, and one with no email gets no emails. It is off by default.
- A reply of **STOP** unsubscribes the contact from that channel. **START** subscribes them again.
- Each contact's **Messages** tab shows every text to and from them on both channels.
- Automations can **Send an SMS** or **Send a WhatsApp message**, and the **Message received** trigger starts one when
  a contact texts you. See [Automations](/automations/).
- Every text sent and received is listed in [SMS log](/messaging/log/).
- Replies and delivery receipts need your site to be reachable from the internet.

## If something goes wrong

Connection, token and template errors are explained, with what to do for each, in
[SMS & WhatsApp settings](/settings/sms/#if-something-goes-wrong) and
[WhatsApp](/integrations/whatsapp/#if-something-goes-wrong).
