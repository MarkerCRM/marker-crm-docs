---
title: Hooks
description: Every action and filter Marker CRM and Marker CRM Pro fire, with their parameters and when they run.
sidebar:
  order: 1
---

This page lists every `marker_crm/` action and filter, grouped by subject. Use it to find the
hook for a job, and to check its parameters before you register a callback.

Every hook is prefixed `marker_crm/`. Actions are named in the past tense and fire after the
change is saved. Filters are nouns. Where a model exists, the hook passes the model, not an
array. Core models are under `MarkerCRM\App\Models\`. The Deals, Tasks and Files add-on models
are under `MarkerCRM\App\Features\{Deals,Tasks,Files}\Models\`.

Hooks marked <span class="pro-tag">Pro</span> fire only while Marker CRM Pro is active.

Once a hook ships, its name and parameters do not change. A new parameter may be added at the
end. Register with enough accepted arguments to receive the ones you need:

```php
add_action('marker_crm/contact_unsubscribed', 'acme_on_unsubscribe', 10, 3);
```

:::caution
Most actions are fired through a guard: when your listener throws, the exception is logged
and the work it was told about stands. Filters are not guarded, and neither are these
actions: `loaded`, `routes`, `before_enqueue_admin_assets`, `admin_assets_enqueued`,
`custom_field_deleting`, `template_created`, `template_updated`, `integration_enabled`,
`integration_disabled`, and every Pro action except `message_received` and the deal close-date
actions. `send_batch_started` and `send_batch_finished` are guarded wherever they fire. Wrap those
callbacks in `try`/`catch`. An exception there reaches whatever caused the event, such as a
checkout or a form submission.
:::

## Actions

### Lifecycle

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/loaded` | On `plugins_loaded`, once Marker CRM is set up. Register everything here | `$app` |
| `marker_crm/routes` | While the REST routes are registered, inside the authenticated group. Add your routes here; they get the same auth middleware | — |
| `marker_crm/every_minute` | Once a minute, from the queue's WP-Cron event. Check whether something of yours is due here | — |
| `marker_crm/daily_maintenance` | Once a day, at the start of the maintenance job | — |
| `marker_crm/module_enabled` | A module, such as `companies`, was switched on | `string $slug` |
| `marker_crm/module_disabled` | A module was switched off | `string $slug` |
| `marker_crm/module_settings_saved` | A module's settings were saved | `string $slug, array $settings` (after cleaning) |

`marker_crm/run_queue` and `marker_crm/maintenance` are WP-Cron event names (every minute,
and daily). Listen to `marker_crm/every_minute` or `marker_crm/daily_maintenance` instead.

### Contacts

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/contact_created` | A new contact was saved through `ContactService::createOrUpdate()`, with its tags, lists and custom fields | `Contact $contact` |
| `marker_crm/contact_updated` | An existing contact was saved through `ContactService::createOrUpdate()` | `Contact $contact` |
| `marker_crm/contact_deleted` | A contact and everything it owned were deleted. The model is no longer in the database | `Contact $contact` |
| `marker_crm/subscription_pending` | A save left a subscription `pending`. The opt-in email is sent from here | `Contact $contact, string $channel` |
| `marker_crm/optin_requested` | An opt-in confirmation email was sent | `Contact $contact, string $channel` |
| `marker_crm/contact_confirmed` | A pending subscription was confirmed and is now `subscribed` | `Contact $contact, string $channel` |
| `marker_crm/contact_unsubscribed` | A subscription stopped. `$reason` is `unsubscribed`, a hard reason such as `bounced` or `complained`, or the reason given on the preference page | `Contact $contact, string $channel, string $reason` |
| `marker_crm/contact_address_in_use` | A save tried to give a contact an address another contact already holds. The address was not changed | `Contact $contact, string $channel, string $address, int $ownerId` |
| `marker_crm/address_suppressed` | An address was added to the suppression list | `Suppression $row` |
| `marker_crm/custom_field_deleting` | A custom field is being deleted. Runs inside the delete's transaction, after its values are removed. Delete what you keep under that key here | `string $key` |

### Tags and lists

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/tag_added_to_contact` | A tag was put on one contact | `Contact $contact, Term $term` |
| `marker_crm/tag_removed_from_contact` | A tag was taken off one contact | `Contact $contact, Term $term` |
| `marker_crm/contact_added_to_list` | A contact joined a list, or rejoined one they had left | `Contact $contact, Term $term` |
| `marker_crm/contact_removed_from_list` | A contact left a list | `Contact $contact, Term $term` |
| `marker_crm/tag_added_to_contacts` | A bulk action tagged many contacts. Fires once per tag | `int[] $contactIds, Term $term` |
| `marker_crm/tag_removed_from_contacts` | A bulk action untagged many contacts | `int[] $contactIds, Term $term` |
| `marker_crm/contacts_added_to_list` | A bulk action added many contacts to a list | `int[] $contactIds, Term $term` |
| `marker_crm/contacts_removed_from_list` | A bulk action removed many contacts from a list | `int[] $contactIds, Term $term` |
| `marker_crm/term_attached` | A term was given to a record, other than a tag or list on a contact. For example, a term of an [add-on type](/developers/extending/term-types/) | `Model $object, Term $term` |
| `marker_crm/term_detached` | Such a term was taken away | `Model $object, Term $term` |
| `marker_crm/term_attached_many` · `marker_crm/term_detached_many` | The bulk forms of the two above | `int[] $objectIds, Term $term` |

