// ==========================================
// Interfaces
// ==========================================

interface Product {
    id: number;
    name: string;
    price: number;
}

interface Supplier {
    id: number;
    supplierName: string;
}

interface Warehouse {
    id: number;
    location: string;
}

interface BaseEntity {
    id: number;
}


// ==========================================
// Existing Dataset
// ==========================================

const products: Product[] = [
    { id: 101, name: "Laptop", price: 50000 },
    { id: 102, name: "Mouse", price: 1000 }
];

const suppliers: Supplier[] = [
    { id: 1, supplierName: "Tech Distributors" },
    { id: 2, supplierName: "Global Electronics" }
];

const warehouses: Warehouse[] = [
    { id: 11, location: "Chennai" },
    { id: 12, location: "Bangalore" }
];


// ==========================================
// Generic Repository
// ==========================================

class GenericRepository<T extends BaseEntity> {

    private items: T[] = [];

    add(entity: T): void {
        this.items.push(entity);
    }

    getAll(): T[] {
        return this.items;
    }

    getById(id: number): T | undefined {
        return this.items.find(
            item => item.id === id
        );
    }

    deleteById(id: number): void {
        this.items = this.items.filter(
            item => item.id !== id
        );
    }
}


// ==========================================
// Repository Creation
// ==========================================

const productRepository =
    new GenericRepository<Product>();

const supplierRepository =
    new GenericRepository<Supplier>();

const warehouseRepository =
    new GenericRepository<Warehouse>();


// ==========================================
// Load Existing Datasets
// ==========================================

for (const product of products) {
    productRepository.add(product);
}

for (const supplier of suppliers) {
    supplierRepository.add(supplier);
}

for (const warehouse of warehouses) {
    warehouseRepository.add(warehouse);
}


// ==========================================
// Verification 1 - Product Search
// ==========================================

console.log("===== PRODUCT SEARCH =====");

const product = productRepository.getById(101);

console.log("Product with ID 101:", product);


// ==========================================
// Verification 2 - Supplier Search
// ==========================================

console.log("\n===== SUPPLIER SEARCH =====");

const supplier = supplierRepository.getById(2);

console.log("Supplier with ID 2:", supplier);


// ==========================================
// Verification 3 - Warehouse Delete
// ==========================================

console.log("\n===== WAREHOUSE DELETE =====");

warehouseRepository.deleteById(11);

console.log("Remaining Warehouses:");

console.log(warehouseRepository.getAll());


// ==========================================
// Final Application Output
// ==========================================

console.log("\n===== FINAL APPLICATION OUTPUT =====");

console.log("Products:", productRepository.getAll());

console.log("Suppliers:", supplierRepository.getAll());

console.log("Warehouses:", warehouseRepository.getAll());