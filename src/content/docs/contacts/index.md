---
title: Contacts
description: Find, add, edit and delete contacts, read a contact's record, and see what each email status allows.
sidebar:
  order: 4
---

A contact is one person, known by their email address. Open **Contacts** in the sidebar to find, add and manage them.

## Find contacts

Open **Contacts** in the sidebar. The table lists everyone, newest first, and **New contact** adds one.

![The Contacts screen, with Contacts selected in the sidebar and the New contact button pointed out](/images/contacts/contacts-list.png)

The bar above the table finds and shapes what you see:

![The Contacts toolbar with numbered markers on the search box, the filter buttons, the Advanced filter switch and the three table buttons](/images/contacts/contacts-toolbar.png)

1. **Search name or email…** matches names and addresses as you type.
2. **Status** shows only contacts with the statuses you tick, such as **Subscribed** or **Pending**.
3. **Tags** shows contacts with any of the tags you choose.
4. **Lists** shows contacts in any of the lists you choose.
5. **More filters** adds **Type** (lead or customer) and, when [Companies](/contacts/companies/) is on, **Company**.
6. **Advanced filter** <span class="pro-tag">Pro</span> swaps these filters for the condition builder that [segments](/contacts/segments/) use. Choose **Apply** to see who matches, or **Save as segment** to keep the conditions.
7. **Columns** adds or hides columns such as **Name**, **Phone**, **Company**, the address fields and your [custom fields](/contacts/custom-fields/).
8. **Compact rows** fits more contacts on the screen.
9. **Export contacts** <span class="pro-tag">Pro</span> downloads the contacts you are looking at. See [Export contacts](/contacts/export/).

Filters are kept in the page address, so you can bookmark a filtered view. **Clear filters** shows everyone again.

Some filters need a permission of their own, and are ignored without it: **Company** and company conditions need **Companies → View**, deal conditions **Deals → View**, automation and sequence conditions **Automations → View**, a saved segment **Tags, lists & segments → View**, and **WordPress role** the WordPress right to list users.

## Change many contacts at once

Tick the contacts you want, or the box in the header for the whole page. The bulk bar opens at the bottom of the screen.

![Three contacts ticked and the bulk bar open at the bottom, with Tags, Lists, Status, Export, More and Delete selected](/images/contacts/contacts-bulk.png)

- **Tags** (or press **T**) adds or removes tags.
- **Lists** (or press **L**) adds or removes lists.
- **Status** (or press **S**) changes their email status.
- **Export** <span class="pro-tag">Pro</span> downloads the selected contacts.
- **More** has **Change contact type**, **Add to company** and **Remove from company** (when Companies is on), **Update custom field**, **Add to automation** <span class="pro-tag">Pro</span> and **Add to email sequence** <span class="pro-tag">Pro</span>.
- **Delete selected** deletes them, after you confirm.

The **×** at the left of the bar clears the selection.

## Add a contact

1. Choose **New contact**. The form opens at the side of the screen.
2. Enter the **Email**. It is the only required field. When **Allow contacts with only a phone number** is on in [SMS & WhatsApp](/messaging/) <span class="pro-tag">Pro</span> settings, a **Phone** will do instead: the contact then gets texts but no email.
3. Fill in what else you know: **Prefix**, **First name**, **Last name**, **Phone**, **Date of birth**, and **Company** when Companies is on.
4. Under **Segmentation**, set the **Status** and choose **Tags** and **Lists**. Type a new name to create a tag or list on the spot.
5. Tick **Add address info** or **Add custom fields** to show those fields.
6. Choose **Add**, or press **⌘/Ctrl + Enter**.

A **Phone** added here starts as **Subscribed** for SMS, and for WhatsApp when <span class="pro-tag">Pro</span> messaging is on. Change it on the contact's page if they have not agreed to messages.

![The New contact form, with Basic information, Segmentation, and the Add address info and Add custom fields boxes](/images/contacts/contact-new.png)

You can type a date instead of picking it: 05/14/1990, 14.05.1990 and May 14, 1990 all work. In 05/04/1990, day or month comes first to match your site's date format.

If the email already belongs to a contact, that contact is updated instead. To edit a contact later, choose **Edit** on their record or in the row menu (**⋮**), then **Save**.

## The contact's record

Choose a contact's email in the table to open their record. The arrows in the header move to the previous and next contact in the table you came from.

![A contact's record: the header with status, type, tags and lists, and the tabs from Overview to Automations](/images/contacts/contact-record.png)

The header shows the **Email status** and **Contact type**, which you can change in place, their **Tags** and **Lists** (choose **+** to add one, **×** to remove it), and buttons for **AI summary** (with the [AI Assistant](/ai/assistant/)), **Edit** and more actions (**⋯**). **Additional information** at the side lists their companies and, with add-ons, their deals, tasks and files.

| Tab | What it shows |
|---|---|
| **Overview** | Basic information, address and custom fields. |
| **Activity** | Everything about them, newest first. **Add activity** logs a note, call, meeting or email. |
| **Deals** | Their deals, when the Deals add-on is on. |
| **Files** | Their files, when the Files add-on is on. |
| **Emails** | Emails sent to them, with opens and clicks. **Send email** writes a direct email. |
| **Purchases** | Their orders, when a store is connected. |
| **Automations** | Automations and sequences they are in or have been through. |

Pro adds tabs such as **Messages**, **Memberships** and **Courses**.

## Email statuses

| Status | What it means |
|---|---|
| **Subscribed** | They agreed to hear from you. They get campaigns, automations and direct emails. |
| **Pending** | Waiting for them to click the double opt-in link. No marketing email. |
| **Transactional** | Never opted in to marketing. Direct emails only. |
| **Unsubscribed** | They unsubscribed. |
| **Bounced** | Their address bounced. |
| **Complained** | They marked one of your emails as spam. |
| **Spammed** | Marked as a spam sign-up. |

A Pending contact's record shows **Send double opt-in email**, to send the confirmation again.

## Delete contacts

Delete a contact from its row menu or from **More actions → Delete contact** on its record. For several, tick them and use the bulk bar.

:::caution[Deleting is permanent]
There is no trash. Their notes, custom field values, company links and automation history go too. To stop emailing someone, set them to **Unsubscribed** instead.
:::

## Good to know

- Each email address belongs to one contact only.
- Tasks and deals stay when you delete a contact. They lose the link to that contact.
- A file attached only to the deleted contact is deleted too. A file also attached to another record stays.
- Moving a **Bounced** or **Complained** contact back to a sending status asks **Email this contact again?** first.
- A new contact whose email domain matches a company's domain is linked to that company.
