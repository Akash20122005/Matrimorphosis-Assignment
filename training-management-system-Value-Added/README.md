# Training Management System

## Project Overview

This project is a TypeScript-based Training Management System developed as a debugging and feature enhancement assignment.

The system demonstrates Stack and Queue data structures, Binary Search, and Tree data structures using Preorder Traversal.

## Bugs Identified

### Bug-01 - RecentlyViewedCourses.pop()

The pop() method was declared to return string, but Array.pop() can return undefined when the stack is empty.

### Bug-02 - DoubtQueue.dequeue()

The dequeue() method was declared to return string, but Array.shift() can return undefined when the queue is empty.

### Bug-03 - traineeId

The traineeId variable was declared as a string, which caused string concatenation instead of numeric addition.

## Fixes Applied

- Changed the Stack pop() return type to string | undefined.
- Changed the Queue dequeue() return type to string | undefined.
- Added safe checks before using returned Stack and Queue values.
- Changed traineeId from string to number.

## Features Implemented

- Recently Viewed Courses using Stack (LIFO)
- Doubt Resolution Queue using Queue (FIFO)
- Binary Search for trainee lookup
- Learning Path Tree
- Preorder Tree Traversal
- Learning Path Report
- Type-safe TypeScript implementation

## How To Execute

1. Install TypeScript:

   npm install --save-dev typescript

2. Check the TypeScript version:

   npx tsc --version

3. Compile the TypeScript file:

   npx tsc training-management-system.ts --target ES2020 --module commonjs --outDir dist

4. Run the generated JavaScript file:

   node dist/training-management-system.js

## Sample Output

Current Course: JAVASCRIPT

Current Doubt: Angular Routing

Trainee ID + 10: 112

Search 103: { traineeId: 103, name: 'Arun' }

Search 999: null

Programming
Frontend
HTML
CSS
JavaScript
TypeScript
Angular
Backend
Node.js
Express.js

Frontend Courses

HTML
CSS
JavaScript
TypeScript
Angular

Backend Courses

Node.js
Express.js