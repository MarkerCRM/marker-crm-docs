---
title: SMS settings
description: Connect Twilio, Amazon or the WhatsApp Business API so you can text contacts and hear back from them.
sidebar:
  order: 10
---

:::note[Marker CRM Pro]
SMS and WhatsApp come with the **SMS & WhatsApp** add-on in Marker CRM Pro. Without Pro, the
add-on card shows the **Pro** tag and no switch.
:::

Connect a provider here before you send texts from campaigns, automations or a contact's page.
SMS and WhatsApp each have their own tab, switch and provider, so you can use one or both.

## Open the settings

1. Go to **Add-ons** (or **Settings → Manage add-ons**).
2. Turn on **SMS & WhatsApp**.
3. Click **Configure** (the gear) on its card.

## Connect SMS

1. On the **SMS** tab, turn on **Send SMS**.
2. Choose a **Provider** and fill in its fields (below).
3. Click **Test connection**. It checks the details as typed and sends nothing.
4. Click **Save changes** in the bar at the bottom of the screen.
5. Copy the **Incoming messages URL** with the copy button beside it, and paste it into your provider, so replies,
   STOP and delivery receipts come back.

![The SMS & WhatsApp add-on page on its SMS tab: Send SMS turned on, Test connection pointed out, Provider set to Twilio, Account SID, Auth token, From number and the Incoming messages URL with its copy button](/images/settings/sms.png)

Your provider's own console, where the number and keys come from, is outside Marker CRM:

![The SMS provider's console, such as Twilio or AWS End User Messaging, where the number, keys and incoming message webhook are set](/images/placeholder.svg)

| Setting | What it does |
|---|---|
| **Provider** | **Twilio** or **Amazon (AWS End User Messaging)**. |
| **Account SID**, **Auth token** | Twilio: from your Twilio console's home page. |
| **From number** | Twilio: in international format with the country code, such as `+14155550123`. |
| **Access key ID**, **Secret access key** | Amazon: an IAM user's key that may call `sms-voice:SendTextMessage`. |
| **Region** | Amazon: the region your number or sender ID is in. |
| **Origination identity** | Amazon: the number, sender ID or pool texts come from. Empty, AWS chooses where the country allows it. |
| **Message type** | Amazon: **Promotional** (suits campaigns) or **Transactional**. |
| **Incoming messages URL** | Twilio: paste it as your number's "A message comes in" webhook. Amazon: subscribe it (HTTPS) to the SNS topic for incoming messages and delivery events. |

## Connect WhatsApp

1. On the **WhatsApp** tab, turn on **Send WhatsApp messages**.
2. Choose a **Provider** and fill in its fields.
3. Click **Test connection**, then **Save changes**. With Meta it checks both the phone number ID and the WhatsApp Business
   Account ID, and names the number and the account it found.
4. Paste the **Callback URL** into your provider's webhook settings.

![The WhatsApp tab: Send WhatsApp messages turned on with Test connection, Provider set to WhatsApp Business (Meta Cloud API), Phone number ID, WhatsApp Business Account ID, Access token, App secret, Verify token and Callback URL](/images/settings/whatsapp.png)

Setting up Meta from the start, with the token, the webhook and your own number, is a guide of its own:
[WhatsApp (Meta)](/integrations/whatsapp/).

| Setting | What it does |
|---|---|
| **Provider** | **WhatsApp Business (Meta Cloud API)** or **Twilio**. |
| **Phone number ID** | Meta: under **WhatsApp → API Setup** in your Meta app. |
| **WhatsApp Business Account ID** | Meta: beside the phone number ID, where Meta now calls it **Messaging account ID**. Needed to send templates for review and bring approved ones in. |
| **Access token** | Meta: a permanent token from your business's **Admin** system user. The temporary one expires within a day. |
| **App secret** | Meta: under **App settings → Basic**. Proves a webhook came from Meta. Until it is saved, replies and delivery receipts from Meta are refused. |
| **Verify token** | Meta: paste it beside the callback URL when you set up the webhook. |
| **Account SID**, **Auth token**, **WhatsApp sender** | Twilio: your account and approved WhatsApp sender. To try it first, use the sandbox `+14155238886`. |
| **Callback URL** | Meta: the webhook URL, subscribed to **messages**. Twilio: your sender's incoming message URL. |

:::caution[Your site must be public]
Replies and delivery updates come back through the webhook URLs. A site behind a login or on
localhost does not receive them.
:::

## Contacts

| Setting | What it does |
|---|---|
| **Allow contacts with only a phone number** | Off by default. On, **Add contact** and imports take a phone number without an email, for example a WhatsApp-only list. Those contacts get texts and WhatsApp messages, never emails. Turning it off again leaves them as they are. |

## Good to know

- Texts only reach contacts whose SMS or WhatsApp status is **Subscribed**. Each channel has its
  own consent.
- Outside the 24 hours after a contact's last message, WhatsApp only delivers approved templates.
- A contact who replies **STOP** is unsubscribed from that channel at once. **START** subscribes
  them again.
- Passwords and tokens are stored encrypted and not shown again.
- Sending, templates and the inbox are covered in [SMS & WhatsApp](/messaging/).

## If something goes wrong

- **A campaign says the channel is not set up**: turn the channel on here and fill in its
  provider.
- **Test connection fails**: the message shows the provider's reason. Check each field against
  your provider's console.
- **"Meta cannot open … with this access token"**: the system user behind the token cannot reach your WhatsApp
  account. An **Employee** system user only reaches what it was given, and the templates sit on the messaging
  account, not on the number. Make the token from your **Admin** system user instead; a business has only one.
- **"Meta refused the access token"**: the token is wrong, was revoked or has expired. Make a new permanent token for
  your system user and paste it.
- **"WhatsApp has no approved template by this name"**: the template is not in the WhatsApp account your phone
  number belongs to, often after moving to a new number. Click **Sync WhatsApp templates**, then send a template listed
  as approved, or create the template again for the new number.
- **Replies do not arrive**: check the incoming URL is pasted exactly. While logging is on, a
  refused webhook is noted in the [system log](/settings/tools/#use-the-system-log).
