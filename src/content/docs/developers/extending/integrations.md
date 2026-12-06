---
title: Integrations
description: Connect another plugin or service to Marker CRM, with a row on the Integrations page, its own settings, contacts written safely and an import of past data.
sidebar:
  order: 7
---

An integration connects Marker CRM to another plugin or service: WooCommerce orders, form
submissions, course enrolments. Register one on `marker_crm/integrations` and it gets a row on
**Settings → Integrations** with its status, a switch or a **Connect** button, a **Manage** page
for its settings and a log of its failures. Marker CRM decides when it runs; you supply the
hooks it runs.

```php
use MarkerCRM\App\Integrations\IntegrationRegistry;
use MarkerCRM\App\Services\Contact\ContactService;

add_action('marker_crm/loaded', function () {
    add_filter('marker_crm/integrations', function (array $integrations) {
        $integrations['acme_events'] = [
            'name'        => 'Acme Events',
            'description' => __('Attendees become contacts, with a trigger for each event they book.', 'acme'),
            'logo'        => plugins_url('logo.svg', __FILE__),
            'category'    => 'other',
            'plugin'      => ['name' => 'Acme Events', 'url' => 'https://example.com/acme-events', 'file' => 'acme-events/acme-events.php'],
            'detect'      => ['class' => 'Acme_Events'],
            'start'       => 'toggle',
            'fields'      => [
                ['key' => 'tags', 'type' => 'multiselect', 'source' => 'tags', 'label' => __('Tags for attendees', 'acme')],
            ],
            'register'    => 'acme_events_listen',
            'provides'    => ['triggers' => [__('Event booked', 'acme')]],
            'docs'        => 'https://example.com/docs/marker-crm',
        ];

        return $integrations;
    });
});

function acme_events_listen(array $settings): void
{
    add_action('acme_events_booked', IntegrationRegistry::guard('acme_events', function ($booking) use ($settings) {
        $email = ['channel' => 'email', 'address' => sanitize_email($booking->email)];
        $known = ContactService::matching([$email]);

        $contact = ContactService::createOrUpdate([
            'id'            => $known->id ?? 0,
            'first_name'    => $booking->first_name,
            'last_name'     => $booking->last_name,
            'source'        => 'acme_events',
            // Only a new contact gets a status; a known one keeps theirs.
            'subscriptions' => [$known ? $email : $email + ['status' => 'transactional']],
        ]);

        do_action('marker_crm/fire_automation_trigger', 'acme_event_booked', $contact, ['event_id' => (int) $booking->event_id]);
    }));
}
```

## When it runs

Register the entry from `marker_crm/loaded`. The list is read again at `init`, priority `1`, and
then Marker CRM calls your `register` callable once — only if the integration **runs**:

1. `detect` passes: the other plugin is active.
2. It is not paused from its **Manage** page.
3. It is started, by its `start` mode:
   - `automatic` (the default): runs as soon as it is detected.
   - `toggle`: a switch on its row, off until the site owner turns it on.
   - `connect`: runs once **Connect** has succeeded. Give it `fields` for the keys and a `test`
     callable that throws when they fail.

`register` receives the integration's saved settings. Add your hooks there and nowhere else, so
nothing of yours runs while the integration is off. Ask whether it runs right now with
`IntegrationRegistry::runs('acme_events')`.

## Never break the host

Wrap every callback you hook into the other plugin in `IntegrationRegistry::guard($slug,
$callback)`. A guarded callback that throws:

- does not stop the other plugin's action: the checkout completes, the form submits;
- returns its first argument, so a guarded filter passes the value on unchanged;
- is written to the integration's log (the last 50 lines, on its **Manage** page) and fires
  `marker_crm/integration_error` with `($slug, $message)`.

After 10 failures in a row the row shows **Error** with the last message, until a call succeeds.
For a problem you can see without a failure — an expired key, a missing setting — return
`['error' => __('…', 'acme')]` from a `status` callable.

## Write contacts through the one write path

