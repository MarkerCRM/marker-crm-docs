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

The MCP server lets an AI client work with Marker CRM. Ask Claude "how many contacts joined
this month and who opened last week's newsletter?" or "tag everyone from Acme as VIP", and it
answers from your CRM. MCP (Model Context Protocol) is the standard most AI clients use to
connect to other tools.

It is part of the AI Assistant, off until you turn it on, and it needs WordPress 6.9 or later.

### What an AI client can do

| It can | It cannot |
|---|---|
| Find contacts, read one with their emails and notes, and count who is in a list or tag | Delete a contact |
| Create a contact and change their details | Change settings or permissions |
| Add or remove tags and lists on contacts it picks by search, tag, list or status: first counting them and naming the automations that would start, then 2,000 at a time | See a contact's private link key |
| Make a tag or list, or rename one | |
| Write a note, call, meeting or logged email on a contact | |
| Find companies and the people at them, when **Companies** is on | |
| List campaigns, read a campaign's report, and preview it as a contact sees it | |
| Send you a test of a campaign, to your own address only | |
| Write a campaign as a draft | |
| **Send or schedule a campaign** ✋ | |
| **Email one contact** ✋ | |
| **Delete tags or lists, or a campaign** ✋ | |
| List automations and read an automation's report | |
| Read the dashboard's numbers | |

Your AI client also offers four ready-made tasks (MCP prompts), usually from a **+** or **/**
menu: **Weekly CRM report**, **Review a campaign**, **Explain an automation** and **Brief me
before a meeting**. Each one only reads.

✋ **Asks you first.** Before it deletes anything, sends a campaign or emails a contact, the AI
client shows you what will happen, such as "Delete the list Newsletter: 4,812 contacts lose it, 2
automations use it", and waits for your yes. Marker CRM enforces this itself: the change only
goes through with a one-time code from that preview, valid for 10 minutes, for exactly that
request. So the AI cannot skip asking you, even if a contact's note tries to trick it.

Creating a contact, adding a tag or list, or subscribing someone can start your automations,
and an automation may send email. Marker CRM tells the AI client so, and most clients then ask
you before running those tools. Read what the client says it is about to do before you allow it.

It signs in as a WordPress user and can only do what that user may do in the CRM. A user with
**Contacts → View** only can look contacts up but not change them. See
[Users and permissions](/settings/permissions/).

### Turn it on

1. Open **Add-ons**, turn on **AI Assistant** and click the gear icon (**Configure**) on its card.
2. Under **MCP server**, turn on **Turn on the MCP server**, then click **Save changes**.

Turned off, the server address answers nothing.

### Connect Claude.ai or ChatGPT

Claude.ai (and the Claude desktop and mobile apps) and ChatGPT connect by signing in, with no
token to copy. Your site must be reachable from the internet, and its permalinks must be other
than **Plain** (**Settings → Permalinks**).

1. Under **Connect a client**, choose **Claude.ai** or **ChatGPT** and click the copy icon beside
   the server address.
2. Add it to your AI client:
   - **Claude.ai**: open **Settings → Connectors → Add custom connector** and paste the address.
   - **ChatGPT** (a paid plan): open **Settings → Apps & Connectors → Advanced settings** and turn
     on **Developer mode**. Click **Create**, paste the address and choose **OAuth**. In a chat,
     pick Marker CRM from **+ → Developer mode**. ChatGPT renames these menus from time to time.
3. The client opens your site. Sign in to WordPress if asked, read what it may do, and click
   **Allow**.
4. You are taken back to the client, and Marker CRM's tools are ready.

The client then shows under **Access tokens** as a **Connected app**, under its own name. Revoke
it there to sign it out. Connecting the same client again replaces its old entry.

### Connect Cursor

1. Under **Connect a client**, choose **Cursor** and click the copy icon.
2. In Cursor, open **Cursor Settings → MCP → Add new MCP server** and paste it into `mcp.json`.
3. Cursor shows **Needs login** beside the server. Click it, sign in to WordPress and click
   **Allow**.

If signing in does not work, for example because your permalinks are **Plain**, create an access
token as below: the copied setup then carries it, and Cursor needs no sign-in.

### Connect another client with an access token

Claude Code, Claude Desktop and other clients sign in with an **access token**: a key
that acts as you, so it can do only what you may do in the CRM. Make one token for each client,
so you can stop one without the others.

1. Under **Access tokens**, click **Create token**, give it a name such as "Claude on my laptop"
   and click **Create token** in the dialog.
2. The dialog shows the token. Copy it straight away and click **Done**: it is not shown again,
   and Marker CRM keeps only a fingerprint of it.
3. Under **Connect a client**, choose your client and click the copy icon. The token is already
   in what you copy, until you leave the page:
   - **Claude Code**: run the command in a terminal. It adds the server for every folder you
     open Claude Code in, not only the current one. Claude Code can also sign in like Claude.ai:
     add the server without the header and it opens your site to **Allow** it.
   - **Claude Desktop**: paste it into `claude_desktop_config.json` (**Settings → Developer →
     Edit Config**) and restart Claude Desktop. It needs [Node.js](https://nodejs.org).
   - **Other**: paste it into the client's MCP settings. This works for any client that connects
     to a server address and lets you add an `Authorization` header, such as Windsurf or VS Code.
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
- **Claude.ai or ChatGPT cannot reach the site or never shows the Allow page**: the site must be
  public, with permalinks other than **Plain**. A security plugin or firewall that blocks
  `/wp-json/` or `/.well-known/` addresses stops the sign-in too.
- **Claude says you signed in but it then refused Claude's request**: something in front of the
  site is blocking AI agents after the sign-in, most often Cloudflare's **Block AI bots** setting
  or a bot-blocking rule in a security plugin. Allow requests to `/wp-json/markercrm/mcp` from AI
  agents, then reconnect.
- **"This connection request is not valid"**: start connecting again from the AI client.
- **The setup shows "This site is local"**: Claude.ai and ChatGPT cannot reach a site on your own
  computer or network. Claude Desktop's setup accepts the site's self-signed certificate; remove
  that line on a live site. Claude Code and Cursor refuse a self-signed certificate until
  `NODE_EXTRA_CA_CERTS` points to its file.
- **A tool says Marker CRM could not do that**: turn on **Recording** in **Settings → Tools →
  System log** and try again; the reason is then listed there. Nothing is recorded while it is off.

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
