---
title: Email editor
description: Write an email with blocks, the classic editor or HTML, set its design and footer, add merge tags, and preview or test it.
sidebar:
  order: 1
---

The email editor is where you write every email: campaigns, sequence and automation emails, templates, and emails to
one contact. It has three editors, and the design, footer and merge tags work in all of them.

## Use the toolbar

![The block editor toolbar with numbered markers from the Add a block button to the ⋮ menu](/images/emails/editor-toolbar.png)

| # | Tool | What it does |
|---|---|---|
| 1 | **+** (**Add a block**) | Opens the block library, with **Blocks**, **Patterns** (your [patterns](/emails/patterns/)) and **Media**. **Undo** and **Redo** sit beside it. |
| 2 | **List view** | Lists the blocks. Its **Outline** tab lists headings with **Characters**, **Words** and **Minutes to read**. |
| 3 | **Templates** | Opens **Start from a template**, with **My templates** and the **Template library**. Using one replaces what is written; the subject, audience and schedule stay. Only in the **Gutenberg Block Editor**. |
| 4 | **{ }** (**Insert a variable**) | Inserts a merge tag where the cursor is. |
| 5 | **Preview width** | **Desktop** (the email's full width), **Tablet** (a 768 pixel window) or **Mobile** (a 375 pixel window). The email itself does not change. |
| 6 | **Settings** | Shows or hides the side panel, with the **Email** and **Block** tabs. **Full screen** beside it hides the WordPress menus. |
| 7 | **Preview** (the eye) | Shows the email as it will be sent. |
| 8 | **⋮** | **Top toolbar**, **Spotlight mode**, **Code editor**, **Copy all blocks**, **Save as template** and **Change editor…**, then the campaign's own **Duplicate** and **Delete campaign**. |

![The Preview width menu open, with Desktop, Tablet and Mobile](/images/emails/editor-widths.png)

## Choose an editor

New emails start in the **Gutenberg Block Editor**. To use another, open **⋮**, choose **Change editor…**, pick one and click **Switch**:

![The ⋮ menu of a campaign's editor open, with Change editor… pointed out](/images/emails/editor-menu.png)

![The Change editor dialog with Gutenberg Block Editor, Classic Editor and Custom HTML](/images/emails/editor-change.png)

- **Gutenberg Block Editor**: build with sections, images and buttons.
- **Classic Editor**: write it like a document, with a toolbar for text, links and images.
- **Custom HTML**: paste or write your own code, with a live preview beside it.

Switching between **Classic Editor** and **Custom HTML**, or switching an empty email, keeps what you wrote, and the dialog says
so. Leaving the **Gutenberg Block Editor** with something written starts the other editor blank, and the dialog warns you first.
Switch back before you leave the page to get your work back.

## Set the email's design and footer

Open **Settings** and the **Email** tab:

![A template open in the block editor with the Email tab of the side panel showing Layout, Colors and Size and spacing](/images/emails/editor-design.png)

- **Layout**: **Boxed** (a card on a background), **Plain** or **Full width**.
- **Colors**: **Page background** (Boxed only), **Content background**, **Headings**, **Text** and **Links**.
- **Size and spacing**: **Content width** (Boxed and Plain), **Corner radius** and **Padding**.
- **Footer**: **Show a footer** turns it on or off. Choose **Site footer** (from [Email settings](/settings/email/))
  or **This email only**; a footer of its own has **Edit footer**.

Once you change the design, **Use the site design** appears at the bottom of the panel to clear your changes. In the **Classic Editor**
and **Custom HTML**, the footer settings are behind the gear in the toolbar.

:::caution
A footer that leaves out the unsubscribe link or your postal address gets them added, because the law asks for both.
With **Show a footer** off, nothing is added under the email: put an unsubscribe link in it yourself, with the **Unsubscribe**
link from the **{ }** merge tag menu (`##unsubscribe_url##`). The one-click unsubscribe in the email's headers is still sent.
:::

## Add merge tags

Merge tags put each contact's details into the email. Type `{{` in any text, or click **{ }**, then pick one.

![The variables picker open on Contact, with First name showing its token and fallback, {{contact.first_name|there}}](/images/emails/editor-variables.png)

The groups are **Contact**, **Company**, **Deals**, **Your business**, **Dates**, **Links** (**Unsubscribe**,
**Manage preferences**), **Store** and **Form**, and **All** lists every one. **Search variables…** finds one by name.
Add-ons can add more.

Two business tags show your logo from [Business profile](/settings/business-profile/):

- `{{business.logo}}`: the logo's URL. Put it in an Image block's URL.
- `{{business.logo_html}}`: the logo as a ready image. With no logo set, it shows your business name.

When a contact has no value, the tag shows its fallback. Some tags have one already, such as
"there" for the first name. Set your own after a `|`, with or without spaces:

```
Hi {{contact.first_name|friend}},
Hi {{ contact.first_name | friend }},
```

In the picker, a variable that has a fallback of its own shows and goes in with it, such as
`{{contact.first_name|there}}`: change the part after `|` to your own. Fallbacks work wherever variables do: the
email body, subject and preview text, templates, automation emails, emails sent to one contact and text messages.
Links such as the unsubscribe link always have a value, so they take no fallback.

## Show a block to some contacts only

Select a block, open **Block** and use **Visibility**. Set **Show to** (**Everyone**, **Contacts who have** or
**Contacts who don’t have**), pick **Tags** and **Lists**, and choose **Match** (**Any of these** or **All of these**).
To put several blocks under one rule, use a **Conditional section** block.

## Preview and test

Click **Preview** (the eye) to see the email as it will be sent. In a campaign, merge tags are filled with the first
contact in the audience. With nobody in the audience yet, or without the **View** permission for **Contacts**, they
show their fallbacks. A template, an automation email and an email to one contact are previewed with the fallbacks,
since nobody in particular gets them yet. The footer and your logo always show.

Click **Test email**, type an address in **Send to** and click **Send** to check it in a real inbox. The test is what
is on screen now; it is not counted against the campaign, and its links are left alone so you can follow them.

**Send to** starts as your own address, and you can change it to any email address. You can send ten tests a minute,
counted across campaigns, automations, templates and one-to-one emails; after that you see **That is a lot of tests in
a minute. Wait a moment and try again.**

![The Send a test email drawer with the Send to address filled in](/images/emails/editor-test.png)

## Good to know

- Previews and test emails show every conditional block, because there is no contact to check.
- **Save as template** appears only in the block editor, once the email has content. See [Templates](/emails/templates/).
- HTML from a user without WordPress's *unfiltered HTML* permission is filtered when saved.
- If a tag or list in a visibility rule is deleted, "have it" matches nobody and "don't have it" matches everybody.
