import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly allItems: Product[] = [
    {
      id: 1,
      model: 'iPhone 13',
      brand: 'Apple',
      description: 'Новітній iPhone з потужним процесором A15 Bionic.',
      price: 999,
      imageUrl: 'https://content1.rozetka.com.ua/goods/images/big/221026603.jpg',
      memory: 256,
      ram: 4,
      os: 'iOS 15',
      createdAt: new Date(),
      isPopular: true,
    },
    {
      id: 2,
      model: 'Galaxy S21',
      brand: 'Samsung',
      description: 'Флагман з яскравим AMOLED-дисплеєм та камерою 108MP.',
      price: 899,
      imageUrl: 'https://content.rozetka.com.ua/goods/images/big/371849810.jpg',
      memory: 128,
      ram: 8,
      os: 'Android 12',
      createdAt: new Date(),
      isPopular: false,
    },
    {
      id: 3,
      model: 'Xiaomi Mi 11',
      brand: 'Xiaomi',
      description: 'Потужний смартфон з гарною автономністю та ціною.',
      price: 499,
      imageUrl: 'https://content1.rozetka.com.ua/goods/images/big/160643974.jpg',
      memory: 128,
      ram: 6,
      os: 'Android 11',
      createdAt: new Date(),
      isPopular: false,
    },
  ];

  private readonly itemsSubject = new BehaviorSubject<Product[]>([...this.allItems]);
  readonly items$ = this.itemsSubject.asObservable();

  // ✅ Повертаємо items$ щоб async pipe працював напряму,
  // і не треба було підписуватись вручну
  getItems(): Observable<Product[]> {
    this.itemsSubject.next([...this.allItems]);
    return this.items$;
  }

  getItemById(id: number): Observable<Product | null> {
    const item = this.allItems.find((x) => x.id === id) ?? null;
    return of(item);
  }

  filterItems(term: string): void {
    const q = (term ?? '').trim().toLowerCase();
    if (!q) {
      this.itemsSubject.next([...this.allItems]);
      return;
    }
    this.itemsSubject.next(
      this.allItems.filter((x) => `${x.brand} ${x.model}`.toLowerCase().includes(q))
    );
  }
}
