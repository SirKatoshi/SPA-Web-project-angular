import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true,
})
export class HoverHighlightDirective {
  constructor(private el: ElementRef<HTMLElement>, private r: Renderer2) {
    this.r.setStyle(
      this.el.nativeElement,
      'transition',
      'transform 120ms ease, box-shadow 120ms ease, border-color 120ms ease'
    );
  }

  @HostListener('mouseenter')
  onEnter(): void {
    this.r.setStyle(this.el.nativeElement, 'transform', 'translateY(-2px)');
    this.r.setStyle(this.el.nativeElement, 'box-shadow', '0 8px 18px rgba(0,0,0,0.18)');
    this.r.setStyle(this.el.nativeElement, 'border-color', '#1976d2');
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.r.removeStyle(this.el.nativeElement, 'transform');
    this.r.removeStyle(this.el.nativeElement, 'box-shadow');
    this.r.removeStyle(this.el.nativeElement, 'border-color');
  }
}
