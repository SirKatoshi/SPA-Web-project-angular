import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../shared/models/product';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HoverHighlightDirective } from '../shared/directives/hover-highlight.directive';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe, HoverHighlightDirective],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.scss'],
})
export class ItemCardComponent {
  @Input() item!: Product;
}