A term the record already holds fires nothing. After a bulk action, the single-record hook
still fires for every record, with automations held quiet. A listener that only needs one of
the two may ignore the other. Deleting a tag or list removes it from everyone without firing
these.

### Companies

These fire only while the companies module is on.

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/company_created` | A company was created | `Company $company` |
| `marker_crm/company_updated` | A company was saved | `Company $company` |
| `marker_crm/company_deleted` | A company was deleted | `Company $company` |
| `marker_crm/contact_joined_company` | A contact was linked to a company | `Contact $contact, Company $company` |
| `marker_crm/contact_left_company` | A contact was unlinked from a company | `Contact $contact, Company $company` |
| `marker_crm/contacts_joined_company` | A bulk action linked many contacts. Fires once per company | `int[] $contactIds, Company $company` |
| `marker_crm/contacts_left_company` | A bulk action unlinked many contacts | `int[] $contactIds, Company $company` |

### Notes

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/note_created` | A note, call, meeting or other activity was logged | `Note $note` |
| `marker_crm/note_updated` | One was edited | `Note $note` |
| `marker_crm/note_deleted` | One was deleted | `Note $note` |

### Tasks

From the Tasks add-on.

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/task_created` | A task was added | `Task $task` |
| `marker_crm/task_updated` | A task was edited or reopened, including when the edit marks it done | `Task $task` |
| `marker_crm/task_completed` | A task went from not done to done: ticked, set to Done, or added as Done. It fires again only after a reopen | `Task $task` |
| `marker_crm/task_deleted` | Someone deleted a task. A task whose record is deleted is unlinked, not deleted, and fires nothing | `Task $task` |

### Files

From the Files add-on. Renaming a file, changing its records and turning a share link off
fire nothing.

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/file_created` | A file was added: on records, on an activity, or on none. Its `links` are loaded | `File $file` |
| `marker_crm/file_deleted` | Someone deleted a file, alone or in bulk. Not when it goes with its record or activity | `File $file` |
| `marker_crm/file_shared` | A share link was turned on, or its expiry changed | `File $file` |

### Deals

From the Deals add-on. When a hook comes from a bulk change, or from a stage or pipeline
delete, the deal has `primaryLink.contact` loaded. A bulk change over many deals fires its
hooks from a queued job, not in the request.

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/deal_created` | A deal was created | `Deal $deal` |
| `marker_crm/deal_updated` | A deal's title, company, source, next step or custom fields changed. Value, close date and owner changes have their own hooks | `Deal $deal, string[] $fields` (`custom` stands for any custom field) |
| `marker_crm/deal_stage_changed` | A deal moved to another stage | `Deal $deal, int $fromStageId, int $toStageId` |
| `marker_crm/deal_pipeline_changed` | The move took it into another pipeline | `Deal $deal, int $fromPipelineId, int $toPipelineId` |
| `marker_crm/deal_owner_changed` | A deal's owner changed, by an edit, a move or a reassignment | `Deal $deal, ?int $previousOwnerId, bool $bulk` (`$bulk` is passed only by a bulk reassignment) |
| `marker_crm/deal_value_changed` | Its value or value period changed | `Deal $deal, $previousValue, string $previousPeriod` |
| `marker_crm/deal_close_date_changed` | Its expected close date changed | `Deal $deal, ?string $previousDate` |
| `marker_crm/deal_won` · `marker_crm/deal_lost` | A deal was closed as won or lost | `Deal $deal` |
| `marker_crm/deal_closed` | After either of the two above | `Deal $deal, string $status` (`won` or `lost`) |
| `marker_crm/deal_reopened` | A closed deal was reopened | `Deal $deal, string $fromStatus` |
| `marker_crm/deal_rotting` | The daily check found a deal has gone stale under its stage's rotting rule | `Deal $deal` |
| `marker_crm/deal_close_date_approaching` <span class="pro-tag">Pro</span> | An open deal's close date came within the "closing soon" window. Checked once a day, and at once when a deal is created or moved inside the window. Fires only while an automation listens | `Deal $deal` |
| `marker_crm/deal_close_date_passed` <span class="pro-tag">Pro</span> | An open deal's close date went by. Same timing as above | `Deal $deal` |
| `marker_crm/deals_deleted` | Deals were deleted | `int[] $ids` |
| `marker_crm/deal_contact_added` | A contact was linked to a deal | `Deal $deal, int $contactId` |
| `marker_crm/deal_contact_removed` | A contact was unlinked from a deal, including when the contact is deleted | `Deal $deal, int $contactId` |
| `marker_crm/deal_primary_contact_changed` | A deal's primary contact changed | `Deal $deal, int $contactId` |
| `marker_crm/deal_contact_role_changed` | A linked contact's role changed | `Deal $deal, int $contactId, ?int $previousRoleTermId` |
| `marker_crm/deal_term_deleted` | A lost reason or contact role was deleted. Deals that used it were repointed or cleared | `Term $term, int[] $dealIds` |
| `marker_crm/deal_view_deleted` | A saved deal view was deleted | `array $view` |
| `marker_crm/pipeline_created` | A pipeline was created, duplicated, or seeded on first use | `Pipeline $pipeline` |
| `marker_crm/pipeline_updated` | A pipeline was saved | `Pipeline $pipeline` |
| `marker_crm/pipeline_stages_saved` | A pipeline's stages were saved | `Pipeline $pipeline` |
| `marker_crm/pipeline_members_changed` | Who may see a pipeline changed, including when a member's user is deleted | `Pipeline $pipeline` |
| `marker_crm/pipeline_deleted` | A pipeline was deleted after its deals were moved | `Pipeline $pipeline, int $moveToPipelineId` |
| `marker_crm/stage_deleted` | A stage was deleted after its deals were moved | `PipelineStage $stage, int $moveToStageId` |

### Automations

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/fire_automation_trigger` | **You fire this one** to raise a trigger by name. See [Triggers](/developers/automations/triggers/) | `string $name, Contact\|int $contact, array $context` |
| `marker_crm/automation_created` | An automation was created or duplicated | `Automation $automation` |
| `marker_crm/automation_updated` | An automation's details were saved | `Automation $automation` |
| `marker_crm/automation_deleted` | An automation was deleted | `Automation $automation` |
| `marker_crm/automation_activated` | Its status moved to `active` | `Automation $automation` |
| `marker_crm/automation_paused` | Its status moved to `paused` | `Automation $automation` |
| `marker_crm/automation_drafted` | Its status moved to `draft` | `Automation $automation` |
| `marker_crm/automation_published` | A live automation's draft was published | `Automation $automation` |
| `marker_crm/automation_saved` | After any of the above, and after its steps are saved | `Automation $automation` |
| `marker_crm/automation_entered` | A contact entered. Once per run, after the insert, also when many enter at once | `Automation $automation, Contact $contact, AutomationSubscriber $run` |
| `marker_crm/automation_step_executed` | A step finished running for a contact | `AutomationStep $step, Contact $contact, AutomationSubscriber $run, StepResult $result` |
| `marker_crm/automation_finished` | A run ended: `completed`, `left`, `cancelled` or `failed` | `AutomationSubscriber $run, string $status` |

