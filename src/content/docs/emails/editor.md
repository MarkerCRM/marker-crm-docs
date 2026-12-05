---
title: Email editor
description: Write an email with blocks, the classic editor or HTML, set its design and footer, add merge tags, and preview or test it.
sidebar:
  order: 2
---

The email editor is where you write every email: campaigns, sequence and automation emails, templates, and emails to
one contact. It has three modes, and the design, footer and merge tags work in all of them.

![The editor toolbar with Add, Undo, Redo, List view, Templates, Variables, device, Settings and the ⋯ menu, above an email](/images/placeholder.svg)

## Choose an editor

New emails start in the **Block editor**. To use another editor, open the **⋯** menu at the right of the toolbar, choose
**Change editor…**, pick one and click **Switch**:

- **Block editor**: WordPress's block editor, to build with sections, images and buttons. New emails start here.
- **Text**: write it like a document, with a toolbar for text, links and images.
- **Custom HTML**: paste or write your own code, with a live preview beside it.

Switching between **Text** and **Custom HTML**, or switching an empty email, keeps what you wrote, and the dialog says
so. Leaving the **Block editor** with something written starts the other editor blank, and the dialog warns you first. Switch
back before you leave the page to get your work back.

## Use the toolbar

In the block editor, the toolbar has:

| Tool | What it does |
|---|---|
| **+** (**Add a block**) | Opens the block library, with a **Patterns** tab for your [patterns](/emails/patterns/). |
| **Undo**, **Redo** | Steps back or forward. |
| **List view** | Lists the blocks. Its **Outline** tab lists headings with **Characters**, **Words** and **Minutes to read**. |
| **Templates** | Opens **Start from a template**. **Use this template** replaces what is written; the subject, audience and schedule stay. |
| **Variables** | Inserts a merge tag where the cursor is. |
| Preview width | **Desktop**, **Tablet** (768 px) or **Mobile** (375 px). The email itself does not change. |
| **Settings** | Opens the side panel, with the **Email** and **Block** tabs. |

The **⋮** menu holds **Top toolbar**, **Spotlight mode**, **Code editor**, **Copy all blocks** and **Save as template**.

## Set the email's design and footer

Open **Settings** and the **Email** tab:

- **Layout** — **Boxed** (a card on a background), **Plain** or **Full width**.
- **Colors** — **Page background**, **Content background**, **Headings**, **Text** and **Links**.
- **Size and spacing** — **Content width**, **Corner radius** and **Padding**.
- **Footer** — **Show a footer** turns it on or off. Choose **Site footer** (from [Email settings](/settings/email/))
  or **This email only**, then **Edit footer**.

**Use the site design** clears your design changes. In **Text** and **Custom HTML**, the footer settings are behind the
gear in the toolbar.

:::caution
The unsubscribe link and your postal address are always added, even with **Show a footer** off or a footer that leaves
them out. The law asks for both.
:::

## Add merge tags

Merge tags put each contact's details into the email. Type `{{` in any text, or click **Variables**, then pick one.
The groups are **Contact**, **Company**, **Your business**, **Dates** and **Links** (**Unsubscribe**,
**Manage preferences**). Add-ons can add more.

Two business tags show your logo from [Business profile](/settings/business-profile/):

- `{{business.logo}}` — the logo's URL. Put it in an Image block's URL.
- `{{business.logo_html}}` — the logo as a ready image. With no logo set, it shows your business name.

When a contact has no value, the tag shows its fallback. Some tags have one already, such as
"there" for the first name. Set your own after a `|`, with or without spaces:

```
Hi {{contact.first_name|friend}},
Hi {{ contact.first_name | friend }},
```

In the **Variables** picker, a variable that has a fallback of its own shows and goes in with it,
such as `{{contact.first_name|there}}`: change the part after `|` to your own. Fallbacks work
wherever variables do: the email body, subject and preview
text, templates, automation emails, emails sent to one contact and text messages. Links such as
the unsubscribe link always have a value, so they take no fallback.

## Show a block to some contacts only

Select a block, open **Block** and use **Visibility**. Set **Show to** (**Everyone**, **Contacts who have** or
**Contacts who don’t have**), pick **Tags** and **Lists**, and choose **Match** (**Any of these** or **All of these**).
To put several blocks under one rule, use a **Conditional section** block.

## Preview and test

Click **Preview** (the eye) to see the email as it will be sent. In a campaign, merge tags are filled with the first
contact in the audience. Click **Test email**, type an address in **Send to** and click **Send** to check it in a real
inbox.

## Good to know

- Previews and test emails show every conditional block, because there is no contact to check.
- **Save as template** appears only in the block editor, once the email has content. See [Templates](/emails/templates/).
- HTML from a user without WordPress's *unfiltered HTML* permission is filtered when saved.
- If a tag or list in a visibility rule is deleted, "have it" matches nobody and "don't have it" matches everybody.
