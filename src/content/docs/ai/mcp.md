---
title: MCP server
description: Let Claude, ChatGPT, Cursor and other AI clients work with your CRM, with the rights of the user they sign in as.
sidebar:
  order: 2
---

The MCP server lets an AI client work with Marker CRM. Ask Claude "how many contacts joined
this month and who opened last week's newsletter?" or "tag everyone from Acme as VIP", and it
answers from your CRM. MCP (Model Context Protocol) is the standard most AI clients use to
connect to other tools.

It is part of the [AI Assistant](/ai/assistant/), off until you turn it on, and it needs WordPress
6.9 or later.

## What an AI client can do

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

Your AI client may also offer four ready-made tasks (MCP prompts), usually from a **+** or **/**
menu: **Weekly CRM report**, **Review a campaign**, **Explain an automation** and **Brief me
before a meeting**. Each one only reads. Not every client shows them.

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

## Turn it on

1. Open **Add-ons**, turn on **AI Assistant** and click the gear icon (**Configure**) on its card.
2. Under **MCP server**, turn on **Turn on the MCP server**, then click **Save changes**.

Turned off, the server address answers nothing. Under **Connect a client**, pick your client and
click the copy icon: each one shows what to copy and where it goes.

## Connect Claude.ai

Claude.ai, and the Claude desktop and mobile apps once it is added there, connect by signing in,
with no token to copy. Your site must be reachable from the internet, and its permalinks must be
other than **Plain** (**Settings → Permalinks**).

1. Under **Connect a client**, choose **Claude.ai** and copy the server address.
2. In Claude, open **Settings → Connectors → Add custom connector** and paste the address.
3. Claude opens your site. Sign in to WordPress if asked, read what it may do, and click
   **Allow**.
4. You are taken back to Claude, and Marker CRM's tools are ready.

## Connect ChatGPT

ChatGPT connects by signing in too, and needs a paid plan. The same rules about a public site and
permalinks apply.

1. Under **Connect a client**, choose **ChatGPT** and copy the server address.
2. In ChatGPT, open **Settings → Apps & Connectors → Advanced settings** and turn on **Developer
   mode**.
3. Click **Create**, paste the address as the server URL, choose **OAuth** and create it.
4. ChatGPT opens your site. Sign in if asked and click **Allow**.
5. In a chat, open **+ → Developer mode** and turn on Marker CRM.

ChatGPT renames these menus from time to time; look for adding a custom MCP server.

## Connect Cursor

1. Under **Connect a client**, choose **Cursor** and click the copy icon.
2. In Cursor, open **Cursor Settings → MCP → Add new MCP server**. Cursor opens `mcp.json`.
3. Paste what you copied. If the file already lists other servers, paste only the Marker CRM
   entry inside the existing `"mcpServers"`, with a comma after the server before it.
4. Save. Cursor shows **Needs login** beside the server: click it, sign in to WordPress and click
   **Allow**.
5. Use the tools from the chat in **Agent** mode.

If signing in does not work, for example because your permalinks are **Plain**, create an
[access token](#make-an-access-token): the copied setup then carries it, and Cursor needs no
sign-in.

Each app you allow shows under **Access tokens** as a **Connected app**, under its own name.
Revoke it there to sign it out. Connecting the same app again replaces its old entry.

## Make an access token

Claude Code, Claude Desktop and other clients sign in with an **access token**: a key that acts
as you, so it can do only what you may do in the CRM. Make one token for each client, so you can
stop one without the others.

1. Under **Access tokens**, click **Create token**, give it a name such as "Claude on my laptop"
   and click **Create token** in the dialog.
2. The dialog shows the token. Copy it straight away and click **Done**: it is not shown again,
   and Marker CRM keeps only a fingerprint of it.
3. Under **Connect a client**, choose your client and click the copy icon. The token is already
   in what you copy, until you leave the page.

Each token shows when it was created and last used. Click the bin icon beside it to **Revoke**
it; any client using it is signed out at once. You can hold up to 10 tokens.

A WordPress application password works too, for clients that only sign in with a username and
password: create one under **Users → Profile → Application Passwords** and use it with your
username.

## Connect Claude Code

1. [Make an access token](#make-an-access-token), then choose **Claude Code** and copy the command.
2. Run it in a terminal. It adds the server for every folder you open Claude Code in.
3. Run `claude mcp list`: Marker CRM shows **Connected**.

Claude Code can also sign in like Claude.ai: add the server without the `--header` part, and it
opens your site to **Allow** it.

## Connect Claude Desktop

1. [Make an access token](#make-an-access-token), then choose **Claude Desktop** and copy the setup.
2. In Claude Desktop, open **Settings → Developer → Edit Config** and paste it into
   `claude_desktop_config.json`.
3. Restart Claude Desktop. It needs [Node.js](https://nodejs.org).

## Connect another client

Choose **Other**. It gives the server address and, once you
[make an access token](#make-an-access-token), the `Authorization` header that carries it. Any
client that connects to a server address and lets you add a header can use them.

Not every client reads the same file layout. Where a client has its own command or screen for
adding an HTTP MCP server, such as **MCP: Add Server** in VS Code, use that with the address; a
client that supports signing in then opens your site to **Allow** it.

## Use it from your own code with the Claude API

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

## If something goes wrong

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
- **Claude Code says "already exists", or keeps failing after you made a new token**: it holds an
  older entry under the same name. Run `claude mcp remove <name>` (the name is in the command you
  copied), then run the new command. An entry added in one folder wins over the one for every
  folder: `claude mcp list` shows the one in use.
- **Cursor shows an error after you paste**: the file probably has two `"mcpServers"` blocks. Keep
  one and put every server inside it.
- **"This connection request is not valid"**: start connecting again from the AI client.
- **The setup shows "This site is local"**: Claude.ai and ChatGPT cannot reach a site on your own
  computer or network. Claude Desktop's setup accepts the site's self-signed certificate; remove
  that line on a live site. Claude Code and Cursor refuse a self-signed certificate until
  `NODE_EXTRA_CA_CERTS` points to its file.
- **A tool says Marker CRM could not do that**: turn on **Recording** in **Settings → Tools →
  System log** and try again; the reason is then listed there. Nothing is recorded while it is off.