To raise a trigger you registered:

```php
do_action('marker_crm/fire_automation_trigger', 'acme_level_reached', $contact, ['level' => 'gold']);
```

Nothing happens when the trigger is not registered or not available, when the contact id does
not exist, or during an import running with automations off.

### Campaigns

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/campaign_created` | A campaign was created or duplicated | `Campaign $campaign` |
| `marker_crm/campaign_updated` | A campaign was saved | `Campaign $campaign` |
| `marker_crm/campaign_deleted` | A campaign was deleted | `Campaign $campaign` |
| `marker_crm/campaign_sending` | A campaign was sent or scheduled | `Campaign $campaign, int $written` (sends queued in that request) |
| `marker_crm/campaign_sent` | Every send of a campaign has gone | `Campaign $campaign` |
| `marker_crm/campaign_paused` | Sending was paused | `Campaign $campaign` |
| `marker_crm/campaign_resumed` | Sending was resumed | `Campaign $campaign` |
| `marker_crm/campaign_cancelled` | Sending was cancelled | `Campaign $campaign` |
| `marker_crm/campaign_unscheduled` | A scheduled campaign went back to draft | `Campaign $campaign` |
| `marker_crm/campaign_test_sent` | A test email was sent | `Campaign $campaign, string $address` |
| `marker_crm/campaign_stats_frozen` | A finished campaign's report numbers were stored | `Campaign $campaign` |
| `marker_crm/campaign_ab_decided` <span class="pro-tag">Pro</span> | An A/B test picked its winner | `Campaign $campaign, int $winner, int $released` (held sends released) |
| `marker_crm/campaign_recipients_tagged` <span class="pro-tag">Pro</span> | A group of recipients was tagged or added to a list from the report | `Campaign $campaign, string $group, string $action, int[] $termIds, int $touched` |
| `marker_crm/campaign_recipients_resent` <span class="pro-tag">Pro</span> | Sends to a group of recipients were queued again | `Campaign $campaign, string $group, int $written` |
| `marker_crm/recurring_campaign_started` <span class="pro-tag">Pro</span> | A campaign was set to repeat | `Campaign $campaign` |
| `marker_crm/recurring_campaign_paused` <span class="pro-tag">Pro</span> | A recurring campaign was paused | `Campaign $campaign` |
| `marker_crm/recurring_campaign_resumed` <span class="pro-tag">Pro</span> | A recurring campaign was turned on again | `Campaign $campaign` |
| `marker_crm/recurring_campaign_ran` <span class="pro-tag">Pro</span> | A run made its campaign, then sent it or kept it as a draft | `Campaign $parent, Campaign $child` |
| `marker_crm/recurring_campaign_skipped` <span class="pro-tag">Pro</span> | A run sent nothing: `nothing_new`, `no_audience`, `nothing_to_send` or `draft_waiting` | `Campaign $parent, string $reason` |

### Emails and sending

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/email_sent` | An email was handed to the mailer | `Send $send` |
| `marker_crm/email_failed` | An email failed for the last time and will not be retried | `Send $send` |
| `marker_crm/email_opened` | The first open, and again on the first open by a person. `$machine` is `true` for a mail privacy proxy or scanner; `$first` is `true` on the very first open | `Send $send, bool $machine, bool $first` |
| `marker_crm/email_clicked` | A tracked link was clicked. `$machine` is `true` for a security scanner | `Send $send, string $target, bool $machine` |
| `marker_crm/email_bounced` | A bounce was reported. `$type` is `hard` once the address is stopped | `Send $send, string $address, string $type` |
| `marker_crm/email_complained` | A spam complaint was reported | `Send $send, string $address` |
| `marker_crm/direct_email_queued` | A one-off email to a contact was queued. `$record` is `['object_type', 'object_id']` when it was sent from another record, such as a deal, and empty otherwise | `Send $send, Contact $contact, array $record` |
| `marker_crm/sms_sent` · `marker_crm/whatsapp_sent` <span class="pro-tag">Pro</span> | A text was accepted by the provider | `Send $send` |
| `marker_crm/sms_failed` · `marker_crm/whatsapp_failed` <span class="pro-tag">Pro</span> | A text failed for the last time | `Send $send` |
| `marker_crm/message_received` <span class="pro-tag">Pro</span> | A contact texted you on SMS or WhatsApp | `Contact $contact, Send $send, string $text` |
| `marker_crm/action_link_clicked` | An action link was clicked and its effects applied. `$contact` is `null` when the clicker is unknown | `ActionLink $link, ?Contact $contact` |
| `marker_crm/template_created` | An email template was created | `array $template` |
| `marker_crm/template_updated` | An email template was saved | `array $template` |
| `marker_crm/templates_deleted` | Templates were deleted | `int[] $ids` |

