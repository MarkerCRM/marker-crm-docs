# Writing these docs

One site, two tabs: **Guides** (`src/content/docs/*`, for people running the CRM) and
**Developers** (`src/content/docs/developers/*`, for people building on it). The tab a page
belongs to is decided by its folder; the sidebar is generated from the folders, ordered by
`sidebar.order` in the front matter.

## When the docs change

With the plugin, not after it: when a module is finished, or a screen, setting, hook or route
changes, the pages for it are updated in the same piece of work and pushed to `main`, which
deploys the site. Guides cover what a user sees; Developers covers hooks, REST routes and
registry entries. The plugin's own rules (`.claude/rules/role.md`, §10) say the same.

## Addresses are a promise

The plugin's admin links straight to these pages (`resources/admin/common/docs.js` in the
plugin, and each add-on's `addons.docs(…)` in `resources/admin/features/*/index.js`). Never
move or rename these without changing those links in the same release:

`/` · `/contacts/` · `/contacts/tags/` · `/contacts/lists/` · `/contacts/companies/` ·
`/contacts/segments/` · `/contacts/custom-fields/` · `/contacts/import/` · `/contacts/export/` ·
`/emails/campaigns/` · `/emails/recurring/` · `/emails/sequences/` · `/emails/templates/` · `/emails/patterns/` · `/emails/log/` ·
`/automations/` · `/automations/activity/` · `/sales/deals/` (`#deal-settings`) · `/sales/tasks/` · `/calendar/` ·
`/messaging/` · `/reports/contacts/` · `/reports/email/` · `/reports/deals/` ·
`/reports/store/` (`#woocommerce`, `#easy-digital-downloads`, `#fluentcart`) · `/reports/abandoned-carts/` ·
`/integrations/` · `/integrations/woocommerce/` · `/integrations/edd/` · `/integrations/fluentcart/` ·
`/integrations/surecart/` · `/integrations/voxel/` · `/integrations/forms/` (one anchor per form plugin) ·
`/integrations/lms-membership/` (one anchor per plugin) · `/integrations/webhooks/` ·
`/add-ons/` · `/add-ons/files/` · `/add-ons/portal/` · `/ai/assistant/` · `/ai/mcp/` · `/add-ons/abandoned-carts/` ·
`/settings/business-profile/` · `/settings/email/` (`#smtp`) · `/settings/bounce-handling/` · `/settings/general/` · `/settings/opt-in/` ·
`/settings/preference-page/` · `/settings/action-links/` · `/settings/permissions/` · `/settings/privacy/` ·
`/settings/tools/` · `/help/deliverability/`

Old addresses that moved are kept working by `redirects` in `astro.config.mjs`; add one whenever a page moves.

A section's landing page is its `index.md` (`contacts/index.md` → `/contacts/`).

## Shape of a page

- 300–700 words. A reader comes to do one job; cut what does not help with it.
- One or two opening sentences: what this is and when you use it.
- `##` sections named for the job ("Create a list"), numbered steps with one action each.
- A table only for settings, options or statuses.
- At most two asides, for consent, data loss or a surprise.
- End with **Good to know** (a few bullets) and, where useful, **If something goes wrong** (symptom → fix).

## Voice

- Second person, present tense, short sentences. "Choose a list", not "The user may choose a list".
- Lead with what the reader is trying to do, then how. Explain *why* only where the behaviour
  would surprise someone (consent, re-entry, what happens to people already inside).
- Use the exact words on screen, in **bold**: **Contacts → Tags**, **Review**, **Slide to activate**.
- Say what happens when it goes wrong: what the reader sees, and what to do.
- No marketing language. No "simply", "just", "easily", "powerful", "seamless".
- Describe only what the plugin does today. If you are not sure, read the plugin's code — never guess.

## Pages

Every page has front matter:

```yaml
---
title: Tags
description: One sentence, used for search results and link previews.
sidebar:
  order: 2
---
```

Use `.md` unless you need components, then `.mdx` with
`import {Steps, Aside, Tabs, TabItem, Card, CardGrid, LinkCard} from '@astrojs/starlight/components';`.
Asides in plain Markdown: `:::note`, `:::tip`, `:::caution`, `:::danger`.

## Marking Pro

Anything that needs Marker CRM Pro carries the Pro tag, the same way everywhere:

- **A whole page is Pro**: `badge: {text: Pro, variant: note}` under `sidebar:` in the front matter, and a
  `:::note[Marker CRM Pro]` aside first, saying what Pro adds and what shows without it.
- **One feature on a mixed page**: `<span class="pro-tag">Pro</span>` right after its bold name
  (`**Advanced filter** <span class="pro-tag">Pro</span> swaps…`), or in the first cell of its table row.
- **Never in a heading**: the tag would change the heading's anchor, and the plugin links to anchors. Put it at
  the start of the first line under the heading instead.

Write "Marker CRM Pro" in prose only where the sentence needs it; the tag replaces "(Marker CRM Pro)" asides.

## Images

Until real screenshots exist, every image is the same placeholder:

```md
![The tags list, with the member count beside each tag](/images/placeholder.svg)
```

Write the alt text for the screenshot that *will* be there — it is what a screen reader hears,
and it tells whoever adds the real image what to capture.
