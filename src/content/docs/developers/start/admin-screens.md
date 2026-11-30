---
title: Admin screens
description: Load your add-on's JavaScript into the Marker CRM admin and add a menu item, a page, a settings page on the Add-ons screen and a docs link with the addons API.
sidebar:
  order: 3
---

The Marker CRM admin is one Vue 3 app. Your add-on puts its own screens into it with the
`addons` API on `window.markerCRM`: a menu item, a route and the page it opens, a settings page
behind its card on **Add-ons**, and the docs link in the header. Use this when PHP filters are not
enough and your add-on needs a screen of its own.

This page builds **Acme Loyalty**: a **Loyalty** page in the menu that lists contacts, and a
**Configure** page on its add-on card. Every method is listed in the
[Admin JS API](/developers/reference/admin-api/) reference.

## How your script gets in

Marker CRM enqueues its app as the ES module `marker-crm_admin_app`, then fires
`marker_crm/admin_assets_enqueued`. That happens on its admin page and on the frontend portal.
Enqueue your bundle on that action, after the app, as a module:

```php
<?php
/**
 * Plugin Name: Acme Loyalty for Marker CRM
 * Requires PHP: 8.0
 * Text Domain: acme-loyalty
 */

defined('ABSPATH') || exit;

add_action('marker_crm/loaded', function () {
    add_filter('marker_crm/modules', 'acme_loyalty_module');
    add_action('marker_crm/admin_assets_enqueued', 'acme_loyalty_assets');
});

function acme_loyalty_module(array $modules): array
{
    return $modules + ['acme-loyalty' => [
        'name'        => __('Loyalty points', 'acme-loyalty'),
        'description' => __('Points for every order, shown on a Loyalty page.', 'acme-loyalty'),
        'icon'        => 'gift',
        'section'     => 'acme-loyalty',
        'live'        => true,
        'fields'      => [
            ['key' => 'points_per_order', 'label' => __('Points per order', 'acme-loyalty'), 'type' => 'number', 'default' => 10],
        ],
    ]];
}

function acme_loyalty_assets(): void
{
    $manifest = __DIR__ . '/assets/manifest.json';

    if (!wp_script_is('marker-crm_admin_app', 'enqueued') || !file_exists($manifest)) {
        return;
    }

    $entry = (array) (json_decode((string) file_get_contents($manifest), true)['resources/admin.js'] ?? []);

    if (empty($entry['file'])) {
        return;
    }

    $url = plugin_dir_url(__FILE__) . 'assets/';

    wp_enqueue_script('acme-loyalty-admin', $url . $entry['file'], ['marker-crm_admin_app'], null, true);
    wp_localize_script('acme-loyalty-admin', 'acmeLoyalty', [
        'assets_url' => $url,
        'i18n'       => [
            'Loyalty'          => __('Loyalty', 'acme-loyalty'),
            'Loyalty points'   => __('Loyalty points', 'acme-loyalty'),
            'Points per order' => __('Points per order', 'acme-loyalty'),
            'Save'             => __('Save', 'acme-loyalty'),
            'Retry'            => __('Retry', 'acme-loyalty'),
        ],
    ]);

    foreach ((array) ($entry['css'] ?? []) as $index => $css) {
        wp_enqueue_style("acme-loyalty-admin-{$index}", $url . $css, [], null);
    }
}

add_filter('script_loader_tag', function (string $tag, string $handle): string {
    return $handle === 'acme-loyalty-admin' ? str_replace('<script ', '<script type="module" ', $tag) : $tag;
}, 10, 2);
```

- `marker_crm/modules` gives the add-on a card on **Add-ons**, with a switch. `section` is the
  name of the page its **Configure** button opens; `live: true` shows your screens the moment the
  switch is turned on, without a reload.
- The script **must** be `type="module"` and depend on `marker-crm_admin_app`. Module scripts run
  in order, so `window.markerCRM.addons` exists when yours runs, and the app starts only after
  every module script has run. A classic script runs too early and finds no `addons`.

## Build against the app's Vue

Your components must use the app's own Vue and Vue Router. Marker CRM exposes them on
`window.markerCRM.runtime` (`vue`, `vueRouter`). Point your build at them, and bundle everything
else yourself: Element Plus, lucide icons.

