---
title: Templates
description: Whole emails to start from, added from the template library or made yourself, sorted by category and moved between sites as .json files.
sidebar:
  order: 2
---

A template is a whole email to start from: its blocks, design and footer. Starting from one copies it, so changing the
template later changes none of the emails made from it. Templates live under **Emails → Templates**.

![The Templates list with the Category filter and the Import and Add template buttons](/images/emails/templates-list.png)

## Find a template

The list shows each template's **Name** with its category, how many campaigns **Used** it, and when it was **Last
modified**. To narrow it, choose a **Category**. **Search templates…** looks at names and categories. Click the eye on a row to preview the template as it is sent: with the footer, your logo, and each variable showing its fallback, such as "there" for the first name.

Marker CRM ships no templates of its own: add ready-made ones from the [template library](#add-a-template-from-the-library-or-from-scratch),
or make your own. Every template in the list is yours to edit, duplicate, export or delete.

![A template's ⋮ menu open, with Edit, Use in a campaign, Duplicate, Export and Delete](/images/emails/templates-row-menu.png)

## Make a template

- **From scratch:** click **Add template**, then **Start from scratch**, click the pencil to name it, choose or type a **Category** in the toolbar,
  write it and click **Save template**.
- **From an email you are writing:** in the block editor, choose **Save as template** from the **⋮** menu. Give it a
  **Name** and a **Category** and click **Save template**.
- **From another template:** choose **Duplicate** from its **⋮** menu.

To see it in an inbox, click **Test email** in the editor, enter an address and click **Send**. It sends what is on screen,
saved or not, with the template's name as the subject, to any address. Nothing is saved or counted.

![A template open for editing, with the name, the Category box and Save template pointed out](/images/emails/template-editor.png)

![The Save as template drawer with Name, Category and Save template](/images/emails/template-save.png)

Typing a new category creates it. A template without one shows **Uncategorized**.

## Manage categories

1. Open the **Category** filter.
2. Click **Manage categories…**.
3. Click the pencil to rename a category, or the bin to remove it.

![The Manage categories drawer listing each category with how many templates use it, and rename and remove buttons](/images/emails/templates-categories.png)

Renaming moves every one of your templates in that category. Removing it keeps the templates, with no category.

## Use a template

- **In a new campaign:** choose **Use in a campaign** from the template's **⋮** menu.
- **In any email:** click **Templates** in the editor toolbar. On **My templates**, pick one and click **Use this template**. On **Template library**, choose **Import** on a template from markercrm.com: it is saved among your templates and used straight away.

![The Start from a template drawer showing the Northwind templates as previews](/images/emails/template-picker.png)

:::caution
**Use this template** replaces what is already written in the email. The subject, audience and schedule stay.
:::

## Add a template from the library or from scratch

Click **Add template** on **Emails → Templates**. The **Add a template** drawer shows:

- **Start from scratch**, the first card: a blank email in the block editor.
- **The template library**: ready-made emails published on markercrm.com, such as a welcome, a newsletter, a sale, a review request and a birthday, each shown as a picture of the email. Search them or filter by **Category**. Point at a template to see **Import**, which adds it, and **Preview**, which opens the template's page on markercrm.com: a full picture of it, when to use it and how to make it yours. The library shows 16 templates a page, or 15 beside **Start from scratch**, so each row is full.

![The Add a template drawer with search and Category at the top, then Start from scratch and the library as pictures of each email](/images/emails/templates-import.png)

A library template is added to your own with its name, category and email, and opens in the editor ready to change. Its images keep their addresses, so they show exactly as they do in the library.

Most templates are free. A template marked **Pro** is added with [Marker CRM Pro](/add-ons/); without it, clicking one shows what Pro adds instead.

## Import a file

Click **Import** on **Emails → Templates** and choose a `.json` file exported from Marker CRM, from this site or another. To get one, choose **Export** from a template's **⋮** menu. The template is added to your list.

:::note
The library is fetched from markercrm.com only when you open it. The request sends nothing about your site: no address, email, contacts or licence key. While it is open, your browser shows the template pictures from markercrm.com.
:::

## Good to know

- **Import a file** takes only files exported from Marker CRM. Files from other email tools are not accepted.
- If the library cannot be reached, the drawer says so with **Try again**. Importing a file and starting from scratch still work.
- Images in an imported template are linked, not copied. They show for as long as the first site keeps them.
- Deleting a template cannot be undone. Emails already made from it keep their content. Tick several to delete them together.
- Templates are written with blocks. **Save as template** is not offered in the Text or Custom HTML editor.
- For text message templates, see [SMS and WhatsApp](/messaging/).
