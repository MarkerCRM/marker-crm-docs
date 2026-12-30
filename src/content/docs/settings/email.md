---
title: Email and SMTP
description: Your senders and reply-to, the footer, open and click tracking, the mailer plugin, sending speed and bounce handling.
sidebar:
  order: 2
---

These two screens control how every email from the CRM goes out. **Settings → Email settings**
holds the sender, footer and tracking. **Settings → SMTP settings** holds the mailer, the sending
speed and bounce handling.

## Add your senders

A sender is the name and address your emails come from, and where a reply goes. You can save several, such as
*Northwind Coffee* and *Ada at Northwind*. One is the **Primary**: campaigns, automations and emails to one
contact use it unless they pick another.

1. Go to **Settings → Email settings**.
2. Under **Senders**, click **Add a sender**. To change the ones you have, click the manage icon beside them.
3. Fill in the fields below and click **Save**.
4. In the list, **Make primary** sets which one is used by default. **Edit** and **Delete** are beside each. The
   primary cannot be deleted.

![The Senders panel: Northwind Coffee Roasters marked Primary with its reply-to address, Ada at Northwind with Make primary, Edit and Delete, and Add a sender below, with numbered markers on Primary, Make primary and Add a sender](/images/settings/email-sender.png)

| Field | What it does |
|---|---|
| **From name** | The name people see in their inbox. Usually your business name. |
| **From address** | Required. Use an address your domain or SMTP service is set up to send from; any other may land in spam or bounce. Each address is saved once. |
| **Reply-to name** | Optional. Shown when someone replies. Empty, it uses the from name. |
| **Reply-to address** | Optional. Where replies go. Empty, it uses the from address. |

In a campaign, an automation's email step or an email to one contact, the **From** row shows the primary sender
marked **Default**. Open it to pick another saved sender.

## Edit the footer

The **Footer** is added to the bottom of every campaign. Use the **{ }** button in the editor to
place the unsubscribe link, the manage-subscription link and your
[business address](/settings/business-profile/).

![The Footer card: the Visual and Code switch, the editor toolbar with the { } button pointed out, and the default footer with the business name, address, Unsubscribe and update your preferences](/images/settings/email-footer.png)

**Visual** edits it as text; **Code** shows its HTML. If you leave out the unsubscribe link or the address, they are
added for you, because the law
requires both. In a campaign, **Show a footer** in the email settings panel lets you use this
**Site footer**, write one for **This email only**, or turn it off. Turned off, nothing is added under the email.

## Turn tracking on or off

| Setting | What it does |
|---|---|
| **Track opens** | On by default. Apple Mail opens every email it receives, so open rates read high. |
| **Track clicks** | On by default. Links pass through your site first, then go on. The unsubscribe link is never tracked. |

![The Tracking card with the Track opens and Track clicks switches, both on](/images/settings/email-tracking.png)

Results show in [email reports](/reports/email/).

## SMTP

Marker CRM sends through whatever WordPress is set up to use. A mailer plugin holds the
connection to your email service and its login. Open **Settings → SMTP settings**.

- **A supported mailer is active** (such as SendGrail, WP Mail SMTP, Post SMTP or Easy WP SMTP): its
  card says **Connected**. Click **Configure** to open its own settings.
- **A mailer is active but still sends with PHP mail()**: the card says **Sends with
  PHP mail()**. Connect a provider in that plugin's settings with **Configure**, or choose **Install
  SendGrail**.
- **No mailer is active**: the card recommends SendGrail. Click **Install** to add it from the
  WordPress plugin screen. Without a mailer, email goes out from your web server and is often
  blocked or marked as spam.

![The Mailer card on SMTP settings: SendGrail marked Connected with Configure pointed out, then Emails per second and Emails per hour](/images/settings/smtp-mailer.png)

### Sending speed

| Setting | What it does |
|---|---|
| **Emails per second** | The rate your email service allows, from 1 to 200. Default 15. Amazon SES starts accounts at 14. |
| **Emails per hour** | A cap per hour, up to 100,000. Leave it at **0** (no cap) unless your host limits outgoing email. |

## Good to know

- The **Bounce handling** card on **Settings → SMTP settings** stops emailing addresses that bounce or
  report spam. See [Bounce handling](/settings/bounce-handling/).
- To keep your email out of spam, set up your domain as in
  [Get your emails into the inbox](/help/deliverability/).
- If you send through your web host's own mail server, set **Emails per hour** to the host's
  limit. Going over it can get your hosting account suspended.
- To check how an email arrives, send a test from the campaign editor.
- Your business name and address come from [Business profile](/settings/business-profile/).

## If something goes wrong

- **Emails go to spam or never arrive**: install and set up a mailer plugin, and use a **From
  address** on a domain your email service has verified.
- **Campaigns send slowly**: check **Emails per hour** and that
  [background jobs](/settings/tools/) are running.
