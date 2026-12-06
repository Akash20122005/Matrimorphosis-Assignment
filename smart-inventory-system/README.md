# Smart Inventory Management System

## Project Overview

Smart Inventory Management System is a TypeScript-based retail inventory application for managing Products, Suppliers, and Warehouses.

The original implementation contained separate repository classes with duplicated logic. This project refactors the design into a single reusable `GenericRepository<T extends BaseEntity>` while preserving the required functionality and type safety.

The system demonstrates:

- TypeScript interfaces
- Generics and type constraints
- Generic repository design
- Adding entities
- Retrieving all entities
- Searching by ID
- Deleting entities by ID
- Compile-time type safety

## Duplication Identified

The original implementation contained three separate repository classes:

- `ProductRepository`
- `SupplierRepository`
- `WarehouseRepository`

These repositories repeated similar logic for:

- Collection management
- Adding entities
- Retrieving all entities
- Searching entities by ID

This duplication increases code size and makes maintenance more difficult because common changes would need to be applied to multiple repository classes.

## Generic Design Approach

A common `BaseEntity` interface was introduced:

```ts
interface BaseEntity {
    id: number;
}
```

A reusable generic repository was then created:

```ts
class GenericRepository<T extends BaseEntity>
```

The generic repository provides the following operations:

- `add(entity: T)`
- `getAll()`
- `getById(id)`
- `deleteById(id)`

The same generic repository is reused for different entity types:

```ts
const productRepository = new GenericRepository<Product>();
const supplierRepository = new GenericRepository<Supplier>();
const warehouseRepository = new GenericRepository<Warehouse>();
```

The generic constraint provides strong type safety and ensures that each repository works with the correct entity type.

## Refactoring Steps

1. Defined the `Product`, `Supplier`, and `Warehouse` interfaces.
2. Created the `BaseEntity` interface with `id: number`.
3. Identified the duplicated repository logic.
4. Created the `GenericRepository<T extends BaseEntity>` class.
5. Implemented `add()`, `getAll()`, `getById()`, and `deleteById()`.
6. Created typed repository instances for Product, Supplier, and Warehouse.
7. Loaded the provided datasets into their corresponding repositories.
8. Verified Product ID `101`.
9. Verified Supplier ID `2`.
10. Deleted Warehouse ID `11`.
11. Verified that Warehouse ID `12` remained.
12. Performed TypeScript type-safety validation using an invalid Product object.
13. Compiled and executed the final application successfully.

## How To Execute

### Step 1: Open the Project Folder

Open the `smart-inventory-system` folder in the terminal.

### Step 2: Check TypeScript Compilation

```bash
npx tsc --noEmit smart-inventory-system.ts
```

If there is no output, the TypeScript file has passed the compilation check.

### Step 3: Compile the TypeScript File

```bash
npx tsc smart-inventory-system.ts --target ES2020 --module commonjs --outDir dist
```

### Step 4: Run the Compiled JavaScript

```bash
node dist/smart-inventory-system.js
```

## Sample Output

```text
===== PRODUCT SEARCH =====
Product with ID 101: { id: 101, name: 'Laptop', price: 50000 }

===== SUPPLIER SEARCH =====
Supplier with ID 2: { id: 2, supplierName: 'Global Electronics' }

===== WAREHOUSE DELETE =====
Remaining Warehouses:
[ { id: 12, location: 'Bangalore' } ]

===== FINAL APPLICATION OUTPUT =====
Products: [
  { id: 101, name: 'Laptop', price: 50000 },
  { id: 102, name: 'Mouse', price: 1000 }
]
Suppliers: [
  { id: 1, supplierName: 'Tech Distributors' },
  { id: 2, supplierName: 'Global Electronics' }
]
Warehouses: [ { id: 12, location: 'Bangalore' } ]
```

### Type Safety Validation

The following invalid object was temporarily tested:

```ts
productRepository.add({
    supplierName: "ABC"
});
```

TypeScript correctly rejected this object because `supplierName` does not exist in the `Product` type.

The temporary test code was removed before the final compilation, and the final TypeScript compilation completed successfully.
