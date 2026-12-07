
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  selectedCategory = '';
  totalCount = 0;
  cartCount$!: Observable<number>;
  feedbackMessage = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.categories = this.productService.getCategories();

    // Fix Issue #1: Initialize cart count.
    this.cartCount$ = this.cartService.cartCount$;

    this.loadProducts();
  }

  loadProducts(): void {
    const productObservable = this.selectedCategory === ''
      ? this.productService.getProducts()
      : this.productService.filterByCategory(this.selectedCategory);

    productObservable.subscribe(data => {
      this.products = data;
      // Fix Issue #4: Update count for the displayed products.
      this.totalCount = data.length;
    });
  }

  onCategoryChange(): void {
    this.loadProducts();
  }

  addToCart(product: Product): void {
    if (product.stock <= 0) {
      this.feedbackMessage = `${product.name} is out of stock.`;
      return;
    }

    this.cartService.addToCart(product);

    // Fix Issue #3: Give the user visible feedback.
    this.feedbackMessage = `${product.name} added to cart successfully!`;
  }
}
