import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DataService } from '../shared/models/data.service';
import { Product } from '../shared/models/product';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.scss'],
})
export class ItemsListComponent {
  searchTerm = '';

  // ✅ объявляем как getter, чтобы не было "used before initialization"
  get products$() {
    return this.dataService.items$;
  }

  constructor(private dataService: DataService) {
    // обновляем данные один раз
    this.dataService.getItems().subscribe();
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.dataService.filterItems(value);
  }

  trackById(_: number, item: Product): number {
    return item.id;
  }
}
