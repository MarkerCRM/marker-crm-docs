---
title: Segments
description: Save a set of conditions as a segment that keeps itself up to date, and use it for filtering, campaigns and exports.
sidebar:
  badge: {text: Pro, variant: note}
  order: 7
---

:::note[Marker CRM Pro]
Segments and the advanced filter need Marker CRM Pro. Without Pro, **Contacts → Segments** shows what they do and how to upgrade. Segments you saved are kept and come back when Pro is active.
:::

A segment is a filter you save once and reuse. It holds rules, not people: anyone who matches is in, and anyone who stops matching drops out. Use a segment when facts about the contact decide who is in, such as *subscribed customers in Germany who opened an email in the last 30 days*. Use a [tag](/contacts/tags/) or [list](/contacts/lists/) when you decide.

Go to **Contacts → Segments**. Each segment shows how many **Contacts** match it now, how many **Rules** it has, and when it was **Updated**. **Search segments…** finds one by name, and the contact count opens those contacts.

![The Segments screen listing five segments, such as Coffee club members in Oregon and Wholesale leads, with the New segment button pointed out](/images/contacts/segments-list.png)

## Build a segment

1. Choose **New segment**.
2. Name it in the title at the top: choose the pencil and type. It starts as *Untitled segment*, and it cannot be saved until it has a name.
3. Add rules with **Add condition** (see below).
4. In the **Matching contacts** panel, choose **Preview** to see how many match and the first few of them. The names show only with the **View** permission for **Contacts**; without it you see the count. Choose **Refresh** after you change a rule. **View all in Contacts** opens the full list once the segment is saved.
5. Choose **Save segment**, or press **⌘/Ctrl + Enter**. **Cancel** leaves without saving.

![The segment builder for Wholesale leads: (1) the All / Any switch, (2) a group matching Any of two rules, (3) Add condition and Add group, (4) Refresh in the Matching contacts panel showing 117 contacts, (5) Save segment](/images/contacts/segment-builder.png)

### Rules

Each rule reads as a sentence: a field, a comparison and a value, such as *Country is Germany*. Choose the field from the picker, which groups fields by kind and has a search box. The **×** at the end of a rule removes it.

![The field picker open on a rule, with groups such as Contact, Segment, Custom fields and Activity on the left and the Segment fields listed on the right](/images/contacts/segment-fields.png)

The comparisons depend on the field:

| Field kind | Comparisons |
|---|---|
| Text | **is**, **is not**, **contains**, **does not contain**, **starts with**, **ends with** |
| Number | **is**, **is not**, **is greater than**, **is less than**, **is between** |
| Choice | **is**, **is not**, **is any of**, **is none of** |
| Tags, lists, multi-choice | **is any of**, **is none of**, **is all of** |
| Date | **is before**, **is after**, **is between**, **is within the last**, **is older than** |

Most fields also offer **is empty** and **is not empty**.

### All or any

**Contacts matching All / Any of the following** sets how rules combine. **All** means every rule must be true. **Any** means one is enough.

To mix them, choose **Add group**. A group has its own **Match All / Any** switch, so you can say "subscribed **and** (in Germany **or** in Austria)". Groups can go three levels deep.

### Fields you can use

- **Contact:** name, email, phone, job title, address, **Country**, **Date of birth**, **Source**, **Created**, **Status changed** and your [custom fields](/contacts/custom-fields/).
- **Status**, **Type**, **Tags**, **Lists**, and when consent was given.
- **Activity:** **Last email sent**, **Last email opened**, **Last email clicked**.
- **Automations and sequences:** entered, in now, completed, or ended early.
- **WordPress role** and **Last login**, for contacts who are site users.
- **Company:** name, domain, industry, type, country and custom fields, when [Companies](/contacts/companies/) is on.
- **Deals**, and store fields such as orders and products bought, when those add-ons or integrations are on.

Some fields need a permission of their own: company fields need **Companies → View**, deal fields **Deals → View**, automation and sequence fields **Automations → View**, and **WordPress role** the WordPress right to list users. Without it, **Preview** leaves that rule out, and **Save segment** is refused with **This segment uses a field you do not have permission to filter by.**

## Save a filter from the contacts table

On **Contacts**, turn on **Advanced filter**, add your rules and choose **Apply** to see who matches. To keep them, choose **Save as segment** and give it a name.

## Where segments are used

- **Contacts:** open a segment to see its members. A bar above the table names it.
- **Campaigns:** choose segments in **To**, or under **Except** to leave people out.
- **Automations:** add a segment's contacts to an automation by hand.
- **[Export](/contacts/export/):** choose **A segment**.

A segment is worked out when it is used. A campaign sent to it reaches whoever matches when it goes out.

## Edit, duplicate or delete

The row menu (**⋮**) has **View contacts**, **Edit**, **Duplicate** and **Delete**. **Edit** reopens the builder. **Duplicate** makes a copy to change without touching the original. **Delete** removes the segment, after you confirm. The contacts it matched stay.

## If something goes wrong

- **"Created needs a date like 2026-01-31."** (with the field's name): a date rule holds something that is not a real date. Pick the date again and save.
- **A warning instead of a count:** the rules can no longer be answered, usually because a field they use was deleted or switched off. Edit the segment and replace that rule.
- **The count is blank after Pro was turned off:** a rule uses a Pro field. Nothing is deleted. The segment works again when Pro is active.