`{channel}_sent` and `{channel}_failed` are named for the send's channel, so each channel
fires its own pair.

### Integrations and import

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/integration_enabled` | An integration was switched on | `string $slug` |
| `marker_crm/integration_disabled` | An integration was switched off | `string $slug` |
| `marker_crm/integration_connected` | An integration was connected | `string $slug` |
| `marker_crm/integration_disconnected` | An integration was disconnected | `string $slug` |
| `marker_crm/integration_paused` | An integration was paused | `string $slug` |
| `marker_crm/integration_resumed` | A paused integration was resumed | `string $slug` |
| `marker_crm/integration_settings_saved` | An integration's settings were saved | `string $slug, array $settings` (after cleaning) |
| `marker_crm/integration_error` | An integration recorded a failure | `string $slug, string $message` |
| `marker_crm/import_finished` | An import completed | `array $import` |
| `marker_crm/expired_imports_deleted` | The daily maintenance removed import files older than `$hours`. Marker CRM Pro removes its export files on the same schedule | `int $hours` |

See [Integrations](/developers/extending/integrations/) for how an integration is registered.

### Store, form, membership and course events

Marker CRM Pro's integrations announce what happens in the plugin they connect to. Its
automation triggers listen to these hooks. Each fires only for a buyer, member or student
Marker CRM matched to a contact.

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/woocommerce_order_placed` <span class="pro-tag">Pro</span> | A WooCommerce order was paid. Once per order | `WC_Order $order, Contact $contact` |
| `marker_crm/woocommerce_order_status_changed` <span class="pro-tag">Pro</span> | A WooCommerce order changed status | `WC_Order $order, Contact $contact, string $from, string $to` |
| `marker_crm/woocommerce_order_refunded` <span class="pro-tag">Pro</span> | A WooCommerce order was refunded | `WC_Order $order, Contact $contact, ?WC_Order_Refund $refund` |
| `marker_crm/woocommerce_product_reviewed` <span class="pro-tag">Pro</span> | A product review was posted | `WP_Comment $comment, Contact $contact, int $rating` |
| `marker_crm/woocommerce_lifetime_value_changed` <span class="pro-tag">Pro</span> | An order changed a customer's lifetime value | `Contact $contact, float $before, float $after, WC_Order $order` |
| `marker_crm/woocommerce_subscription_status_changed` <span class="pro-tag">Pro</span> | A WooCommerce Subscriptions subscription changed status. `$to` comes before `$from` | `WC_Subscription $subscription, Contact $contact, string $to, string $from` |
| `marker_crm/woocommerce_subscription_renewal` <span class="pro-tag">Pro</span> | A renewal payment was taken or failed | `WC_Subscription $subscription, Contact $contact, ?WC_Order $order, bool $paid` |
| `marker_crm/edd_purchased` <span class="pro-tag">Pro</span> | An Easy Digital Downloads sale completed. `$created` is `true` when the purchase created the contact | `Contact $contact, string[] $productIds, string $orderId, bool $created, int $ordersSoFar` |
| `marker_crm/edd_refunded` <span class="pro-tag">Pro</span> | An EDD order was refunded | `Contact $contact, string[] $productIds, string $orderId, bool` (always `false`) |
| `marker_crm/edd_subscription_renewed` · `marker_crm/edd_subscription_expired` · `marker_crm/edd_license_expired` <span class="pro-tag">Pro</span> | An EDD subscription renewed or expired, or a license expired | `Contact $contact, string[] $productIds, string $reference, bool` (always `false`) |
| `marker_crm/fluentcart_order_paid` <span class="pro-tag">Pro</span> | A FluentCart order was paid | `Contact $contact, string[] $productIds, string $orderId, bool $created, int $ordersSoFar, $total` |
| `marker_crm/fluentcart_order_refunded` <span class="pro-tag">Pro</span> | A FluentCart order was refunded | `Contact $contact, string[] $productIds, string $orderId, bool $full` |
| `marker_crm/fluentcart_order_status_changed` <span class="pro-tag">Pro</span> | A FluentCart order changed status | `Contact $contact, $order, string $from, string $to` |
| `marker_crm/fluentcart_order_shipping_changed` <span class="pro-tag">Pro</span> | Its shipping status changed | `Contact $contact, $order, string $status` |
| `marker_crm/fluentcart_lifetime_value_changed` <span class="pro-tag">Pro</span> | A paid order raised a customer's lifetime value | `Contact $contact, float $before, float $after, $order` |
| `marker_crm/fluentcart_subscription_changed` <span class="pro-tag">Pro</span> | A subscription `started`, `renewed`, was `cancelled` or `expired` | `Contact $contact, string $event, string[] $productIds, $subscription` |
| `marker_crm/surecart_purchased` <span class="pro-tag">Pro</span> | A SureCart order was paid | `Contact $contact, string[] $productIds, string $orderId, bool $created` |
| `marker_crm/surecart_purchase_revoked` <span class="pro-tag">Pro</span> | A SureCart purchase was revoked | `Contact $contact, string[] $productIds, string $orderId` |
| `marker_crm/abandoned_cart_recovered` <span class="pro-tag">Pro</span> | An abandoned cart turned into an order | `Cart $cart` (`MarkerCRMPro\App\Features\AbandonedCarts\Cart`) |
| `marker_crm/{form}_form_submitted` <span class="pro-tag">Pro</span> | A form was submitted and recorded. `{form}` is `fluentforms`, `wpforms`, `contactform7`, `ninjaforms` or `kadence` | `Contact $contact, int[] $formIds, string $entryId, array $extra` (`title`, `values`) |
| `marker_crm/{plugin}_{event}` (memberships) <span class="pro-tag">Pro</span> | A membership changed. `{plugin}` is `memberpress`, `pmpro`, `rcp` or `suremembers`; `{event}` is `joined`, `renewed`, `cancelled`, `expired` or `payment_failed`. Not every plugin raises every event | `Contact $contact, int[] $levelIds, string $reference` |
| `marker_crm/{platform}_{event}` (courses) <span class="pro-tag">Pro</span> | A student's course progress changed. `{platform}` is `learndash`, `tutorlms`, `lifterlms`, `learnpress`, `masterstudy` or `fluentcommunity`; `{event}` is `enrolled`, `left`, `lesson_completed`, `completed`, `progressed`, `group_joined` or `group_left`. Most fire at the end of the request | `Contact $contact, int[] $courseIds, string $reference, array $extra` (`before` and `after` on `progressed`) |

