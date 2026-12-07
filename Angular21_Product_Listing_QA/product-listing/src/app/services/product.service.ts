
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 999, image: 'laptop.jpg', category: 'Electronics', stock: 5 },
    { id: 2, name: 'Phone', price: 699, image: 'phone.jpg', category: 'Electronics', stock: 0 },
    { id: 3, name: 'Desk', price: 299, image: 'desk.jpg', category: 'Furniture', stock: 10 },
    { id: 4, name: 'Chair', price: 199, image: 'chair.jpg', category: 'Furniture', stock: 3 }
  ];

  private productsSubject =
    new BehaviorSubject<Product[]>(this.products);

  products$ = this.productsSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(product => product.category))];
  }

  filterByCategory(category: string): Observable<Product[]> {
    const filteredProducts = category === ''
      ? this.products
      : this.products.filter(product => product.category === category);

    return of(filteredProducts);
  }
}
