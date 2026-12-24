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
2. Enter a **Name**, for example *Newsletter*. The **Slug** fills itself in and cannot be changed later.
3. Add a **Description** if you like. Contacts see it when they choose which emails to receive.
4. Turn on **Show on the preference page** if people should be able to join or leave it
   from the link in your emails.
5. Choose **Add**, or press **⌘/Ctrl + Enter**.

![The New list form with a name and slug filled in, and the Show on the preference page switch pointed out](/images/getting-started/quick-start-list.png)

## 2. Add your contacts

Choose one:

- **Import a file.** Go to **Contacts** and choose **Import**. Upload a CSV, match its columns
  to contact fields, add everyone to your list, and start the import. See
  [Import contacts](/contacts/import/).
- **Add one person.** Go to **Contacts**, choose **New contact**, fill in **Email**, and add
  your list under **Lists**.

:::caution[Consent]
Import or add people as **Subscribed** only if they agreed to get your email. New contacts start
as Subscribed unless **New contacts start as** is set to **Pending** under
**Settings → Opt-in & unsubscribe**. Campaigns go to Subscribed contacts only.
:::

## 3. Design the email

1. Go to **Emails → Campaigns** and choose **New campaign**. The composer opens on the
   **Design** step (1).
2. Click the title at the top, or the pencil beside it, and give the campaign a name. Only you see it.
3. Write the email in the editor. Use **Templates** (2) to start from a design, and
   **Variables** (3) to insert merge tags such as the contact's first name.
4. Choose **Test email** (4). **Send to** starts as your own address; choose **Send** to see the email in your
   inbox.
5. Choose **Next: Audience** (5).

![The campaign composer on the Design step, with the Design step, Templates, Variables, Test email and Next: Audience numbered](/images/getting-started/quick-start-design.png)

The editor can switch between **Gutenberg Block Editor**, **Classic Editor** and **Custom HTML** (**⋯ → Change editor…**). Your work saves as you go.

![The Send a test email panel with Send to filled in with your own address](/images/getting-started/quick-start-test.png)

## 4. Choose the audience

On the **Audience** step:

1. Check **From**. It uses your email settings unless you change it for this campaign.
2. In **To**, choose **+ Choose lists, tags or segments**, tick your list and choose **Done**. The number at the
   end of the row shows how many people can be emailed.
3. To leave people out, choose **+ Except** and pick a list or tag.
4. Under **When**, keep **As soon as you send it**, or pick a date and time. The time is in your site's time
   zone.
5. Write the **Subject**. Add **Preview text** if you want a line inboxes show after it.

![The Audience step with the To row (1), When (2) and Review & send (3) marked, and the Newsletter list chosen](/images/getting-started/quick-start-audience.png)

## 5. Review and send

1. Choose **Review & send** at the top right. For a scheduled campaign the button says
   **Review & schedule**.
2. Read the checks. Anything in red must be fixed before you can send; the others are worth a look. Each check
   has a button, such as **Fix** or **Send test**, that takes you to what needs it.
3. Drag **Slide to send** (or **Slide to schedule**) to the end.

![The review panel: 1.4K will receive this, 138 left out, three checks to look at, and Slide to send](/images/getting-started/quick-start-review.png)

The campaign goes out in batches in the background. Open it from **Emails → Campaigns** to
follow opens and clicks.

## Next steps

- Welcome new subscribers with an [automation](/automations/). The **Welcome series** template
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
