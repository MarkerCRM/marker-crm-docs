---
title: Admin JS API
description: Every method of window.markerCRM.addons, the object keys each takes, and where in the admin it draws what you register.
sidebar:
  order: 3
---

The admin app exposes one object, `window.markerCRM.addons`, for add-ons to put screens and
parts of screens into it. How to load a script that uses it is in
[Admin screens](/developers/start/admin-screens/).

```js
const {addons, runtime} = window.markerCRM;
// runtime.vue, runtime.vueRouter: the app's own Vue and Vue Router
```

Rules that apply to every method:

- Call it at the top level of your entry module, before the app starts.
- `cap` is a Marker CRM capability without its `marker_crm_` prefix, such as `view_contacts`.
  An array means any one of them. Administrators hold every capability. It only hides UI.
- `module` is a module slug. The thing shows only while that module is switched on.
- `icon` is a component, usually from `lucide-vue-next`. Components are passed as they are, or
  wrapped in `defineAsyncComponent(() => import(...))` to load when first drawn.
- Labels are passed through Marker CRM's `$t()`, which returns a string it does not know
  unchanged. Pass them already translated.
- Nothing can be unregistered. Registering the same key twice either adds a duplicate (lists)
  or replaces the first (keyed entries, routes).

## Navigation and pages

### `route(route)`

A page inside the app's layout, added as a child of the app's root route.

| Key | Type | |
|---|---|---|
| `path` | `string` | Without a leading slash. vue-router syntax: `acme/:id(\\d+)` |
| `name` | `string` | Unique. A second route with the same name replaces the first |
| `component` | component or `() => import(...)` | The page |
| `meta.title` | `string` | Breadcrumb text |
| `meta.icon` | component | |
| `meta.cap` | `string` | The router sends a user without it to the first page they may open |
| `meta.module` | `string` | The same, while the module is off |
| `meta.parent` | `{label, to}` | The breadcrumb's parent, for a detail page |

### `menu(item)`

An item in the sidebar's main section, before **Reports**, or after the item named in `after`.

| Key | Type | |
|---|---|---|
| `name` | `string` | Unique id. Core items: `dashboard`, `contacts`, `campaigns`, `automations`, `reports` |
| `to` | `string` | Path it opens, with a leading slash |
| `label` | `string` | |
| `icon` | component | |
| `cap` | `string` | |
| `module` | `string` | |
| `after` | `string` | `name` of the item to follow |
| `tabs` | `array` | A tab bar under the item: `{name, to, label, cap, module}`. A tab without `cap` takes the item's |

The menu item does not add a route; register one with `route()`. The WordPress admin menu is
separate: add an entry there with the PHP filter `marker_crm/admin_submenus`
(`slug => ['label' => …, 'cap' => …]`).

### `tab(section, tab)`

A tab in the tab bar of a menu item.

- `section` (`string`): the menu item's `name`, such as `contacts` or `reports`.
- `tab` (`object`): `{name, to, label, cap, module}`. Without `cap`, the section's applies.

Register the page it opens with `route()`.

### `addonPage(page)`

An add-on's own page at `/add-ons/{name}`, opened from its card's **Configure** button on
**Add-ons**. A module whose `section` (or slug) equals `name` gets this page instead of the one
Marker CRM draws from its `fields`. Registers the route itself.

| Key | Type | |
|---|---|---|
| `name` | `string` | The path segment |
| `label` | `string` | Breadcrumb and header search title |
| `icon` | component | Shown in the header search |
| `component` | component | The page's content |
| `cap` | `string` | Default `manage_settings` |
| `module` | `string` | |
| `bare` | `boolean` | `false` (default) spaces the component's parts as cards; `true` draws it as it is |

### `setting(group, section)`

A section of **Settings** at `/settings/{name}`. Registers the route itself.

- `group` (`string`): the label of the group it joins: `Business`, `Audience`, `Connections`,
  `Add-ons` or `Team and data`. A label no group has starts a new group at the end.
- `section` (`object`):

| Key | Type | |
|---|---|---|
| `name` | `string` | The path segment |
| `label` | `string` | |
| `icon` | component | |
| `component` | component | The section's content |
| `cap` | `string` | Default `manage_settings` |
| `module` | `string` | |
| `bare` | `boolean` | `true` (default) draws it as it is; `false` in cards like core sections |

### `docs(path, page)`

The docs link in the header for `path` and every page under it, unless a longer path has its
own.

- `path` (`string`): an admin path, such as `/acme-loyalty`.
- `page` (`object`): `{label, url}`.

### `searchAction(action)`

Something to create, offered by the header search before anything is typed.

`{label, path, icon, cap, module}`. `path` is opened when chosen, for example
`/acme-loyalty?new=1`. `icon` is optional.

### `userMenu(item)`

An entry in the user menu at the foot of the sidebar.

`{key, label, icon, cap, module, component}`. Choosing it renders `component` with a `v-model`
boolean, true while open: the component is the dialog itself.

### `notification(section)`

A section of the user's own **Notifications** dialog. The entry appears in the user menu once
any section is visible.

