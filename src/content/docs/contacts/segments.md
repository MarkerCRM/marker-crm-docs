---
title: Segments
description: Save a set of conditions as a segment that keeps itself up to date, and use it for filtering, campaigns and exports.
sidebar:
  order: 6
  badge:
    text: Pro
    variant: note
---

:::note[Marker CRM Pro]
Segments and the advanced filter need Marker CRM Pro. Without Pro, **Contacts → Segments** shows what they do and how to upgrade. Segments you saved are kept and come back when Pro is active.
:::

A segment is a filter you save once and reuse. It holds rules, not people: anyone who matches is in, and anyone who stops matching drops out. Use a segment when facts about the contact decide who is in, such as *subscribed customers in Germany who opened an email in the last 30 days*. Use a [tag](/contacts/tags/) or [list](/contacts/lists/) when you decide.

Go to **Contacts → Segments**. Each segment shows how many **Contacts** match it now, how many **Rules** it has, and when it was **Updated**.

## Build a segment

1. Choose **New segment**.
2. Name it in the title at the top. It starts as *Untitled segment*.
3. Add rules with **Add condition** (see below).
4. In the **Matching contacts** panel, choose **Preview** to see how many match and who they are. Choose **Refresh** after you change a rule.
5. Choose **Save segment**.

![The segment builder with two conditions joined by "and" and a nested group matching any of two countries](/images/placeholder.svg)

### Rules

Each rule reads as a sentence: a field, a comparison and a value, such as *Country is Germany*. The comparisons depend on the field:

| Field kind | Comparisons |
|---|---|
| Text | **is**, **is not**, **contains**, **does not contain**, **starts with**, **ends with** |
| Number | **is**, **is not**, **is greater than**, **is less than**, **is between** |
| Choice | **is any of**, **is none of**; for tags, lists and multi-choice fields also **is all of** |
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

## Save a filter from the contacts table

On **Contacts**, turn on **Advanced filter**, add your rules and choose **Apply** to see who matches. To keep them, choose **Save as segment** and give it a name.

## Where segments are used

- **Contacts:** open a segment to see its members. A bar above the table names it.
- **Campaigns:** choose segments in **To**, or under **Except** to leave people out.
- **Automations:** add a segment's contacts to an automation by hand.
- **[Export](/contacts/export/):** choose **A segment**.

A segment is worked out when it is used. A campaign sent to it reaches whoever matches when it goes out.

## Edit, duplicate or delete

**Edit** reopens the builder. **Duplicate** makes a copy to change without touching the original. **Delete** removes the segment. The contacts it matched stay.

## If something goes wrong

- **A warning instead of a count:** the rules can no longer be answered, usually because a field they use was deleted or switched off. Edit the segment and replace that rule.
- **The count is blank after Pro was turned off:** a rule uses a Pro field. Nothing is deleted. The segment works again when Pro is active.
