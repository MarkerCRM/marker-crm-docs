---
title: Export contacts
description: Download contacts or companies as a CSV or JSON file, with the people and columns you choose.
sidebar:
  badge: {text: Pro, variant: note}
  order: 8
---

:::note[Marker CRM Pro]
Export needs Marker CRM Pro. Without it, the export drawer explains what it does and how to upgrade. [Import](/contacts/import/) works without Pro.
:::

Export builds a file of your contacts for a spreadsheet, a backup or another tool. You choose who goes in, which columns, and the format.

## Export contacts

1. Go to **Contacts**.
2. Choose **Export contacts**, the download button in the table's toolbar. To export only some contacts, tick them first and choose **Export** in the bulk bar.
3. Under **Who to export**, choose who goes in. The number of contacts is shown beside your choice.
4. Under **Columns**, tick the columns you want, or **All columns**.
5. Under **Format**, choose CSV or JSON.
6. Check the summary beside the button, such as *40 contacts · 5 columns*, and choose **Export**.
7. When **Your file is ready** shows, choose the file name to download it.

![The Export contacts drawer with numbered markers on Who to export (a segment chosen, 40 contacts), Columns, and Format](/images/contacts/export-drawer.png)

You can leave the page while the file is built. **Stop the export** cancels it and keeps nothing; **Start again** returns to the form. Once the file is ready, **Export something else** does the same.

The file is yours: other people can neither open nor delete it, except site administrators.

## Who to export

| Choice | Who goes in |
|---|---|
| **The contacts you selected** | The contacts you ticked. Shown only when you came from a selection. |
| **Every contact** | All contacts. |
| **A segment** | Everyone in the [segment](/contacts/segments/) you pick under **Segment**. |

When the contacts table is filtered by a segment, the download button reads **Export this segment** and starts with that segment chosen.

To export a very large list in pieces, use **Export at most** and **Skip the first**. For example, export the first 50,000, then skip the first 50,000 for the next file. Leave both empty for everyone.

## Columns

Columns are grouped. Tick a group's name to take all of its columns.

| Group | Columns |
|---|---|
| **Contact** | **Email**, **SMS**, **WhatsApp**, **First name**, **Last name**, **Prefix**, **Job title**, **Status**, **Contact type**, **Source** |
| **Address** | The address lines, **City**, **State**, **Postal code**, **Country**, **Date of birth** |
| **Organise** | **Tags**, **Lists**, and **Company** when [Companies](/contacts/companies/) is on |
| **Record** | **ID**, **Created**, **Updated** |
| **Custom fields** | Your [custom fields](/contacts/custom-fields/) |

**Reset** goes back to the default set: **Email**, **First name**, **Last name**, **Status** and **Tags**.

## Format

| Format | Use it for |
|---|---|
| **CSV — opens in any spreadsheet** | Spreadsheets. Tags, lists and multi-choice fields share one cell. |
| **JSON — keeps tags and multi-value fields as lists** | Another program. |

## Export companies

With [Companies](/contacts/companies/) on, the download button on **Contacts → Companies** opens the same drawer for companies. Under **What to export**, choose **Every company** or **The companies you selected**, then company columns such as the owner and social profiles.

:::caution[The file holds personal data]
An export contains everything you ticked about everyone in it. Store and share it with care.
:::

## Good to know

- You need the export permission. Administrators have it.
- In a CSV, a cell that starts with `=`, `+`, `-` or `@` gets a leading apostrophe, so a spreadsheet does not run it as a formula. Marker CRM's import removes it again.
- The copy on your server is deleted after the time set under **Settings → Privacy and data → Uploaded files**, 24 hours by default.

## If something goes wrong

- **The export does not move:** exports run on the background queue. Under **Settings → Tools → Background jobs**, copy the cron command and run it every minute in your hosting panel.
- **No download button:** you do not have the export permission. Ask an administrator.