`{key, label, cap, module, component}`. The component receives no props; it loads and saves
the user's choices itself.

## Records

The contact, company and deal pages. [Contact record](/developers/extending/contact-record/)
walks through them.

### `recordTab(tab)`

A tab on a record's page.

| Key | Type | |
|---|---|---|
| `key` | `string` | Unique |
| `label` | `string` | |
| `order` | `number` | Position. Core: Overview 5, Activity 10, Deals 15, Files 25, Emails 30, Purchases 33, Automations 35 |
| `only` | `string` or `string[]` | `contact`, `company`, `deal`. Without it, every kind |
| `cap` | `string` | |
| `module` | `string` | |
| `when` | `() => boolean` | Shown only while it returns true |
| `component` | component | Receives `record`, `tab`, and on company and deal pages `kind` |

### `recordTabs(kind = 'contact')`

Returns a `Promise` of the tabs that kind's page shows, core and add-ons', already filtered for
this user. For a screen that shows a record somewhere other than its own page.

### `contactColumn(column)`

A column the contacts table can show. Hidden until the user picks it in the column chooser.

| Key | Type | |
|---|---|---|
| `key` | `string` | Unique |
| `label` | `string` | |
| `value` | `(row) => string` | What the cell shows. Empty shows `—` |
| `group` | `string` | Heading in the column chooser |
| `width` / `minWidth` | `number` | Pixels |
| `muted` | `boolean` | Draws the value in secondary text |
| `default` | `boolean` | Shown before the user chooses. Default `false` |

