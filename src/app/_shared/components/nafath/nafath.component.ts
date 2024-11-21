import { Component } from '@angular/core';
import { NafathService } from '../../_services/nafath.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-nafath-auth',
  template: `
    <div class="nafath-auth-container">
      <input
        [(ngModel)]="nationalId"
        placeholder="{{ en === 'en' ? 'National ID' : 'الهوية الوطنية' }}"
        class="nafath-input"
      />
      <button (click)="startAuth()" class="nafath-button">
        {{ en === 'en' ? 'Nafath' : 'نفاذ' }}
      </button>
    </div>
  `,
  styles: [
    `
      .nafath-auth-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
        max-width: 400px;
        margin: 0 auto;
      }
      .nafath-input {
        width: 100%;
        padding: 10px;
        margin-bottom: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 16px;
      }
      .nafath-button {
        width: 100%;
        padding: 12px;
        background-color: #11998e;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        cursor: pointer;
        transition: background-color 0.3s;
      }
      .nafath-button:hover {
        background-color: #11998e;
      }
    `,
  ],
})
export class NafathAuthComponent {
  en = $localize`:@@en:en`;
  nationalId: string = '1097405326';

  constructor(private nafathService: NafathService) {}

  startAuth() {
    this.nafathService
      .startNafathAuthentication(this.nationalId)
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            this.onAuthenticationSuccess();
            break;
          case 'CANCELLED':
            this.onAuthenticationCancelled();
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.onAuthenticationFailure(status);
            break;
        }
      });
  }

  onAuthenticationSuccess() {
    // Handle successful authentication
    console.log('Authentication successful');
    // You can emit an event or call a parent component method here
  }

  onAuthenticationCancelled() {
    // Handle cancelled authentication
    console.log('Authentication cancelled by user');
    // You can emit an event or call a parent component method here
  }

  onAuthenticationFailure(reason: string) {
    // Handle authentication failure
    console.log('Authentication failed:', reason);
    // You can emit an event or call a parent component method here
  }
}
