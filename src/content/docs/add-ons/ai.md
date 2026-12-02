---
title: AI Assistant
description: Write and improve emails, suggest subject lines and summarise records with the AI connected to your site.
sidebar:
  order: 4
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
4. Choose a **Model**, or leave **Default (let WordPress choose)**.
5. Click **Test connection**. It tries what is on the page before you save.
6. Click **Save changes**.

![The AI Assistant settings: the switch, the Connection card with Provider and Model, and Test connection](/images/placeholder.svg)

| Setting | What it does |
|---|---|
| **AI Assistant** (switch) | Turns it on or off everywhere at once. |
| **API key** | For a provider other than WordPress AI. Kept encrypted, and never shown again once saved. |
| **Brand voice** | How your emails should sound: tone, words to use or avoid, how you sign off. Sent with every writing request. |
| **Summary notes** | What matters to your business when a record is summarised, such as renewal dates. |

Until the provider is ready, nothing of the AI Assistant shows anywhere else, and the settings page says why.

## Improve text in an email

1. In the block editor, select some words in a paragraph, heading, list or button. Select nothing to work on the
   whole block.
2. Click **✨** in the block's toolbar.
3. Choose **Rewrite**, **Shorten**, **Expand**, **Fix spelling and grammar**, **Change tone**, **Translate** or
   **Tell it what to do**. The tone at the top of the menu is remembered for next time.
4. Read the result, then click **Replace**, **Insert below**, **Try again** or **Discard**.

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

## Summarise a record

Click **AI summary** at the top of a contact, company or deal. You get a short briefing from what the record holds,
ending with a suggested next step. **Write again** writes a fresh one, and the copy button copies it as plain text.

:::caution[What leaves your site]
The text you write with the AI, and a record's details for a summary, go to the provider you chose, under its terms.
:::

## Let an AI client work with your CRM (MCP)

The MCP server lets an AI client work with Marker CRM. Ask Claude "how many contacts joined
this month and who opened last week's newsletter?" or "tag everyone from Acme as VIP", and it
answers from your CRM. MCP (Model Context Protocol) is the standard most AI clients use to
connect to other tools.

It is part of the AI Assistant, off until you turn it on, and it needs WordPress 6.9 or later.

### What an AI client can do

| It can | It cannot |
|---|---|
| Find contacts, read one, and count who is in a list or tag | Delete anything |
| Create a contact and change their details | Send a campaign or any email |
| Add or remove tags and lists on up to 100 contacts at once | Change settings or permissions |
| Write a note, call, meeting or logged email on a contact | See a contact's private link key |
| List campaigns and read a campaign's report | |
| Write a campaign as a draft, for you to review and send | |
| List automations and read an automation's report | |
| Read the dashboard's numbers | |

It signs in as a WordPress user and can only do what that user may do in the CRM. A user with
**Contacts → View** only can look contacts up but not change them. See
[Users and permissions](/settings/permissions/).

### Turn it on

1. Open **Add-ons**, turn on **AI Assistant** and click the gear icon (**Configure**) on its card.
2. Under **MCP server**, turn on **Turn on the MCP server**, then click **Save changes**.

Turned off, the server address answers nothing.

### Connect an AI client

A client signs in with an **access token**: a key that acts as you, so it can do only what you
may do in the CRM. Make one token for each client, so you can stop one without the others.

1. Under **Connect an AI client**, in step 2, **Create an access token**, click **Create token**, give it a name
   such as "Claude on my laptop" and click **Create token** in the dialog.
2. The dialog shows the token. Copy it straight away and click **Done**: it is not shown again,
   and Marker CRM keeps only a fingerprint of it.
3. In step 3, **Add it to your client**, choose your client and click **Copy**. The token is already
   in what you copy, until you leave the page:
   - **Claude Code**: run the command in a terminal.
   - **Claude Desktop**: paste it into `claude_desktop_config.json` (**Settings → Developer →
     Edit Config**) and restart Claude Desktop. It needs [Node.js](https://nodejs.org).
   - **Cursor and others**: paste it into the client's MCP settings. This works for any client
     that connects to a server address and lets you add an `Authorization` header.
4. Marker CRM's tools appear in the client's tools list.

Each token shows when it was created and last used. Click the bin icon beside it to **Revoke**
it; any client using it is signed out at once. You can hold up to 10 tokens.

A WordPress application password works too, for clients that only sign in with a username and
password: create one under **Users → Profile → Application Passwords** and use it with your
username.

### Use it from your own code with the Claude API

The Claude API can call the server for you with its MCP connector. Your site must be reachable
from the internet.

```bash
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "anthropic-beta: mcp-client-2025-11-20" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-opus-5-5",
    "max_tokens": 4096,
    "mcp_servers": [{
      "type": "url",
      "url": "https://your-site.com/wp-json/markercrm/mcp",
      "name": "marker-crm",
      "authorization_token": "YOUR_ACCESS_TOKEN"
    }],
    "tools": [{"type": "mcp_toolset", "mcp_server_name": "marker-crm"}],
    "messages": [{"role": "user", "content": "How many contacts joined this month?"}]
  }'
```

`authorization_token` is the access token, without `Bearer`. Make a separate token for it, so
revoking it does not sign out your other clients.

### If something goes wrong

- **"Needs WordPress 6.9 or later"**: update WordPress; the server is built on its Abilities API.
- **The client says it cannot connect**: check the AI Assistant and its server are on and saved, and that the
  token is copied whole and has not been revoked. A token signs in to the MCP server only, not
  to the rest of the site.
- **A tool says Marker CRM could not do that**: the reason is in **Settings → Tools → System
  log**, while debug logging is on.

## Good to know

- Each person can make 20 AI requests a minute.
- Merge tags such as `{{contact.first_name}}` and links such as `##unsubscribe_url##` are checked. If a result
  loses one or adds an unknown one, you are told before you use it.
- A summary is kept with the record, visible to anyone who can see the record, and deleted with it.
- With Marker CRM Pro, a contact's summary includes what they bought from each store.
- The AI can be wrong. Read what it writes before you send it or act on it.

## If something goes wrong

- **No AI provider is connected**: connect one in WordPress under **Settings → Connectors**, or choose another
  provider and paste its key.
- **This site cannot use WordPress AI yet**: your WordPress is older than 7.0 or does not allow AI. Choose another
  provider.
- **Test connection fails**: check the API key and the model.
