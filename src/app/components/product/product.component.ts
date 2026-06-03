import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IProduct, ICategory } from '../../models/product.model';
import { ProductFilterComponent } from './product-filter/product-filter';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, TagModule, ProductFilterComponent],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent {
  selectedCatId: number | null = null;

  categories: ICategory[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Clothing' },
    { id: 3, name: 'Stationery' },
  ];

  products: IProduct[] = [
    { id: 1, name: 'Laptop',      imgUrl: 'https://fastly.picsum.photos/id/842/200/200.jpg?hmac=RW9iEgAYLKwoinQWSz_zrZHyOwmVEgqvoZTPebkRGMM', price: 1200, quantity: 10, catId: 1 },
    { id: 2, name: 'Mouse',       imgUrl: 'https://picsum.photos/200?random=2', price: 25,   quantity: 0,   catId: 1 },
    { id: 3, name: 'T-Shirt',     imgUrl: 'https://picsum.photos/200?random=3', price: 30,   quantity: 1,   catId: 2 },
    { id: 4, name: 'Jeans',       imgUrl: 'https://picsum.photos/200?random=4', price: 70,   quantity: 25,  catId: 2 },
    { id: 5, name: 'Coffee Mug',  imgUrl: 'https://picsum.photos/200?random=5', price: 12,   quantity: 0,   catId: 3 },
    { id: 6, name: 'Notebook',    imgUrl: 'https://picsum.photos/200?random=6', price: 8,    quantity: 100, catId: 3 },
  ];

  get filteredProducts(): IProduct[] {
    if (this.selectedCatId === null) return this.products;
    return this.products.filter((p) => p.catId === this.selectedCatId);
  }

  get totalPrice(): number {
    return this.filteredProducts.reduce((sum, p) => sum + p.price, 0);
  }

  onCategorySelected(catId: number | null): void {
    this.selectedCatId = catId;
  }

  getCategoryName(catId: number): string {
    return this.categories.find((c) => c.id === catId)?.name ?? '';
  }

  getStockSeverity(quantity: number): 'success' | 'warn' | 'danger' {
    if (quantity === 0) return 'danger';
    if (quantity <= 3) return 'warn';
    return 'success';
  }

  getStockLabel(quantity: number): string {
    if (quantity === 0) return 'Out of Stock';
    if (quantity <= 3) return 'Low Stock';
    return 'In Stock';
  }
}
