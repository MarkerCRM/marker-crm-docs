---
title: Tasks
description: Plan what to do next for a contact, company or deal, see everything due in one list, and get a short email each morning.
sidebar:
  order: 2
---

A task is something that still has to happen, such as *call Ada back on Thursday*. Tasks is a free add-on. Turn it
on under **Add-ons** (see [Add-ons](/add-ons/)).

![The Tasks page listing Northwind's tasks, with the New task button pointed out](/images/sales/tasks-list.png)

## Add a task

1. Open a contact, company or deal and go to its **Activity** tab.
2. Click **Add activity** and choose **Task**.
3. Type the **Task name…**.
4. Change any of the fields below, then click **Create task**.

You can also click **New task** on the **Tasks** page.

![The New task form, with the title filled in, Associate with, the task fields and Description](/images/sales/tasks-new.png)

| Field | What it does | If you leave it |
|---|---|---|
| **Associate with** | The **Contact**, **Company** and **Deal** it is about, one of each at most. | The record you added it on |
| **Status** | **Open**, **In progress** or **Done**. | **Open** |
| **Assignee** | Who should do it. Clear it to leave it **Unassigned**. | You |
| **Due date** | A date, and a time with **Add a time**. A date alone is due by the end of that day. | Tomorrow |
| **Priority** | **Low**, **Medium** or **High**. | **Low** |
| **Type** | **To-do**, **Call**, **Meeting** or **Email**. | **To-do** |
| **Description** | Anything else. | Empty |

A record shows its open tasks above its activity, soonest first. **Show all** lists the rest.

![Noah Smith's Activity tab, with two open tasks above the timeline](/images/sales/tasks-record.png)

## Mark a task done

Click the circle in front of the task, or set its **Status** to **Done**. It shows as **Task completed** in the
activity of each record it is about. To reopen it, click its tick on the **Tasks** page.

When you tick off a **Call** or **Meeting** task on a record, you are asked **Log the call?** or **Log the
meeting?**. **Log it** opens **Add activity** so you can note how it went. **Skip** logs nothing.

## Find tasks on the Tasks page

Open **Tasks** in the Marker CRM menu. Narrow the list with:

- **Status**: **All**, **Open**, **Overdue**, **Due today**, **Upcoming** or **Done**.
- **Priority** and **Type**.
- **Assigned to**: **Anyone** or **Mine**. Only people with the **Manage** permission for tasks see this filter.
  Everyone else sees tasks assigned to them or added by them.
- **Search tasks…** to find a task by name.

Click a name to edit the task. Tick tasks to **Mark done** or **Delete selected** at once. **Related to** links to
each record the task is about.

### See tasks as a board

Click the board icon beside the filters to see your tasks in three columns: **Open**, **In progress** and **Done**.
Drag a card to another column to change its status. Dropping it on **Done** ticks it off, and dragging it out of
**Done** reopens it. In **Open** and **In progress** the soonest due comes first; in **Done**, the most recently
done. You can't reorder cards within a column.

**Priority**, **Type**, **Assigned to** and the search work on the board too. Each column shows how many tasks it
holds, and **Show more** loads the next ones. A card you aren't allowed to change stays where it is. Click a card's
name to edit it. The list icon takes you back to the list. A reload or **Back** keeps the board; opening
**Tasks** from the menu starts on the list.

## Get your tasks by email each morning

After 08:00 site time, everyone with tasks overdue or due today gets one email, **Your tasks for today**, with up to
20 tasks. Nobody with nothing due gets an email.

To turn it off for yourself:

1. Open the menu under your name at the bottom of the sidebar.
2. Choose **Notifications**.
3. Under **Tasks**, turn off **Morning task list**. It saves at once.

## Use tasks in automations

- **Create a task** adds a task on the contact, with the type, priority, due days and assignee you choose. Merge
  tags work in the title.
- **Complete tasks** marks the contact's open tasks done.
- **Task is created** and **Task is completed** start an automation, or act as a goal or a wait.

See [Steps](/automations/steps/) and [Triggers](/automations/triggers/).

## Who can do what

Under **Settings → Users and permissions**, **Tasks** has four permissions:

| Permission | What it allows |
|---|---|
| **View** | See your own tasks and the tasks on records you can see. |
| **Edit** | Add tasks, and change those assigned to you or added by you. |
| **Delete** | Delete those same tasks. |
| **Manage** | See and change everyone's tasks. It still needs **Delete** to delete. |

## Good to know

- Deleting a contact, company or deal never deletes its tasks. The record comes off them, and they stay on the
  **Tasks** page.
- Deleting a WordPress user leaves their tasks unassigned.
- Today and overdue use your site's time zone (**Settings → General** in WordPress).
- The morning email needs [background work](/getting-started/installation/#run-the-background-jobs-every-minute) running.
- Turning the add-on off hides its screens. The tasks stay and come back when you turn it on.
