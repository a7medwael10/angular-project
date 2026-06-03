import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../../models/product.model';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-filter.html',
  styleUrls: ['./product-filter.css'],
})
export class ProductFilterComponent {
  @Input() categories: ICategory[] = [];
  @Input() selectedCatId: number | null = null;

  @Output() categorySelected = new EventEmitter<number | null>();

  select(catId: number | null): void {
    this.categorySelected.emit(catId);
  }
}
