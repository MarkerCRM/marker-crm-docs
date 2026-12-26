---
title: Files
description: Keep proposals, contracts and other files on contacts, companies and deals, preview them, and share them by link.
sidebar:
  order: 2
---

Files keeps the documents that belong to a record with it: a proposal on a deal, a signed contract on a company, a
label design on a contact. It is a free add-on. Turn on **Files** in [Add-ons](/add-ons/), and **Files** appears in the
menu and as a tab on each contact, company and deal.

## Find a file

Open **Files** in the sidebar. The table lists every file you may see, newest first, with the records it is on, its
size, who added it and when.

![The Files page, with Files selected in the sidebar and the Add files button pointed out](/images/add-ons/files-list.png)

- **Search files…** matches file names.
- **Type** shows only images, documents, spreadsheets and the other kinds you tick.
- **Related to** shows only files on contacts, companies or deals.
- A link icon beside a name means the file is shared by link.

Tick files and choose **Delete selected** in the bar at the bottom to delete several at once.

## Add a file

1. Open a contact, company or deal and choose its **Files** tab, then **Upload**. From the **Files** page, choose
   **Add files** instead.
2. Under **Associate with**, the record you are on is filled in. Add a **Contact**, **Company** or **Deal** too if
   the file belongs on them.
3. Drop the files in, or choose **Browse files**.

![A contact's Files tab, with the tab and the Upload button pointed out](/images/add-ons/files-tab.png)

![The Add files panel: Associate with, with Contact, Company and Deal, and the drop area with Browse files](/images/add-ons/files-add.png)

On a record's tab you can also drop files straight onto the table. One file can be on a contact, a company and a deal
at once. It is stored once and shows on each.

To attach files to an activity, choose **Attach files** in **Add activity**. They show on the timeline, and on the
**Files** tab marked **On an activity**. Deleting the activity deletes them too.

## Preview, rename or delete a file

Choose a file's name to open the preview. What it shows depends on the kind of file:

| File | Preview |
| --- | --- |
| Images (JPG, PNG, GIF, WebP, BMP), PDF, video and audio | Shown in place |
| CSV, TSV, Excel (`.xlsx`) and OpenDocument sheets (`.ods`) | A table of the first sheet, up to 200 rows and 50 columns |
| Plain text, Word (`.docx`) and OpenDocument text (`.odt`) | The text, up to 100 KB, without its formatting |
| Anything else | **No preview for this kind of file** and a **Download** button |

Excel and Word files over 10 MB are not previewed; download them instead. A spreadsheet shows the values as they are
stored, so a date shows as a number.

![A file's preview with the image shown, its type, size and who added it, and markers on Change and the Share link switch](/images/add-ons/files-preview.png)

1. **Related to** lists the records the file is on. Choose **Change** to add or remove one, then **Save**.
2. **Share link** makes a link anyone can open. See below.

**Download** and **Delete** sit at the bottom of the preview. The row menu (**⋮**) in the table has **Preview**,
**Rename**, **Download** and **Delete**.

![The row menu open on a file, with Preview, Rename, Download and Delete](/images/add-ons/files-row-menu.png)

**Delete** removes the file from every record and from storage, and its share link stops working. There is no undo.

## Share a file by link

1. Open the file's preview.
2. Turn on **Share link**.
3. Choose the copy button at the end of the link.

Anyone with the link can open the file without signing in. A new link expires in 7 days. The menu beside it sets
**Never expires**, **1 day**, **7 days** or **30 days**, from today. Turn **Share link** off to stop the link at
once. Turning it on again makes a new link.

## Files settings

Turn the add-on on, then choose the gear (**Configure**) on its card in **Add-ons**.

![The Files settings: the Storage card with Uploads folder, Amazon S3 and Cloudflare R2 and Test connection, then Allowed types and Largest file](/images/add-ons/files-settings.png)

| Setting | What it does |
|---|---|
| **Storage** | Where new files go: **Uploads folder**, **Amazon S3** or **Cloudflare R2**. Files already added stay where they are. |
| **Amazon S3** | **Region**, **Bucket**, **Access key ID** and **Secret access key** of a user who may put, get and delete objects in the bucket. |
| **Cloudflare R2** | **Account ID**, **Bucket**, and the **Access key ID** and **Secret access key** of an R2 API token with Object Read & Write. |
| **Allowed types** | **Images**, **Documents**, **Spreadsheets**, **Presentations**, **Archives**, **Audio** and **Video**, each listing its extensions. HTML, SVG and scripts are never allowed. |
| **Largest file** | In MB. Default 10. Your server's own limit, shown under the field, still applies. |

With **Uploads folder** chosen, a notice says whether visitors can reach the stored files. Marker CRM saves a small
test file in its private folders and tries to open it from outside, the way a visitor would:

| Notice | What it means |
|---|---|
| **Visitors cannot open the files kept in your uploads folder** | The test file could not be opened. Files are only reached through Marker CRM's permission checks. |
| **Visitors can open the files kept in your uploads folder** | Anyone with a file's address can download it. The notice gives the line to add to your nginx configuration, such as `location ^~ /wp-content/uploads/markercrm/ { deny all; }`. |
| **Whether visitors can open your stored files could not be checked** | The site could not reach its own uploads folder. If it runs on nginx, add the same line. |

The answer is kept for a day (an hour when it could not be checked). Choose **Check again** after changing your
server, and saving these settings checks again too.

With S3 or R2, choose **Test connection** before you save. It writes, reads and deletes a small file, then says
**Connected. Files can be stored there.** or gives the storage's own reason. Save with **Save changes** in the bar at
the bottom.

:::caution[Keep the storage credentials]
If you remove the credentials of a storage that still holds files, those files cannot be opened until you add them
back.
:::

## Who can see a file

Anyone who can see one of a file's records can see and download the file. Adding a file needs the right to edit that
kind of record; deleting needs the right to delete one of its records.

A file on no record, such as one added from the **Files** page with **Associate with** left empty, or one whose
records were all removed under **Related to**, is seen only by the person who added it and by people with the
**Settings** permission. Adding a file with no record needs the **Edit** permission for at least one kind of record.

## Good to know

- When a record is deleted, its files stay on their other records. A file on no other record is deleted with it.
- While the Files add-on is off, share links do not work.
- The secret access key is stored encrypted and never shown again. Leave the dots as they are to keep it.

## If something goes wrong

- **This type of file is not allowed.**: tick its type under **Allowed types**.
- **Files can be up to 10 MB.** (or your limit): the file is larger than **Largest file**.
- **No longer in storage** under a file's name: it was removed from the server outside Marker CRM. Delete it here, or
  add it again.
- **Visitors can open the files kept in your uploads folder**: add the line from the notice to your server's nginx
  configuration, or ask your host to, then choose **Check again**.
- **A file disappeared after you took it off its last record**: a file on no record is kept for whoever added it and
  for people with the **Settings** permission. Ask one of them to add it back to a record.
- **This link has expired**: the link ran out or was switched off. Turn **Share link** on again for a new one.
