import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit: number = 90, suffix: string = '…'): string {
    const text = (value ?? '').trim();
    if (!text) return '';
    if (text.length <= limit) return text;

    return text.slice(0, limit).trimEnd() + suffix;
  }
}
