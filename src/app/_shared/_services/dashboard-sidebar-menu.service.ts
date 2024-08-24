import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardSidebarMenuService {
  isSidebarOpen = true;
  isMobileSidebarOpen = false;
  isProfileDropdownOpen = false;
  isLanguageDropdownOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleMobileSidebar() {
    this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
  }

  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
  }

  hideProfileDropdown() {
    this.isProfileDropdownOpen = false;
  }

  toggleLanguageDropdown() {
    this.isLanguageDropdownOpen = !this.isLanguageDropdownOpen;
  }

  hideLanguageDropdown() {
    this.isLanguageDropdownOpen = false;
  }
}
