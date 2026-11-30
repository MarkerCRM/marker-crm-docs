---
title: Dashboard panels and alerts
description: Put your add-on's figures beside the dashboard, and raise a row in its Needs attention card when something wants fixing.
sidebar:
  order: 5
---

The dashboard has a column of cards beside its chart. An add-on can add two things to it: a
**panel** with a few figures and a link, such as *Sales pipeline* or *My tasks*, and an
**alert**, a row in the **Needs attention** card that says what is wrong and opens the screen
that fixes it. Each has a server half (PHP, which sends the data) and a client half (JavaScript,
which says how it looks).

```php
add_action('marker_crm/loaded', function () {
    add_filter('marker_crm/dashboard_panels', function ($panels) {
        $panels['acme_points'] = [
            'title'      => __('Rewards', 'acme'),
            'source'     => __('Acme Rewards', 'acme'),
            'capability' => 'view_contacts',
            'order'      => 40,
            'data'       => 'acme_points_glance',
        ];

        return $panels;
    });

    add_filter('marker_crm/dashboard_alerts', function (array $items) {
        try {
            $unclaimed = acme_count_unclaimed_rewards();
        } catch (\Throwable $e) {
            return $items;
        }

        if ($unclaimed > 0) {
            $items[] = ['key' => 'acme_unclaimed', 'level' => 'warning', 'value' => $unclaimed];
        }

        return $items;
    });
});

function acme_points_glance(): array
{
    return [
        'figures' => [
            ['label' => __('Points given', 'acme'), 'value' => acme_points_given(30), 'delta' => 12.5],
            ['label' => __('Rewards claimed', 'acme'), 'value' => acme_rewards_claimed(30)],
            ['label' => __('Claim rate', 'acme'), 'value' => 41.2, 'format' => 'percent'],
        ],
        'link'    => ['label' => __('Open rewards', 'acme'), 'to' => '/acme-rewards'],
    ];
}
```

```js
// admin.js, loaded as a module after Marker CRM's app (see below)
const {addons} = window.markerCRM;

addons.panel('acme_points', {});

addons.alert('acme_unclaimed', {
    title: '%s rewards are waiting to be claimed',
    one: '%s reward is waiting to be claimed',
    detail: 'Members reached a level but have not claimed what it gives them.',
    oneDetail: 'A member reached a level but has not claimed what it gives them.',
    to: '/acme-rewards?view=unclaimed',
});
```

## Load your script

The client half runs inside Marker CRM's app, so your script must load after it. Enqueue it on
`marker_crm/admin_assets_enqueued`, depend on the app's handle, and load it as a module:

```php
add_action('marker_crm/loaded', function () {
    add_action('marker_crm/admin_assets_enqueued', function () {
        wp_enqueue_script('acme-admin', plugins_url('admin.js', __FILE__), ['marker-crm_admin_app'], '1.0.0', true);
    });

    add_filter('script_loader_tag', function ($tag, $handle) {
        return $handle === 'acme-admin' ? str_replace('<script ', '<script type="module" ', $tag) : $tag;
    }, 10, 2);
});
```

The app is a module script, which runs after classic scripts. A classic script would run before
`window.markerCRM.addons` exists. Building screens, routes and menu entries is covered in
[Admin screens](/developers/start/admin-screens/), and every `addons` method is listed in the
[Admin API](/developers/reference/admin-api/).

## Add a panel

`marker_crm/dashboard_panels` receives an array keyed by panel key. Add your entry and return
the array. The key is passed through `sanitize_key()`, so use lowercase letters, numbers and
underscores, prefixed with your plugin's slug.

`data` is called each time the dashboard loads, once per panel. It returns the figures and an
optional link:

- `figures` is a list. Each figure is a label, a value and how to write it. Three or four read
  best; the card lays them out in a grid.
- `link` is a path inside the Marker CRM app (`/contacts`, `/deals`, or a route you added),
  not a URL. Without `to`, there is no link.

On the client, `addons.panel(key, look)` says how the panel is drawn. The key must match the
server's. With no `component`, the built-in card draws your title, source, figures and link;
`look.icon` is a Vue component shown beside the title.

### Draw it yourself

Give `component` instead, and it replaces the whole card. It receives one prop, `panel`, the
cleaned entry the server sent:

```js
const {h} = window.markerCRM.runtime.vue;

addons.panel('acme_points', {
    component: {
        props: {panel: {type: Object, required: true}},
        setup: props => () => h('section', {class: 'card'}, [
            h('strong', props.panel.title),
            h('ul', props.panel.figures.map(figure => h('li', `${figure.label}: ${figure.value}`))),
        ]),
    },
});
```

