import { Injectable, ApplicationRef, ComponentRef, createComponent, EnvironmentInjector } from '@angular/core';
import { CustomAlertComponent } from './dga-sweetalert/dga-sweetalert.component';

export interface AlertConfig {
  title: string;
  message?: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  confirmText?: string;
  cancelText?: string;
  showConfirm?: boolean;
  showCancel?: boolean;
  timer?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CustomAlertService {
  private currentAlert?: ComponentRef<CustomAlertComponent>;
  private timeoutId?: number;
  private container: HTMLElement;

  constructor(
    private appRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector
  ) {
    this.container = document.createElement('div');
    this.container.id = 'custom-alert-container';
    document.body.appendChild(this.container);
  }

  fire(config: AlertConfig): Promise<boolean> {
    return new Promise((resolve) => {
      // Close existing alert if any
      if (this.currentAlert) {
        this.close();
      }

      // Create alert component
      const componentRef = createComponent(CustomAlertComponent, {
        environmentInjector: this.environmentInjector,
        hostElement: this.container
      });

      const instance = componentRef.instance;

      // Configure alert
      instance.isVisible = true;
      instance.title = config.title;
      instance.message = config.message || '';
      instance.type = config.type || 'success';
      instance.confirmText = config.confirmText || 'OK';
      instance.cancelText = config.cancelText || 'Cancel';
      instance.showConfirm = config.showConfirm ?? true;
      instance.showCancel = config.showCancel ?? false;

      // Handle confirm action
      instance.confirm.subscribe(() => {
        instance.isVisible = false;
        setTimeout(() => {
          this.destroyAlert(componentRef);
          resolve(true);
        }, 150);
      });

      // Handle cancel action
      instance.cancel.subscribe(() => {
        instance.isVisible = false;
        setTimeout(() => {
          this.destroyAlert(componentRef);
          resolve(false);
        }, 150);
      });

      // Attach to view
      this.appRef.attachView(componentRef.hostView);
      this.currentAlert = componentRef;

      // Setup auto-close timer if specified
      if (config.timer) {
        this.timeoutId = window.setTimeout(() => {
          instance.isVisible = false;
          setTimeout(() => {
            this.destroyAlert(componentRef);
            resolve(false);
          }, 150);
        }, config.timer);
      }
    });
  }

  // Success alert
  success(title: string, message?: string): Promise<boolean> {

    return this.fire({
      type: 'success',
      title,
      message,
      showCancel: false,
      timer: 3000,
      confirmText: 'OK'
    });
  }



  // Error alert
  error(title: string, message?: string): Promise<boolean> {
    return this.fire({
      type: 'error',
      title,
      message,
      showCancel: false,
      confirmText: 'OK'
    });
  }

  // Warning alert
  warning(title: string, message?: string): Promise<boolean> {
    return this.fire({
      type: 'warning',
      title,
      message,
      showCancel: false,
      confirmText: 'OK'
    });
  }

  // Info alert
  info(title: string, message?: string): Promise<boolean> {
    return this.fire({
      type: 'info',
      title,
      message,
      showCancel: false,
      confirmText: 'OK'
    });
  }

  // Confirmation dialog
  confirm(title: string, message?: string): Promise<boolean> {
    return this.fire({
      type: 'warning',
      title,
      message,
      showCancel: true,
      confirmText: 'Yes',
      cancelText: 'No'
    });
  }

  // Custom timer alert
  autoClose(title: string, message?: string, timer: number = 2000): Promise<boolean> {
    return this.fire({
      type: 'info',
      title,
      message,
      showCancel: false,
      timer,
      confirmText: 'OK'
    });
  }

  // Delete confirmation
  confirmDelete(title: string = 'Are you sure?', message: string = 'This action cannot be undone'): Promise<boolean> {
    return this.fire({
      type: 'error',
      title,
      message,
      showCancel: true,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });
  }

  private destroyAlert(componentRef: ComponentRef<CustomAlertComponent>): void {
    if (componentRef) {
      this.appRef.detachView(componentRef.hostView);
      componentRef.destroy();
      if (this.currentAlert === componentRef) {
        this.currentAlert = undefined;
      }
    }
  }

  private close(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }

    if (this.currentAlert) {
      this.destroyAlert(this.currentAlert);
      this.currentAlert = undefined;
    }
  }
}