### Queue

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/job_dispatched` | A job was put on the queue | `Job $job, int $id` |
| `marker_crm/job_completed` | A job finished | `Job $job, int $id` |
| `marker_crm/job_failed` | A job failed for the last time | `Job $job, int $id, Throwable $e` |
| `marker_crm/send_batch_started` | The queue claimed a batch of sends, or one send is being previewed | `Collection $batch` (of `Send`) |
| `marker_crm/send_batch_finished` | It finished that batch | `Collection $batch` |

### Admin

| Hook | Fires when | Parameters |
|---|---|---|
| `marker_crm/before_enqueue_admin_assets` | Before the admin app's scripts are enqueued, in wp-admin or on the frontend portal | — |
| `marker_crm/admin_assets_enqueued` | The CRM's app was enqueued, in wp-admin or on the frontend portal. Load an add-on's scripts here so they reach both. See [Admin screens](/developers/start/admin-screens/) | — |

## Filters

The Parameters column gives the value you filter first, with its default where it has one,
then any extra parameters.

### Contacts and fields

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/require_contact_email` | Whether a contact needs an email address. Return `false` to allow contacts with only a phone number | `bool` (`true`) |
| `marker_crm/contact_channels` | The subscription channels: key → `label`, `normalise` (callable returning a clean address, `''` when invalid), `statuses` | `array $channels` |
| `marker_crm/contact_statuses` | Status key → label | `array $statuses` |
| `marker_crm/contact_initial_statuses` | The statuses a person may give a contact by hand | `string[]` (`subscribed`, `pending`, `unsubscribed`, `transactional`) |
| `marker_crm/contact_types` | Contact type key → label (`lead`, `customer`) | `array $types` |
| `marker_crm/contact_list_args` | The contacts list's filters, read from the request. Add your own keys here | `array $args, array $input` (the request's parameters) |
| `marker_crm/contacts_query` | The contacts query. Narrow it by your keys; a value you cannot answer should narrow to nobody | `$query` (Eloquent builder on `Contact`), `array $args` |
| `marker_crm/contact_rows` | One page of the contacts list, as sent | `array $rows, Collection $contacts` |
| `marker_crm/custom_field_types` | Custom field types: key → `label`, `has_options`, `sanitize` (callable) | `array $types` |
| `marker_crm/custom_field_scopes` | The record types custom fields can belong to: key → `label`, `reserved` (callable), optional `module` | `array $scopes` |
| `marker_crm/segment_fields` | Rule fields for segments and conditions. See [Segment fields](/developers/extending/segment-fields/) | `array $fields` |
| `marker_crm/term_types` | Term types. See [Term types](/developers/extending/term-types/) | `string[]` (`['tag', 'list']`) |
| `marker_crm/stateful_term_types` | Types whose removed relations are kept as `unsubscribed` rather than deleted | `string[]` (`['list']`) |
| `marker_crm/term_preload_limit` | How many terms of a type the admin is sent before it searches the server instead | `int` (`300`) |
| `marker_crm/company_socials` | The social profile fields on a company: key → label | `array` |
| `marker_crm/shared_email_domains` | Domains, such as `gmail.com`, never used to link a contact to a company by its email | `string[]` |
| `marker_crm/currencies` | The currencies **Settings → General** offers: ISO code → `['name' => …, 'symbol' => …]`. Add or remove one by its code | `array $currencies` |

