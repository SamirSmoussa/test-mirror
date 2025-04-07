import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  standalone: true,
  name: 'filterElementPipe',
})
export class FilterElementPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(element: any[], filterType: string): any[] {
    if (!element || !filterType) {
      return element;
    }
    return element.filter((element) => {
      let claasName = element.class;
      // Attempt to sanitize and convert possible SafeHtml to string
      // If label is a string, sanitizing will have no effect.
      const sanitizedLabel = this.sanitizer.sanitize(1, claasName) || ''; // 1 is for HTML
      return sanitizedLabel.toLowerCase().includes(filterType.toLowerCase());
    });
  }
}
