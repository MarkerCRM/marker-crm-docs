---
title: Templates
description: Whole emails to start from, built-in or your own, sorted by category and moved between sites as .json files.
sidebar:
  order: 3
---

A template is a whole email to start from: its blocks, design and footer. Starting from one copies it, so changing the
template later changes none of the emails made from it. Templates live under **Emails → Templates**.

![The templates list with the Type and Category filters, each template's name, category, type, uses and preview eye](/images/placeholder.svg)

## Find a template

The list shows each template's **Name** with its category, its **Type**, how many campaigns **Used** it, and when it
was **Last modified**. To narrow it:

- **Type** — **All**, **Built-in** or **Custom**.
- **Category** — any category in use. Built-in templates use **Onboarding**, **Updates**, **Product news**,
  **Promotion** and **Personal note**.
- **Search templates…** — looks at names and categories.

Click the eye on a row to preview the template.

## Built-in and your own

Marker CRM comes with five built-in templates: **Welcome**, **Newsletter**, **Announcement**, **Special offer** and
**Plain letter**. You cannot edit or delete them. To change one, choose **Duplicate** from its **⋮** menu and edit the
copy. Your own templates are marked **Custom**.

## Make a template

- **From scratch:** click **New template**, name it in the top bar, choose or type a **Category**, write it and click
  **Save template**.
- **From an email you are writing:** in the block editor, choose **Save as template** from the **⋮** menu. Give it a
  **Name** and a **Category** and click **Save template**.
- **From another template:** choose **Duplicate** from its **⋮** menu.

Typing a new category creates it. A template without one shows **Uncategorized**.

## Manage categories

1. Open the **Category** filter.
2. Click **Manage categories…**.
3. Rename a category, or click **Remove category**.

Renaming moves every one of your templates in that category. Removing it keeps the templates, with no category.
Built-in templates keep their own categories.

## Use a template

- **In a new campaign:** choose **Use in a campaign** from the template's **⋮** menu.
- **In any email:** click **Templates** in the editor toolbar, pick one and click **Use this template**.

:::caution
**Use this template** replaces what is already written in the email. The subject, audience and schedule stay.
:::

## Export and import

To copy a template to another site:

1. Choose **Export** from the template's **⋮** menu. A `.json` file downloads.
2. On the other site, open **Emails → Templates** and click **Import**.
3. Drop the `.json` file in the drawer, or click to choose it.

The template is added with its name, category and email, ready to edit. One template goes in each file.

## Good to know

- **Import** takes only files exported from Marker CRM. Files from other email tools are not accepted.
- Images in an imported template are linked, not copied. They show for as long as the first site keeps them.
- Deleting a template cannot be undone. Emails already made from it keep their content.
- Templates are written with blocks. **Save as template** is not offered in the Classic or HTML editor.
- For text message templates, see [SMS and WhatsApp](/messaging/).
