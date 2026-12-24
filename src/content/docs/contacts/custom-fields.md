---
title: Custom fields
description: Add your own fields to contacts, companies and deals, and see where they show up.
sidebar:
  order: 3
---

Custom fields hold what a record has no built-in place for, such as a renewal date, a lead source or an account tier. Go to **Settings → Custom fields**.

The tabs at the top choose whose fields you see: **Contacts**, plus **Companies** and **Deals** while those add-ons are on. Each has its own fields.

![The Custom fields screen with the Contacts, Companies and Deals tabs, the New field button and a row's drag handle pointed out, and columns for Label, Slug, Group, Type and Created](/images/contacts/custom-fields-list.png)

Each row shows the field's **Label**, **Slug**, **Group**, **Type** and when it was **Created**. **Search fields…** finds a field by label, slug or group.

## Add a field

1. Choose **New field**.
2. Enter a **Label**, the name people see, such as *Renewal date*.
3. Check the **Slug**. It is made from the label and cannot be changed after saving.
4. Choose a **Type** (see below).
5. Choose a **Group** if you like. To make a new one, type its name and choose **Create group**.
6. Add **Help text** if the field needs explaining. It shows under the field.
7. For a type with choices, fill in the **Options**. Choose **Add option** for each one more. You need at least two.
8. Tick **Required** if the field must be filled in.
9. Choose **Add**, or press **⌘/Ctrl + Enter**.

![The New field form for a Dropdown called Grind size, with Help text and three options filled in and Add option pointed out](/images/contacts/custom-field-new.png)

You can also manage contact fields from a contact's **Overview** tab: choose **Configure** beside the custom fields.

## Field types

| Type | Holds |
|---|---|
| **Single line text** | A short piece of text |
| **Paragraph** | Longer text over several lines |
| **Number** | A number |
| **Date** | A date. You can type it or pick it on the calendar. |
| **Date and time** | A date and a time, to the minute, on your site's clock. Segments compare it by its day, like a **Date**. |
| **Dropdown** | One choice from a list |
| **Multi-select** | Several choices from a list |
| **Radio buttons** | One choice, shown as buttons |
| **Checkboxes** | Several choices, shown as checkboxes |
| **Yes / no** | A single tick box |
| **Email** | An email address |
| **URL** | A web address |
| **Phone** | A phone number |

## Order and group fields

The order on this screen is the order fields appear on a record. Drag a row by its handle, or use **Move up** and **Move down** in its menu.

A group puts related fields under one heading on the record and in the contact form. Fields with no group show as **Ungrouped**. A group exists while at least one field uses it.

## Where custom fields show up

- **A contact's record**, in the **Overview** tab, where you can change values in place.
- **The contact form**, under **Add custom fields**.
- **The contacts table**, as columns from the column picker.
- **Bulk changes:** tick contacts and choose **Update custom field**.
- **[Segments](/contacts/segments/)** <span class="pro-tag">Pro</span>, as conditions that suit the field's type.
- **[Import](/contacts/import/)** and **[Export](/contacts/export/)**, as columns.
- **Automations:** the **Update contact fields** step <span class="pro-tag">Pro</span> sets a value. A **Date** or **Date and time** field can start the **A date on the contact** trigger <span class="pro-tag">Pro</span>, or end a **Wait** step. Both count from the field's day, at the time the step sets.

## Edit, duplicate or delete a field

**Edit** changes everything except the slug. **Duplicate** makes a copy with *(copy)* added to the label.

:::caution
**Delete** removes the field and every value stored in it, from every record. It cannot be undone. Check any segment or automation that used the field first.
:::

## Good to know

- A slug cannot be the name of a field the CRM already has, such as `first_name` or `email`.
- Custom fields are not merge tags in emails.
- You need the permission to view fields to open this screen.