```js
// vite.config.js
import {createRequire} from 'module';
import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import {ElementPlusResolver} from 'unplugin-vue-components/resolvers';

const require = createRequire(import.meta.url);
const shared = {'vue': 'vue', 'vue-router': 'vueRouter'};

const runtime = () => ({
    name: 'marker-crm-runtime',
    apply: 'build',
    enforce: 'pre',
    resolveId: id => (id in shared ? `\0runtime:${id}` : null),
    load(id) {
        if (!id.startsWith('\0runtime:')) return null;
        const name = id.slice(9);
        const names = Object.keys(require(name)).filter(key => key !== 'default' && /^[A-Za-z_$][\w$]*$/.test(key));

        return `const m = window.markerCRM.runtime.${shared[name]};\nexport const {${names.join(', ')}} = m;\nexport default m;`;
    },
});

export default defineConfig({
    plugins: [runtime(), vue(), Components({resolvers: [ElementPlusResolver()], dts: false})],
    // Marker CRM's source, for its stateless helpers such as Rest (see "Call the REST API").
    resolve: {alias: {'@marker-crm': '/path/to/marker-crm/resources'}},
    experimental: {
        // Lazy chunks load from your plugin's folder, not the site root.
        renderBuiltUrl: (file, {hostType}) => (hostType === 'js'
            ? {runtime: `window.acmeLoyalty.assets_url + ${JSON.stringify(file)}`}
            : {relative: true}),
    },
    build: {manifest: true, outDir: 'assets', assetsDir: '.', rollupOptions: {input: 'resources/admin.js'}},
});
```

This is the build Marker CRM Pro uses. Two copies of Vue cannot share components, so a bundle
with its own Vue renders nothing inside the app.

## Add a menu item, a route and a page

`resources/admin.js` registers everything at the top level, before the app starts:

```js
import {defineAsyncComponent} from 'vue';
import {Gift} from 'lucide-vue-next';
import {t} from './i18n';

const {addons} = window.markerCRM;
const MODULE = 'acme-loyalty';

addons.menu({name: 'acme-loyalty', to: '/acme-loyalty', label: t('Loyalty'), icon: Gift, cap: 'view_contacts', module: MODULE});

addons.route({
    path: 'acme-loyalty',
    name: 'acme-loyalty',
    component: () => import('./Loyalty.vue'),
    meta: {title: t('Loyalty'), icon: Gift, cap: 'view_contacts', module: MODULE},
});

addons.addonPage({
    name: 'acme-loyalty',
    label: t('Loyalty points'),
    icon: Gift,
    module: MODULE,
    bare: false,
    component: defineAsyncComponent(() => import('./LoyaltySettings.vue')),
});

['/acme-loyalty', '/add-ons/acme-loyalty'].forEach(path => addons.docs(path, {label: t('Loyalty'), url: 'https://acme.example/docs/loyalty/'}));
```

- `menu` places the item before **Reports**, or after the item named in `after`. Add `tabs`
  for a tab bar under it.
- `route` paths have no leading slash; the app's router uses hash URLs (`#/acme-loyalty`).
  `component` as `() => import(...)` loads the page only when it is opened.
- `cap` is a Marker CRM capability without its prefix (`view_contacts`, `manage_settings`).
  The menu hides the item and the router refuses the page for a user without it. That is for
  the screen only: your REST routes must check again.
- `module` hides the item, route and page while the add-on is switched off.

## A settings page on Add-ons

`addonPage({name})` registers `/add-ons/{name}`. When a module's `section` (or its slug) matches
`name`, the card's **Configure** button opens your component instead of the page Marker CRM would
draw from the module's `fields`. Leave out `addonPage` and that drawn page is what you get, with
no JavaScript.

Your page can still store its values as the module's settings, through Marker CRM's own routes:

```vue
<!-- LoyaltySettings.vue -->
<template>
    <section class="card">
        <el-alert v-if="failed" type="error" :closable="false" :title="failed">
            <el-button size="small" @click="load">{{ t('Retry') }}</el-button>
        </el-alert>
        <el-form v-else label-position="top" @submit.prevent="save">
            <el-form-item :label="t('Points per order')">
                <el-input-number v-model="settings.points_per_order" :min="0"/>
            </el-form-item>
            <el-button type="primary" native-type="submit" :loading="saving">{{ t('Save') }}</el-button>
        </el-form>
    </section>
</template>

<script setup>
import {ref, getCurrentInstance} from 'vue';
import Rest from '@marker-crm/Utils/Rest';
import {t} from './i18n';

const {proxy} = getCurrentInstance();
const settings = ref({points_per_order: 0});
const failed = ref('');
const saving = ref(false);

const load = async () => {
    failed.value = '';
    try {
        settings.value = (await Rest.get('modules/acme-loyalty')).data.settings;
    } catch (error) {
        failed.value = error.message;
    }
};

const save = async () => {
    saving.value = true;
    try {
        proxy.$notify((await Rest.post('modules/acme-loyalty/settings', {settings: settings.value})).message);
    } catch (error) {
        proxy.$handleError(error);
    } finally {
        saving.value = false;
    }
};

load();
</script>
```

The server cleans what it saves against the module's `fields`, so a key you did not declare is
dropped. Read the values in PHP with `ModuleService::settings('acme-loyalty')`
(`MarkerCRM\App\Services\ModuleService`).

