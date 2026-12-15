---
title: Companies
description: Turn on Companies, keep the businesses your contacts work for, and link contacts to them.
sidebar:
  order: 5
---

Companies keep the businesses your contacts work for, so you can see everyone at one company together. It is an add-on, off until you turn it on.

## Turn Companies on

1. Open **Add-ons** in the sidebar.
2. Switch on **Companies**.

**Companies** now shows as a tab under **Contacts**. Switching it off hides companies everywhere, but keeps the data for when you switch it on again.

## Types and industries

Open **Add-ons** and choose **Companies** to manage the **Types** and **Industries** your companies can have. Types start as Prospect, Customer, Partner, Vendor and Other.

![The Companies add-on page with the on switch, and the Types tab listing each type and how many companies use it](/images/contacts/company-settings.png)

- **New type** (or **New industry**) adds one. **Search types…** finds one.
- **Used by** shows how many companies have it.
- Drag a row by its handle, or use **Move up** and **Move down** in its menu, to change the order the pickers show.
- The row menu (**⋮**) has **Rename** and **Delete**. Companies that had a deleted type or industry are left without one.

## Add a company

1. Go to **Contacts → Companies** and choose **New company**.
2. Enter the **Name**. It is the only required field.
3. Fill in what you know: **Logo**, **Website**, **Email**, **Phone** and an **Owner** from your WordPress users.
4. Under **Business details**, set the **Industry**, **Type**, **Employees**, **Annual revenue** and **Description**.
5. Open **Add address info**, **Add social profiles** or **Add custom fields** if you need them.
6. Choose **Add**, or press **⌘/Ctrl + Enter**.

![The New company form with Logo, Name, Website, Email, Phone, Owner and the Business details section](/images/contacts/company-new.png)

The domain of the **Website** is stored with the company. It is what links new contacts to the company by their email.

## Find companies

Go to **Contacts → Companies**. The table shows each company with its **Owner**, **Industry**, **Type**, **Employees** and **Contacts**.

![The Companies screen with numbered markers on the search box, the Type, Industry and More filters buttons, the Columns and Export companies buttons, and Import, beside New company](/images/contacts/companies-list.png)

1. **Search name or domain…** finds a company by either.
2. **Type** shows only companies of one type.
3. **Industry** shows companies in the industries you choose.
4. **More filters** narrows by number of **Employees**.
5. **Columns** adds columns such as **Revenue**, **Website**, **Domain**, **Added**, the address fields and company custom fields.
6. **Export companies** <span class="pro-tag">Pro</span> downloads the companies you are looking at.
7. **Import** brings companies in from a CSV file (see below).

Tick companies to **Set industry**, **Set type**, **Export** <span class="pro-tag">Pro</span> or **Delete selected**.

## Link contacts to a company

A contact can belong to more than one company. One of them is their **Primary** company.

- **From the contact:** the **Companies** panel on their record lists their companies. Add one there, or choose **Create a company**. Each company's menu has **Make primary** and **Remove from company**.
- **From the company:** in its **People** tab, choose **Add existing** or **New contact**.
- **In bulk:** tick contacts on **Contacts** and choose **Add to company**.
- **By email domain:** a new contact whose email domain matches a company's domain is linked to it.
- **On import:** map a CSV column to **Company**. A company with that name is used, or created.

Linking or unlinking a contact needs the **Edit** permission for **Contacts** and the **View** permission for **Companies**. A company's **People** tab needs **View** for both. Without **Companies → View**, a company you pick when adding or editing a contact is not linked, and company filters on **Contacts** are ignored.

## A company's record

The header shows the logo, name, **Type** (change it in place), website, email, when it was added and how many **People** work there, with **AI summary** (with the [AI Assistant](/ai/assistant/)), **Edit** and more actions (**⋯**). The **Company** panel at the side holds the **Industry**, **Employees**, **Annual revenue**, **Phone** and **Owner**, then **About**, **Address**, **Social links** and **Custom fields**.

![A company's record: the header with its type and AI summary, the People tab selected among People, Activity, Deals and Files, and the Company panel on the right](/images/contacts/company-record.png)

| Tab | What it shows |
|---|---|
| **People** | Its contacts, with **Search people** and a column picker. **Add existing** or **New contact** adds one. Tick contacts to add or remove tags and lists, change their status or type, **Remove from company**, or delete them. |
| **Activity** | Notes, calls and meetings logged against the company. **Add activity** logs a new one. |
| **Deals** | Its deals, when the Deals add-on is on. |
| **Files** | Its files, when the Files add-on is on. |

## Import companies

On **Contacts → Companies**, choose **Import**. It works like [importing contacts](/contacts/import/), with **Name** required. Companies are matched by name, so an existing company is skipped or updated, not duplicated.

With **Add the owner as a contact** ticked, the owner email and name columns also create a contact linked to the company. These contacts start as **Transactional**, because a column in a file is not consent to market to them.

## Delete a company

Delete from the row menu, the bulk bar, or **More actions → Delete company** on its record. The company is removed. Its contacts stay, without that company. Tasks and deals stay too, unlinked from it.

## Good to know

- Shared mailbox domains such as gmail.com and outlook.com never link a contact to a company.
- Removing a contact from a company keeps both the contact and the company.
- Deleting a company cannot be undone.
- [Exporting companies](/contacts/export/#export-companies) needs Pro.
