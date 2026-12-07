
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartCount = 0;

  private cartSubject = new BehaviorSubject<number>(this.cartCount);

  cartCount$: Observable<number> = this.cartSubject.asObservable();

  addToCart(product: Product): void {
    if (product.stock <= 0) {
      return;
    }

    this.cartCount++;
    this.cartSubject.next(this.cartCount);
  }

  getCartCount(): number {
    return this.cartCount;
  }
}
