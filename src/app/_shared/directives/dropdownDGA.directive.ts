import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDropdowndga]',
  standalone: true
})
export class DropdownDGADirective {
  private isOpen = false;

  en = $localize`:@@en:en`
  megaIN = this.en == "en" ? "navMegaDropDownFadeInEN 0.3s ease-out" : "navMegaDropDownFadeIn 0.3s ease-out"
  megaOut = this.en == "en" ? "navMegaDropDownFadeOutEN 0.3s ease-out" : "navMegaDropDownFadeOut 0.3s ease-out"
  constructor(private el: ElementRef, private renderer: Renderer2) { }

  @HostListener('click') toggleOpen() {
    this.isOpen = !this.isOpen;
    const dropdown = this.el.nativeElement.querySelector('.dropdown-menu');
    const caret = this.el.nativeElement.querySelector('i');
    const list_border = this.el.nativeElement.querySelector('.list-border');
    const toggleElement = this.el.nativeElement.querySelector(
      '.nav-dropdown-toggle'
    );
    const isMegaMenu =
      this.el.nativeElement.getAttribute('data-dropdown-type') === 'mega';

    if (this.isOpen) {
      this.renderer.removeClass(dropdown, 'hidden');
      this.renderer.addClass(dropdown, 'block');
      this.renderer.setStyle(
        dropdown,
        'animation',
        isMegaMenu
          ? this.megaIN
          : 'navDropDownFadeIn 0.3s ease-out'
      );
      this.renderer.addClass(caret, 'rotate-180');
      // this.renderer.addClass(toggleElement, 'text-white');

      this.renderer.addClass(toggleElement, 'bg-[var(--bg-gray-card-active)]');
      this.renderer.removeClass(list_border, 'hidden');
      // this.renderer.removeClass(toggleElement, 'hover:bg-[var(--gray-bg-color)]');
      this.renderer.removeClass(list_border, 'group-hover:bg-gray-400');
      // this.renderer.removeClass(toggleElement, 'hover:text-[var(--dga-black-text-color)]');
      // this.renderer.addClass(toggleElement, 'hover:text-white');
      this.renderer.addClass(list_border, 'block');
      this.renderer.addClass(list_border, 'border-active');

    } else {
      this.closeDropdown(dropdown, caret, toggleElement, isMegaMenu, list_border);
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
      const list_border = this.el.nativeElement.querySelector('.list-border');
      const isMegaMenu =
        this.el.nativeElement.getAttribute('data-dropdown-type') === 'mega';
      this.closeDropdown(dropdown, caret, toggleElement, isMegaMenu, list_border);
    }
  }

  private closeDropdown(
    dropdown: HTMLElement,
    caret: HTMLElement,
    toggleElement: HTMLElement,
    isMegaMenu: boolean,
    list_border: HTMLElement
  ) {
    this.renderer.setStyle(
      dropdown,
      'animation',
      isMegaMenu
        ? this.megaOut
        : 'navDropDownFadeOut 0.3s ease-in'
    );


    setTimeout(() => {
      this.renderer.removeClass(dropdown, 'block');
      this.renderer.addClass(dropdown, 'hidden');
      this.renderer.removeClass(caret, 'rotate-180');
      // this.renderer.addClass(toggleElement, 'hover:bg-[var(--gray-bg-color)]');
      this.renderer.removeClass(toggleElement, 'bg-[var(--bg-gray-card-active)]');
      this.renderer.removeClass(toggleElement, 'text-white');
      // this.renderer.addClass(toggleElement, ' text-[var(--dga-black-text-color)] ');
      // this.renderer.removeClass(toggleElement, 'hover:text-white');

      // this.renderer.addClass(toggleElement, 'hover:text-[var(--dga-black-text-color)]');
      // this.renderer.removeClass(list_border, 'block');
      this.renderer.removeClass(list_border, 'border-active');
      this.renderer.addClass(list_border, 'group-hover:bg-gray-400');

      // this.renderer.addClass(list_border, 'group-hover:bg-gray-400');
      // this.renderer.addClass(list_border, 'hidden');
    }, 150); // Slightly longer than the animation duration to ensure smooth transition
  }
}
