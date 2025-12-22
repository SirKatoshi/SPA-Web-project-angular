import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subject, of, switchMap, takeUntil, map } from 'rxjs';

import { DataService } from '../shared/models/data.service';
import { Product } from '../shared/models/product';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.scss'],
})
export class ItemDetailsComponent implements OnInit, OnDestroy {
  item: Product | null = null;
  isLoading = true;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        switchMap((id) => (Number.isFinite(id) ? this.dataService.getItemById(id) : of(null))),
        takeUntil(this.destroy$)
      )
      .subscribe((item) => {
        this.item = item;
        this.isLoading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