### Notes and records

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/note_types` | The kinds of activity a person or automation may log: key → label, or key → `['label' => …, 'fields' => [key => ['label' => …, 'options' => [value => label], 'default' => value]]]` for choices asked when logging it | `array $kinds` |
| `marker_crm/note_object_types` | The record types activities, files and emails can be on: key → `model`, `resource` (its capability name, such as `deals`), and optionally `module`, `find(int $id)`, `authorize(string $action, object $record)` in place of the capabilities, `emails`, `titles` (ids → names this user may see), `path` (`deals/%d`) and `visible` (a query of the ids this user may see, when that is not all of them) | `array $types` |
| `marker_crm/note_link_options` | What an entry logged on this record may also be about, each `['object_type', 'object_id', 'title']`. Return only what the current user may see | `array` (`[]`), `string $objectType, int $objectId` |
| `marker_crm/note_rows` | A page of a record's timeline entries, as sent. The Files add-on adds each one's `files` here in one query | `array $rows, string $objectType, int $objectId` |
| `marker_crm/record_delete_handlers` | Runs inside the transaction that deletes records. Delete what you keep about them, and return callables to run once the delete is committed | `callable[]` (`[]`), `string $objectType, int[] $ids` |
| `marker_crm/search_kinds` | The kinds of record the header search looks through. See [Search](/developers/extending/search/) | `array $kinds` |

### Deals

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/deal_sources` | Where a deal came from: key → label, in the order offered | `array $sources` |
| `marker_crm/deal_value_periods` | How often a value is paid: key → `['label' => …, 'per_year' => int]`. `per_year` is how many times a year it counts toward totals | `array $periods` |
| `marker_crm/deal_forecast_categories` | A stage's forecast categories: key → label, in the order the forecast adds them up | `array $categories` |
| `marker_crm/deal_privacy_fields` | Extra rows of a contact's personal-data export for each of their deals: `[deal id => [label => value]]`. The Files add-on adds the deals' file names | `array` (`[]`), `int[] $dealIds` |

