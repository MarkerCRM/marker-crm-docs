---
title: Import contacts
description: Bring contacts in from a CSV file, your WordPress site or another email service, with the right status and no duplicates.
sidebar:
  order: 6
---

Import brings contacts in from a CSV file, from your own site (WordPress users, WooCommerce, FluentCRM, Jetpack CRM) or from another service (Mailchimp, Kit, MailerLite, ActiveCampaign). It runs in the background.

**WordPress users** and **WooCommerce** are listed only for people WordPress lets see the site's users, such as administrators. **FluentCRM** and **Jetpack CRM** are listed only for WordPress administrators, because a move also brings settings, webhooks and action links across.

## Import a CSV file

1. Go to **Contacts** and choose **Import** at the top right. The import drawer opens on **Source**.
2. Under **From a file**, choose **CSV file**.

   ![The import drawer on Source, with the step trail at the top and CSV file pointed out above the site and service sources](/images/contacts/import-sources.png)

3. Drop your file on **Drop a CSV here**, or choose **Browse files**. The first row must be column headings. The drawer shows the file name and how many rows it has; **Choose another file** swaps it.

   ![A CSV file uploaded on the Source step, showing its name, 5 rows and Choose another file](/images/contacts/import-upload.png)

4. Choose **Continue**.
5. On **Map**, choose the contact field for each column, or leave it as **Not imported**. Columns with familiar headings, such as *E-mail* or *Zip*, are matched for you.
6. Set the import options beside the mapping (see below), then choose **Continue**.

   ![The Map step: each CSV column with a sample value and its contact field, and the import options on the right](/images/contacts/import-map.png)

7. On **Review**, check **Found**, **New** and **Already here**, and **A preview of what will be saved**. Choose **Start import**.

   ![The Review step with the Found, New and Already here counts, two preview rows and the Start import button](/images/contacts/import-review.png)

### Mapping rules

- **Email** must be mapped. It is how contacts are matched, so **Continue** stays disabled until it is. When **Allow contacts with only a phone number** is on in [SMS & WhatsApp](/messaging/) <span class="pro-tag">Pro</span> settings, a phone column will do instead.
- **Tags** and **Lists** take one or more names in a cell, separated by `|`, `;` or `,`. Names that do not exist yet are created.
- **Company** links each contact to the company of that name, creating it if needed (when [Companies](/contacts/companies/) is on).
- A *Phone* column is matched to **SMS**, the contact's text-message number.
- Any [custom field](/contacts/custom-fields/) can be a target. **Create a custom field** makes a new one from a column.

## Import from your site or another service

1. Choose **Import** on **Contacts**, then choose a source under **From this site** or **From another service**.
2. For a service, paste its API key on **Connect**. The key is kept only while the import runs.
3. Choose what to bring in on **Configure**, such as which WordPress roles or which Mailchimp audience.
4. For each tag and list the source has, choose the name it is **Imported as**, or **Not imported**.
5. Check **Review** and choose **Start import**.

A source shows **Not installed** when its plugin is not active on your site.

### Move from FluentCRM

With FluentCRM active, a WordPress administrator sees **FluentCRM** under **From this site**. It brings across:

| On Configure | What comes across |
|---|---|
| **Tags**, **Lists**, **Custom fields** | As they are in FluentCRM. Custom fields not here yet are created. |
| **Companies and who works where** | Whole, with their custom fields. A company here by the same name is kept. |
| **Notes** | Notes written on contacts and companies, added once the contacts are in. Types FluentCRM shares with Marker CRM (note, call, meeting, email) keep theirs; any other becomes a note with its type in the title. FluentCRM's own activity log stays behind. |
| **Email templates and draft campaigns** | Templates go under **Emails → Templates** in a **FluentCRM** category, drafts under **Campaigns**. Unsubscribe, preference and business tags are rewritten to ours. One here by the same name is kept. |
| **Smart links** | FluentCRM Pro's smart links become [action links](/settings/action-links/) with the same slug, tags and lists. Links to them inside moved emails point here. Auto-login stays behind. |
| **Incoming webhooks** | Those that create contacts, with their lists, tags and status. Each gets a new URL: paste it into whatever sends to it. |
| **Settings** | Business details, sender, email footer, sending speed and adding new WordPress users as contacts. Only what you have not set here is filled. |

Each contact keeps the status they had in FluentCRM. Anyone still waiting to confirm stays **Pending** and is not
sent a confirmation email again: FluentCRM already asked them. The same goes for a move from Jetpack CRM.

Automations, sequences, segments and campaigns already sent stay in FluentCRM: rebuild them here. Running the
move again adds only notes written since the last time.

## Import options

| Option | What it does |
|---|---|
| **Status for new contacts** | The email status every new contact gets: **Subscribed**, **Pending**, **Unsubscribed** or **Transactional**. Contacts already here keep their status. |
| **Email them a confirmation link** | For **Pending** only. Sends each one the double opt-in email. Unticked, they stay Pending and get no email. |
| **Keep the status each contact has there** | For a service or plugin that has its own statuses. Someone who unsubscribed, bounced or complained there stays that way. |
| **Existing contacts** | **Skip them**, **Update them** (write every mapped column), or **Only fill empty fields**. |
| **Update their status too** | Off by default. Turn it on only when the file's status is the one you want. |
| **Add tags** / **Add to lists** | Added to every new and updated contact. |
| **Let these contacts enter automations** | Off by default, so a large import does not email everybody in it. |

:::caution[Consent is yours to prove]
Import as **Subscribed** only people who agreed to get your email. Customers who never opted in should come in as **Transactional**. They can still get direct emails, but no campaigns.
:::

## Follow the import

A progress bar shows how many rows are done, and how many were created, updated, skipped or failed so far. You can close the drawer: the import continues in the background, and a chip in the header shows its progress from any screen. Choose the chip to reopen the import where it has got to. **Stop the import** cancels it, and the rows already imported stay.

When it finishes, you see how many contacts were **Created**, **Updated**, **Skipped** and **Failed**. If rows failed, **Download failed rows** gives you a CSV with the reason for each. Fix them and import that file. **Import another file** starts again, and **Done** closes the drawer.

## Good to know

- An import, its progress and its failed rows belong to the person who started it. Only they and WordPress administrators can follow, stop or download from it.
- With **Skip them**, contacts already here do not get the tags, lists or companies you chose either.
- Commas, semicolons, tabs and pipes all work as separators. A file not saved as UTF-8 is converted for you.
- Only CSV is accepted. Save a spreadsheet as `.csv` first.
- The uploaded file is deleted after the time set under **Settings → Privacy and data → Uploaded files**, 24 hours by default.
- **Download a sample file** under the upload box gives you a CSV with the usual columns.
- While **Counting who is new and who is already here…** shows on **Review**, the counts are still being worked out. With **Skip them**, Review warns how many contacts already here will be skipped.

## If something goes wrong

- **The import does not move:** imports run on the background queue. Under **Settings → Tools → Background jobs**, copy the cron command and run it every minute in your hosting panel.
- **Import is missing:** you need the import permission.
- **FluentCRM or Jetpack CRM is not listed:** moving in needs a WordPress administrator.
