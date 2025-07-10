import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RatingEventService {

  private ratingUpdated$ = new Subject<string>();

  notifyRatingUpdate(serviceUrl: string) {
    this.ratingUpdated$.next(serviceUrl);
  }

  onRatingUpdate() {
    return this.ratingUpdated$.asObservable();
  }

}
