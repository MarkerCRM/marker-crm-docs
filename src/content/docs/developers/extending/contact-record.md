---
title: Contact, company and deal records
description: Add a tab, timeline rows, buttons, table columns and purchase history to a record's page, and clean up your data when a record is deleted.
sidebar:
  order: 6
---

A contact's page is built from parts that add-ons can add to: tabs, rows on the **Activity**
timeline, buttons in the header, columns in the contacts table and a section of the
**Purchases** tab. Company and deal pages take tabs, timeline rows and buttons the same way. Use
this page when your plugin holds data about a person and the site owner should see it where
they already look.

Everything on the page is registered from your admin script. Load it as described in
[Admin screens](/developers/start/admin-screens/).

```js
const {addons, runtime} = window.markerCRM;
const {h, ref, onMounted} = runtime.vue;

const RewardsTab = {
    props: {record: {type: Object, required: true}},
    setup(props) {
        const points = ref(null);

        onMounted(async () => {
            const response = await fetch(`/wp-json/acme/v1/contacts/${props.record.id}/points`, {
                headers: {'X-WP-Nonce': window.markerCRM.rest.nonce},
            });
            points.value = response.ok ? (await response.json()).points : 0;
        });

        return () => h('div', {class: 'card-body'}, points.value === null ? '…' : `${points.value} points`);
    },
};

addons.recordTab({key: 'acme_rewards', label: 'Rewards', order: 40, only: 'contact', cap: 'view_contacts', component: RewardsTab});
```

## Add a tab

`addons.recordTab(tab)` adds a tab to the record pages it names in `only`. Leave `only` out and
the tab shows on contacts, companies and deals. Tabs are sorted by `order`; the core's are
**People** `1` (company), **Overview** `5`, **Activity** `10`, **Emails** `30`, **Purchases**
`33` and **Automations** `35`. With Marker CRM Pro, **Messages** is `32` and **Memberships** `34`.

The component receives the record and the tab:

| Prop | On | What it is |
|---|---|---|
| `record` | all | The record as its REST endpoint returns it. A contact is the `contacts/{id}` response |
| `tab` | all | Your tab entry |
| `kind` | company, deal | `'company'` or `'deal'`. Not passed on a contact's page, so default it to `'contact'` |
| `authors` | company, deal | Names of the users who wrote its notes, by user id |
| `editable` | deal | Whether this user may change the deal |

Fetch your tab's data in the component, from your own REST route, when the tab opens. To put a
small value on the record itself instead, add it on the PHP filter `marker_crm/contact_response`
(`array $data, Contact $contact`). That filter runs for every row of the contacts table too, so
it must not query per contact.

## Add rows to the timeline

The **Activity** tab merges rows from several sources — notes, emails sent and anything an
add-on brings — newest first. Register a source, the filter chip that picks out its rows, and
how its row type looks:

```js
addons.activity({
    key: 'acme_rewards',
    kinds: ['contact'],
    optional: true,
    cap: 'view_contacts',
    load: async (record, kind, {before = null, limit = 20} = {}) => {
        const query = new URLSearchParams({limit});
        if (before) query.set('before', before.occurred_at);
        if (before?.source === 'acme_rewards') query.set('before_id', before.id);

        const response = await fetch(`/wp-json/acme/v1/contacts/${record.id}/rewards?${query}`, {
            headers: {'X-WP-Nonce': window.markerCRM.rest.nonce},
        });
        if (!response.ok) throw new Error('Rewards could not load');

        return response.json();
    },
    row: reward => ({
        id: reward.id,
        type: 'acme_reward_claimed',
        title: reward.name,
        body: '',
        meta: `${reward.points} points`,
        occurred_at: reward.claimed_at,
    }),
}, {value: 'acme_rewards', label: 'Rewards', only: 'contact', match: type => type === 'acme_reward_claimed'});

// GiftIcon: any Vue component, such as a lucide-vue-next icon bundled in your build.
addons.activityType('acme_reward_claimed', {icon: GiftIcon, color: 'var(--marker-crm-success)', label: 'Reward claimed'});
```

### The source

`load(record, kind, {before, limit})` returns a list of your entries, newest first, or
`{rows, pinned}` to hold some above the feed. `before` is the last row on screen, from any
source; return only entries older than `before.occurred_at`, and when `before.source` is your
`key`, break a tie on time with `id < before.id`. Return up to `limit` entries; fewer tells the
timeline you have run out.

`row(entry)` turns one entry into a timeline row:

| Key | Type | Required | What it does |
|---|---|---|---|
| `id` | `int` or `string` | Required | Unique within your source |
| `type` | `string` | Required | Picks the icon, colour and label from `addons.activityType()` |
| `occurred_at` | `string` | Required | UTC, `Y-m-d H:i:s`, as Marker CRM stores dates. Rows are sorted on this string, so another format sorts wrongly. A row without it is dropped |
| `title` | `string` | No | The headline. Defaults to the type's label |
| `body` | `string` | No | Drawn as **HTML**. Pass it through `wp_kses_post()` on the server, or escape it |
| `meta` | `string` | No | A chip beside the row |
| `to` | `string` | No | An app path the row's open button goes to |
| `url` | `string` | No | An outside URL, opened in a new tab. Ignored when `to` is set |

Source keys: `key` (required, unique), `kinds` (the record kinds it reads on; default
`['contact']`), `load`, `row`, `cap`, `module`, `when()` and `optional`. An `optional` source
that throws loses only its own rows; without it, a failure fails the whole tab.