`row` is a contact as `GET contacts` returns it. Add your data to the rows with the PHP filter
`marker_crm/contact_rows` (`array $rows`, the page's `Contact` models).

### `purchases(source)`

A store's section on a contact's **Purchases** tab. The tab appears once any source is
registered.

| Key | Type | |
|---|---|---|
| `key` | `string` | Unique |
| `title` | `string` | Heading when only one store is shown |
| `label` | `string` | Name on the store switcher, when there are several. Falls back to `title` |
| `logo` | `string` | Image URL beside `label` |
| `order` | `number` | Default 10 |
| `component` | component | Receives `record` |

The section also has two slots: `purchases.{key}.actions` beside its title (receives `record`,
emits `done` to reload the section) and `purchases.{key}.after` below it (receives `record`).

### `activity(source, filter)`

Rows of your own on a record's **Activity** timeline, and a filter that picks them out. Either
argument may be `null`.

`source`:

| Key | Type | |
|---|---|---|
| `key` | `string` | Unique; stamped on each row as `source` |
| `kinds` | `string[]` | Records it reads on. Default `['contact']` |
| `load` | `(record, kind, {before, limit}) => Promise<array>` | Up to `limit` entries older than `before`, newest first. `before` is the oldest row already shown (`occurred_at`, `source`, `id`), or `null` for the first page. May resolve `{rows, pinned}` instead |
| `row` | `(entry) => object` | Turns an entry into a row, below |
| `cap` | `string` | |
| `module` | `string` | |
| `when` | `() => boolean` | |
| `optional` | `boolean` | A failing `load` leaves its rows out instead of failing the timeline |

A row: `{id, type, title, body, meta, occurred_at, to, url}`. A row without `occurred_at` is
dropped. `type` picks the look from `activityType()`. `meta` is a short line beside it; `to` is an
admin path the row links to.

`filter`: `{value, label, match(type), only, cap, module, when}`. `match` returns true for the
row types the filter shows. `only` limits it to record kinds.

### `activityType(type, look)`

How the timeline draws a row of `type`.

- `type` (`string`)
- `look` (`object`): `{icon, color, label}`. `color` is a CSS value; use a token, such as
  `var(--marker-crm-success)`.

### `activityForm(form)`

One more choice in **Kind** in a record's **Add activity** drawer, for something that is not an
activity.

| Key | Type | |
|---|---|---|
| `key` | `string` | Unique |
| `label` | `string` | Name in **Kind** |
| `title` | `string` | Drawer title. Default `confirm` |
| `confirm` | `string` | The save button's text |
| `component` | component | Receives `record`. Exposes `save()`, resolving true once saved, and `filled`, true while it can be saved. May expose `focus()` |
| `kinds` | `string[]` | Default `['contact']` |
| `cap` | `string` | |
| `module` | `string` | |

## Dashboard

[Dashboard panels and alerts](/developers/extending/dashboard/) shows the PHP side.

### `panel(key, look)`

How the dashboard draws the panel the server sends under `key` on `marker_crm/dashboard_panels`.

- `look.icon` (component): drawn beside the panel's figures.
- `look.component` (component): draws the whole panel instead. Receives `panel`, the server's data.

### `alert(key, copy)`

What the dashboard says about a warning the server raises under `key` on
`marker_crm/dashboard_alerts`. `%s` stands for the warning's `value`.

| Key | Type | |
|---|---|---|
| `title` | `string` | Headline |
| `one` | `string` | Headline when `value` is 1 |
| `detail` | `string` | The line under it |
| `oneDetail` | `string` | The line when `value` is 1 |
| `action` | `string` | The link's text |
| `to` | `string` | Admin path it opens, unless the warning carries its own `to` |

## Email and campaigns

### `audience(source)`

A group an audience can be chosen from, beside lists and tags, in campaigns and anywhere else
an audience is picked.

| Key | Type | |
|---|---|---|
| `type` | `string` | Singular id; options are stored as `{type}:{id}` |
| `key` | `string` | Its name in a stored audience, as `lists` or `tags` are. Must match the key registered on `marker_crm/audience_groups` |
| `label` | `string` | Group heading |
| `kind` | `string` | Singular noun for one option |
| `empty` | `string` | Shown when there are none |
| `load` | `() => Promise<{id, label}[]>` | The options. A rejected promise shows none |

An audience naming a group the server has no `marker_crm/audience_groups` entry for reaches
nobody and cannot be sent.

### `emailBlock(block)`

A block in the email block editor: `{name, register(wp, live)}`.

`register` is called once when the editor loads, with the page's `wp` globals. It calls
`wp.blocks.registerBlockType(name, …)`. `live` is the editor's own shared state; most blocks
ignore it. The server renders the block when the email is sent: return its HTML from the PHP
filter `marker_crm/email_block_html` (`null $html, array $block, array $attrs`), or `null` to
leave it.

### `classicButton(button)`

A button in the classic editor's toolbar when it edits an email.

`{name, text, tooltip, module, when}`. `when()` decides whether it shows. Clicking it asks for
the panel named `name`, which you draw in the `wp-editor.panel` slot:

| Prop | |
|---|---|
| `asked` | The `name` asked for. Render only when it is yours |
| `anchor` | Element to position the panel at |
| `editor` | `selected()`, `all()`, `replaceSelection(html)`, `replaceAll(html)`, `insertAfter(html)` |

Emit `close` to close it.

## Automations

### `actionSection(section)`

A section in the automation step picker's **Actions** tab: `{key, label, after}`.

It holds the actions whose `category` is `key`. `after` is the section it follows: `contact`,
`email`, `sms`, `timing`, `automation`, `wordpress`, or one an add-on added. Allow the category
on the server with the PHP filter `marker_crm/automation_categories`, or actions using it are
filed under **Apps**. See [Actions](/developers/automations/actions/).

## Slots and events

### `slot(name, component, order = 10, module = '')`

Draws `component` wherever a screen places that slot, lowest `order` first. Every prop the
screen passes reaches your component.

| Slot | Where | Props |
|---|---|---|
| `record.actions` | Header buttons of a contact, company or deal page | `kind`, `record` |
| `activity.before` | Above a record's Activity timeline | `kind`, `record`, `editable`; emit `changed` to reload, `log` with a draft to open **Add activity** |
| `contacts.toolbar` | Contacts list toolbar | `filter` |
| `contacts.filter` | Under the contacts filters | `filter`, `matched` |
| `purchases.{key}.actions` | Beside a Purchases section's title | `record`; emit `done` |
| `purchases.{key}.after` | Below a Purchases section | `record` |
| `integration.{slug}` | An integration's manage screen, first tab | `row` |
| `wp-editor.panel` | Classic email editor | See `classicButton()` |
| `subject.tools` | Beside an email's subject | `form`, `locked`, `showPreheader`; emit `add-preheader` |
| `campaign-report.summary` | A campaign's report | `campaign` |
| `campaign-report.actions` | A campaign report's header | `campaign`; emit `done` |
| `campaign-recipients.actions` | A campaign's recipients list | `campaign`, `group`, `link`, `total`, `terms`; emit `done` |
| `automation-report.summary` | An automation's report | `automation` |
| `step-settings.trigger` | A trigger's settings panel | `trigger` |
| `step-settings.action` | A step's settings panel | `step`, `automationId` |
| `permissions.dialogs` | Users and permissions | — |
| `activity.files` | An activity entry with files | `files` |

### `on(event, handler, module = '')`

Runs `handler(payload)` each time a screen announces `event`.

| Event | Payload | When |
|---|---|---|
| `member-access-changed` | `{member, before, after}`, the capability lists before and after | A user's access was changed or removed in **Users and permissions** |

## Internal

Used by Marker CRM and Marker CRM Pro for their own screens. Not a stable extension point.

- `recordAction(action)`: a button or menu entry on a deal's page and the deal board,
  `{key, label, icon, order, only: 'deal', menu, cap, when(record), confirm, run(record)}`. `run` is
  called with the deal. Contacts and companies do not read it; use the `record.actions` slot.
- `files(provider)`: the Files add-on's uploads. One provider only.
- `campaignChannel(channel)`: SMS and WhatsApp campaigns.
- `page(name)`: lends core campaign and template screens to another channel's routes.
- `recordType(type, description)`: import and export screen wording for a record type.
- `proTrigger(trigger)`, `proStep(step)`, `upgrade(key, about)`: locked entries and upgrade
  prompts for Pro features.
- The slots `sidebar.brand`, `subject-row.ab`, `campaign-report.ab-test`,
  `schedule-control.repeat`, `step-settings.branch`, `step-settings.paths` and
  `automation-settings.stop-early`.
