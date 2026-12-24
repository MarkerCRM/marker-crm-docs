---
title: Settings fields
description: The field schema the automation builder renders for a trigger or action — types, layout, conditional fields, repeating rows and searchable option sources.
sidebar:
  order: 3
---

A trigger or action describes its settings panel as data, in `fields`. The automation builder
draws it with the same components every core step uses, so an add-on ships no JavaScript and
its panel looks like the rest of the product.

```php
'fields' => [
    ['key' => 'any', 'label' => __('Any level', 'acme'), 'type' => 'checkbox'],
    [
        'key'         => 'level',
        'label'       => __('Level', 'acme'),
        'type'        => 'select',
        'source'      => 'acme_levels',
        'placeholder' => __('Pick a level', 'acme'),
        'description' => __('Searched as you type.', 'acme'),
        'required'    => true,
        'show_if'     => ['field' => 'any', 'equals' => false],
    ],
],
```

What the person chooses is saved as the step's settings, keyed by each field's `key`, and
handed to your callables as `$settings`.

## Field keys

| Key | | |
|---|---|---|
| `key` | Required | The settings key. A field without one is dropped |
| `label` | | The field's label |
| `type` | | One of the [types below](#types). An unknown type is drawn as a text input |
| `options` | | For `select`, `multiselect`, `radio` and `checkboxes`: `[['value' => …, 'label' => …], …]`. An option may carry `group` to sit under a heading in a select |
| `required` | | The automation cannot be turned on while this is empty. See [Required](#required) |
| `default` | | What a new step starts with |
| `placeholder` | | Placeholder text |
| `description` | | Help text under the field |
| `empty` | | On an action's first field: what the step's card says when it is left blank, such as *Any product* |
| `summary` | | How the value reads on the canvas card, with `%s` for it: `'Carts of %s or more'`. `false` leaves the field off the card. A trigger's card lists every field; an action's only its first |
| `row` | | Fields next to each other with the same `row` value share one line, under the first one's label — a number and its unit |
| `source` | | The name of an [option source](#option-sources) to search instead of `options` |
| `show_if` | | Show the field only when another field has a given value. See [Conditional fields](#conditional-fields) |
| `secret` | | `true` for a value such as an API key or an `Authorization` header. It is sent blank, in the saved steps and in a draft, to anyone who could not add the step (see the action's [`capability`](/developers/automations/actions/#capabilities)). Works inside `rows` too |

Translate labels, descriptions, placeholders, summaries and option labels with `__()` in PHP. A
`placeholder`, `description`, `source`, `row` or `summary` that is not a scalar is dropped.

**Make `default` what your code assumes when the key is missing.** A step saved before you
added a field has no value for it, and the screen should never show a blank that your code
reads as something else.

## Types

| `type` | Drawn as | Saved as |
|---|---|---|
| `text` · `email` · `url` | A text input | `string` |
| `textarea` | A three-line text area | `string` |
| `number` | A number input | `int`, `float` or `null` |
| `phone` | A phone number input | `string` |
| `date` | A date picker | `string`, `Y-m-d` |
| `datetime` | A date and time picker | `string`, `Y-m-d H:i` |
| `time` | A time picker, every 15 minutes | `string`, `HH:MM` |
| `select` | A searchable dropdown of `options`, or of a `source` | One value |
| `multiselect` | The same, choosing several | An array of values |
| `radio` | Radio buttons | One value |
| `checkboxes` | A set of checkboxes | An array of values |
| `checkbox` | An on/off switch | `true` or `false`; `''` if never touched and no `default` |
| `editor` | An HTML editor | `string` of HTML |
| `rows` | A repeating group of fields. See [Rows](#rows) | An array of arrays |
| `note` | No input — shows `description` as a line of help text | Nothing |

`message` and `variables` are Marker CRM Pro's messaging types, not a stable extension point.

:::caution
Without a `sanitize` callable, settings are cleaned field by field: `html` and `body` go
through `wp_kses_post()`, and everything else through `sanitize_text_field()`, which strips
tags. An `editor` field under any other key loses its HTML unless your `sanitize` keeps it.
:::

## Conditional fields

`show_if` hides a field unless another field in the same block holds a value:

```php
['key' => 'days', 'label' => __('Days away', 'acme'), 'type' => 'number',
    'show_if' => ['field' => 'which', 'equals' => 'away']],
```

- `equals` may be a list, which matches any of its values:
  `'equals' => ['weekday', 'field']`.
- `show_if` may also be a list of conditions, all of which must hold:
  `'show_if' => [['field' => 'which', 'equals' => 'away'], ['field' => 'notify', 'equals' => true]]`.
- To follow a `checkbox`, compare with `true` or `false`.
- A condition that names a field not in the block, or whose `equals` holds nothing scalar, is
  dropped. If none is left, the field always shows.

A hidden field is not checked by `required`.

## Rows

A `rows` field repeats a group of fields. Its own `fields` key is a schema like this one:

```php
[
    'key'      => 'updates',
    'label'    => __('Fields', 'acme'),
    'type'     => 'rows',
    'required' => true,
    'add'      => __('Add another field', 'acme'),
    'fields'   => [
        ['key' => 'field', 'label' => __('Field', 'acme'), 'type' => 'select', 'required' => true, 'options' => [/* … */]],
        ['key' => 'value', 'label' => __('New value', 'acme'), 'type' => 'text'],
    ],
]
```

Saved as `['updates' => [['field' => …, 'value' => …], …]]`.

| Key | |
|---|---|
| `fields` | The schema of one row |
| `add` | Label of the button that adds a row. Defaults to *Add another* |
| `layout` | `'table'` draws one heading per column and a line of inputs per row — suits key → value pairs. Without it, each row is a stacked card |
| `toggle` | The settings key of an on/off switch drawn in the field's place; while it is on, the rows show beneath it as a table |

A new step starts with one empty row.

## Option sources

A pick list too big to send with every admin page — products, forms, courses — is an **option
source**, searched on the server as the person types. Register it on
`marker_crm/automation_option_sources`:

```php
add_filter('marker_crm/automation_option_sources', function (array $sources) {
    $sources['acme_products'] = [
        'search'  => fn (string $search, int $page) => [
            'items' => acme_products($search, $page),   // [['value' => 7, 'label' => 'Hat'], …]
            'more'  => acme_has_more($search, $page),
        ],
        'resolve' => fn (array $values) => acme_products_named($values),   // same shape, for the chosen values
    ];

    return $sources;
});
```

Then name it in a field:

```php
['key' => 'product', 'label' => __('Product', 'acme'), 'type' => 'select', 'source' => 'acme_products']
```

- `type => 'select'` chooses one; `multiselect` chooses several.
- `search` gets the search text (empty for the first page) and a page number from 1. Return at
  most 25 items a page; more are cut off. Set `more` to `true` while there is another page.
- `resolve` gets the saved values (at most 100) and returns their labels, so the field can show
  what is already chosen. It is optional, but without it a saved choice shows as its raw value.
- Values may be integers or strings. Values and labels are cleaned to plain text on the way
  out.
- A source that throws answers an empty list, and the failure is logged under *automations*.
- `capability` (optional) is a capability the person must hold to read the source, such as
  `edit_tasks` for task assignees. Without it, the source answers 404 as if it did not exist.
  Give one to any list that names people or records the step's author might not otherwise see.
- A source whose name is not lowercase letters, numbers, dashes and underscores, whose
  `search` is not callable, or whose `resolve` is given but not callable, is skipped with a
  `_doing_it_wrong()` notice.

### A list that depends on another field

A source field with `'by' => 'other_key'` lists only what belongs to the value chosen in that
other field — the stages of the chosen pipeline, the lessons of the chosen course. It is hidden
until that field has a value, and emptied when it changes. Your callables receive that value
as one more argument: `search(string $search, int $page, string $within)` and
`resolve(array $values, string $within)`.

```php
['key' => 'course', 'label' => __('Course', 'acme'), 'type' => 'select', 'source' => 'acme_courses'],
['key' => 'lesson', 'label' => __('Lesson', 'acme'), 'type' => 'select', 'source' => 'acme_lessons', 'by' => 'course'],
```

The builder reads a source through
`GET /wp-json/markercrm/v2/automations/options/{source}` with `search` and `page`, or with
`values[]` to label what is chosen, plus `within` for a dependent list. An unknown source
answers 404. The endpoint needs the `edit_automations` capability.

### Built-in sources

These need no registration and can be named in any field: `tags`, `lists`, `companies`,
`campaigns`, `automations`, `sequences` and `roles` (WordPress roles). `tags` and `lists` also
let the person create a new one from the field.

A field with a `source` is what makes a step travel between sites: an
[export](/developers/reference/rest-api/) writes each chosen value's label beside it, and an import finds
the value with that label through the same source's `search`. A source of your own works the same way, so
`search` should find an item by its full label. Marker CRM Pro adds `grantable_roles`, the
roles that cannot run the site.

## Required

A field with `'required' => true` that is left empty stops the automation being turned on and
a draft being published. The builder lists it in its review, and the server makes the same
check, so nothing can activate an automation around it.

Empty means `null`, `''`, `false`, `0` or `[]`. A `number` field where `0` is a valid answer
should not be required. For a `rows` field, required means at least one row, and every row's
own required fields filled. Hidden fields (`show_if`) are not checked.

A step that becomes unfinished after the automation is live — its chosen tag deleted — is not
caught here. Your `run` sees the empty value and should answer with `skipped()` or `fail()`.
