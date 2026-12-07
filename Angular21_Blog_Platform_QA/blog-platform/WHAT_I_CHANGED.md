# What I Changed --- Blog Platform

## Overview

This document summarizes the bug fixes and functionality added to the
Angular 21 BlogSpace application during QA testing and debugging.

## Changes Made

### 1. Post Loading and Rendering

-   Improved the post-detail loading flow and handling of invalid or
    missing post IDs.
-   Added explicit change detection where needed so loaded data renders
    reliably.
-   Added loading and error states for post details and comments.

### 2. Comment Functionality

-   Added reactive-form validation for the comment author's name, email
    address, and content.
-   Required the name and email fields and applied email-format
    validation.
-   Required comment content to contain at least 10 characters.
-   Added user-facing success and error messages for comment submission.
-   Updated the comments list and count after successful submission.
-   Reset the comment form after a successful submission.

### 3. Author Permissions

-   Used the signed-in user's ID and the post author's ID to determine
    whether author-only actions should be available.
-   Added a demo action to sign in as the post author for local testing.
-   Kept Edit/Delete controls conditional on the author check in the UI.

### 4. Edit Post

-   Added a reactive edit form for the post title and content.
-   Added validation requiring a title of at least 3 characters and
    content of at least 10 characters.
-   Added Save Changes and Cancel actions.
-   Added saving-state handling and success/error feedback.
-   Added `updatePost()` to the blog service to validate and update the
    selected post in memory.

### 5. Delete and Navigation

-   Retained the author check before attempting deletion.
-   Used Angular Router navigation to return to the home page after
    successful deletion.

### 6. Styling

-   Added styles for the edit form, action buttons, validation messages,
    and success/error states.
-   Kept the detail page responsive for smaller screens.

## Files Updated

-   `src/app/services/blog.service.ts`
-   `src/app/components/post-detail/post-detail.component.ts`
-   `src/app/components/post-detail/post-detail.component.html`
-   `src/app/components/post-detail/post-detail.component.css`

The post-list component was also debugged during development; remove any
temporary diagnostic markup or debug-only CSS that remains.

## Known Limitations

-   Blog data is stored in memory, not in a persistent backend. Changes
    can reset on page refresh.
-   Demo login is intended for local demonstration and is not secure
    production authentication.
-   UI permission checks are not a substitute for server-side
    authorization in production.

## Final Cleanup Before Submission

1.  Remove temporary debug output from HTML and CSS.
2.  Run the app and check the browser and terminal for errors.
3.  Recheck author and non-author behavior.
4.  Test edit/save/cancel, validation, comment submission, and deletion.
5.  Include `TEST_REPORT.md`, `WHAT_I_CHANGED.md`, source code, and
    required project files in the ZIP.
