---
title: Quick start
description: Send your first campaign in about ten minutes, from an empty list to Slide to send.
sidebar:
  order: 3
---

This takes you from an empty CRM to your first campaign. Do [Install and set up](/getting-started/installation/)
first, so your sender, mailer and cron are ready.

## 1. Create a list

A list is something people subscribe to, such as your newsletter.

1. Go to **Contacts → Lists** and choose **New list**.
2. Name it, for example *Newsletter*.
3. Turn on **Show on the preference page** if people should be able to join or leave it
   from the link in your emails.
4. Save.

## 2. Add your contacts

Choose one:

- **Import a file.** Go to **Contacts** and choose **Import**. Upload a CSV, match its columns
  to contact fields, add everyone to your list, and start the import. See
  [Import contacts](/contacts/import/).
- **Add one person.** Go to **Contacts**, choose **New contact**, fill in **Email**, and add
  your list under **Lists**.

:::caution[Consent]
Import people as **Subscribed** only if they agreed to get your email. Campaigns go to
Subscribed contacts only.
:::

## 3. Design the email

1. Go to **Emails → Campaigns** and choose **New campaign**. The composer opens on the
   **Design** step.
2. Click the title at the top and give the campaign a name. Only you see it.
3. Write the email in the editor. Use **Templates** to start from a design, and
   **Variables** to insert merge tags such as the contact's first name.
4. Choose **Test email**, enter your address, and choose **Send** to see it in your inbox.
5. Choose **Next: Audience**.

The editor can switch between **Block editor**, **Text** and **Custom HTML** (**⋯ → Change editor…**). Your work saves as you go.

![The campaign composer on the Design step, with the Design and Audience steps in the top bar](/images/placeholder.svg)

## 4. Choose the audience

On the **Audience** step:

1. Check **From**. It uses your email settings unless you change it for this campaign.
2. In **To**, choose your list. The number beside it shows how many people can be emailed.
3. To leave people out, choose **+ Except** and pick a list or tag.
4. Write the **Subject**. Add **Preview text** if you want a line inboxes show after it.
5. Under **When**, keep **Send now**, or choose **Schedule** and pick a time under **Send at**.
   The time is in your site's time zone.

## 5. Review and send

1. Choose **Review & send** at the top right. For a scheduled campaign the button says
   **Review & schedule**.
2. Read the checks and fix anything in red. Choosing a check takes you to what needs it.
3. Drag **Slide to send** (or **Slide to schedule**) to the end.

The campaign goes out in batches in the background. Open it from **Emails → Campaigns** to
follow opens and clicks.

## Next steps

- Welcome new subscribers with an [automation](/automations/). The **Welcome series** recipe
  is a good first one.
- Save your design as a [template](/emails/templates/) for the next campaign.

## Good to know

- Contacts who are unsubscribed, bounced or suppressed are left out on their own. The review
  shows how many.
- A campaign with no postal address in the footer is flagged in the review. Fill in your
  [Business profile](/settings/business-profile/).
- You cannot edit a scheduled campaign until you choose **Unschedule to edit**.

## If something goes wrong

- **The campaign is sending but nothing arrives**: check the [Email log](/emails/log/) and
  [Background jobs](/help/background-jobs/).
- **The test email never arrives**: see [Emails not sending](/help/emails-not-sending/).