`window.markerCRM.runtime.vue` is the app's own Vue. Use it, not a second copy, or your
component cannot render inside the app.

## Raise an alert

`marker_crm/dashboard_alerts` receives the list of alerts already raised (the core raises
`cron`, `bounces`, `stalled` and `queue`). Append a row for each problem that needs a person
and return the list. Raise nothing when all is well; the card hides itself when the list is
empty.

On the client, `addons.alert(key, copy)` gives the words for it. `%s` in `title` and `one` is
replaced by the row's `value`, written short (`1.2K`). When `value` is exactly `1`, `one` and
`oneDetail` are used instead of `title` and `detail`, so you can get the grammar right.

The whole row is a button. Clicking it opens the row's `to`, or the copy's `to`, or `/`.

## Reference

### Panel entry (`marker_crm/dashboard_panels`)

| Key | Type | Required | What it does |
|---|---|---|---|
| `data` | `callable(): array` | Required | Returns `figures` and `link`. An entry without a callable `data` is skipped |
| `title` | `string` | No | The card's title. Defaults to the key |
| `source` | `string` | No | A small label beside the title, naming where the figures come from |
| `capability` | `string` | No | A Marker CRM capability, such as `view_contacts` or `view_reports`. A user without it does not get the panel, and `data` is not called |
| `order` | `int` | No | Lower first. Default `10`. The core's: stores `10`, Deals `20`, Tasks `25`, SMS & WhatsApp `30` |

### Figure

| Key | Type | Required | What it does |
|---|---|---|---|
| `label` | `string` | Required | Shown above the value |
| `value` | `int` or `float` | Required | A number. Anything else becomes `0` |
| `format` | `string` | No | `number` (the default, written short), `money` (whole units) or `percent` |
| `currency` | `string` | No | An ISO code for `money`. Without it, the business currency from **Settings** |
| `delta` | `float` | No | The change against the period before, in percent (points, for `percent`). Rounded to one decimal; `null` shows nothing |
| `invert` | `bool` | No | `true` when a rise is bad news, so an increase is coloured as a fall |

### Link

| Key | Type | Required | What it does |
|---|---|---|---|
| `to` | `string` | Required | A path in the app |
| `label` | `string` | No | The link's text |

### Alert row (`marker_crm/dashboard_alerts`)

| Key | Type | Required | What it does |
|---|---|---|---|
| `key` | `string` | Required | Picks the copy registered with `addons.alert()`. Also the row's identity: raise each key once |
| `level` | `string` | Required | `danger` (a red dot) or `warning` (amber) |
| `value` | `int` or `float` | No | Replaces `%s`, and chooses between `title` and `one` |
| `to` | `string` | No | Where the row opens, in place of the copy's `to` |

### Alert copy (`addons.alert`)

| Key | Type | Required | What it does |
|---|---|---|---|
| `title` | `string` | Required | The row's headline. `%s` stands for the value |
| `detail` | `string` | No | One line under the headline: why it matters, what to do |
| `one` | `string` | No | `title` when the value is `1` |
| `oneDetail` | `string` | No | `detail` when the value is `1` |
| `to` | `string` | No | The path the row opens |
| `action` | `string` | No | Accepted, but not drawn by the card today |

### Panel look (`addons.panel`)

| Key | Type | Required | What it does |
|---|---|---|---|
| `icon` | Vue component | No | Shown beside the title on the built-in card |
| `component` | Vue component | No | Draws the panel whole, given `panel` |

## Good to know

- **Translate on the server, or before you register.** Panel titles, sources, figure labels and
  link labels are shown as the server sent them. Alert copy goes through the app's own
  dictionary, which holds only Marker CRM's strings, so yours are shown as you wrote them. Pass
  translated strings to `addons.alert()`, for example from `wp_localize_script()`.
- **A panel that throws costs only itself.** The exception is logged under *reports* when debug
  logging is on, and the other panels still show.
- **An alert filter that throws drops every add-on's alerts for that load.** Marker CRM's own
  alerts still show and the exception is logged under *reports*. Wrap your work in
  `try`/`catch` and return `$items` unchanged on failure, as the example does, so others keep theirs.
- **Both run on every dashboard load, for the signed-in user.** Nothing is cached. Keep `data`
  and your alert check to one or two aggregate queries, and count only what this user may see.
  The Deals panel, for example, counts only deals in the user's teams.
- **An alert with no registered copy shows an empty row.** Register the copy whenever you can
  raise the key.
- **The panels ignore the date range.** The range picker changes the chart only. A panel shows
  whatever period you choose, so say it in the label (*Won in 30 days*).
- Panel figures are cleaned: labels with `sanitize_text_field()`, values forced to numbers,
  unknown formats to `number`. Extra keys are dropped.
