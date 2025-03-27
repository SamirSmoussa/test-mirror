import { Pipe, PipeTransform } from '@angular/core';
import { MediaType } from '../_shared/_services/media-center.service';

@Pipe({
  name: 'mediaTypeToString',
  standalone: true
})
export class MediaTypeToStringPipe implements PipeTransform {
  private mediaTypeMap = {
    en: {
      [MediaType.IMAGE]: 'Image',
      [MediaType.VIDEO]: 'Video',
      [MediaType.NEWS]: 'News',
    },
    ar: {
      [MediaType.IMAGE]: 'الصور',
      [MediaType.VIDEO]: 'الفيديوهات',
      [MediaType.NEWS]: 'الأخبار',
    },
  };

  transform(value: MediaType, language: string): string {
    const identifierName: 'en' | 'ar' = language == 'ar' ? 'ar' : 'en';
    return (
      this.mediaTypeMap[identifierName][value] ||
      (language === 'ar' ? 'غير معروف' : 'Unknown')
    );
  }
}
