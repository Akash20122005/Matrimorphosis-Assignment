# TypeScript Assignment -- Employee Management System

## 1. Project Overview

StaffSphere maintains employee information using a TypeScript-based
application.

This assignment focuses on debugging an Employee Management System by
identifying and fixing compilation errors, runtime issues, type-related
problems, and null-safety issues without adding new business features.

The corrected application demonstrates:

-   Interfaces
-   Optional Properties
-   Classes
-   Access Modifiers
-   Enums
-   Method Signatures
-   Type Safety
-   Null Safety

## 2. Issues Identified

The original code contained the following issues:

1.  `getEmployeeById()` accepted a `string` ID even though employee IDs
    are numbers.
2.  `getEmployeeById()` could return `undefined`, but its return type
    was only `Employee`.
3.  Priya's employee ID was written as the string `"102"` instead of the
    number `102`.
4.  `salary` is optional, so bonus calculation needed to safely handle
    an undefined salary.
5.  `toUppercase()` is not the correct string method; the correct method
    is `toUpperCase()`.
6.  The result of `getEmployeeById()` was used without checking whether
    an employee was found.

## 3. Fixes Applied

-   Changed the `getEmployeeById()` parameter from `string` to `number`.
-   Changed the return type to `Employee | undefined`.
-   Changed Priya's ID from `"102"` to `102`.
-   Used `(employee.salary ?? 0) * 0.10` for safe bonus calculation.
-   Changed `toUppercase()` to `toUpperCase()`.
-   Added an `if (employee)` check before accessing the returned
    employee.

No `any` type or type assertion was used to bypass TypeScript errors.

## 4. Steps To Execute

### Step 1: Install TypeScript

``` bash
npm install --save-dev typescript
```

### Step 2: Check TypeScript compilation

``` bash
npx tsc --noEmit employee-management.ts
```

The command should complete without TypeScript errors.

### Step 3: Compile the program

``` bash
npx tsc employee-management.ts --target ES2020 --module commonjs --outDir dist
```

### Step 4: Run the program

``` bash
node dist/employee-management.js
```

## 5. Final Output

The verified program output is:

``` text
Engineering
0
RAHUL
```

The program compiled successfully and executed without runtime
exceptions.
