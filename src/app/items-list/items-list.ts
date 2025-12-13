import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { Product as Item } from '../shared/models/product';
import { DataService } from '../shared/models/data.service';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
})
export class ItemsListComponent implements OnInit, OnDestroy {
  searchTerm = '';
  products: Item[] = [];

  private readonly destroy$ = new Subject<void>();

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    // 2) подписка на Observable (текущий список из BehaviorSubject)
    this.dataService.items$
      .pipe(takeUntil(this.destroy$))
      .subscribe((items: Item[]) => {
        this.products = items;
      });

    // 1) getItems() возвращает Observable через of()
    // просто дергаем, чтобы инициировать начальное состояние
    this.dataService.getItems()
      .pipe(takeUntil(this.destroy$))
      .subscribe();
  }

  // 4) поле поиска отправляет запрос в сервис
  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.dataService.filterItems(value);
  }

  handleSelect(item: Item): void {
    console.log('Обраний телефон:', item);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
