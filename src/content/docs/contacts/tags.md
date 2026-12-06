---
title: Tags
description: Private, coloured labels for grouping contacts, and how to create, apply and delete them.
sidebar:
  order: 2
---

Tags are private labels for your own sorting. Contacts never see them. Use a tag for anything you want to group people by, such as *VIP* or *Asked for a demo*. Go to **Contacts → Tags**.

## Tag or list?

| | Tags | [Lists](/contacts/lists/) |
|---|---|---|
| What it is | A label for you | Something people subscribe to |
| Seen by the contact | Never | When shown on the preference page |
| Removing someone | The tag is gone from them | They are marked unsubscribed, and the history is kept |
| Colour | Yes | No |

If a contact should be able to leave it, make it a list. If it is a note to yourself, make it a tag.

![The Tags screen with the New tag button pointed out, and a coloured dot beside each tag's name](/images/contacts/tags-list.png)

Each row shows the tag's colour and **Name**, how many **Contacts** have it, and when it was **Created**. Choose a name or count to see those contacts. **Search tags…** finds a tag by name.

## Create a tag

1. Choose **New tag**.
2. Enter a **Name**. The **Slug** fills itself in. Change it now if you want, because it cannot be changed after saving.
3. Pick a **Colour** from the presets, or choose your own.
4. Choose **Add**, or press **⌘/Ctrl + Enter**.

![The New tag form with Name, Slug and the Colour presets](/images/contacts/tag-new.png)

You can also type a new tag name wherever you pick tags: a contact's header, the contact form or the import options. Tags named in an imported CSV are created for you.

## Apply tags

- **One contact:** choose **Add tags** in their record's header.
- **Many contacts:** tick them on **Contacts** and choose **Tags** in the bulk bar, then **Add** or **Remove**.
- **On import:** pick tags under **Add tags** in the [import options](/contacts/import/).
- **In an automation:** the **Add a tag** and **Remove a tag** steps, and the **Tag is added** and **Tag is removed** triggers.

## Edit or delete a tag

The row menu (**⋮**) has **View contacts**, **Edit** and **Delete**. **Edit** renames a tag or changes its colour. The slug stays as it was.

**Delete** removes the tag from every contact. The contacts stay. To delete several tags, tick them and choose **Delete selected**.

:::caution
A deleted tag cannot be restored. Segments, campaigns and automations that used it no longer match anyone through it.
:::

## Good to know

- Use tags to filter **Contacts**, as a condition in [segments](/contacts/segments/), and to choose who a campaign goes to or leaves out.
- **Settings → General settings** can tag WordPress users by role when they register and when their role changes. Tags you added by hand are left alone.
- In the bulk bar, a tag every selected contact already has shows **Already on all**.
