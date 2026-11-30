---
title: Files
description: Keep proposals, contracts and other files on contacts, companies and deals, preview them, and share them by link.
sidebar:
  order: 2
---

Files keeps the documents that belong to a record with it: a proposal on a deal, a signed contract on a company, a
screenshot on a contact. It is a free add-on. Turn on **Files** in [Add-ons](/add-ons/), and **Files** appears in the
menu and as a tab on each contact, company and deal.

![The Files page, listing every file with the record it is on, its size, who added it and when](/images/placeholder.svg)

## Add a file to a record

1. Open a contact, company or deal and click its **Files** tab.
2. Click **Upload**.
3. Under **Associate with**, the record you are on is filled in. Add a **Contact**, **Company** or **Deal** too if
   the file belongs on them.
4. Drop the files in, or click **Browse files**.

One file can be on a contact, a company and a deal at once. It is stored once and shows on each.

To attach files to an activity, click **Attach files** in **Add activity**. They show on the timeline, and on the
**Files** tab marked **On an activity**. Deleting the activity deletes them too.

## Preview, rename or delete a file

Click a file's name to open the preview. Images, PDFs, video and audio show in place; plain text and CSV show their
first 100 KB. Other files, such as Word or Excel, show **No preview for this kind of file** and a **Download** button.

- **Related to** lists the records the file is on. Click **Change** to add or remove one, then **Save**.
- The row menu (⋮) on the **Files** page has **Preview**, **Rename**, **Download** and **Delete**.
- **Delete** removes the file from every record and from storage. There is no undo.

## Share a file by link

1. Open the file's preview.
2. Turn on **Share link**.
3. Click the copy button at the end of the link.

Anyone with the link can open the file without signing in. A new link expires in 7 days. The menu beside it sets
**Never expires**, **1 day**, **7 days** or **30 days**, from today. Turn **Share link** off to stop the link at
once. Turning it on again makes a new link.

## Files settings

Turn the add-on on, then click the gear icon (**Configure**) on its card in **Add-ons**.

| Setting | What it does |
|---|---|
| **Storage** | Where new files go: **Uploads folder**, **Amazon S3** or **Cloudflare R2**. Files already added stay where they are. |
| **Amazon S3** | **Region**, **Bucket**, **Access key ID** and **Secret access key** of a user who may put, get and delete objects in the bucket. |
| **Cloudflare R2** | **Account ID**, **Bucket**, and the **Access key ID** and **Secret access key** of an R2 API token with Object Read & Write. |
| **Allowed types** | The kinds of file people may add. HTML, SVG and scripts are never allowed. |
| **Largest file** | In MB. Your server's own limit, shown under the field, still applies. |

With S3 or R2, click **Test connection** before you save. It writes, reads and deletes a small file, then says
**Connected. Files can be stored there.** or gives the storage's own reason.

:::caution[Keep the storage credentials]
If you remove the credentials of a storage that still holds files, those files cannot be opened until you add them
back.
:::

## Who can see a file

Anyone who can see one of a file's records can see and download the file. Adding a file needs the right to edit that
kind of record; deleting needs the right to delete one of its records. A file on no record is visible to everyone
who uses the CRM.

## Good to know

- When a record is deleted, its files stay on their other records. A file on no other record is deleted with it.
- While the Files add-on is off, share links do not work.
- The secret access key is stored encrypted and never shown again. Leave the dots as they are to keep it.

## If something goes wrong

- **This type of file is not allowed.**: tick its type under **Allowed types**.
- **Files can be up to 10 MB.** (or your limit): the file is larger than **Largest file**.
- **This link has expired**: the link ran out or was switched off. Turn **Share link** on again for a new one.
