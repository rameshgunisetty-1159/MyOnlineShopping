import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appColorChange]' // Usage: <p appColorChange="red">Hello</p>
})
export class ColorChangeDirective {
  // Accept color as an input property
  @Input('appColorChange') color: string = 'black';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  // Change color when mouse enters
  @HostListener('mouseenter') onMouseEnter() {
    this.changeColor(this.color);
  }

  // Reset color when mouse leaves
  @HostListener('mouseleave') onMouseLeave() {
    this.changeColor('black');
  }

  // Internal method to change text color safely
  private changeColor(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
  }
}