### The filter and the look

The second argument adds a chip above the timeline, before **System**: `{value, label, match,
only, cap, module, when}`. `match(type)` says which rows it keeps. It may also stand alone
(`addons.activity(null, filter)`) for rows another source brings.

`addons.activityType(type, {icon, color, label})` sets how a row type looks. `icon` is a Vue
component; `color` is a CSS colour, ideally a `--marker-crm-*` token so it works in dark mode.

### Kinds a person can log

For something your users write by hand, such as *Site visit*, you need no JavaScript. Add a
kind on the PHP filter `marker_crm/note_types`, and it is offered in **Add activity** and stored
as a note:

```php
add_filter('marker_crm/note_types', function (array $kinds) {
    $kinds['acme_visit'] = [
        'label'  => __('Site visit', 'acme'),
        'fields' => ['outcome' => [
            'label'   => __('Outcome', 'acme'),
            'options' => ['booked' => __('Booked', 'acme'), 'declined' => __('Declined', 'acme')],
        ]],
    ];

    return $kinds;
});
```

## Add a button to the header

Use the slot `record.actions`. Your component is drawn in the header of every contact, company
and deal page, given `kind` and `record`; return nothing for kinds it does not belong on:

```js
addons.slot('record.actions', {
    props: {kind: String, record: Object},
    setup: props => () => (props.kind === 'contact'
        ? h('button', {type: 'button', class: 'el-button el-button--small', onClick: () => acmeGrant(props.record.id)}, 'Grant points')
        : null),
});
```

`addons.recordAction()` is not for this. It reaches only the deal page and the deal board, where
an entry runs its `run(record)`. Use the slot on contacts and companies.

## Add a column to the contacts table

Put the value on each row on the server, in one query for the whole page, then describe the
column:

```php
add_filter('marker_crm/contact_rows', function (array $rows) {
    $points = acme_points_for(array_column($rows, 'id')); // [contact_id => int], one query

    foreach ($rows as &$row) {
        $row['acme'] = ['points' => $points[$row['id']] ?? 0];
    }

    return $rows;
});
```

```js
addons.contactColumn({key: 'acme_points', label: 'Points', group: 'Acme Rewards', width: 110, value: row => row.acme?.points});
```

The column is offered in the table's column picker, under `group`, and hidden until a user
turns it on. Its keys: `key` (required, unique), `label`, `group`, `width` or `minWidth`,
`muted` (grey text) and `value(row)`, whose result is shown as text, with `—` when empty. Do not
set `sortable`: the server sorts only on its own columns.

## Add a store to Purchases

The **Purchases** tab on a contact shows once any store registers a section. Each store is one
choice in a switch at the top:

```js
addons.purchases({key: 'acme_shop', label: 'Acme Shop', title: 'Acme Shop orders', logo: 'https://example.com/logo.svg', order: 40, component: AcmeOrders});
```

`component` is given `record`. `label` names the store in the switch, `title` heads the card
when it is the only store, and `logo` is an image beside the label. Two slots belong to each
store: `purchases.{key}.actions` beside the title (given `record`; emit `done` to redraw the
section) and `purchases.{key}.after` below the card.

## Clean up when a record is deleted

When contacts, companies, deals or notes are deleted, Marker CRM opens one transaction, asks
every handler to delete what it holds about them, then deletes its own rows. Register on
`marker_crm/record_delete_handlers`:

```php
add_filter('marker_crm/record_delete_handlers', function (array $afterCommit, string $objectType, array $ids) {
    if ($objectType !== 'contact') {
        return $afterCommit;
    }

    global $wpdb;
    $in = implode(',', array_fill(0, count($ids), '%d'));
    $wpdb->query($wpdb->prepare("DELETE FROM {$wpdb->prefix}acme_points WHERE contact_id IN ($in)", $ids));

    $afterCommit[] = function () use ($ids) {
        try {
            acme_notify_rewards_service($ids);
        } catch (\Throwable $e) {
            // log it; never throw from here
        }
    };

    return $afterCommit;
}, 10, 3);
```

| Argument | Type | What it is |
|---|---|---|
| `$afterCommit` | `callable[]` | Work to run once the delete is committed. Add yours and return the array |
| `$objectType` | `string` | `contact`, `company`, `deal` or `note` |
| `$ids` | `int[]` | The records being deleted, possibly thousands at once |

Delete in one statement for all of `$ids`, never one query per id. Anything slow or outside the
database — a remote call, removing files — goes in an after-commit callable.

## Good to know

- **A handler that throws cancels the delete.** It runs inside the transaction, so the records
  stay. That is the point: nothing is left half-deleted. Throw only when the delete really must
  not happen.
- **After-commit callables are not guarded.** One that throws stops the ones after it and the
  `marker_crm/contact_deleted` events. Wrap each in `try`/`catch`.
- **Nothing here is translated for you.** Labels pass through the app's dictionary, which holds
  only Marker CRM's strings. Pass translated text from PHP, for example with
  `wp_localize_script()`.
- **A record page reads its tabs once, when it opens.** Register at the top level of your
  script, not after an `await`, or a page already open will not show your tab.
- `cap` on a tab, source or filter is checked against the signed-in user's Marker CRM
  capabilities, in the browser. It hides the part; your REST route must still check on the
  server.
- `module` on any entry names a Marker CRM add-on; the entry shows only while that add-on is
  switched on.
