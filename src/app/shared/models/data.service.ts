import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Product as Item } from './product';

@Injectable({ providedIn: 'root' })
export class DataService {
  // исходные (полные) данные
  private readonly allItems: Item[] = [
    {
      model: 'iPhone 13',
      brand: 'Apple',
      description: 'Новітній iPhone з потужним процесором A15 Bionic.',
      price: 999,
      imageUrl: 'https://content1.rozetka.com.ua/goods/images/big/221026603.jpg',
      memory: 256,
      ram: 4,
      os: 'iOS 15',
      createdAt: new Date(),
      isPopular: true
    },
    {
      model: 'Galaxy S21',
      brand: 'Samsung',
      description: 'Флагман з яскравим AMOLED-дисплеєм та камерою 108MP.',
      price: 899,
      imageUrl: 'https://content.rozetka.com.ua/goods/images/big/371849810.jpg',
      memory: 128,
      ram: 8,
      os: 'Android 12',
      createdAt: new Date(),
      isPopular: false
    },
    {
      model: 'Xiaomi Mi 11',
      brand: 'Xiaomi',
      description: 'Потужний смартфон з гарною автономністю та ціною.',
      price: 499,
      imageUrl: 'https://content1.rozetka.com.ua/goods/images/big/160643974.jpg',
      memory: 128,
      ram: 6,
      os: 'Android 11',
      createdAt: new Date(),
      isPopular: false
    }
  ];

  // 3) BehaviorSubject хранит текущий список (после фильтра тоже)
  private readonly itemsSubject = new BehaviorSubject<Item[]>([...this.allItems]);
  readonly items$ = this.itemsSubject.asObservable();

  // 1) getItems() -> Observable<Item[]> через of()
  getItems(): Observable<Item[]> {
    // одновременно “синхронизируем” BehaviorSubject стартовыми данными
    this.itemsSubject.next([...this.allItems]);
    return of([...this.allItems]);
  }

  // 4) фильтрация в сервисе + обновление BehaviorSubject
  filterItems(term: string): void {
    const q = (term ?? '').trim().toLowerCase();

    const filtered = this.allItems.filter(item =>
      `${item.brand} ${item.model}`.toLowerCase().includes(q)
    );

    this.itemsSubject.next(filtered);
  }
}
