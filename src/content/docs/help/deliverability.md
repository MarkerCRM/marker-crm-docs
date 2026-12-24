---
title: Get your emails into the inbox
description: Set up SPF, DKIM and DMARC for your sending domain, meet Gmail and Yahoo's rules, and keep your list clean so your email is not sent to spam.
sidebar:
  order: 2
---

An email that is sent is not always an email that is read. Gmail, Yahoo and Outlook check who
sent it and how people react to your past emails, and put anything doubtful in spam. Do these
once, before your first campaign.

## 1. Send from your own domain

In **Settings → Email settings**, use a **From address** on a domain you own, such as
`news@yourshop.com`. An address at Gmail, Yahoo or Outlook fails the receiving server's checks.

Send through an email service such as Amazon SES, Mailgun, Postmark, SendGrid or Brevo, set up
in [SMTP settings](/settings/email/#smtp). Your web host's own mail server is fine for a handful
of emails, not for campaigns.

## 2. Add SPF, DKIM and DMARC

These are DNS records on your domain that prove your email service may send for it. Your email
service shows the exact records to add when you add your domain there; you add them where your
domain's DNS is managed, such as your registrar or Cloudflare.

| Record | What it proves | What to do |
|---|---|---|
| **SPF** | Which servers may send for your domain. | Add your service to it. A domain has **one** SPF record: if you already have one, add the service to it instead of making a second. |
| **DKIM** | The email was not changed on the way, signed by your domain. | Add the records your service gives you, then verify the domain in the service. |
| **DMARC** | What receivers do when SPF or DKIM fails, and where to send reports. | Add one TXT record at `_dmarc.yourdomain.com`. Start with `v=DMARC1; p=none;` and tighten it later. Like SPF, there must be only one. |

Most services show **Verified** next to your domain once the records are right. DNS changes can
take up to a day to be seen.

## 3. Meet Gmail and Yahoo's rules

Gmail and Yahoo require these from anyone sending to many of their users:

- SPF and DKIM set up, a DMARC record, and a From address on the domain that passes them.
- A one-click unsubscribe. Marker CRM adds it to every marketing email for you, so the
  **Unsubscribe** link Gmail and Yahoo show beside your name works without extra setup.
- Few spam complaints: keep them under 0.3% of the emails you send, ideally under 0.1%.

## 4. Keep your list clean

- Email only people who asked for it. Use [double opt-in](/settings/opt-in/) so every address
  is confirmed.
- Set up [bounce handling](/settings/bounce-handling/): addresses that hard-bounce, soft-bounce
  three times in a row, or complain are then never emailed again.
- Do not buy or rent lists, and remove people who have not opened anything for months before
  they become complaints.

## 5. Warm up a new domain or service

A new sending domain has no reputation yet. Send to your most engaged contacts first and grow the
volume over two to four weeks. Set **Emails per second** and **Emails per hour** in
[SMTP settings](/settings/email/#smtp) to what your service allows.

## Good to know

- To check a real email, send a test to a Gmail address, open it and choose **Show original**:
  it says PASS or FAIL for SPF, DKIM and DMARC.
- Google Postmaster Tools shows your domain's reputation and spam rate at Gmail once you send
  enough email.

## If something goes wrong

- **Everything lands in spam**: check that all three records pass, and that the From address
  is on the domain you verified with your service.
- **Two SPF or two DMARC records**: receivers ignore both. Merge them into one.
- **Emails are not sent at all**: see [Emails not sending](/help/emails-not-sending/).
