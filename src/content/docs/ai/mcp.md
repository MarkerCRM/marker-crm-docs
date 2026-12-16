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

1. Under **Connect a client**, choose **Claude.ai** and click the copy icon beside the server
   address.

   ![The Connect a client card with Claude.ai chosen and the server address marked](/images/ai/mcp-claude-copy.png)

2. In Claude, click **+** below the message box, then **Plugins → Add or manage plugins**.

   ![Claude's + menu open on Plugins, with Add or manage plugins marked](/images/ai/mcp-claude-plugins-menu.png)

3. Open the **Connectors** tab, click the arrow beside **Add** and choose **Add custom connector**.

   ![Claude's Plugins page with the Connectors tab and Add custom connector marked](/images/ai/mcp-claude-add-connector.png)

4. Paste the address under **Server URL** and click **Continue**.

   ![The Add custom connector dialog with the server address pasted and Continue marked](/images/ai/mcp-claude-server-url.png)

5. Claude reads the name, **Marker CRM**, and finds the sign-in, **OAuth**, by itself. Click
   **Add**.

   ![The second step of Add custom connector: name Marker CRM, sign-in method OAuth detected, and Add marked](/images/ai/mcp-claude-confirm.png)

6. Claude opens your site. Sign in to WordPress if asked, read what it may do, and click
   **Allow**.

   ![Marker CRM's sign-in page: Claude wants to use Marker CRM as admin, with Cancel and Allow](/images/ai/mcp-allow.png)

7. Back in Claude, you see **Connected to Marker CRM**.

   ![Claude's Plugins page with Marker CRM listed as a custom connector and the message Connected to Marker CRM](/images/ai/mcp-claude-connected.png)

Now ask Claude about your CRM, such as "show my tags and lists". The first time it uses a tool,
Claude asks you: choose **Allow once**, or **Always allow** for that tool.

![Claude asking to use Get the CRM context from Marker CRM, with Deny, Always allow and Allow once](/images/ai/mcp-claude-approve-tool.png)

![Claude's answer: the CRM's tags and lists in two tables, with their contacts](/images/ai/mcp-claude-answer.png)

## Connect ChatGPT

ChatGPT connects by signing in too. The same rules about a public site and permalinks apply.

1. Under **Connect a client**, choose **ChatGPT** and copy the server address.

   ![The Connect a client card with ChatGPT chosen and the server address marked](/images/ai/mcp-chatgpt-copy.png)

2. In ChatGPT, click **Plugins** in the sidebar, click the arrow beside **Add**, and choose
   **Add custom MCP server**.

   ![ChatGPT's Plugins page with Plugins in the sidebar and Add custom MCP server marked](/images/ai/mcp-chatgpt-add.png)

3. Fill in the form:
   - **Name**: Marker CRM.
   - **Connection**: keep **Server URL** and paste the address.
   - **Authentication**: **OAuth**. Leave **Advanced OAuth settings** as they are.
   - Tick **I understand and want to continue**, then click **Create as a plugin**.

   ![ChatGPT's new MCP server form with the name, the server address, the I understand box and Create as a plugin marked](/images/ai/mcp-chatgpt-form.png)

4. Click **Continue to Marker CRM**.

   ![ChatGPT's Marker CRM card with Continue to Marker CRM marked](/images/ai/mcp-chatgpt-continue.png)

5. Your site opens. Sign in if asked and click **Allow**.

   ![Marker CRM's sign-in page: ChatGPT wants to use Marker CRM as admin, with Cancel and Allow](/images/ai/mcp-chatgpt-allow.png)

6. In a chat, click **+** and choose **Marker CRM**, then ask your question.

   ![ChatGPT's + menu with Marker CRM marked at the bottom](/images/ai/mcp-chatgpt-pick.png)

ChatGPT asks before it runs a tool that changes something, and Marker CRM shows you what will
happen before anything is sent or deleted:

![ChatGPT showing a test email it wrote, marked Awaiting confirmation, and asking Should I send this email now?](/images/ai/mcp-chatgpt-confirm.png)

If you do not see **Add custom MCP server**, your ChatGPT plan or workspace may not allow custom
servers; ask your workspace admin. ChatGPT renames these menus from time to time.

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

1. [Make an access token](#make-an-access-token), then choose **Claude Code** and click the copy
   icon. The command already holds the token you just made.

   ![The Connect a client card with Claude Code chosen and the claude mcp add command marked](/images/ai/mcp-claude-code-command.png)

2. Run it in a terminal. It adds the server for every folder you open Claude Code in.
3. Run `claude mcp list`: Marker CRM shows **Connected**.
4. Start `claude` and ask, for example, "create a tag hello in Marker CRM". The tag appears in
   **Contacts → Tags**.

   ![Marker CRM's Tags list with the new tag hello marked](/images/ai/mcp-claude-code-result.png)

Claude Code can also sign in like Claude.ai: add the server without the `--header` part, and it
opens your site to **Allow** it.

### Replace the token

Claude Code keeps one entry per name, so running the command again says **already exists**. To
use a new token, remove the old entry first. The name is the one after `--transport http` in the
command, such as `mcrm-yoursite`:

```bash
claude mcp remove mcrm-yoursite -s user
```

Then run the new command from the plugin screen, and `claude mcp list` to check it shows
**Connected**.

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

## Disconnect a client

Do both: remove the server from the app, and revoke its access in Marker CRM. Revoking alone
signs the app out at once; removing it from the app stops it trying again.

1. In Marker CRM, under **Access tokens**, click the bin icon beside the app or token and
   **Revoke** it. Apps you allowed are listed as **Connected app**.
2. Remove the server from the app:

| App | How to remove it |
|---|---|
| **Claude.ai** | **+ → Plugins → Add or manage plugins**, click **…** beside Marker CRM and remove it. |
| **ChatGPT** | **Plugins** in the sidebar, open Marker CRM and remove it. |
| **Claude Code** | `claude mcp remove <name> -s user`. `claude mcp list` shows the names. |
| **Claude Desktop** | **Settings → Developer → Edit Config**, delete the Marker CRM entry, save and restart. |
| **Cursor** | **Cursor Settings → MCP**, then delete the Marker CRM entry from `mcp.json` and save. |
| **Other apps** | Remove the server from the app's MCP settings. |

To move an app to a new token, revoke the old one, [make a new one](#make-an-access-token), and
replace the server in the app as above.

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
- **Claude Code says "already exists"**: see [Replace the token](#replace-the-token).
- **Claude Code still fails after you replaced the token**: an older entry added in one folder
  wins over the one for every folder. In that folder, run `claude mcp remove <name> -s local`,
  then `claude mcp list` again.
- **Cursor shows an error after you paste**: the file probably has two `"mcpServers"` blocks. Keep
  one and put every server inside it.
- **"This connection request is not valid"**: start connecting again from the AI client.
- **The setup shows "This site is local"**: Claude.ai and ChatGPT cannot reach a site on your own
  computer or network. Claude Desktop's setup accepts the site's self-signed certificate; remove
  that line on a live site. Claude Code and Cursor refuse a self-signed certificate until
  `NODE_EXTRA_CA_CERTS` points to its file.
- **A tool says Marker CRM could not do that**: turn on **Recording** in **Settings → Tools →
  System log** and try again; the reason is then listed there. Nothing is recorded while it is off.
