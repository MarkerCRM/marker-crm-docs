---
title: AI Assistant
description: Write and improve emails, suggest subject lines and summarise records with the AI connected to your site.
sidebar:
  order: 1
---

The AI Assistant writes and improves emails, suggests subject lines, and summarises a contact, company or deal. It
is a free add-on. It uses an AI provider you connect: the AI built into WordPress, or your own API key.

## Connect an AI

1. Open **Add-ons** and turn on **AI Assistant**.
2. Click the gear icon (**Configure**) on its card. The **Connection** card opens.
3. Choose a **Provider**:
   - **WordPress AI (Recommended)** uses the AI built into WordPress 7.0 and newer. Connect a provider such as
     Anthropic, OpenAI or Google under **Settings → Connectors** in WordPress first. **Manage connectors** opens it.
   - **OpenAI**, **Anthropic Claude**, **Google Gemini** or **OpenRouter** use an **API key** of your own. Use one
     of these on an older WordPress, or to give Marker CRM its own key.
4. Choose a **Model**. With WordPress AI you can leave **Default (let WordPress choose)**.
5. Click **Test connection**. It tries what is on the page before you save.
6. Click **Save changes** in the bar at the bottom of the screen.

![The AI Assistant settings, numbered: 1 the AI Assistant switch, 2 Provider set to Anthropic Claude, 3 Test connection; then API key, Model, and the Instructions card with Brand voice and Summary notes](/images/add-ons/ai-settings.png)

| Setting | What it does |
|---|---|
| **AI Assistant** (switch) | Turns it on or off everywhere at once. |
| **API key** | For a provider other than WordPress AI. Kept encrypted, and never shown again once saved. |
| **Brand voice** (under **Instructions**) | How your emails should sound: tone, words to use or avoid, how you sign off. Sent with every writing request. |
| **Summary notes** | What matters to your business when a record is summarised, such as renewal dates. |

Until the provider is ready, nothing of the AI Assistant shows anywhere else, and the settings page says why.

## Improve text in an email

1. In the block editor, select some words in a paragraph, heading, list or button. Select nothing to work on the
   whole block.
2. Click **✨** in the block's toolbar.
3. Choose **Rewrite**, **Shorten**, **Expand**, **Fix spelling and grammar**, **Change tone**, **Translate** or
   **Tell it what to do**. The tone at the top of the menu is remembered for next time.
4. Read the result, then click **Replace**, **Insert below**, **Try again** or **Discard**.

![A paragraph selected in the email editor with the AI writing button pointed out and its menu open: the tone (Friendly), then Rewrite, Shorten, Expand, Fix spelling and grammar, Change tone, Translate and Tell it what to do](/images/add-ons/ai-improve.png)

In the classic editor, the **✦ AI** button in the toolbar has the same actions.

## Write an email from a brief

1. Add the **Write with AI** block.
2. Describe the email: who it is for, what it should say, any offer, and the link to send people to.
3. Choose a tone and a length.
4. Click **Write it**, or press Ctrl+Enter.

The email takes the block's place, with its call to action as a button. A **Write with AI** block left in an email
is never sent. In the classic editor, use **Write the email** while the email is empty.

## Get subject line ideas

Click **✨** beside **Subject** in a campaign, an automation email or an email to one contact. It reads the email and
suggests five subject lines and three preview texts. Click one to use it. Write some of the email first: the ideas
come from what it says.

![A campaign's Audience step with the subject line ideas button pointed out at the end of the Subject row](/images/add-ons/ai-subject.png)

## Summarise a record

1. Click **AI summary** at the top of a contact, company or deal.
2. Click **Write a summary**. You get a short briefing from what the record holds, ending with a suggested next step.

**Write again** writes a fresh one, and the copy button copies it as plain text. A summary already written opens
straight away.

![Noah Smith's record with AI summary pointed out and its panel open, offering Write a summary](/images/add-ons/ai-summary.png)

:::caution[What leaves your site]
The text you write with the AI, and a record's details for a summary, go to the provider you chose, under its terms.
:::

## Let an AI client work with your CRM (MCP)

The AI Assistant also runs an MCP server, so Claude, ChatGPT, Cursor and other AI clients can find
contacts, tag them, write notes and draft campaigns in your CRM. See [MCP server](/ai/mcp/).

## Good to know

- Each person can make 20 AI requests a minute.
- Merge tags such as `{{contact.first_name}}` and links such as `##unsubscribe_url##` are checked. If a result
  loses one or adds an unknown one, you are told before you use it.
- A summary is kept with the record, visible to anyone who can see the record, and deleted with it.
- A company or deal summary names the people on it only when written by someone with the **View** permission for
  **Contacts**. Such a summary is not shown to a reader without that permission; they see **Write a summary** and get
  one written from what they may see.
- With Marker CRM Pro, a contact's summary includes what they bought from each store.
- The AI can be wrong. Read what it writes before you send it or act on it.

## If something goes wrong

- **No AI provider is connected**: connect one in WordPress under **Settings → Connectors**, or choose another
  provider and paste its key.
- **This site cannot use WordPress AI yet**: your WordPress is older than 7.0 or does not allow AI. Choose another
  provider.
- **Test connection fails**: check the API key and the model.
