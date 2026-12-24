---
title: LMS and membership
description: Bring students and members into the CRM, and start automations when they enrol, make progress, join, renew or lapse.
sidebar:
  order: 7
  badge: {text: Pro, variant: note}
---

:::note[Marker CRM Pro]
LMS and membership integrations come with Marker CRM Pro. Without Pro, their rows show **In Pro**.
:::

These integrations bring the students of your courses and the members of your site into the CRM. Each starts on
its own while its plugin is active. A contact needs a WordPress account to study or hold a membership.

## Set it up

1. Open **Settings → Integrations** and choose **LMS** or **Membership** in the category menu. Click **Manage** on
   the plugin. Its row shows **Not active** or **Not installed** until the plugin is on.

   ![Settings → Integrations filtered to LMS: Tutor LMS, LearnPress, LearnDash, LifterLMS, MasterStudy LMS and FluentCommunity](/images/integrations/integrations-lms.png)

2. Under **Students** (or **Members**), choose **Default lists** and **Default tags**.
3. Choose **Status for new contacts**. It starts at **Transactional**: account and course (or membership) emails
   only.
4. Click **Save changes** in the bar at the bottom of the screen.
5. If the page says students or members are not imported yet, click **Import now** to bring them in, in the
   background.

![Settings → Integrations filtered to Membership: MemberPress, Paid Memberships Pro, Restrict Content Pro and SureMembers, each Not installed](/images/integrations/integrations-membership.png)

:::caution[Enrolling or joining is not consent]
Keep new contacts **Transactional** unless they agreed to marketing. Course and membership reminders still reach
transactional contacts.
:::

## Courses

A contact's **Courses** tab shows each course, when they enrolled, their progress, their last activity and when
they completed it.

- **Triggers:** **Enrols in a course**, **Reaches part of a course** (**Progress reaches** a share you choose),
  **Completes a lesson**, **Completes a course**, **Has stopped making progress** (after **Days without progress**)
  and **Leaves a course**.
- **Steps:** **Enrol in a course**, as an admin would without a payment, and **Remove from a course**.
- **Segment rules:** **Is a student**, **Enrolled in**, **Completed** and **Last course activity**.
- **Merge tags:** `{{course.title}}`, `{{course.progress}}`, `{{course.enrolled_at}}`, `{{course.completed_at}}`,
  and the links `##course_url##`, `##course_resume_url##` and `##course_certificate_url##`.

## Memberships

A contact's **Memberships** tab shows each level, the date they became a member and when it ends.

- **Triggers:** **Joins a membership level**, **Membership renewal paid**, **Membership payment failed**,
  **Membership cancelled**, **Membership expired** and **Membership expiring soon** (**Days before it ends**).
- **Steps:** **Give a membership level** and **Remove a membership level**. **Create a discount code** gives each
  contact a code of their own, where the plugin keeps discount codes.
- **Segment rules:** **Is a member**, **Membership level**, **Member since**, **Membership ends** and **Lapsed
  member**.
- **Merge tags:** `{{membership.level}}`, `{{membership.since}}` and `{{membership.expires}}`.

## LearnDash

Courses, plus LearnDash groups: **Joins a group** and **Leaves a group** triggers, **Add to a group** and **Remove
from a group** steps, and `{{group.title}}`. A course given through a group is removed by removing the group.

## LearnPress

Courses. **Leaves a course** runs when a student is removed from a course. Access running out is not heard, as
LearnPress says nothing then.

## LifterLMS

Courses and LifterLMS memberships. Students and members are imported together, and memberships work as levels.

## MasterStudy LMS

Courses. **Leaves a course** runs only when a student is removed. **Remove from a course** makes MasterStudy delete
the student's lessons, quizzes and assignments in that course.

## Tutor LMS

Courses, with every course trigger, step and rule above.

## MemberPress

Memberships, with payment triggers and **Create a discount code**.

## Paid Memberships Pro

Membership levels, with payment triggers and **Create a discount code**.

## Restrict Content Pro

Membership levels, with payment triggers and **Create a discount code**. It also works with Kadence Memberships
and the free Restrict Content.

## SureMembers

Access groups, given and taken away. SureMembers takes no payments, so it has no renewal or payment triggers and
no discount codes.

## FluentCommunity

Courses and spaces: **Joins a space** and **Leaves a space** triggers, **Add to a space** and **Remove from a
space** steps, and `{{group.title}}` for the space's name.

## Good to know

- An enrol or give-a-level step is skipped when the contact has no WordPress account.
- A step that the other plugin refuses is skipped, and the automation log says so.
- **Pause syncing** on the **Manage** page stops new events. What was synced stays.
