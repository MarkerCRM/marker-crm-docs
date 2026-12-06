---
title: Email and SMTP
description: The sender and reply-to, the footer, open and click tracking, the mailer plugin, sending speed and bounce handling.
sidebar:
  order: 2
---

These two screens control how every email from the CRM goes out. **Settings → Email settings**
holds the sender, footer and tracking. **Settings → SMTP settings** holds the mailer, the sending
speed and bounce handling.

## Set the sender and reply-to

1. Go to **Settings → Email settings**.
2. Under **From and reply-to**, fill in the fields below.
3. Click **Save changes** in the bar at the bottom of the screen. **Discard** undoes your changes.

![Settings → Email settings with Email settings selected in the menu: From and reply-to filled in for Northwind Coffee Roasters, the Footer editor below, and Save changes pointed out in the unsaved changes bar](/images/settings/email-sender.png)

| Setting | What it does |
|---|---|
| **From name** | Required. The sender name people see. Usually your business name. |
| **From address** | Required. Use an address your mailer is set up to send from. |
| **Reply-to name** | Optional. Empty, it uses the from name. |
| **Reply-to address** | Optional. Where replies land. Use an inbox someone reads. |

## Edit the footer

The **Footer** is added to the bottom of every campaign. Use the **{ }** button in the editor to
place the unsubscribe link, the manage-subscription link and your
[business address](/settings/business-profile/).

![The Footer card: the Visual and Code switch, the editor toolbar with the { } button pointed out, and the default footer with the business name, address, Unsubscribe and update your preferences](/images/settings/email-footer.png)

**Visual** edits it as text; **Code** shows its HTML. If you leave out the unsubscribe link or the address, they are
added for you, because the law
requires both. In a campaign, **Show a footer** in the email settings panel lets you use this
**Site footer**, write one for **This email only**, or turn it off.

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

- **A supported mailer is active** (SendGrail, FluentSMTP, WP Mail SMTP, Post SMTP or Easy WP
  SMTP): its card says **Connected**. Click **Configure** to open its own settings.
- **FluentSMTP or WP Mail SMTP is active but still sends with PHP mail()**: the card says **Sends with
  PHP mail()**. Connect a provider in that plugin's settings with **Configure**, or choose **Install
  SendGrail**.
- **No mailer is active**: the card recommends SendGrail. Click **Install** to add it from the
  WordPress plugin screen. Without a mailer, email goes out from your web server and is often
  blocked or marked as spam.

![The Mailer card on SMTP settings: SendGrail marked Connected with Configure pointed out, then Emails per second and Emails per hour](/images/settings/smtp-mailer.png)

The mailer plugin's own settings, and your email service's dashboard, are outside Marker CRM:

![The mailer plugin's settings screen, where the email service and its credentials are entered](/images/placeholder.svg)

### Sending speed

| Setting | What it does |
|---|---|
| **Emails per second** | The rate your email service allows, from 1 to 200. Default 15. Amazon SES starts accounts at 14. |
| **Emails per hour** | A cap per hour, up to 100,000. Leave it at **0** (no cap) unless your host limits outgoing email. |

## Set up bounce handling

Your email service can tell Marker CRM when an address bounces or someone marks your email as
spam. That address is then not emailed again.

1. On **Settings → SMTP settings**, choose your provider under **Email service provider**.
2. Copy the webhook URL that appears, with the copy button at its end.

   ![The Bounce handling card: 1 Email service provider set to Mailgun, 2 the copy button beside the Mailgun webhook URL](/images/settings/smtp-bounce.png)

3. Paste it into your provider's webhook settings and choose the bounce and spam complaint
   events. For Amazon SES, add it as an HTTPS subscription to the SNS topic that receives your
   SES bounces and complaints.

   ![The email service's webhook settings, where the URL is pasted and the bounce and complaint events are chosen](/images/placeholder.svg)

4. Click **Save changes**.

:::caution[Keep the webhook URL private]
The URL has a secret key in it. Anyone who has it can report bounces for your site.
:::

## Good to know

- A hard bounce or a spam complaint stops email to that address at once. Soft bounces (a full
  mailbox, a server down for a while) stop it after three in a row.
- If you send through your web host's own mail server, set **Emails per hour** to the host's
  limit. Going over it can get your hosting account suspended.
- To check how an email arrives, send a test from the campaign editor.
- Your business name and address come from [Business profile](/settings/business-profile/).

## If something goes wrong

- **Emails go to spam or never arrive**: install and set up a mailer plugin, and use a **From
  address** on a domain your email service has verified.
- **Campaigns send slowly**: check **Emails per hour** and that
  [background jobs](/settings/tools/) are running.
