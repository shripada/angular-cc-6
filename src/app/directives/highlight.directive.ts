import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    // '(mouseenter)': 'onMouseEnter()',
    // '(mouseleave)': 'onMouseLeave()',
    '[style.background-color]': 'backgroundColor()',
    '(focus)': 'onFocus()',
    '(blur)': 'onBlur()',
  },
})
export class HighlightDirective {
  private elem = inject(ElementRef);

  // @HostListener('mouseenter') onMouseEnter() {
  //   this.highlight('yellow');
  // }
  // @HostListener('mouseleave') onMouseLeave() {
  //   this.highlight('');
  // }
  onFocus() {
    this.highlight('yellow');
  }

  onBlur() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.elem.nativeElement.style.backgroundColor = color;
  }
}
