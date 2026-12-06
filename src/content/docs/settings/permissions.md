---
title: Users and permissions
description: Give WordPress users access to the CRM, and choose what each of them can see and change.
sidebar:
  order: 7
---

Marker CRM does not use WordPress roles to decide who can do what. You give each WordPress user
access here and tick the permissions they need. Open it from **Settings → Users and permissions**.

![The Users and permissions list searched for northwindcoffee: Elena Ortiz, Marcus Bell and Priya Raman with their WordPress role, email and a summary of their permissions, and Add user pointed out](/images/settings/permissions.png)

Search by name or email to find someone. The **Permissions** column shows the first group and how many more.

## Give someone access

1. Click **Add user**.
2. Under **User**, type at least three letters of their email address and pick them.
3. Tick their permissions. **Check all** ticks everything. The box beside a group ticks the whole
   group.
4. Click **Add**.

![The Edit permissions drawer for priya@northwindcoffee.co: Check all, then each group with its boxes, such as Dashboard Manage, Contacts View and Export, and Tags, lists & segments View and Edit](/images/settings/permissions-edit.png)

They need a WordPress account first. Create one under **Users → Add New** in WordPress. The
**Subscriber** role is enough. Once they have a permission, **Marker CRM** appears in their admin
menu with only the screens they may use.

## The permissions

| Group | Permissions |
|---|---|
| **Dashboard** | **Manage** |
| **Contacts** | **View**, **Edit**, **Delete**, **Import**, **Export** |
| **Companies** | **View**, **Edit**, **Delete**, **Import**, **Export**. Listed while the Companies [add-on](/add-ons/) is on. |
| **Tags, lists & segments** | **View**, **Edit**, **Delete** |
| **Custom fields** | **View**, **Edit**, **Delete** |
| **Campaigns & templates** | **View**, **Edit**, **Delete**, **Send** |
| **Automations** | **View**, **Edit**, **Delete** |
| **Logs** | **View**, **Delete** |
| **Reports** | **View** |
| **Deals** | **View**, **Edit**, **Delete**, **Import**, **Export**. Listed while the Deals add-on is on. |
| **Pipelines & deal settings** | **Manage**. Listed while the Deals add-on is on. |
| **Tasks** | **View**, **Edit**, **Delete**, **Manage**. Listed while the Tasks add-on is on. See [Tasks](/sales/tasks/#who-can-do-what). |
| **Settings** | **Manage**: every screen under **Settings**, and **Add-ons**. |

Some permissions include others, marked **Implied** with a lock:

- **Edit** includes **View**.
- **Delete**, **Import** and **Send** include **Edit**, and so **View**.
- **Export** includes **View**.

:::caution[Give Export and Settings with care]
**Export** lets someone download your contact data. **Settings** lets them change how email is
sent and give permissions to other people.
:::

## When one permission is not enough

Seeing a record through another screen needs the permission for that record too. Without it, the part that would
show it is left out or ignored:

- **Contacts → View** to see who got a campaign (its **Recipients** tab), a real contact in a campaign's preview,
  shoppers on **Abandoned carts**, people in a segment's preview, and the people named in a company or deal's AI
  summary.
- **Companies → View** to link contacts to companies or filter contacts by company.
- **Deals → View** and **Automations → View** to filter contacts by deals or automations. Filtering by
  **WordPress role** needs WordPress's own right to list users.
- **Campaigns & templates → View** and **Automations → View** for their cards on the dashboard.

Automations follow the same idea: adding a step needs the permission for doing that thing by hand, such as
**Contacts → Edit** for a tag step. See [Who can add a step](/automations/steps/#who-can-add-a-step). Sending an
email again from the [Email log](/emails/log/#who-can-do-what) depends on where it came from.

## Change or remove access

Each row's menu has:

- **Edit permissions**: change what they can do, then click **Save**.
- **Remove access**: they keep their WordPress account but lose the CRM.

## Examples

| Role | Permissions to tick |
|---|---|
| Marketer | **Contacts → Edit** and **Export**, **Tags, lists & segments → Edit**, **Campaigns & templates → Send**, **Automations → Edit**, **Reports → View** |
| Support agent | **Contacts → Edit**, **Logs → View** |
| Read-only reviewer | **Dashboard → Manage**, **Contacts → View**, **Reports → View** |

## Good to know

- WordPress administrators always have every permission. They are not listed and cannot be limited.
- You cannot change your own permissions, so your row has no menu.
- Someone with **Settings → Manage** who is not an administrator can only give permissions they
  hold themselves.
