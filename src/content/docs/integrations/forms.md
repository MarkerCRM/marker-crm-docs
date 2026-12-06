---
title: Form plugins
description: Turn submissions from Contact Form 7, WPForms, Ninja Forms, Fluent Forms and Kadence Blocks into contacts, with consent read from the form.
sidebar:
  order: 6
---

:::note[Marker CRM Pro]
Form integrations come with Marker CRM Pro. Without Pro, their rows show **In Pro**.
:::

Connect a form, and everyone who submits it becomes a contact, with the fields you map and the consent the form
asked for. Each integration starts on its own while its form plugin is active. A form you have not connected brings
no one.

## Connect a form

1. Open **Settings → Integrations** and click **Manage** on your form plugin. Choose **Forms** in the category menu
   to see only form plugins.

   ![Settings → Integrations filtered to Forms: Contact Form 7, WPForms, Ninja Forms, Fluent Forms and Kadence Blocks, each Active with a Manage button](/images/integrations/integrations-forms.png)

2. Under **Forms**, find the form. Use **Search forms** if you have many, and **Show more** at the bottom for the
   rest.
3. Click the form's name, or **Map fields** in the row's menu (**⋮**).

   ![The Fluent Forms Manage page: the Forms table with each form Not connected, and the row menu open with Map fields pointed out](/images/integrations/forms-list.png)

4. Turn on **Add submitters to the CRM**.
5. Under **Fields**, choose where each form field goes. The email field is required; the rest are up to you.
6. Choose the **Status for new contacts** and, if the form has one, the consent box under **Only if they tick**.
   Turn on **Fill in existing contacts** if you want details added to contacts already in the CRM.
7. Click **Save**.

![The form drawer for Contact Form Demo: Add submitters to the CRM, the Fields mapping with Email, First Name and Last Name matched and Other fields (8) folded, Status for new contacts, Only if they tick, Fill in existing contacts and the Use in emails tags](/images/integrations/form-connection.png)

The row then shows **Connected**, and its menu says **Edit mapping**. Fields are guessed from their labels the
first time, so check them before you save. Mapped fields come first; the rest wait under **Other fields**, and a
field set to **Not saved** is left out. A lone "Name" field fills **Full name**, which is split into first and last
name.

## Consent and status

| Setting | What it does |
|---|---|
| **Status for new contacts** | **Subscribed**, **Pending: sent a double opt-in email first**, or **Transactional: replies and form emails only**. **Subscribed** follows [Settings → Opt-in](/settings/opt-in/): with double opt-in on, the contact is **Pending** and gets the confirmation email first. |
| **Only if they tick** | The box that means consent. Someone new who leaves it unticked becomes transactional. **No box needed** applies the status to everyone. |
| **Fill in existing contacts** | Anyone can type an address, so a contact already in the CRM only gets the details they lack: empty fields are filled, nothing is overwritten. Off, they only get the consent. |

:::caution[Existing contacts only move up]
A form moves an existing contact up only from **Transactional** or no status. It never changes someone who is
subscribed, pending, unsubscribed, bounced, complained or marked an email as spam. Someone who unsubscribed rejoins
from the link in any email, not by ticking the box.
:::

When someone gives consent, the form's name and their IP address are saved with it.

## Start an automation on a form

1. Create an automation and choose the **Submits a form** trigger under your form plugin.
2. Under **Any of these forms**, choose the forms, or leave it on **Any connected form**.
3. Add your steps. To add lists or tags, use automation steps: they are not part of the mapping.

In that automation's emails, `{{form.title}}` prints the form's name, and a `{{form.…}}` tag per field prints what
the visitor typed. **Use in emails**, in the form's drawer, lists the tag for each field; click one to copy it.

## Contact Form 7

- Contact Form 7 fields have no labels, so most show by their name, such as `your-email`.
- Acceptance and checkbox fields can be the consent box. Choose it by hand.
- Only accepted submissions count: spam, a failed check or a missing acceptance brings no one.

## WPForms

- A **GDPR Agreement** field is chosen as the consent box on its own. A checkbox field can be chosen by hand.
- WPForms Pro's address field arrives as separate lines: address, city, state, postal code and country.
- Payment fields are never read.

## Ninja Forms

- Checkbox and list checkbox fields can be the consent box. Choose it by hand.
- A submission from the form builder's preview counts too.
- Submissions show on the contact's timeline as **Form submitted** when the form's Save action is on.

## Fluent Forms

- A **GDPR Agreement** field is chosen as the consent box on its own. Terms and conditions and checkbox fields can be
  chosen by hand.
- A submission Fluent Forms marks as spam brings no one.
- Submissions show on the contact's timeline as **Form submitted**.

## Kadence Blocks

- Only Advanced Form blocks are listed. A form placed straight into a page cannot be listed or connected.
- Accept and checkbox fields can be the consent box. Choose it by hand.

## Good to know

- Turning off **Add submitters to the CRM** stops the form adding contacts or starting automations. Its mapping is
  kept.
- Every automation on a form shares the same mapping.
- A submission without a valid email brings no one.
