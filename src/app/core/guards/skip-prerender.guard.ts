import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SkipPrerenderGuard implements CanActivate {
  canActivate(): boolean {
    if (typeof window === 'undefined') {
      console.log('Skipping pre-render for this route');
      return false; // Block this route during pre-rendering
    }
    return true;
  }
}