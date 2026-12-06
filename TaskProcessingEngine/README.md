# Task Processing Engine

## 1. Project Overview

The Task Processing Engine is an Employee Task Management System developed for TaskFlow Solutions. It processes employee tasks using reusable callback-based functions and demonstrates modern JavaScript concepts such as arrow functions, callbacks, closures, custom iterators, generators, and function composition.

The original implementation was debugged and enhanced to make task processing more reliable, reusable, and maintainable.

## 2. Features Implemented

- Reusable callback-based task processor using `processTasks(tasks, callback)`
- Arrow functions for traditional function conversions
- Task display using callback functions
- Priority callback to display task priorities
- Employee callback to display employee names
- Status callback to display task statuses
- Custom task iterator using `next()`
- Closure-based task counter
- Task summary generation
- Generator function to return tasks one at a time
- Generic task report function using callbacks
- Input validation for the task array and callback function

## 3. Bugs Fixed

### Bug 1: Incorrect Array Iteration

The original implementation used `for...in` to iterate through the tasks array. This is not appropriate for processing array elements because it iterates over enumerable property names/indexes.

**Fix:** Replaced `for...in` with `forEach()`.

### Bug 2: No Task Array Validation

The original function assumed that the `tasks` parameter was always a valid array.

**Fix:** Added `Array.isArray(tasks)` validation.

### Bug 3: No Callback Validation

The original function assumed that the callback parameter was always a function.

**Fix:** Added `typeof callback === "function"` validation.

## 4. How To Execute

### Prerequisites

- Node.js installed on the system
- Visual Studio Code or any JavaScript editor

### Steps

1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Navigate to the project folder.
4. Run the following command:

```bash
node task-processing-engine.js
```

5. The program displays callback execution, iterator output, closure counter, generator output, task summary, and bonus reports in the terminal.

## 5. Sample Output

### Callback Execution

```text
===== CALLBACK EXECUTION =====
Create Login Module - Pending
Design Dashboard - Completed
API Integration - Pending
```

### Custom Iterator

```text
===== CUSTOM ITERATOR =====
101 - Create Login Module
102 - Design Dashboard
103 - API Integration
```

### Closure Counter

```text
===== CLOSURE COUNTER =====
Processed Tasks: 1
Processed Tasks: 2
Processed Tasks: 3
```

### Generator Output

```text
===== GENERATOR OUTPUT =====
101 - Create Login Module
102 - Design Dashboard
103 - API Integration
```

### Task Summary

```text
===== TASK SUMMARY =====
{
  totalTasks: 3,
  completedTasks: 1,
  pendingTasks: 2,
  highPriorityTasks: 2
}
```

## Project Files

- `task-processing-engine.js` – Main JavaScript implementation
- `BUG_ANALYSIS_REPORT.xlsx` – Bug analysis and testing summary
- `Output Screenshots/` – Required output screenshots
