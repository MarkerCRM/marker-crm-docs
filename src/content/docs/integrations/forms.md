---
title: Form plugins
description: Turn submissions from Contact Form 7, WPForms, Ninja Forms, Fluent Forms and Kadence Blocks into contacts, with consent read from the form.
sidebar:
  order: 6
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
Form integrations come with Marker CRM Pro. Without Pro, their rows show **In Pro**.
:::

Connect a form, and everyone who submits it becomes a contact, with the fields you map and the consent the form
asked for. Each integration starts on its own while its form plugin is active. A form you have not connected brings
no one.

## Connect a form

1. Open **Settings → Integrations** and click **Manage** on your form plugin.
2. Under **Forms**, find the form. Use **Search forms** if you have many.
3. Click **Map fields** in the row's menu.
4. Turn on **Add submitters to the CRM**.
5. Under **Fields**, choose where each form field goes. The email field is required; the rest are up to you.
6. Choose the **Status for new contacts** and, if the form has one, the consent box under **Only if they tick**.
7. Click **Save**.

The row then shows **Connected**. Fields are guessed from their labels the first time, so check them before you
save. A lone "Name" field fills **Full name**, which is split into first and last name.

![The form connection drawer: Add submitters to the CRM, the field mapping, Status for new contacts and Only if they tick](/images/placeholder.svg)

## Consent and status

| Setting | What it does |
|---|---|
| **Status for new contacts** | **Subscribed**, **Pending: sent a double opt-in email first**, or **Transactional: replies and form emails only**. |
| **Only if they tick** | The box that means consent. Someone who leaves it unticked becomes transactional. **No box needed** applies the status to everyone. |
| **Update existing contacts** | Off, a contact already in the CRM keeps their details and only gets the consent. |

:::caution[Existing contacts only move up]
A form never moves a subscriber down, and never changes someone who bounced, complained or marked an email as spam.
An unsubscribed contact comes back only by ticking the consent box.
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