Create and update contacts with `ContactService::createOrUpdate()`. It matches an existing
contact by address, so you never create a duplicate; it keeps the contact's status in step with
its subscriptions; and it fires `marker_crm/contact_created` or `marker_crm/contact_updated`,
which automations listen to. Never insert into Marker CRM's tables yourself. The keys it takes
are listed in [Concepts](/developers/start/concepts/#creating-and-updating-contacts).

### Consent

A booking, a purchase or a form submitted without a consent box is not permission to send
marketing email. Give a new contact's email subscription `'status' => 'transactional'`, as in
the example. Leave `status` empty and a new contact gets the site's default: **subscribed**,
or **pending** — which sends a double opt-in email to someone who never asked to join.

Set the status only on a contact you are creating. A status you pass is written over the one
the contact has, so `transactional` sent for an existing subscriber takes their subscription
away. That is why the example looks the contact up first.

When the other plugin really records an opt-in, pass `subscribed` with where it came from:

```php
['channel' => 'email', 'address' => $email, 'status' => 'subscribed', 'consent_source' => 'Acme Events booking form', 'consent_ip' => $ip]
```

Leave `status` out for a contact who already exists, and they keep the one they have: an
update never re-subscribes someone who left, nor unsubscribes someone who joined.

### Data someone typed

When the details come from someone who proved nothing about the address (a public form, a guest
checkout, an incoming request, an account sign-up), write with `ContactService::offer($data,
$consent)` instead. It takes the same keys and still ends in `createOrUpdate()`, but a contact
who already exists only gains what it lacks:

- Empty fields and custom fields are filled; nothing set is overwritten.
- Lists and tags are added, never removed, and a company is added without becoming primary.
- A channel the contact holds under another address is left alone, so an email or phone is never
  moved.
- Pass `$consent = true` when the visitor asked to subscribe. `subscribed` then follows the site's
  opt-in setting (pending under double opt-in), and an existing contact rises only from
  transactional or no status. With `false`, their status never changes, except that an
  `unsubscribed` you pass is written.
- Nobody who unsubscribed, bounced or complained is ever moved out of it.

A new contact is written as given, so the consent rules above still decide its status.

```php
$ticked = !empty($entry['consent']);

ContactService::offer([
    'first_name'    => $entry['first_name'],
    'subscriptions' => [['channel' => 'email', 'address' => $entry['email'], 'status' => $ticked ? 'subscribed' : 'transactional', 'consent_source' => 'Acme form']],
    'tags'          => [$tagId],
], $ticked);
```

### Identity

Find the contact before you write, so you update the right one:

1. If the other plugin's record has a WordPress user, look for `Contact::where('user_id', $userId)->first()` (`MarkerCRM\App\Models\Contact`).
2. Otherwise, or if none, match by address:
   `ContactService::matching([['channel' => 'email', 'address' => $email]])`.
3. Pass the contact's `id` to `createOrUpdate()` to update it.

To remember the other system's id, store it in contact meta under a key starting with an
underscore, such as `_integration_acme_events_id`:

```php
use MarkerCRM\App\Models\ContactMeta;

ContactMeta::updateOrCreate(
    ['contact_id' => $contact->id, 'meta_key' => '_integration_acme_events_id'],
    ['meta_value' => (string) $attendeeId]
);
```

A leading underscore keeps the key out of custom fields, and the row is deleted with the
contact. When the stored id and the email point at different contacts, keep the stored id and
write the discrepancy to the log with `IntegrationRegistry::log($slug, $message, 'warning')`.

## Settings

`fields` describes the **Manage** page as a list of fields. Values are saved per integration
and read back with `IntegrationRegistry::settings('acme_events')`, defaults filled in.

| Type | |
|---|---|
| `text` `email` `url` `textarea` `number` `phone` `date` `datetime` `time` `readonly` | Inputs |
| `password` | Encrypted at rest, shown masked, never sent back over REST |
| `select` `multiselect` `radio` `checkboxes` | Choices from `options` (`[value => label]` or `[['value' => …, 'label' => …]]`), or `source`: `tags`, `lists` |
| `checkbox` | An on/off switch |
| `heading` `notice` `tab` | Layout only; no value |

Each field takes `key`, `type`, `label`, `help`, `placeholder`, `default`, `required`, `min`,
`max`, `suffix` and `show_if`.

### Fields on other Settings screens

A setting that belongs beside the core ones — a consent box at checkout beside the other opt-in
settings — goes in `contributes`, keyed by the Settings group: `general`, `email`, `optin` or
`privacy`. The fields show in a section named after your integration while it runs, and save
with that screen. Each key is prefixed with your slug:

```php
'contributes' => ['optin' => [
    ['key' => 'checkout_box', 'type' => 'checkbox', 'label' => __('Ask for consent at booking', 'acme')],
]],
```

Read it with `MarkerCRM\App\Services\Settings::get('optin.acme_events_checkout_box')`. The
filter `marker_crm/integration_settings_fields` receives every section contributed this way,
`[group => [['owner' => $slug, 'name' => …, 'fields' => […]], …]]`, after the prefixes are added.

## Bring in past data

New events arrive through your hooks. For what happened before the integration was turned on,
give the entry an `import`:

```php
'import' => [
    'label'   => __('past attendees', 'acme'),
    'pending' => fn (array $settings) => acme_count_unimported_attendees(),
    'start'   => fn (array $settings) => acme_schedule_attendee_import(),
],
```

The **Manage** page shows how many are `pending` and an import button. `start` must return
quickly: schedule the work in batches — on `marker_crm/every_minute`, or with Action Scheduler —
and return a sentence for the notice, such as *Importing past attendees in the background*.
Make each batch resumable from where it stopped, and safe to run twice.

### An import source on Contacts → Import

To let people choose your plugin on **Contacts → Import**, beside CSV files and WordPress users,
add it on `marker_crm/import_sources`:

```php
add_filter('marker_crm/import_sources', function (array $sources) {
    $sources['acme_events'] = [
        'label'   => __('Acme Events', 'acme'),
        'columns' => __('Attendee fields', 'acme'),
        'hint'    => __('Everyone who booked an event', 'acme'),
        'group'   => 'site',
        'class'   => Acme\AttendeeSource::class,
        'steps'   => ['configure', 'review'],
        'detect'  => ['class' => 'Acme_Events'],
    ];

    return $sources;
});
```

Add `'capability' => 'list_users'` (or any WordPress capability) when the source reads data a
CRM importer might not otherwise see; the source is then listed only to people who hold it.
WordPress users and WooCommerce use `list_users`, FluentCRM and Jetpack CRM `manage_options`.

The class extends `MarkerCRM\App\Services\Import\ImportSource`:

| Method | |
|---|---|
| `static form(): array` | The **Configure** step's fields, in the schema above |
| `configure(array $input): array` | Validates the step's answers and returns the config the import runs with; throw `ValidationException` to refuse |
| `total(): int` | How many rows there are |
| `rows(int $offset, int $limit): array` | One page of rows, each `[column => string]` |
| `columns(): array` | `[['key' => …, 'label' => …]]` |
| `mapping(): array` | `[column => field]`: `email`, `sms`, `first_name`, `last_name`, `tags` (names joined by `\|`), `lists`, `source`, address fields and custom field keys |
| `static count(): ?int` | Shown in the source picker |
| `static statuses(): bool` | `true` when each row carries its own `status` column, so the screen does not ask for one |

Rows are written through `ContactService::createOrUpdate()` on the queue, with the options the
person chose on screen. Unless `statuses()` is `true`, the screen asks which status new contacts
get.

`marker_crm/import_types` is a different filter: it adds a kind of record to import, as Deals
does. It is not needed for an integration.

## Finish the job

An integration that only copies contacts is half-built. Register what lets the site owner act on
the data, and list each in `provides` so the **Manage** page shows **What it adds**:

- [Triggers](/developers/automations/triggers/) for its events. Give each the `integration` key
  and `'available' => fn () => IntegrationRegistry::runs('acme_events')`.
- [Segment fields](/developers/extending/segment-fields/) for what it knows: *Has booked*,
  *Events attended*.
- [Merge tags](/developers/extending/merge-tags/) for its emails: `{{acme.next_event}}`.
- Panels and alerts on the [dashboard](/developers/extending/dashboard/), and a tab or timeline
  rows on the [contact record](/developers/extending/contact-record/).

## Reference

| Key | Type | Required | What it does |
|---|---|---|---|
| `name` | `string` | Required | The row's title |
| `description` | `string` | No | One sentence under the title |
| `logo` | `string` | No | An image URL. Without it, a letter tile |
| `category` | `string` | No | `ecommerce`, `forms`, `lms`, `membership`, `sms`, `community`, `developer` or `other` (the default) |
| `rank` | `int` | No | Its place in the category. Unranked rows follow by name |
| `plugin` | `array` | No | `name`, `url` and `file` (`folder/main.php`) or `theme`, so the row can tell *not installed* from *inactive* |
| `detect` | `callable` or `array` | No | Whether the other plugin is active: a callable, or `['class' \| 'function' \| 'constant' => …]`. Without it, always detected |
| `start` | `string` | No | `automatic`, `toggle` or `connect` |
| `fields` | `array` | No | Its **Manage** page |
| `contributes` | `array` | No | `[group => fields]` added to other Settings screens |
| `register` | `callable(array $settings)` | No | Adds its hooks, while it runs |
| `status` | `callable(array $settings): array` | No | `['error' => …]` when it needs attention |
| `test` | `callable(array $settings)` | No | For `connect`: throws when the keys fail |
| `import` | `array` | No | `label`, `pending` and `start`, each callable given the settings |
| `provides` | `array` | No | `triggers`, `actions`, `fields`, `merge_tags`: the names shown under **What it adds** |
| `docs` | `string` | No | A URL to your docs |

`kind` and `pro` are used by Marker CRM's own integrations. Leave them out.

## Good to know

- **The list is fixed at `init`.** Add your entry from `marker_crm/loaded`, not later.
- **Lifecycle actions**, each with the slug: `marker_crm/integration_connected`,
  `_disconnected`, `_enabled`, `_disabled`, `_paused`, `_resumed`, and
  `marker_crm/integration_settings_saved` with `($slug, $settings)`.
- **Turning it off keeps its data.** Contacts, meta and log stay. Your `register` is not called,
  so nothing new arrives until it is back.
- **Use the other plugin's API**, never its tables: `wc_get_orders()`, not a query on
  `wp_posts`.
- **Never poll on a page load.** New events come through hooks; history comes through the
  import.
