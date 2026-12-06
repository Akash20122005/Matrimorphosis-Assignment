# Student Feedback System — Test Results

## Test Environment
- Framework: Angular 21
- Language: TypeScript
- Forms: Angular Reactive Forms
- Application: Student Feedback System

## Functional Tests

| Test Case | Expected Result |
|---|---|
| Load feedback list | Feedback entries display |
| Display ratings | Ratings from 1 to 5 display correctly |
| Filter by rating | Only matching minimum ratings display |
| Filter by course | Only entries for the selected course display |
| Combine filters | Both rating and course criteria apply |
| Reset filters | All feedback entries display |
| Submit empty form | Required-field validation appears |
| Submit invalid rating | Rating outside 1–5 is rejected |
| Submit valid feedback | New feedback appears in the list |
| Calculate course average | Average is calculated from course entries |
| Calculate overall average | Average is calculated from all entries |
| Navigate between pages | List and submission pages open correctly |

## Test Status
The application was manually checked in the browser.

Record each test as PASS or FAIL after verifying it. Do not mark unverified test cases as passed.
