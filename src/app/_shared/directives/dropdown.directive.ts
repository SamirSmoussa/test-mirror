import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDropdown]',
  standalone: true
})
export class DropdownDirective {
  private isOpen = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click') toggleOpen() {
    this.isOpen = !this.isOpen;
    const dropdown = this.el.nativeElement.querySelector('.dropdown-menu');
    const caret = this.el.nativeElement.querySelector('i');
    const toggleElement = this.el.nativeElement.querySelector(
      '.nav-dropdown-toggle'
    );
    const isMegaMenu =
      this.el.nativeElement.getAttribute('data-dropdown-type') === 'mega';

    if (this.isOpen) {
      this.renderer.removeClass(dropdown, 'hidden');
      this.renderer.addClass(dropdown, 'block');
      this.renderer.addClass(caret, 'rotate-180');
      this.renderer.addClass(toggleElement, 'text-bright-navy-blue');
      this.renderer.setStyle(
        dropdown,
        'animation',
        isMegaMenu
          ? 'navMegaDropDownFadeIn 0.3s ease-out'
          : 'navDropDownFadeIn 0.3s ease-out'
      );
    } else {
      this.closeDropdown(dropdown, caret, toggleElement, isMegaMenu);
    }
  }

  @HostListener('document:click', ['$event']) clickOutside(event: Event) {
    if (!this.el.nativeElement.contains(event.target) && this.isOpen) {
      this.isOpen = false;
      const dropdown = this.el.nativeElement.querySelector('.dropdown-menu');
      const caret = this.el.nativeElement.querySelector('i');
      const toggleElement = this.el.nativeElement.querySelector(
        '.nav-dropdown-toggle'
      );
      const isMegaMenu =
        this.el.nativeElement.getAttribute('data-dropdown-type') === 'mega';
      this.closeDropdown(dropdown, caret, toggleElement, isMegaMenu);
    }
  }

  private closeDropdown(
    dropdown: HTMLElement,
    caret: HTMLElement,
    toggleElement: HTMLElement,
    isMegaMenu: boolean
  ) {
    this.renderer.setStyle(
      dropdown,
      'animation',
      isMegaMenu
        ? 'navMegaDropDownFadeOut 0.3s ease-in'
        : 'navDropDownFadeOut 0.3s ease-in'
    );
    this.renderer.removeClass(caret, 'rotate-180');
    this.renderer.removeClass(toggleElement, 'text-bright-navy-blue');

    setTimeout(() => {
      this.renderer.removeClass(dropdown, 'block');
      this.renderer.addClass(dropdown, 'hidden');
    }, 280); // Slightly longer than the animation duration to ensure smooth transition
  }
}
