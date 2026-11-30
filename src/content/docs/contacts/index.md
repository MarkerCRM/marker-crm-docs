---
title: Contacts
description: Find, add, edit and delete contacts, read a contact's record, and see what each email status allows.
sidebar:
  order: 1
---

A contact is one person, known by their email address. Open **Contacts** in the sidebar to find, add and manage them.

## Find contacts

![The Contacts table with status pills, a search box, filter buttons and columns for Email, Tags, Lists, Status and Added](/images/placeholder.svg)

- **Search name or email…** matches names and addresses.
- The status pills (**All**, **Subscribed**, **Pending** and the rest) show only contacts with that status.
- The filter buttons narrow the table by **Type**, **Tags**, **Lists** and, when [Companies](/contacts/companies/) is on, **Company**.
- **Advanced filter** <span class="pro-tag">Pro</span> swaps the quick filters for the condition builder that [segments](/contacts/segments/) use. Choose **Apply** to see who matches, or **Save as segment** to keep the conditions.
- The column picker adds columns such as **Name**, **Phone**, **Company**, the address fields and your [custom fields](/contacts/custom-fields/).

Filters are kept in the page address, so you can bookmark a filtered view.

## Change many contacts at once

Tick contacts to open the bulk bar. You can:

- add or remove **Tags** and **Lists**
- **Change status** or **Change contact type**
- **Add to company** or **Remove from company**, when Companies is on
- **Update custom field**
- **Add to automation** or **Add to email sequence** <span class="pro-tag">Pro</span>
- **Export** <span class="pro-tag">Pro</span> the selected contacts, or delete them

## Add a contact

1. Choose **New contact**.
2. Enter the **Email**. It is the only required field.
3. Fill in what else you know: **Prefix**, **First name**, **Last name**, **Phone**, **Date of birth**, and **Company** when Companies is on.
4. Under **Segmentation**, set the **Status** and add **Tags** and **Lists**. Type a new name to create a tag or list on the spot.
5. Open **Add address info** or **Add custom fields** if you need them.
6. Choose **Add**.

You can type a date instead of picking it: 05/14/1990, 14.05.1990 and May 14, 1990 all work. In 05/04/1990, day or month comes first to match your site's date format.

If the email already belongs to a contact, that contact is updated instead. To edit a contact later, choose **Edit** on their record or in the row menu, then **Save**.

## The contact's record

Choose a contact's email in the table to open their record. The arrows in the header move to the previous and next contact in the table you came from.

The header shows the **Email status** and **Contact type**, which you can change in place, plus their tags, lists and how many emails they **received**, **opened** and **clicked**.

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
