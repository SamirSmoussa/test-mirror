import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replaceCommasWithHyphens',
  standalone: true,
})
export class ReplaceCommasWithHyphensPipe implements PipeTransform {
  transform(value: string): string {
    return value.replace(/,/g, ' - ');
  }
}
