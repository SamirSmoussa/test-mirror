import { Pipe, PipeTransform } from '@angular/core';
import { MediaType } from '../_shared/_services/media-center.service';

@Pipe({
  name: 'mediaTypeToColor',
  standalone: true
})
export class MediaTypeToColorPipe implements PipeTransform {
  private colorMap = {
    [MediaType.NEWS]: '#1AD9C7', 
    [MediaType.IMAGE]: '#1971E5', 
    [MediaType.VIDEO]: '#5FC8FF', 
  };
  transform(value: MediaType): string {
    return this.colorMap[value] || 'text-gray-500'; 
  }
}