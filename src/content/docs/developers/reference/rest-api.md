---
title: REST API
description: The markercrm/v2 REST namespace — authentication, the response envelope, errors, paging and every endpoint, with the capability each one checks.
sidebar:
  order: 2
---

The Marker CRM admin is a single-page app that talks to its own REST API. Use the same API from your add-on's
admin screens, or from another system over HTTPS.

**Base URL:** `/wp-json/markercrm/v2/`, or `rest_url('markercrm/v2/…')` in PHP.

:::note
This is the API the admin uses, not a separate public API. Response fields not described on this page may change
between versions. From PHP inside WordPress, call the services and [hooks](/developers/reference/hooks/) instead.
:::

## Basics

### Authentication

Every route except the ones under `public/` sits behind one middleware. It answers `401` when nobody is signed in,
and `403` when the user has no Marker CRM permission at all. Marker CRM has no API keys of its own; it accepts
whoever WordPress has authenticated for the request.

**From the WordPress admin** (your add-on's own screen), send the logged-in cookie with a `wp_rest` nonce. Without
the nonce, WordPress treats a cookie request as signed out, and you get `401`.

```js
// Enqueue your script with 'wp-api-fetch' as a dependency; it sends the nonce for you.
const response = await wp.apiFetch({path: '/markercrm/v2/contacts?per_page=10'});
```

With plain `fetch`, send `wp_create_nonce('wp_rest')` in the `X-WP-Nonce` header, with `credentials: 'same-origin'`.

**From outside WordPress**, use an
[application password](https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/)
for a user with CRM access, over HTTPS. WordPress handles it before Marker CRM sees the request.

```bash
curl -u "jane:abcd efgh ijkl mnop qrst uvwx" https://example.com/wp-json/markercrm/v2/contacts
```

### Capabilities

A user has CRM access when they are an administrator (`manage_options`) or hold at least one Marker CRM permission
from **Settings → Users and permissions**. Past the middleware, each controller checks a capability named
`marker_crm_{action}_{resource}`. The tables below drop the `marker_crm_` prefix.

| Resource | Actions |
|---|---|
| `dashboard` | `manage` |
| `contacts` | `view` `edit` `delete` `import` `export` |
| `companies` | `view` `edit` `delete` `import` `export` (companies module on) |
| `deals` | `view` `edit` `delete` `import` `export` (Deals add-on on) |
| `pipelines` (pipelines and deal settings) | `manage` (Deals add-on on) |
| `tasks` | `view` `edit` `delete` `manage` (Tasks add-on on) |
| `segments` (tags, lists and segments) | `view` `edit` `delete` |
| `fields` (custom fields) | `view` `edit` `delete` |
| `campaigns` (campaigns and templates) | `view` `edit` `delete` `send` |
| `automations` | `view` `edit` `delete` |
| `logs` | `view` `delete` |
| `reports` | `view` |
| `settings` | `manage` |

`edit` implies `view`; `delete`, `import` and `send` imply `edit`; `export` implies `view`. Administrators hold every
capability. Add-ons add resources through `marker_crm/capabilities`.

A record the user may not see answers `404`, never `403`, so nobody can learn that it exists.

### Requests

- Send JSON bodies with `Content-Type: application/json`.
- `PUT` and `DELETE` also work as a `POST` with an `X-HTTP-Method-Override` header, which is what the admin does.
- Arrays in a query string use brackets: `?tags[]=1&tags[]=2`. Where an endpoint takes `ids`, a comma-separated
  string works too.

### Responses

Every response is a JSON object with `success`. A single resource comes back in `data`; a list adds `meta`.

```json
{
    "success": true,
    "data": [{"id": 42, "first_name": "Ada"}],
    "meta": {"total": 1, "page": 1, "per_page": 25}
}
```

| Key | |
|---|---|
| `success` | `true` or `false` |
| `data` | The resource, or a list of them |
| `meta` | On lists: `total`, and usually `page` and `per_page`. Timelines send `more` instead |
| `message` | On writes: what happened, ready to show, such as "Tag created" |

A create answers `201` with the saved resource and a `message`. An update answers `200` the same way. A delete
answers `200` with only a `message`.

### Errors

Errors come back in the same envelope, with `success` set to `false`:

```json
{"success": false, "message": "A contact needs an email address."}
```

Some `422` answers add `data.errors`, keyed by field.

| Status | When |
|---|---|
| `401` | Not signed in |
| `403` | No CRM access, or no capability for this action |
| `404` | No such record, one the user may not see, or a module or add-on that is off |
| `409` | Someone else changed the record at the same moment (an automation, a deal, a bulk tag) |
| `422` | The input is not valid; `message` says why |
| `429` | A public endpoint, or the AI add-on, was called too often |
| `500` | Storage or an outside service failed |

### Lists

List endpoints read the same parameters:

| Parameter | Default | |
|---|---|---|
| `page` | `1` | |
| `per_page` | `25` | At most `500` |
| `search` | | Free text, where the list supports it |
| `orderby` | `id` | Only the columns that list allows; anything else falls back to its default |
| `order` | `desc` | `asc` or `desc` |

`meta.total` counts matching rows across every page. There is no `fields` or `with` parameter: each endpoint
returns its whole resource.

Timelines (a contact's emails, a record's activity, a deal's changes) page by cursor: pass the last row's
`before` and `before_id`, and read `meta.more`.

### Public routes

Two REST routes need no sign-in. They are addressed by a random 32-character hex key, never by an id. An unknown
key answers the same way as a disabled one, so none can be probed.

| Method | Path | Does |
|---|---|---|
| `POST` | `public/hooks/{token}` | An incoming webhook; see [the example](#fire-an-incoming-webhook). 60 calls a minute per webhook, then `429` |
| `GET` · `POST` | `public/bounces/{provider}/{key}` | A mail provider reporting bounces and complaints |

Tracking pixels, click redirects, unsubscribe, the preference page, opt-in confirmation, action links and shared
files are not REST routes. They are front-end URLs (`/?marker_crm=open`, `click`, `unsub`, `prefs`, `confirm`,
`link`, `file`), so they work without pretty permalinks. Add-ons add their own on `marker_crm/public_routes`.

## Common requests

### List contacts

```bash
curl -u "$AUTH" "https://example.com/wp-json/markercrm/v2/contacts?search=ada&tags[]=3&per_page=10"
```

```json
{
    "success": true,
    "data": [
        {
            "id": 42,
            "prefix": "",
            "first_name": "Ada",
            "last_name": "Lovelace",
            "name": "Ada Lovelace",
            "job_title": "Analyst",
            "contact_type": "lead",
            "status": "subscribed",
            "owner_id": 0,
            "company_id": null,
            "company": null,
            "companies": [],
            "date_of_birth": "",
            "address_line_1": "",
            "address_line_2": "",
            "city": "London",
            "state": "",
            "postal_code": "",
            "country": "GB",
            "avatar": "",
            "source": "api",
            "created_at": "Nov 30, 2026 9:15 am",
            "custom": {"plan": "gold"},
            "subscriptions": [
                {
                    "channel": "email",
                    "address": "ada@example.com",
                    "status": "subscribed",
                    "status_changed_at": "Nov 30, 2026 9:15 am",
                    "unsubscribe_reason": "",
                    "consent_at": "Nov 30, 2026 9:15 am",
                    "consent_source": "api",
                    "verified_at": ""
                }
            ],
            "tags": [3],
            "lists": [1],
            "engagement": {
                "sent": 4, "open_tracked": 4, "click_tracked": 4,
                "opened": 3, "clicked": 1, "last_activity_at": "Nov 29, 2026 4:02 pm"
            }
        }
    ],
    "meta": {"total": 1, "page": 1, "per_page": 10}
}
```

Dates are formatted for display in the site's time zone. `companies` is `null` while the companies module is off.
A contact's `hash`, the key its action links carry, is never in a response.
Each term type gets a key of its own (`tags`, `lists`, and any an add-on registers), holding term ids.

Filters: `search`, `status`, `channel`, `contact_type[]`, `tags[]`, `lists[]`, `owner_id`, `company_id[]`,
`not_company_id[]`; with Pro, `segment` (an id) and `conditions` (a rule tree, as JSON). `company_id[]` and
`not_company_id[]` are ignored without `view_companies`, `segment` without `view_segments`, and a rule in
`conditions` on a field the user may not filter by is dropped (see
[Segment fields](/developers/extending/segment-fields/#who-may-filter-by-it)). `orderby` is one of
`id`, `first_name`, `last_name`, `status`, `created_at`.

### Create a contact

```bash
curl -u "$AUTH" -X POST https://example.com/wp-json/markercrm/v2/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Ada",
    "last_name": "Lovelace",
    "source": "api",
    "subscriptions": [
      {"channel": "email", "address": "ada@example.com", "status": "subscribed", "consent_source": "api"}
    ],
    "tags": [3],
    "lists": [1],
    "custom": {"plan": "gold"}
  }'
```

It answers `201` with the contact, shaped as above without `engagement`, and `"message": "Contact created"`.

| Key | Type | What it does |
|---|---|---|
| `subscriptions` | array | One per channel: `channel` (`email`, `sms`, `whatsapp`), `address`, and optionally `status`, `consent_source`, `consent_ip`, `unsubscribe_reason`. A new contact needs at least one; with **Require an email address** on, an email one |
| `first_name` … `country` | string | `first_name`, `last_name`, `prefix`, `job_title`, `address_line_1`, `address_line_2`, `city`, `state`, `postal_code`, `country`, `date_of_birth`, `contact_type`, `source`, `avatar`, `owner_id` |
| `user_id` | int | The linked WordPress user. Ignored unless the caller may `edit_users` |
| `tags`, `lists` | int[] | Term ids. The contact ends up on exactly these |
| `custom` | object | Custom field values, by field key |
| `company_id` | int | The primary company, while the companies module is on. `0` unlinks every company. Ignored without `view_companies` |
| `created_at` | string | When they joined, for a record brought from elsewhere. Only a past date is kept |

An email status is one of `subscribed`, `pending`, `unsubscribed`, `transactional`, `bounced`, `complained`,
`spammed`; SMS and WhatsApp take `subscribed`, `pending`, `no_consent`, `unsubscribed`. Left out, a new email
subscription starts at the site's opt-in setting (`pending` with double opt-in on), and an SMS one at `no_consent`.

`POST contacts` never merges: an address another contact already holds answers `422`. To change that contact, find
it with `GET contacts?search=` and `PUT` it.

### Update a contact

```bash
curl -u "$AUTH" -X PUT https://example.com/wp-json/markercrm/v2/contacts/42 \
  -H "Content-Type: application/json" \
  -d '{"job_title": "Lead analyst", "tags": [3, 7]}'
```

Only the keys you send change. `tags` and `lists` replace the contact's set of that type; leave a key out to keep
it. It answers `200` with the contact, `engagement` included, and `"message": "Contact saved"`.

### Add tags or lists to many contacts

```bash
curl -u "$AUTH" -X POST https://example.com/wp-json/markercrm/v2/contacts/bulk \
  -H "Content-Type: application/json" \
  -d '{"ids": [42, 43], "action": "add_tags", "value": [3, 7]}'
```

```json
{"success": true, "message": "2 contacts updated", "data": {"count": 2}}
```

`action` is one of `add_tags`, `remove_tags`, `add_lists`, `remove_lists` (`value`: term ids), `status` (an email
status), `contact_type`, `company_id` (`0` unlinks), `remove_company` (a company id), or `custom_field`
(`value`: `{key, value}`). `company_id` and `remove_company` also need `view_companies`. Up to 500 `ids` are used, a full page of the largest size. Two requests tagging the same contacts at once can
answer `409`; send it again.

### Fire an incoming webhook

Create the webhook on **Settings → Webhooks**, then post a JSON object to its URL. No sign-in is needed.

```bash
curl -X POST https://example.com/wp-json/markercrm/v2/public/hooks/9f2c4e1a7b3d5f60a8c2e4b6d8f0a1c3 \
  -H "Content-Type: application/json" \
  -d '{"email": "ada@example.com", "first_name": "Ada", "company": {"name": "Analytical Engines"}}'
```

```json
{"success": true, "data": {"received": true}}
```

It answers `202` once the payload is recorded, whether or not a contact could be made from it; the webhook's
screen shows what each call did. Nested keys are read as dotted paths (`company.name`). The webhook's saved
mapping decides which key fills which field, and keys that name a field (`email`, `first_name`) are matched on
their own. The contact is created, or updated when the address is already known, with the webhook's status, tags
and lists. A body that is not a JSON object answers `422`; a missing or switched-off webhook `404`.

### List campaigns

```bash
curl -u "$AUTH" "https://example.com/wp-json/markercrm/v2/campaigns?status[]=sent&orderby=sent_at"
```

```json
{
    "success": true,
    "data": [
        {
            "id": 12,
            "title": "November news",
            "channel": "email",
            "subject": "What we shipped in November",
            "status": "sent",
            "parent_id": null,
            "audience": [{"key": "lists", "type": "list", "label": "Newsletter"}],
            "scheduled_at": null,
            "sent_at": "Nov 28, 2026 10:00 am",
            "next_run_at": null,
            "updated_at": "Nov 28, 2026 10:00 am",
            "stats": {
                "recipients": 1200, "sent": 1200, "delivered": 1188, "failed": 12, "pending": 0,
                "open_tracked": 1188, "click_tracked": 1188, "opened": 540, "clicked": 96,
                "unopened": 648, "unsubscribed": 4, "replied": 2
            }
        }
    ],
    "meta": {"total": 1, "page": 1, "per_page": 25}
}
```

`status` is any of `draft`, `scheduled`, `sending`, `sent`, `paused`, `cancelled`, `recurring`. `channel` is
`email` by default, or `sms` or `whatsapp`, comma-separated for more than one. `include[]` narrows to ids, and
`parent_id` lists one recurring campaign's sends. `orderby` is one of `id`, `title`, `status`, `scheduled_at`,
`sent_at`, `created_at` (the default). `GET campaigns/{id}` returns the whole campaign, body and settings
included.

## Endpoints

Paths are relative to `/wp-json/markercrm/v2/`. `{id}` is a numeric id. A route marked
<span class="pro-tag">Pro</span> exists only while Marker CRM Pro is active.

### Contacts

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `contacts` | List contacts; see [List contacts](#list-contacts) | `view_contacts` |
| `POST` | `contacts` | Create a contact; see [Create a contact](#create-a-contact) | `edit_contacts` |
| `GET` | `contacts/counts` | Counts by status, under the same filters as the list | `view_contacts` |
| `POST` | `contacts/bulk` | A bulk action; see [above](#add-tags-or-lists-to-many-contacts) | `edit_contacts` |
| `POST` | `contacts/bulk-delete` | Delete up to 500 `ids` | `delete_contacts` |
| `GET` | `contacts/{id}` | One contact, with `engagement` | `view_contacts` |
| `PUT` | `contacts/{id}` | Update a contact | `edit_contacts` |
| `DELETE` | `contacts/{id}` | Delete a contact and everything it owns | `delete_contacts` |
| `GET` | `contacts/{id}/sends` | Emails sent to the contact, by cursor | `view_contacts`, `view_campaigns` |
| `GET` | `contacts/{id}/links` | Links the contact clicked | `view_contacts` |
| `POST` | `contacts/{id}/optin` | Send the double opt-in email again. `422` unless they are waiting to confirm | `edit_contacts` |
| `GET` | `contacts/{id}/automations` | The contact's automation runs | `view_automations`, `view_contacts` |
| `POST` | `contacts/{id}/automations` | Put the contact into an automation | `edit_automations`, `view_contacts` |
| `GET` | `contacts/{id}/direct-email` | Whether a one-off email can be sent: `{blocked}` | `view_contacts`, `send_campaigns` |
| `POST` | `contacts/{id}/direct-email` | Send a one-off email: `subject`, `preheader`, `content`, optionally `object_type` + `object_id` it is sent from | `view_contacts`, `send_campaigns` |
| `POST` | `contacts/{id}/direct-email/test` | Send it as a test to `to`; see [Test emails](#test-emails) | `view_contacts`, `send_campaigns` |
| `POST` · `PUT` · `DELETE` | `contacts/{id}/companies` | Link a `company_id` (`primary` to make it primary), make one primary, unlink. Companies module on | `edit_contacts`, `view_companies` |
| `GET` | `users` | WordPress users a record can be assigned to | `view_contacts` |

### Tags and lists

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `terms` | Terms of one `type` (`tag` by default, `list`, or an add-on type). Filters: `search`, `include[]` | `view_segments` or `view_contacts` |
| `POST` | `terms` | Create a term: `type`, `name`, `slug`, `color`, `description`, `status` (a list's `public` or `private`) | `edit_segments` |
| `PUT` | `terms/{id}` | Update a term | `edit_segments` |
| `DELETE` | `terms/{id}` | Delete a term and take it off everyone | `delete_segments` |
| `POST` | `terms/bulk-delete` | Delete many `ids` | `delete_segments` |
| `GET` | `terms/public-lists` | The lists the preference page offers: `[{id, name}]` | `view_segments` |
| `POST` | `terms/public-lists` | Show exactly these `ids` on the preference page, and no other list | `edit_segments` |
| `POST` | `terms/{id}/visibility` | Show a list on the preference page or hide it: `public` | `edit_segments` |
| `POST` | `terms/{id}/optin` | A list's own double opt-in email: `custom`, `optin_subject`, `optin_body` (must hold `{{confirm_button}}`) | `edit_segments` |

### Segments

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` <span class="pro-tag">Pro</span> | `segments` | List segments | `view_segments` |
| `POST` <span class="pro-tag">Pro</span> | `segments` | Create a segment. `422` when a rule uses a field the user may not filter by, or a date rule holds no real `Y-m-d` date | `edit_segments` |
| `GET` · `PUT` · `DELETE` <span class="pro-tag">Pro</span> | `segments/{id}` | Read, update, delete | `view_` · `edit_` · `delete_segments` |
| `POST` <span class="pro-tag">Pro</span> | `segments/preview` | Count (`meta.total`) and sample the contacts a `conditions` tree matches. Rules on fields the user may not filter by are dropped; the sample is empty without `view_contacts` | `view_segments` |
| `GET` <span class="pro-tag">Pro</span> | `segments/counts` | Contact counts for up to 100 segment `ids` | `view_segments` |
| `GET` | `rule-fields` | Every rule field, for building conditions | `view_segments` or `edit_automations` |

### Custom fields

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `custom-fields` | List custom fields | `view_fields` or `view_contacts` |
| `GET` | `custom-fields/types` | The field types | `view_fields` |
| `POST` | `custom-fields` | Create a field | `edit_fields` |
| `POST` | `custom-fields/reorder` | Change the order | `edit_fields` |
| `PUT` · `DELETE` | `custom-fields/{key}` | Update, delete, by key | `edit_fields` · `delete_fields` |

### Search

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `search` | `search` (two characters or more) across every kind this user may view, up to 5 of each, as `[{kind, label, icon, items: [{id, title, subtitle, path}], more}]`; `kind` narrows to one, up to 20. `[]` for a shorter term, or a kind that does not exist or this user may not search | CRM access, then each kind's own |

### Companies

Only while the companies module is on; otherwise `404`.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `companies` | List companies | `view_companies` |
| `GET` | `companies/counts` | Counts | `view_companies` |
| `POST` | `companies` | Create a company | `edit_companies` |
| `POST` | `companies/bulk` | A bulk action on up to 500 `ids` | `edit_companies`, or `delete_companies` to delete |
| `GET` · `PUT` · `DELETE` | `companies/{id}` | Read, update, delete | `view_` · `edit_` · `delete_companies` |
| `GET` | `companies/{id}/contacts` | The company's contacts | `view_contacts`, `view_companies` |
| `GET` | `company-terms/{type}` | A company option list (industries, types); `used=1` adds counts for `manage_settings` | `view_companies` or `manage_settings` |
| `POST` | `company-terms/{type}` | Add an option | `manage_settings` |
| `POST` | `company-terms/{type}/order` | Reorder | `manage_settings` |
| `PUT` · `DELETE` | `company-terms/{type}/{id}` | Rename, delete | `manage_settings` |

### Deals and pipelines

Only while the Deals add-on is on; otherwise `404`. A deal in a pipeline whose team the user is not on answers
`404`.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `deals` | List deals in the pipelines this user may see | `view_deals` |
| `POST` | `deals` | Create a deal | `edit_deals`; `view_contacts` to link contacts, `view_companies` a company, `view_segments` or `view_contacts` tags |
| `POST` | `deals/bulk` | `action` (`move`, `win`, `lose`, `owner`, `tag`, `delete`) and `value` on up to 500 `ids`. Answers `{count, refused}` | `edit_deals`, or `delete_deals` to delete |
| `GET` | `deals/counts` | Counts | `view_deals` |
| `GET` | `deals/owners` | The people who can own a deal | `view_deals` or `manage_pipelines` |
| `GET` | `deals/board/{pipelineId}` | A pipeline as a board | `view_deals`, on its team |
| `GET` | `deals/board/{pipelineId}/stages/{stageId}` | One column of the board, paged | `view_deals`, on its team |
| `GET` | `deals/{id}` | One deal, with its custom fields | `view_deals` |
| `PUT` | `deals/{id}` | Save a deal. Needs `lock_version`; a stale one answers `409` | `edit_deals` |
| `DELETE` | `deals/{id}` | Delete a deal | `delete_deals` |
| `GET` | `deals/{id}/requirements` | What `stage_id` still needs before the deal may enter it | `edit_deals` |
| `POST` | `deals/{id}/move` | Move to `stage_id`, between `prev_id` and `next_id`, optionally handing it to `owner_id` | `edit_deals` |
| `POST` | `deals/{id}/win` · `lose` · `reopen` | Close as won or lost; reopen into `stage_id` | `edit_deals` |
| `POST` | `deals/{id}/claim` | Take an open deal nobody owns | `edit_deals` |
| `GET` | `deals/{id}/changes` | The deal's history, by cursor | `view_deals` |
| `GET` | `deals/{id}/sends` | Emails sent about the deal, by cursor | `view_deals`, `view_campaigns`, `view_contacts` |
| `GET` | `deals/{id}/contacts` | The people on the deal | `view_deals` |
| `POST` | `deals/{id}/contacts` | Add `contact_id`, with `role_term_id` and `is_primary` | `edit_deals`, `view_contacts` |
| `PUT` · `DELETE` | `deals/{id}/contacts/{contactId}` | Change a person's role or make them primary; take them off | `edit_deals` |
| `GET` | `deals/for-contact/{id}` · `deals/for-company/{id}` | A contact's or company's deals | `view_deals` |
| `GET` | `deals/for-contact/{id}/changes` | Deal changes for a contact's timeline, by cursor | `view_deals` |
| `GET` · `PUT` | `deals/settings` | Deal settings | `manage_pipelines` |
| `GET` · `PUT` | `deals/notifications` | The signed-in person's deal emails | `view_deals` |
| `GET` · `POST` | `deals/hand-over/{id}` | What a WordPress user owns, and hand it to someone else | `manage_settings` |
| `GET` <span class="pro-tag">Pro</span> | `deals/reports/{report}` | `open`, `closed`, `stage_conversion`, `time_in_stage` or `slipped`, for `pipeline_id`, `from`, `to` | `view_reports`, `view_deals` |
| `GET` | `pipelines` | The pipelines this user may see; `managed=1` lists every one | `view_deals` or `manage_pipelines`; `manage_pipelines` with `managed` |
| `POST` | `pipelines` | Create a pipeline | `manage_pipelines` |
| `GET` | `pipelines/counts` | Deals per pipeline | `manage_pipelines` |
| `POST` | `pipelines/order` | Reorder | `manage_pipelines` |
| `GET` · `PUT` · `DELETE` | `pipelines/{id}` | Read, update, delete | `view_deals` on its team, or `manage_pipelines` · `manage_pipelines` · `manage_pipelines` |
| `PUT` | `pipelines/{id}/stages` | Save its stages | `manage_pipelines` |
| `POST` | `pipelines/{id}/duplicate` | Copy it | `manage_pipelines` |
| `DELETE` | `pipelines/stages/{id}` | Delete a stage | `manage_pipelines` |
| `GET` | `deal-terms/{type}` | A deal option list (sources, lost reasons, roles) | `view_deals` or `manage_pipelines` |
| `POST` · `PUT` · `DELETE` | `deal-terms/{type}` · `deal-terms/{type}/{id}` | Add, rename, delete an option | `manage_pipelines` |
| `POST` | `deal-terms/{type}/order` | Reorder | `manage_pipelines` |
| `GET` · `POST` | `deal-views` | Saved board and list views this user is shown; save one | `view_deals` |
| `PUT` · `DELETE` | `deal-views/{id}` | Change or delete a view you made | `view_deals` |

### Tasks

Only while the Tasks add-on is on. A task about records is reached through any of them the user may view, and is
changed only by whoever it is assigned to, whoever added it, or someone with `manage_tasks`. A task's response has
`status` (`open`, `in_progress`, `done`), `priority` (`low`, `medium`, `high`) and `records`: `{object_type,
object_id, title, path}` for each one it is about, the title and path empty for one this user may not see.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `tasks` | List tasks, with `meta.total`. `view` is `today` (the default), `overdue`, `upcoming`, `done`, `open` or `all`; `mine` (default true; false is ignored without `manage_tasks`), `object_type` + `object_id` (every task about that record, whoever's; `view_` on it), `type`, `priority`, `search`, `page`, `per_page` (or `limit`; default 25, up to 100); `before` + `before_id` page `done` by completion time | `view_tasks` |
| `GET` | `tasks/counts` | `{overdue, today, upcoming, done}`, in the site's time zone | `view_tasks` |
| `GET` | `tasks/assignees` | The people who can be given a task | `view_tasks` |
| `POST` | `tasks` | Create a task: `title` (required), `type`, `status`, `priority`, `due` (`Y-m-d` or `Y-m-d H:i`, site time), `assigned_to`, `details`, `links` (`[{object_type, object_id}]`, one of each kind) | `edit_tasks` |
| `PUT` · `DELETE` | `tasks/{id}` | Update (`title`, `type`, `status`, `priority`, `due`, `assigned_to`, `details`, `links`, which replaces them) or delete | `edit_tasks` · `delete_tasks` |
| `POST` | `tasks/{id}/complete` · `tasks/{id}/reopen` | Mark done, or open again | `edit_tasks` |
| `POST` | `tasks/complete` · `tasks/delete` | Bulk, `ids` (up to 500 are used). `403` if any is one this user may not change. Answers `{completed: n}` · `{deleted: n}` | `edit_tasks` · `delete_tasks` |
| `GET` · `PUT` | `tasks/reminders` | The signed-in person's morning email: `{reminders: bool, hour: 8}`; `PUT` takes `reminders` | `view_tasks` |

### Files

Only while the Files add-on is on. A file is on up to one contact, one company and one deal, or on none (only whoever added it, or someone with
`manage_settings`, may see or change that one). It is reached
through any of its records: `view_`, `edit_` or `delete_` on that record's kind (`contacts`, `companies`, `deals`),
and a deal's pipeline team. A file's response has `id`, `name`, `mime`, `size`, `inline` (whether it can open in
place), `note_id` (the activity it came with), `share_url`, `share_expires_at` (a date for display, empty unless it
expires), `created_by`, `created_at` (for display), `occurred_at`, `records` (`{object_type, object_id, title,
path}` for each one this user may see) and `added_by`. `records` and `added_by` are added after the
`marker_crm/file_response` filter.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `files` | Every file on a record this user may see: `search`, `type` (`images`, `documents`, `spreadsheets`, `presentations`, `archives`, `audio`, `video`), `kind` (`contact`, `company`, `deal`), `orderby` (`created_at`, `name`, `size`), `order`, `page`, `per_page` | Any CRM access; rows only on kinds the user may view |
| `GET` | `files?object_type=…&object_id=…` | One record's files, with the same filters. With `standalone=1` (leaves out those on an activity) or `before` + `before_id`, it pages by cursor instead (`limit`, `meta.more`), as the timeline reads it | `view_` on the record |
| `POST` | `files` | Upload, as `multipart/form-data`: `file`, `links` (`[{object_type, object_id}]`, one of each kind, or none; or `object_type` + `object_id` for one), and `note_id` for an activity on one of them. `422` with the reason when there is no file, its type or size is not allowed, or the activity is not on the record; `500` when storage fails | `edit_` on each record; for a file on none, `edit_` on at least one kind of record |
| `GET` | `files/{id}/download` | The file, as a download; `inline=1` opens images, PDFs, text, audio and video in place. A file in S3 or R2 answers with a redirect to a link valid for five minutes | `view_` on the record |
| `GET` | `files/{id}/preview` | What the file holds, for files a browser cannot show: `{text, more}` for plain text, `.docx` and `.odt` (up to 100 KB); `{rows, more}` for `.csv`, `.tsv`, `.xlsx` and `.ods` (the first sheet, up to 200 rows of 50 columns). `422` for any other type, or an office file over 10 MB | `view_` on the record |
| `POST` · `DELETE` | `files/{id}/share` | Turn the share link on, or set a new expiry, with `days` (`0` never expires, `1`, `7`, `30`; anything else is `0`), or turn it off | `edit_` on one of its records |
| `PUT` | `files/{id}` | Rename with `name` (it keeps its extension; `422` when empty), or change its records with `links`, which replace them; a record the user cannot see stays. With both, only `links` is applied | `edit_` on one of its records, and on each one added |
| `DELETE` | `files/{id}` | Delete it, from every record and from storage | `delete_` on one of its records |
| `POST` | `files/delete` | Bulk, `ids` (the first 100 are used). Only those the user may delete go; the message says how many | `delete_` on one of each file's records |
| `GET` | `files/exposure` | Whether files in the uploads folder can be fetched from outside: `{state, message, rule}`, where `state` is `open`, `closed` or `unknown` and `rule` is the nginx line that closes them. Cached for a day (an hour when `unknown`); `fresh=1` checks again | `manage_settings` |

A share link is the public address `/?marker_crm=file&h={hash}`: anyone may open it until it expires or is turned
off, rate limited like the site's other public links.

### Activity

Notes, calls, meetings and the entries Marker CRM writes itself, on contacts, companies and deals.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `notes` | Entries on a record, by cursor: `object_type`, `object_id`, `type`, `search`, `limit`; `manual=1` for only what people wrote. The first page adds `meta.pinned`. Each entry carries `is_manual`, `fields`, `is_pinned` (on this record), `links` and `related`: the other records it is on that you may see, with `title` and `path` | `view_` on that record type |
| `GET` | `notes/link-options` | What an entry on this record may also be about (a contact's or company's open deals, a deal's people) | `edit_` on that record type |
| `POST` | `notes` | Log a note, call or meeting; always `is_manual`. `fields` keeps only the kind's own (a call's `outcome`), each one of its options. `links` adds other records it is about, each `object_type` and `object_id` | `edit_` on that record type, and on each linked one |
| `PUT` · `DELETE` | `notes/{id}` | Update a manual entry (an automatic one answers `422`; `links` replaces every record it is on); delete any | `edit_` · `delete_` on every record it is on |
| `POST` | `notes/{id}/pin` | Pin or unpin (`is_pinned`) on one record, `object_type` and `object_id` | `edit_` on that record type |
| `POST` | `notes/delete` | Delete up to 100 `ids`. One record you may not delete on refuses them all | `delete_` on every record they are on |

### Store data on a contact

Each route exists while its plugin is active.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `woocommerce/contacts/{id}/purchases` | The contact's WooCommerce orders | `view_contacts` |
| `GET` | `woocommerce/products` | Products, for the email editor | `edit_campaigns` |
| `GET` <span class="pro-tag">Pro</span> | `woocommerce/categories` | Product categories, for the email editor | `edit_campaigns` |
| `GET` <span class="pro-tag">Pro</span> | `woocommerce/contacts/{id}/subscriptions` | The contact's WooCommerce subscriptions | `view_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `woocommerce/contacts/{id}/resync` | Read the contact's orders again | `edit_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `edd/contacts/{id}/purchases` | Easy Digital Downloads orders | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `surecart/contacts/{id}/purchases` | SureCart orders | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `fluentcart/contacts/{id}/purchases` · `subscriptions` | FluentCart orders; subscriptions | `view_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `fluentcart/contacts/{id}/resync` | Read the contact's orders again | `edit_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `courses/contacts/{id}` | The contact's courses, from every LMS that is active | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `memberships/contacts/{id}` | The contact's memberships | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `forms/contacts/{id}` | The contact's form submissions | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `forms/{plugin}` | A form plugin's forms | `manage_settings` |
| `GET` · `PUT` <span class="pro-tag">Pro</span> | `forms/{plugin}/{id}` | One form's mapping to contacts; save it | `manage_settings` |

### Messaging

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` <span class="pro-tag">Pro</span> | `messaging/inbox` | Conversations, newest first: `channel`, `search`, `waiting` (unread only); `meta.waiting` counts the unread | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `messaging/recipients` | Contacts who can be texted on `channel`: `search` | `view_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `messaging/conversations` | Start a conversation: `contact_id`, `channel` | `edit_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `messaging/contacts/{id}/messages` | SMS and WhatsApp both ways, by cursor (`before`, `before_id`), with `channel` and `kind`; `meta.consent` per channel | `view_contacts` |
| `GET` <span class="pro-tag">Pro</span> | `messaging/contacts/{id}/history` | The same, paged, for one `channel` | `view_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `messaging/contacts/{id}/messages` | Text the contact now: `channel`, `message`, or `template_id` + `variables` | `edit_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `messaging/contacts/{id}/messages/read` | Mark their messages on a `channel` as read | `view_contacts` |
| `PUT` <span class="pro-tag">Pro</span> | `messaging/contacts/{id}/consent` | Set a channel's consent: `channel`, `status` | `edit_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `messaging/templates/sync` | Fetch WhatsApp templates from the provider | `edit_campaigns` |
| `POST` <span class="pro-tag">Pro</span> | `messaging/templates/{id}/submit` | Send a template for approval | `edit_campaigns` |
| `PUT` <span class="pro-tag">Pro</span> | `messaging/templates/{id}/variables` | Map a template's variables | `edit_campaigns` |

### Imports and exports

Pass `type`: `contacts` (the default), `companies`, or `deals` while the Deals add-on is on. `{type}` below is that
value.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `imports/sources` | Where an import can come from: CSV, and plugins that are installed. WordPress users and WooCommerce are listed only with `list_users`, FluentCRM and Jetpack CRM only with `manage_options` | `import_{type}` |
| `GET` | `imports/sources/{slug}/form` | What a plugin source asks for | `import_{type}` |
| `POST` | `imports/sources/{slug}/connect` | Connect to the source with what it asked for | `import_{type}` |
| `GET` | `imports/fields` | The fields a column can map to | `import_{type}` |
| `GET` | `imports/sample` | A sample CSV: `{name, csv}` | `import_{type}` |
| `POST` | `imports` | Upload a CSV, or name a `source`, and open an import | `import_{type}` |
| `GET` · `PUT` · `DELETE` | `imports/{id}` | Read; save mapping and options; discard | `import_{type}` |
| `GET` | `imports/{id}/preview` | The first rows, as mapped | `import_{type}` |
| `GET` | `imports/{id}/tally` | Before it runs: `{found, new, existing}`; `new` and `existing` are `null` for an online service | `import_{type}` |
| `POST` | `imports/{id}/start` · `imports/{id}/cancel` | Start, cancel | `import_{type}` |
| `GET` | `imports/{id}/errors` | The rows that failed, as CSV text | `import_{type}` |
| `GET` | `imports/running` | The import of this `type` that is running now, or `null` | `import_{type}` |
| `GET` <span class="pro-tag">Pro</span> | `exports/columns` | The columns an export can include | `export_{type}` |
| `POST` <span class="pro-tag">Pro</span> | `exports/count` | How many records an export would hold | `export_{type}` |
| `POST` <span class="pro-tag">Pro</span> | `exports` | Start an export | `export_{type}` |
| `GET` · `DELETE` <span class="pro-tag">Pro</span> | `exports/{id}` | Read, delete | `export_{type}` |
| `GET` <span class="pro-tag">Pro</span> | `exports/{id}/download` | Download the file | `export_{type}` |
| `POST` <span class="pro-tag">Pro</span> | `exports/{id}/cancel` | Cancel | `export_{type}` |

An import's own routes (`imports/{id}…`) answer only the user who opened it, or a user with `manage_options`.

### Automations

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `automations` | List automations | `view_automations` |
| `GET` | `automations/counts` | Counts by status | `view_automations` |
| `POST` | `automations` | Create an automation | `edit_automations` |
| `POST` | `automations/bulk` | Activate, pause or delete up to 500, by `ids` | `edit_automations`, or `delete_automations` to delete |
| `GET` | `automations/options/{source}` | Search an [option source](/developers/automations/fields/#option-sources). `404` when the source declares a `capability` the user lacks | `edit_automations` |
| `GET` | `automations/activity` | Runs across every automation: `automation_id`, `status[]`, `search`, paged | `view_automations`, `view_contacts` |
| `POST` | `automations/activity/cancel` | Take up to 500 active runs out, by `ids` | `edit_automations` |
| `POST` | `automations/activity/delete` | Delete up to 500 runs and their history, by `ids` | `delete_automations` |
| `POST` | `automations/recipes/{key}` | Create a draft from an add-on's recipe (`marker_crm/automation_recipes`) | `edit_automations` |
| `POST` <span class="pro-tag">Pro</span> | `automations/import` | Create a draft from an exported `file` (its JSON, at most 2 MB). `422`, creating nothing, for a file that is not an export, a newer `version`, a trigger or step this site lacks, or a rule or optional field naming something this site lacks. `201` answers `{id, emptied}`, the labels of required picks left empty | `edit_automations` |
| `GET` · `PUT` · `DELETE` | `automations/{id}` | Read, save, delete. A save over someone else's newer one answers `409` | `view_` · `edit_` · `delete_automations` |
| `POST` | `automations/{id}/status` | Turn on, pause, or set to draft | `edit_automations` |
| `PUT` · `DELETE` | `automations/{id}/draft` | Save or discard a live automation's draft | `edit_automations` |
| `POST` | `automations/{id}/publish` | Publish the draft | `edit_automations` |
| `POST` | `automations/{id}/duplicate` | Copy it | `edit_automations` |
| `GET` | `automations/{id}/export` | `{name, contents}`: the automation as a JSON file, each picked id beside its label in `refs`, secret fields blank | `edit_automations` |
| `POST` | `automations/{id}/test-email` | Send an email step as a test; see [Test emails](#test-emails) | `edit_automations` |
| `POST` | `automations/{id}/test-run` | Walk the flow for one `contact_id` as a preview, with unsaved `triggers`, `settings` and `steps` | `edit_automations`, `view_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `automations/{id}/test-webhook` | Send a webhook step as a test | `edit_automations` |
| `GET` | `automations/{id}/report` | Report numbers | `view_automations` |
| `GET` | `automations/{id}/sends` | Who got one of its emails (`step`) | `view_automations`, `view_contacts` |
| `GET` | `automations/{id}/subscribers` | Its runs | `view_automations`, `view_contacts` |
| `POST` | `automations/{id}/subscribers` | Add up to 100 contact `ids` now, or everyone an `audience` names in the background. `422` unless the automation is on | `edit_automations`, `view_contacts` |
| `POST` | `automations/{id}/subscribers/preview` | Count who an `audience` would add | `edit_automations`, `view_contacts` |
| `GET` | `automations/{id}/subscribers/{run}` | One run's history | `view_automations`, `view_contacts` |
| `POST` | `automations/{id}/subscribers/cancel` | Take active runs out | `edit_automations` |
| `POST` | `automations/{id}/subscribers/remove` | Delete finished runs and their history | `delete_automations` |

Saving an automation, or its draft, is refused with `422` when the steps hold one whose
[`capability`](/developers/automations/actions/#capabilities) the user lacks. While the automation already holds
such a step, `PUT`, `duplicate`, the draft routes, `publish` and adding contacts answer `403`, and `status` refuses
to turn it on with `422`. The message reads *This automation has steps that need permissions you do not have:*
followed by the steps' names. Steps' `secret` fields, such as a webhook's header values, come back blank to such a
user.

### Campaigns

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `campaigns` | List campaigns; see [List campaigns](#list-campaigns) | `view_campaigns` |
| `GET` | `campaigns/counts` | Counts by status, under the list's search | `view_campaigns` |
| `GET` | `campaigns/audience-counts` | How many an audience would reach | `edit_campaigns` |
| `POST` | `campaigns` | Create a campaign | `edit_campaigns` |
| `POST` | `campaigns/bulk-delete` | Delete many | `delete_campaigns` |
| `GET` · `PUT` · `DELETE` | `campaigns/{id}` | Read, save, delete. One that is scheduled or has started sending takes only a new `title`; any other field answers `422` | `view_` · `edit_` · `delete_campaigns` |
| `POST` | `campaigns/{id}/duplicate` | Copy it | `edit_campaigns` |
| `GET` | `campaigns/{id}/recipients` | Who it reaches | `view_campaigns` |
| `GET` | `campaigns/{id}/sends` | What was sent, to whom | `view_campaigns`, `view_contacts` |
| `GET` | `campaigns/{id}/report` · `campaigns/{id}/preview` | Report; rendered preview. The preview fills merge tags from the first contact in the audience only for a user with `view_contacts`; otherwise from their fallbacks | `view_campaigns` |
| `POST` | `campaigns/{id}/test` | Send a test email; see [Test emails](#test-emails) | `edit_campaigns` |
| `POST` | `campaigns/{id}/send` | Send now or schedule | `send_campaigns` |
| `POST` | `campaigns/{id}/unschedule` · `pause` · `resume` · `cancel` | Change a send in progress | `send_campaigns` |
| `POST` <span class="pro-tag">Pro</span> | `campaigns/{id}/resend` | Send again to a group of recipients | `send_campaigns` |
| `POST` <span class="pro-tag">Pro</span> | `campaigns/{id}/tag` | Tag or list a group of recipients | `view_campaigns`, `edit_contacts` |
| `POST` <span class="pro-tag">Pro</span> | `campaigns/{id}/repeat` | Make it recurring, or save a recurring one's `repeat`: `frequency` (`daily`, `weekly`, `monthly`), `weekday`, `day`, `time`, `automatic`, `new_content` (`[{type, days}]`), `new_match` (`any`, `all`) | `send_campaigns` |
| `POST` <span class="pro-tag">Pro</span> | `campaigns/{id}/repeat/pause` · `campaigns/{id}/repeat/resume` | Pause or turn on a recurring campaign | `send_campaigns` |
| `GET` <span class="pro-tag">Pro</span> | `content/post-types` | The post types a Latest posts block can show: `[{value, label}]` | `edit_campaigns` |
| `GET` <span class="pro-tag">Pro</span> | `content/terms` | The categories of `type`, from its first hierarchical taxonomy: `[{value, label}]`, empty when it has none | `edit_campaigns` |
| `POST` <span class="pro-tag">Pro</span> | `campaigns/{id}/ab/send-winner` | Send an A/B test's winner | `send_campaigns` |

### Calendar <span class="pro-tag">Pro</span>

| Method | Path | Does | Needs |
|---|---|---|---|
| `GET` | `calendar` | Items between `from` and `to` (`Y-m-d`, site time, at most a year), narrowed by `sources[]` (`campaigns`, `recurring`, `tasks`, `deals`), `channels[]`, `groups[]` (`draft`, `upcoming`, `done`, `cancelled`, `undated`) and `everyone` (all tasks, for `manage_tasks`). Answers the sources this user may see, the channels that are on, the items and `counts.undated_drafts`. A user who may see no source, or a site with the Calendar add-on off, answers `403` | `view_` on each source |
| `POST` | `calendar/{source}/{id}/move` | Move one item to `date` (`Y-m-d`, today or later). An unknown or hidden source answers `404`; a move it refuses `422`; a deal changed meanwhile `409` | `send_campaigns`, `edit_tasks` or `edit_deals` |

Each item has `source`, `id`, `kind`, `group`, `title`, `subtitle`, `at` (UTC), `day` (site), `timed`, `dated` and
`movable`, plus its own fields. Add a source with `marker_crm/calendar_sources`; see [Hooks](/developers/reference/hooks/).

### Test emails

`campaigns/{id}/test`, `automations/{id}/test-email`, `templates/test` and `contacts/{id}/direct-email/test` send to
any address. A user gets ten tests a minute across the four routes, then `429`. A test of an abandoned-cart email shows a
made-up cart, never a shopper's.

### Emails, templates and patterns

"Writer" below means `edit_campaigns` or `edit_automations`; "deleter", `delete_campaigns` or `delete_automations`.

| Method | Path | Does | Capability |
|---|---|---|---|
| `POST` | `emails/render` | Render an email body as it is sent, with its footer; merge tags show their fallbacks | writer |
| `POST` | `emails/block-preview` | Render one add-on email block, `name` and `attributes`, for the editor | writer |
| `POST` | `emails/footer` | Render the footer, business merge tags filled in | writer |
| `GET` | `emails/action-links` | Action links an email can use: `search`, up to 20 | writer |
| `GET` · `POST` | `templates` | List (`channel`, `type`, `category`, `search`; `meta.counts`, `meta.categories`); create | writer |
| `POST` | `templates/bulk` | `action: delete` on up to 500 `ids`. A template in use is refused | deleter |
| `POST` | `templates/import` | Create one from an exported `template` | writer |
| `POST` | `templates/test` | Send `content` to `to` as a test, `title` as the subject; nothing is stored. Ten a minute | writer |
| `GET` | `library/{type}` | The markercrm.com library, `type` `email` or `automation`, a page at a time, without content: each with its `thumbnail` (the picture's address on markercrm.com), `preview` (a page about it, or empty), its `plan` (`free`, `pro`) and `locked` (a Pro template without Pro); `search`, `category`, `page`, `per_page`; `meta.total` and `meta.categories`. 502 when it cannot be reached | writer (`email`), `edit_automations` (`automation`) |
| `POST` | `library/{type}/{slug}/import` | Add a library template through the same import as a file: an email template is saved as the site's own, an automation as a draft (`emptied` lists what was left to choose). 403 for a Pro template without Pro, 422 when the file is refused, 502 when it cannot be downloaded | writer (`email`), `edit_automations` (`automation`) |
| `GET` | `templates/categories` | The categories in use | writer |
| `POST` | `templates/categories/rename` · `templates/categories/remove` | Rename `from` → `to`; take `name` off every template | writer |
| `GET` | `templates/{key}` · `templates/{key}/preview` | Read; render as sent, with the footer and merge tag fallbacks | writer |
| `GET` | `templates/{key}/export` | As a JSON file: `{name, contents}` | writer |
| `POST` | `templates/{key}/duplicate` | Copy | writer |
| `PUT` · `DELETE` | `templates/{id}` | Save; delete (`422` while in use) | writer · deleter |
| `GET` · `POST` | `email-patterns` | List, create | writer |
| `GET` | `email-patterns/library` | Every pattern, built-in ones included | writer |
| `POST` | `email-patterns/bulk` | `action: delete` on up to 500 `ids` | deleter |
| `GET` · `PUT` · `DELETE` | `email-patterns/{id}` | Read, save, delete | writer · writer · deleter |

Saving or deleting a pattern, alone or in bulk, also needs the rights to change every email it is in, nested
patterns followed: `edit_campaigns` for an unsent campaign, `send_campaigns` for a scheduled, sending, paused or
recurring one, `edit_automations` for an automation step. Otherwise `403`: *This pattern is in an email you may not
change.*

`{key}` is a saved template's id, or a built-in template's key.

### Send log

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `sends` | Every email sent, from any source, with `meta.counts` by state and `meta.sources`. Past page one, send the `total` you were given and both counts come back `null`, as paging does not change them | `view_logs` |
| `DELETE` | `sends` | Delete `ids` that have gone out | `delete_logs`, or by what sent them: `delete_automations` (automation emails) / `delete_campaigns` (campaigns) |
| `POST` | `sends/resend` · `sends/{id}/resend` | Send again | By what sent them: `edit_automations` (automation emails, reminders, notices); `send_campaigns` (campaigns); `view_contacts` + `send_campaigns` (one-to-one emails); `view_logs` + `send_campaigns` (opt-in, system and inbound) |
| `GET` | `sends/{id}/preview` | The email as sent | `view_logs`, or by what sent it: `view_automations` + `view_contacts`; `view_campaigns` + `view_contacts` for anything else |

### Reports

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `reports/dashboard` | The dashboard. `automations` (and the stalled-automation alert) is empty without `view_automations`, `campaigns` without `view_campaigns` | `manage_dashboard` |
| `GET` | `reports/activity` | The dashboard's recent activity | `manage_dashboard` |
| `GET` <span class="pro-tag">Pro</span> | `reports/contacts` | Contact growth and cohorts | `view_reports` |
| `POST` <span class="pro-tag">Pro</span> | `reports/contacts/cohorts/{cohort}/segment` | Save a cohort as a segment | `edit_segments` |
| `GET` <span class="pro-tag">Pro</span> | `reports/email` | Email performance | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `reports/email/campaigns` | Campaigns within the report's period | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `carts` | Abandoned carts: `status`, `search`, paged. Without `view_contacts`, `email`, `name` and `avatar` are `''`, `contact_id` is `null` and `search` is ignored; `restore_url` is empty unless the user also has `edit_automations` | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `carts/summary` | Cart totals for a period | `view_reports` |
| `DELETE` <span class="pro-tag">Pro</span> | `carts` | Delete up to 500 carts by `ids` | `edit_automations` |

#### Store reports

`{store}` is a store registered on `marker_crm/commerce_stores`: `woocommerce`, `edd`. Any other answers `404`.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` <span class="pro-tag">Pro</span> | `stores/{store}/report` | Totals for all time, customer stages and health, cut-offs, and what the store has: `subscriptions`, `subscribers` (`active`, `monthly`), `emails`, `segments`, `extra` | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `stores/{store}/report/sales` | Today and this month: revenue and orders, what emails earned (`null` where the store does not track it), carts won back | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `stores/revenue` | What one `campaign`'s or `automation`'s emails sold in every store: `orders`, `value`, `currency` | `view_campaigns` with `campaign`, else `view_automations` |
| `GET` <span class="pro-tag">Pro</span> | `stores/{store}/report/trend` | Per bucket of `from`–`to` (site dates): revenue, orders, subscriptions started and ended, and new and returning customers, beside the period `compare` names (`previous`, `month`, `quarter`, `year`, `custom` with `compare_from` and `compare_to`, `none`). `kind` (`all`, `subscriptions`, `subscription`, `renewal`, `one_time`) and `products` narrow revenue and orders | `view_reports` |
| `GET` <span class="pro-tag">Pro</span> | `stores/{store}/report/cards/{card}` | `emails`, `products` or `subscriptions` for `from`–`to`; a card the store has not got answers `404` | `view_reports` |
| `POST` <span class="pro-tag">Pro</span> | `stores/{store}/report/stages/{stage}` | Save a stage's customers as a segment, kept up to date, and return its `id` | `edit_segments` |
| `POST` <span class="pro-tag">Pro</span> | `stores/{store}/report/cutoffs` | Save `at_risk_days`, `lapsed_days`, `top_percent` | `manage_settings` |

### AI

`ai/status`, `ai/settings`, `ai/models` and `ai/test` answer whether the add-on is on or off, for its settings
page; the rest only while it is on, otherwise `404`. A request the AI cannot answer is `422` with its reason, and
more than the minute's allowance is `429`.

| Method | Path | Does | Capability |
|---|---|---|---|
| `GET` | `ai/status` | Whether it is `enabled`, whether the site supports WordPress AI, its connected `connectors` and their `models`, the other `providers`, and the settings, the API key masked | `manage_settings` |
| `POST` | `ai/settings` | Save `provider` (`wordpress`, `openai`, `anthropic`, `gemini`, `openrouter`), `model`, `api_key`, `brand_voice`, `summary_notes`. Any provider but `wordpress` needs a key and a model; the key is stored encrypted, and `••••••••` keeps the saved one. Answers as `ai/status` | `manage_settings` |
| `POST` | `ai/models` | The models of `provider` for `api_key` (`••••••••` for the saved one), as the provider lists them | `manage_settings` |
| `POST` | `ai/test` | One short request with `provider`, `model` and `api_key` as given, saved or not: `reply` | `manage_settings` |
| `POST` | `ai/improve` | `action` (`rewrite`, `shorten`, `expand`, `grammar`, `tone`, `translate`, `custom`), `text` (HTML), `tone`, `language`, `instruction` → `text`, `warnings` (merge tags lost or unknown) | `edit_campaigns`, `edit_automations` or `send_campaigns` |
| `POST` | `ai/draft` | `brief`, `tone`, `length` (`short`, `medium`, `long`) → `body` (HTML), `subjects` (up to five), `preview`, `warnings` | as `ai/improve` |
| `POST` | `ai/subjects` | `content` (the email), `subject`, `preview` → `subjects` (up to five), `previews` (up to three) | as `ai/improve` |
| `GET` · `POST` | `ai/summaries/{type}/{id}` | The saved summary of a `contact`, `company` or `deal`, or `null`; `POST` writes a new one. A record you may not see answers `404` | `view_` on that record type |
| `POST` | `ai/mcp-tokens` | Create an MCP token for the signed-in user. See [MCP](/developers/extending/mcp/) | CRM access |
| `DELETE` | `ai/mcp-tokens/{id}` | Revoke one of the signed-in user's own tokens. See [MCP](/developers/extending/mcp/) | CRM access |

### Settings and administration

Every route here needs `manage_settings`.

| Method | Path | Does |
|---|---|---|
| `GET` · `POST` | `settings/{group}` | Read, save a settings group: `business`, `general`, `email`, `optin`, `privacy`, `advanced`, and any an add-on adds. An unknown group answers `404` |
| `GET` | `settings/email/bounces` | Each provider's bounce webhook URL |
| `GET` | `settings/mailer` | The mailer plugin found now: `installed`, `plugin`, `settings_url`, `php_mail`, and the `suggested` one with its `install_url` when there is none |
| `POST` | `settings/pages/preview` | Render a public page (`page`) with unsaved `values` |
| `GET` · `POST` | `action-links` | List, create action links |
| `PUT` · `DELETE` | `action-links/{id}` | Update, delete |
| `GET` · `POST` | `webhooks` | List, create incoming webhooks: `name`, `type`, `active`, `mapping`, `contact_status`, `tags`, `lists`, `company_id` |
| `GET` | `webhooks/options` | `{types, fields}`: the webhook types, and the fields a key can map to |
| `GET` · `PUT` · `DELETE` | `webhooks/{id}` | Read, update, delete |
| `POST` | `webhooks/{id}/reissue` | Issue a new URL token; the old URL stops working |
| `GET` | `modules` | Every add-on and module, and whether it is on |
| `GET` | `modules/{slug}` | One of them |
| `POST` | `modules/{slug}` | Turn it on or off: `enabled` |
| `POST` | `modules/{slug}/settings` | Save its `settings` |
| `POST` | `modules/{slug}/actions/{action}` | Run one of its actions, with `settings` |
| `GET` | `integrations` | Every integration, with `meta.categories` |
| `GET` · `POST` | `integrations/{slug}` | Read; save its `settings` |
| `POST` | `integrations/{slug}/connect` · `disconnect` | Connect with `settings`; disconnect |
| `POST` | `integrations/{slug}/test` | Test the connection, with saved or given `settings` |
| `POST` | `integrations/{slug}/toggle` | Turn it on or off: `enabled` |
| `POST` | `integrations/{slug}/pause` · `resume` | Pause or resume syncing |
| `POST` | `integrations/{slug}/import` | Start a backfill of its history |
| `GET` | `integrations/{slug}/log` | Its recent log |
| `GET` · `POST` | `permissions` | People with CRM permissions; grant `caps` to a `user_id` |
| `GET` | `permissions/capabilities` · `permissions/candidates` | The capability grid; users who can be granted |
| `PUT` · `DELETE` | `permissions/{id}` | Change a user's `caps`; revoke them. Nobody can change their own or an administrator's |
| `GET` | `queue` | Queue status |
| `POST` | `queue/retry` · `queue/run` | Retry failed jobs; run the queue now |
| `GET` | `tools/report` | System report |
| `POST` | `tools/repair` | Repair the database tables |
| `GET` · `DELETE` | `tools/logs` | Read, clear the system log |
| `POST` | `license/activate` <span class="pro-tag">Pro</span> | Activate Marker CRM Pro with `key`. Answers the license: `status`, `active`, `masked_key`, `message`, `expires_at`, `is_lifetime`, `activations`, `activation_limit`, `validated_at`. A refused key answers `422` with the server's reason under `errors.key` |
| `POST` | `license/check` <span class="pro-tag">Pro</span> | Ask the license server now; answers the license |
| `POST` | `license/deactivate` <span class="pro-tag">Pro</span> | Remove the key from this site, telling the server when it can; answers the license |

## Adding routes

An add-on adds its routes on `marker_crm/routes`. That action fires inside the authenticated group, so your
routes get the same `401` and `403` answers as the core ones.

```php
use MarkerCRM\Framework\Support\Facades\Route;

add_action('marker_crm/routes', function () {
    Route::group(['prefix' => 'acme'], function () {
        Route::get('points/{id}', [Acme\PointsController::class, 'show']);
    });
});
```

Check your capability in the controller and answer through `MarkerCRM\Framework\Http\Response`
(`success`, `created`, `deleted`, `notFound`, `forbidden`, `validationError`).
