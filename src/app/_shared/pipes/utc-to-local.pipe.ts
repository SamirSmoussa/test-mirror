import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

@Pipe({
  name: 'utcToLocal',
  standalone: true,
})
export class UtcToLocalPipe implements PipeTransform {
  lang = $localize`:@@en:en`; // Default language, can be set dynamically
  transform(
    value: string | Date,
    format: string = 'MM/dd/yyyy hh:mm a'
  ): string {
    if (!value) return '';
    const utcDate = new Date(value);

    // Convert UTC date to local timezone
    const localDate = new Date(
      utcDate.getTime() - utcDate.getTimezoneOffset() * 60000
    );
    let locale = this.lang == 'en' ? 'en-US' : 'ar-SA';
    // Format the date
    let formattedDate = formatDate(localDate, format, locale);

    // Remove the space before AM/PM if present
    formattedDate = formattedDate.replace(/\s+(AM|PM)$/, '$1');

    return formattedDate;
  }
}
