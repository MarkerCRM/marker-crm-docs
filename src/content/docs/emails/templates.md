---
title: Templates
description: Whole emails to start from, built-in or your own, sorted by category and moved between sites as .json files.
sidebar:
  order: 2
---

A template is a whole email to start from: its blocks, design and footer. Starting from one copies it, so changing the
template later changes none of the emails made from it. Templates live under **Emails → Templates**.

![The Templates list with your own templates first and the built-in ones after, the Type and Category filters, and the Import and New template buttons](/images/emails/templates-list.png)

## Find a template

The list shows each template's **Name** with its category, its **Type**, how many campaigns **Used** it, and when it
was **Last modified**. Your own templates come first. To narrow it:

1. **Type**: **All**, **Built-in** or **Custom**.
2. **Category**: any category in use. Built-in templates use **Onboarding**, **Updates**, **Product news**,
   **Promotion** and **Personal note**.

**Search templates…** looks at names and categories. Click the eye on a row to preview the template.

## Built-in and your own

Marker CRM comes with five built-in templates: **Welcome**, **Newsletter**, **Announcement**, **Special offer** and
**Plain letter**. You cannot edit or delete them. To change one, choose **Duplicate** from its **⋮** menu and edit the
copy. Your own templates are marked **Custom**.

![A custom template's ⋮ menu open, with Edit, Use in a campaign, Duplicate, Export and Delete](/images/emails/templates-row-menu.png)

## Make a template

- **From scratch:** click **New template**, click the pencil to name it, choose or type a **Category** in the toolbar,
  write it and click **Save template**.
- **From an email you are writing:** in the block editor, choose **Save as template** from the **⋮** menu. Give it a
  **Name** and a **Category** and click **Save template**.
- **From another template:** choose **Duplicate** from its **⋮** menu.

![A template open for editing, with the name, the Category box and Save template pointed out](/images/emails/template-editor.png)

![The Save as template drawer with Name, Category and Save template](/images/emails/template-save.png)

Typing a new category creates it. A template without one shows **Uncategorized**.

## Manage categories

1. Open the **Category** filter.
2. Click **Manage categories…**.
3. Click the pencil to rename a category, or the bin to remove it.

![The Manage categories drawer listing each category with how many templates use it, and rename and remove buttons](/images/emails/templates-categories.png)

Renaming moves every one of your templates in that category. Removing it keeps the templates, with no category.
Built-in templates keep their own categories.

## Use a template

- **In a new campaign:** choose **Use in a campaign** from the template's **⋮** menu.
- **In any email:** click **Templates** in the editor toolbar, pick one and click **Use this template**.

![The Start from a template drawer showing the Northwind templates and the built-in ones as previews](/images/emails/template-picker.png)

:::caution
**Use this template** replaces what is already written in the email. The subject, audience and schedule stay.
:::

## Export and import

To copy a template to another site:

1. Choose **Export** from the template's **⋮** menu. A `.json` file downloads.
2. On the other site, open **Emails → Templates** and click **Import**.
3. Drop the `.json` file in the drawer, or click **Browse files**.

![The Import a template drawer with the drop area, Where the file comes from and What it holds](/images/emails/templates-import.png)

The template is added with its name, category and email, ready to edit. One template goes in each file.

## Good to know

- **Import** takes only files exported from Marker CRM. Files from other email tools are not accepted.
- Images in an imported template are linked, not copied. They show for as long as the first site keeps them.
- Deleting a template cannot be undone. Emails already made from it keep their content. Tick several to delete them together.
- Templates are written with blocks. **Save as template** is not offered in the Text or Custom HTML editor.
- For text message templates, see [SMS and WhatsApp](/messaging/).
