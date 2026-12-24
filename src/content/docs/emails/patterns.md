---
title: Patterns
description: Blocks you save once and reuse in any email, copied in or synced so one change updates every email that holds them.
sidebar:
  order: 3
---

A pattern is a few blocks you save once and reuse: a sign-off, a social links row, an offer box, a header. A
[template](/emails/templates/) is a whole email to start from; a pattern is a piece you drop into one. Patterns live
under **Emails → Patterns**.

![The Patterns list with three Northwind patterns, their category, whether each is Synced or Copied, and the New pattern button](/images/emails/patterns-list.png)

The list shows each pattern's **Name**, **Category**, whether it is **Synced** or **Copied**, and its **Last modified** date. Marker CRM ships no
built-in patterns.

## Copied or synced

The **Synced** box on a pattern decides how it behaves in emails:

| Setting | What happens |
|---|---|
| **Synced** off (**Copied**) | Inserting the pattern copies its blocks into the email. You can edit them there. Later changes to the pattern do not reach that email. |
| **Synced** on | The email holds a link to the pattern. Change the pattern and every email that holds it changes, at the moment each message is sent. |

Use synced patterns for things that must match everywhere, such as a legal notice or this month's offer. Use copied
ones as a starting point you adapt.

:::caution
A synced change also reaches scheduled campaigns and every future sequence and automation email that holds the
pattern. Check where it is used before you change it.
:::

## Make a pattern

1. Click **New pattern**.
2. Click the pencil beside **Untitled pattern** at the top and type a name.
3. Choose or type a **Category** in the toolbar. Typing a new one creates it.
4. Tick **Synced** if it should stay linked.
5. Build it with blocks and click **Save pattern**.

![A pattern open for editing, with the Category box, the Synced box and Save pattern pointed out](/images/emails/pattern-editor.png)

A pattern has no design or footer of its own. It takes on the design of the email it is put in.

## Use a pattern

1. In the block editor, click **+** (**Add a block**).
2. Open the **Patterns** tab. Patterns are grouped by category; those without one are under **Uncategorized**. **Search** finds one by name.
3. Click a pattern to insert it, or drag it into the email.

![The block library open on Patterns, with the Products category showing the Product card pattern](/images/emails/patterns-inserter.png)

A synced pattern in an email shows its current content but cannot be edited there. Select it to see
**Synced pattern** in the side panel, with **Edit pattern** to open the pattern itself. You can still set
**Visibility** on it. See [Show a block to some contacts only](/emails/editor/#show-a-block-to-some-contacts-only).

## Edit or delete a pattern

Click a pattern's name, or choose **Edit** from its **⋮** menu, then click **Save pattern**.

To delete, choose **Delete** from the **⋮** menu, or tick several and use the bar that appears:

- Copies already inserted into emails stay.
- Emails that hold it as a synced pattern lose that section. The editor shows **This pattern no longer exists.**

## Good to know

- Patterns work only in the **Gutenberg Block Editor**, not in the **Classic Editor** or **Custom HTML**.
- Changing a copied pattern affects only the emails you insert it into from now on.
- Deleting a pattern cannot be undone.
- Changing or deleting a synced pattern also needs the right to change every email that holds it, inside another
  pattern too: **Campaigns & templates → Edit** for an unsent campaign, **Send** for a scheduled, sending, paused or
  recurring one, and **Automations → Edit** for an automation or sequence email. Otherwise you see **This pattern is
  in an email you may not change.**
- **Search patterns…** looks at names and categories.
