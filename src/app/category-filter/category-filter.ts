import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'category-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <input [(ngModel)]="selectedCategory" 
           (input)="changed()" 
           placeholder="Filter by category" 
           class="form-control mb-3" />
  `
})
export class CategoryFilter {
  @Input() selectedCategory: string = '';
  @Output() selectedCategoryChange = new EventEmitter<string>();

  changed() {
    this.selectedCategoryChange.emit(this.selectedCategory);
  }
}