### Automations

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/automation_triggers` | Register triggers. See [Triggers](/developers/automations/triggers/) | `array $triggers` |
| `marker_crm/automation_actions` | Register actions. See [Actions](/developers/automations/actions/) | `array $actions` |
| `marker_crm/automation_option_sources` | Register searchable pick lists. See [Settings fields](/developers/automations/fields/#option-sources) | `array $sources` |
| `marker_crm/automation_categories` | The step picker's categories, in order | `string[]` (`email`, `sms`, `timing`, `contact`, `automation`, `wordpress`, `apps`) |
| `marker_crm/automation_recipes` | An add-on's ready-made automations, made into a draft by `POST automations/recipes/{key}` (core ships none; the New automation screen shows the template library): key → `title`, `description`, `category`, `icon`, `trigger` (`['name', 'settings']`), `steps` (each `['type', 'label', 'settings']`) | `array $recipes` |
| `marker_crm/automation_should_run_step` | Whether a step runs now. Return `false` to hold it for 15 minutes | `bool` (`true`), `AutomationStep $step, Contact $contact, AutomationSubscriber $run` |
| `marker_crm/automation_powerful_capabilities` <span class="pro-tag">Pro</span> | Capabilities that keep a role from being handed out by an automation. A role holding any of them cannot be granted | `string[]` (`manage_options`, `edit_users` and other site-running capabilities) |

### Campaigns and audiences

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/campaign_before_send` | Whether a campaign may send. Return `false` to refuse; the person sees an error | `bool` (`true`), `Campaign $campaign` |
| `marker_crm/campaign_recipients` | The query that selects a campaign's recipients | `$query`, `Campaign $campaign` |
| `marker_crm/campaign_audience_batch_size` | How many recipients are queued per job | `int` (`1000`) |
| `marker_crm/campaign_stats` | Report totals per campaign id | `array $stats, int[] $ids` |
| `marker_crm/latest_posts_query_args` <span class="pro-tag">Pro</span> | The `get_posts()` arguments a Latest posts block reads | `array $args, array $attrs` (the block's settings) |
| `marker_crm/calendar_sources` <span class="pro-tag">Pro</span> | The kinds the Calendar shows. Add an instance of a class extending `MarkerCRMPro\App\Features\Calendar\Sources\Source`: its `key()`, `visible()`, the capability `mover()` needs, `items()` for a range and `move()` for one | `Source[]` |
| `marker_crm/audience_groups` | Groups an audience can name beside lists and tags: `key => ['type' => …, 'tree' => fn (int $id): ?array, 'names' => fn (int[] $ids): array<int, string>]`. An audience naming a group nobody registered reaches nobody and cannot be sent | `array` (`[]`) |

### Emails and sending

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/merge_tags` | Add `{{tokens}}`. See [Merge tags](/developers/extending/merge-tags/) | `array $tags` |
| `marker_crm/merge_tag_groups` | The groups merge tags are listed under in the pickers: key → label | `array $groups` |
| `marker_crm/merge_url_tags` | Add `##url_tokens##`: token → `callable(array $on): string` | `array $tags` |
| `marker_crm/merge_url_tag_labels` | What each URL token is called in the pickers: token → label. One without a label shows its token | `array $labels` |
| `marker_crm/send_merge_data` | What merge tags read for one send (`contact`, `address`, and what the sender adds) | `array $on, Send $send` |
| `marker_crm/send_sender` | `from_name`, `from_email`, `reply_to_name`, `reply_to` for one send | `array $sender, Send $send` |
| `marker_crm/send_fallback_subject` | The subject of a send that has no stored content | `string $subject, Send $send` |
| `marker_crm/send_fallback_body` | The body of a send that has no stored content | `string` (`''`), `Send $send` |
| `marker_crm/send_utm_tags` | UTM parameters added to links. Keys other than the `utm_*` ones Marker CRM knows are dropped | `array` (`[]`), `Send $send` |
| `marker_crm/email_before_send` | Whether one email goes. Return `false` to stop it; it is marked failed | `bool` (`true`), `Send $send, array $on` |
| `marker_crm/email_html` | The finished HTML of an email | `string $html, Send $send, array $on` |
| `marker_crm/email_footer_html` | The footer of a marketing email. The unsubscribe link and address are added if you leave them out | `string $footer, Send $send` |
| `marker_crm/email_headers` | Mail headers. `$kind` is the kind of email, such as `marketing` | `string[] $headers, Send $send, string $kind` |
| `marker_crm/email_block_html` | Draw a block of your own in an email. Return HTML for your block, and the value unchanged for any other | `null`, `array $block, array $attributes` |
| `marker_crm/optin_email_html` | The double opt-in email | `string $html, Contact $contact, ContactSubscription $subscription` |
| `marker_crm/mailers` | The SMTP plugins the email settings recognise: key → `label`, `page`, and `class` or `const` to detect it | `array $mailers` |
| `marker_crm/public_routes` | Front-end routes at `?marker_crm={name}`: name → `callable(Request): ?string`, returning a URL to redirect to | `array $routes` |
| `marker_crm/public_route_rate` | How many calls a minute a public route takes from one caller: per valid send token for opens, clicks, unsubscribe and preferences, per IP address for everything else (action links, opt-in confirmation, file links, a bad or missing token). Over it, the route answers `429` | `int` (`300`), `string $route` |

### Messaging

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/messaging_providers` <span class="pro-tag">Pro</span> | SMS and WhatsApp providers, keyed `{channel}.{slug}` → provider class | `array $providers` |
| `marker_crm/messaging_keywords` <span class="pro-tag">Pro</span> | The words that unsubscribe (`stop`) and resubscribe (`start`) a channel | `array` (`['stop' => […], 'start' => […]]`) |
| `marker_crm/messaging_keyword_reply` <span class="pro-tag">Pro</span> | The WhatsApp reply confirming a stop or start. Return `''` to send none | `string $text, string $intent, Contact $contact, string $channel` |
| `marker_crm/messaging_public_site` <span class="pro-tag">Pro</span> | Whether the internet can reach this site, so providers are given its delivery-receipt address. `localhost`, `.test`, `.local` and private IPs default to `false` | `bool`, `string $host` |

### Import and export

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/import_sources` | The sources the importer lists. See [Integrations](/developers/extending/integrations/) | `array $sources` |
| `marker_crm/import_fields` | The contact fields an import can map a column to | `array $fields` |
| `marker_crm/company_import_fields` | The same, for companies | `array $fields` |
| `marker_crm/deal_import_fields` | The same, for deals | `array $fields` |
| `marker_crm/export_columns` <span class="pro-tag">Pro</span> | The columns a contact export can include | `array $columns` |
| `marker_crm/company_export_columns` <span class="pro-tag">Pro</span> | The same, for companies | `array $columns` |
| `marker_crm/deal_export_columns` <span class="pro-tag">Pro</span> | The same, for deals | `array $columns` |
| `marker_crm/export_scopes` <span class="pro-tag">Pro</span> | Ways to choose who an export takes, beside `all` and `selection` | `string[]` (`[]`), `string $type` |
| `marker_crm/export_audience` <span class="pro-tag">Pro</span> | The export's audience after cleaning (`scope`, `ids`, `limit`, `offset`). Validate and keep your scope's own keys here | `array $audience, array $asked, string $type` |
| `marker_crm/export_list_args` <span class="pro-tag">Pro</span> | Return the contact list arguments for your scope. Left `null`, the export fails rather than taking everyone | `null`, `array $audience` |

### Integrations and commerce

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/integrations` | Register an integration. See [Integrations](/developers/extending/integrations/) | `array` (`[]`) |
| `marker_crm/integration_settings_fields` | The settings sections integrations add to other settings groups: group → list of `['owner', 'name', 'fields']` | `array $sections` |
| `marker_crm/webhook_types` | What an incoming webhook can do: type → `label`, `handler` (`callable(array $webhook, array $payload)`) | `array $types` |
| `marker_crm/commerce_stores` <span class="pro-tag">Pro</span> | Store slug → a class extending `MarkerCRMPro\App\Integrations\Commerce\Store`. The store report, store tags, dashboard panels and AI summaries read every store listed here | `array` (`[]`) |
| `marker_crm/commerce_report` <span class="pro-tag">Pro</span> | Add figures to a store's report. Abandoned carts adds `carts` for the store's own carts | `array $report`, then `string $fromUtc, string $toUtc, string $provider` for the monthly figures |
| `marker_crm/coupon_facts` <span class="pro-tag">Pro</span> | For a code a store's coupon step made: `['code', 'discount' (as shown, `15%`), 'expires' (timestamp or `null`)]`, behind `{{coupon.amount}}` and `{{coupon.expires}}`. Answer only for your own codes | `null`, `string $code` |

### AI

From the AI add-on.

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/ai_prompt` | Any instruction the AI add-on sends. `$name` is `improve_system`, `improve`, `draft_system`, `draft`, `subjects_system`, `subjects`, `summary_system` or `summary`; `$variant` is the action or record type | `string $prompt, string $name, string $variant` |
| `marker_crm/ai_text` | Return a string to answer an AI request yourself, without WordPress's AI client | `null`, `string $prompt, array $options` (`system`, `max_tokens`, `json`, `connection`) |
| `marker_crm/ai_requests_per_minute` | AI requests one person may make a minute | `int` (`20`) |
| `marker_crm/mcp_abilities` | The tools the MCP server and the Abilities API offer. See [MCP](/developers/extending/mcp/) | `array $tools` |
| `marker_crm/ai_summary_context` | What an AI summary is written from. Marker CRM Pro adds `purchases` to a contact's | `array $facts, string $type, Contact\|Company\|Deal $record` |

### Queue and maintenance

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/queue_runner_count` | How many queue runners may work at once | `int` (`1`) |
| `marker_crm/queue_names` | The queues, in the order they are drained. A queue not listed never runs | `string[]` (`default`, `imports`, `emails`, `automations`) |
| `marker_crm/queue_time_limit` | Seconds a runner may spend | `int` (`20`), `string $queue` |
| `marker_crm/queue_rate_limit` | Jobs per hour on a queue; `0` is no limit | `int` (`0`), `string $queue` |
| `marker_crm/queue_retain_completed` | Days finished jobs are kept | `int` (the **Privacy** setting, `7` by default) |
| `marker_crm/queue_retain_failed` | Days failed jobs are kept | `int` (`30`) |
| `marker_crm/import_retain_hours` | Hours an import's files are kept | `int` (the **Privacy** setting, `24` by default) |

### Settings and admin

| Hook | Filters | Parameters |
|---|---|---|
| `marker_crm/modules` | The modules on **Add-ons**: slug → definition | `array $modules` |
| `marker_crm/capabilities` | The capability catalogue (`prefix`, `actions`, `resources`) shown on the **Permissions** screen | `array $config` |
| `marker_crm/settings_schema` | The settings groups and their fields | `array $schema` |
| `marker_crm/admin_submenus` | The admin submenu: slug → `label`, `cap` | `array $menus` |
| `marker_crm/admin_localized_boot_data` | The boot data handed to the admin app as `window.markerCRM` | `array $data` |
| `marker_crm/dashboard_panels` | Panels beside the dashboard. See [Dashboard](/developers/extending/dashboard/) | `array` (`[]`) |
| `marker_crm/dashboard_alerts` | The dashboard's alerts, each `['key', 'level', …]` | `array $items` |

### REST responses

Each resource passes its response array through a filter before it is sent. Add fields; do
not remove documented ones. The first parameter is always `array $data`.

| Hook | Extra parameter |
|---|---|
| `marker_crm/contact_response` | `Contact $contact` |
| `marker_crm/company_response` | `Company $company` |
| `marker_crm/term_response` | `Term $term` |
| `marker_crm/custom_field_response` | `array $field` |
| `marker_crm/note_response` | `Note $note` |
| `marker_crm/file_response` | `File $file` |
| `marker_crm/automation_response` | `Automation $automation` |
| `marker_crm/campaign_response` | `Campaign $campaign` |
| `marker_crm/campaign_summary_response` | `Campaign $campaign` |
| `marker_crm/send_response` | `Send $send` |
| `marker_crm/send_log_response` | `Send $send` |
| `marker_crm/action_link_response` | `ActionLink $link` |
| `marker_crm/webhook_response` | `array $webhook` |
| `marker_crm/import_response` | `array $import` |
| `marker_crm/deal_response` | `Deal $deal` |
| `marker_crm/deal_contact_response` | `DealContact $link` |
| `marker_crm/pipeline_response` | `Pipeline $pipeline` |
| `marker_crm/stage_response` | `PipelineStage $stage` |
| `marker_crm/segment_response` <span class="pro-tag">Pro</span> | `array $segment` |
| `marker_crm/export_response` <span class="pro-tag">Pro</span> | `array $export` |

## Internal hooks

These connect Marker CRM to its own add-ons and to Marker CRM Pro. Their shapes change without
notice. Do not build on them.

- `marker_crm/migrate`: used by Marker CRM, not a stable extension point.
- `marker_crm/migrations`: used by Marker CRM's add-ons and Marker CRM Pro, not a stable extension point.
- `marker_crm/precise_money_math_available`: used by Marker CRM, not a stable extension point.
- `marker_crm/record_type_addons`: used by Marker CRM's add-ons, not a stable extension point.
- `marker_crm/amounts_recorded`: used by Marker CRM's add-ons, not a stable extension point.
- `marker_crm/direct_email_blocked`: used by Marker CRM's add-ons, not a stable extension point.
- `marker_crm/import_types`: used by Marker CRM's add-ons, not a stable extension point.
- `marker_crm/admin_strings`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/automation_kinds_unlocked`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/automation_manual_enrollment_enabled`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/automation_split_branch`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/automation_rule_matches`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_ab_testing_available`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_ab_settings`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_ab_test_batch`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_ab_report`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_repeat_schedule`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_next_run_at`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_message_settings`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/campaign_reach`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/sending_channels`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/failure_reasons`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/template_content`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/template_resources`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/templates_refused`: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/segment_presets` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/export_types` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/form_plugins` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/lms_platforms` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/membership_plans` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_stores` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_fields` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_source` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_order_url` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_currency` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
- `marker_crm/abandoned_cart_restore_{provider}` <span class="pro-tag">Pro</span>: used by Marker CRM Pro, not a stable extension point.