## Call the REST API

`Rest` is the helper the app uses: `get`, `post`, `put`, `patch` and `delete`, each taking a
route under `markercrm/v2` and a payload. It sends the nonce, refreshes it from each reply, and
throws an `Error` with `status`, `payload` and the server's `message` when the request fails.

It keeps no state of its own; it reads the URL and nonce from `window.markerCRM.rest` on every
call. That makes it safe to bundle, through the `@marker-crm` alias in the build above. Pro
does the same. The source (`resources/`) ships in the WordPress.org release.

```js
const response = await Rest.get('contacts', {search: 'ada', per_page: 25});
// response.data: rows with id, name, email…; response.meta.total
```

Only import files with no state of their own. Importing `admin/common/addons.js` gives you a
second, empty registry: nothing you register on it shows. Always use `window.markerCRM.addons`.

## Translations

Marker CRM's `$t()` only knows Marker CRM's strings and returns anything else unchanged.
Translate your strings in PHP with `__()`, hand them to your script (the `i18n` key above), and
read them with a helper of your own:

```js
// i18n.js
export const t = key => window.acmeLoyalty?.i18n?.[key] || key;
```

Pass labels to the API already translated. The menu, tabs and breadcrumbs run them through
`$t()`, which leaves them as they are.

## Look native

Your components render inside the app, so its global styles and helpers apply to them.

- **Element Plus** for every control: `el-button`, `el-input`, `el-table`, `el-dialog`. Do not
  bring a second UI library.
- **lucide-vue-next** for icons: `:size="14" :stroke-width="2"` inside buttons, `16`/`1.5` for
  row actions.
- **CSS tokens** for colour and spacing, never fixed values: `var(--marker-crm-text)`,
  `--marker-crm-text-muted`, `--marker-crm-border`, `--marker-crm-bg-surface`,
  `--marker-crm-success`, `--marker-crm-danger`, `--marker-crm-space-4`,
  `--marker-crm-radius-md`. They switch with the dark theme; a hex value does not.
- The app's classes: a `section.card` for a panel, `card-header` for its top row.
- The app's global components need no import: `PageHeader` (`title`, `count`, `loading`),
  `SearchInput`, `DataTable`, `EmptyState`, `StatusBadge`.
- Global helpers: `$notify(message)`, `$handleError(error)`, `$currentUserCan(cap)`.
- Every request has a visible error state with a retry, as in the settings page above.

## Keys

| Key | Type | Required | What it does |
|---|---|---|---|
| `menu.name` | `string` | Yes | Unique id; other items' `after` refers to it |
| `menu.to` | `string` | Yes | Path the item opens, with a leading slash |
| `menu.label` | `string` | Yes | Text in the sidebar |
| `menu.icon` | component | Yes | A lucide icon component |
| `menu.cap` | `string` | No | Capability the user needs to see it |
| `menu.module` | `string` | No | Shown only while this module is on |
| `menu.after` | `string` | No | `name` of the item to follow. Default: before **Reports** |
| `menu.tabs` | `array` | No | `{name, to, label, cap, module}` for a tab bar under it |
| `route.path` | `string` | Yes | Path without the leading slash; vue-router params allowed |
| `route.name` | `string` | Yes | Unique route name |
| `route.component` | component or loader | Yes | The page |
| `route.meta.title` | `string` | No | Breadcrumb text |
| `route.meta.cap` | `string` | No | Capability the router asks for |
| `route.meta.module` | `string` | No | Refused while this module is off |
| `route.meta.parent` | `{label, to}` | No | Breadcrumb parent, for a detail page |
| `addonPage.name` | `string` | Yes | The page's path is `/add-ons/{name}`; match the module's `section` |
| `addonPage.label` | `string` | Yes | Title in the breadcrumb and the header search |
| `addonPage.component` | component | Yes | What the page draws |
| `addonPage.cap` | `string` | No | Default `manage_settings` |
| `addonPage.module` | `string` | No | Refused while this module is off |
| `addonPage.bare` | `boolean` | No | `false` spaces its parts as cards. Default `false` |
| `docs(path, {label, url})` | `string`, `object` | — | Header docs link for `path` and every page under it |

## Good to know

- Register at the top level of your entry file. A route added after the app starts works for
  links, but a page reloaded on its URL matches nothing and shows empty if the route was not
  there yet.
- The same action loads your script on the frontend portal. Code that needs wp-admin must check
  where it is.
- A module that is not `live` reloads the page when switched on, so everything shows. Registering
  with `module` and `live: true` avoids the reload.
- The capability check in the browser hides screens. It is not security: every REST route you
  add checks the capability and the record again.
- Nothing in `window.markerCRM.addons` can be unregistered or replaced. Two add-ons using the same
  route `name` or `addonPage` name overwrite each other: prefix yours.
