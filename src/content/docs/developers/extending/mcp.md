---
title: MCP tools
description: The abilities Marker CRM registers for AI clients, and how an add-on adds its own to the MCP server.
sidebar:
  order: 9
---

With the [AI Assistant](/add-ons/ai/#let-an-ai-client-work-with-your-crm-mcp)'s MCP server on, Marker CRM registers its tools with the WordPress Abilities
API (WordPress 6.9+) and serves them over MCP at `/wp-json/markercrm/mcp`. Each is an ability in
the `marker-crm` category, also listed by the core `/wp-abilities/v1` REST routes.

## The tools

| Ability | Permission | Writes |
|---|---|---|
| `marker-crm/find-contacts` | `view_contacts` | No |
| `marker-crm/get-contact` | `view_contacts` | No |
| `marker-crm/create-contact` | `edit_contacts` | Yes |
| `marker-crm/update-contact` | `edit_contacts` | Yes |
| `marker-crm/change-tags-and-lists` | `edit_contacts` | Yes |
| `marker-crm/add-note` | `edit_contacts` | Yes |
| `marker-crm/list-tags-and-lists` | `view_contacts` | No |
| `marker-crm/count-audience` | `view_contacts` | No |
| `marker-crm/list-campaigns` | `view_campaigns` | No |
| `marker-crm/get-campaign-report` | `view_campaigns` | No |
| `marker-crm/create-draft-campaign` | `edit_campaigns` | Yes |
| `marker-crm/list-automations` | `view_automations` | No |
| `marker-crm/get-automation-report` | `view_automations` | No |
| `marker-crm/get-dashboard` | `manage_dashboard` | No |

## Signing in

A client sends `Authorization: Bearer <token>` with an access token made on the AI Assistant's
settings page, or uses an application password with Basic authentication. A token:

- has the shape `mcrm_<user id>_<token id>_<secret>` and signs in that user on the
  `markercrm/mcp` route only. Every other route, the CRM's own API included, ignores it.
- is stored per user in `marker_crm_meta` (`object_type` `mcp_token`) as an HMAC of its secret,
  never the token itself.
- has its last use written at most once an hour.

| Route | What it does |
|---|---|
| `POST markercrm/v2/ai/mcp-tokens` | Creates a token for the signed-in user from `name`. Answers `201` with `token`, shown this once, and `item` |
| `DELETE markercrm/v2/ai/mcp-tokens/{id}` | Revokes one of the signed-in user's own tokens. Anyone else's answers `404` |

The user's tokens are listed under `mcp.tokens` in `GET markercrm/v2/ai/status`, as `id`,
`name`, `created_at` and `last_used_at`.

## Permissions

Permissions are the CRM's own, named as `CurrentUser::can()` takes them. The server itself
admits only a signed-in user with CRM access; each tool then checks its permission on every
call. None deletes or sends.

## Add a tool

Add to the list on `marker_crm/mcp_abilities`. Your tool joins the server and the Abilities API
with the same permission check and error handling as Marker CRM's own.

```php
add_filter('marker_crm/mcp_abilities', function (array $tools) {
    $tools['my-addon/list-orders'] = [
        'label'       => __('List orders', 'my-addon'),
        'description' => 'The contact\'s orders, newest first.',
        'capability'  => 'view_contacts',
        'readonly'    => true,
        'required'    => ['contact_id'],
        'input'       => ['contact_id' => ['type' => 'integer']],
        'execute'     => fn (array $input) => my_addon_orders((int) $input['contact_id']),
    ];

    return $tools;
});
```

| Key | Type | Required | What it is |
|---|---|---|---|
| `label` | `string` | Yes | Shown to people, translated |
| `description` | `string` | Yes | What the AI reads to decide when to use it |
| `capability` | `string` or `string[]` | Yes | Every one must be held |
| `input` | `array` | Yes | JSON Schema `properties` for the input object |
| `required` | `string[]` | No | Input keys that must be given |
| `readonly` | `bool` | Yes | `false` for anything that writes |
| `execute` | `callable(array $input): mixed` | Yes | Returns what the client receives |

Throw a `ValidationException` to refuse with a message the client sees. Anything else thrown is
logged and answered with a plain "could not do that", never the exception's text.
