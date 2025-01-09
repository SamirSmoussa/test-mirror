import { Injectable, ComponentRef, Injector, ApplicationRef, ComponentFactoryResolver } from '@angular/core';
import { DgaToasterComponent } from '../components/dga-toaster/dga-toaster.component';

@Injectable({
  providedIn: 'root',
})
export class DgaToasterService {
  private toastComponentRef!: ComponentRef<DgaToasterComponent>;

  constructor(
    private resolver: ComponentFactoryResolver,
    private appRef: ApplicationRef,
    private injector: Injector
  ) { }

  show(title: string, desc: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', duration: number = 3000) {
    const factory = this.resolver.resolveComponentFactory(DgaToasterComponent);
    this.toastComponentRef = factory.create(this.injector);
    this.toastComponentRef.instance.title = title;
    this.toastComponentRef.instance.message = desc;
    this.toastComponentRef.instance.type = type;
    this.toastComponentRef.instance.duration = duration;

    this.appRef.attachView(this.toastComponentRef.hostView);
    const domElement = (this.toastComponentRef.hostView as any)
      .rootNodes[0] as HTMLElement;
    document.body.appendChild(domElement);

    // setTimeout(() => {
    //   this.dismiss();
    // }, duration);
  }

  success(title: string, desc: string, duration: number = 3000) {
    this.show(title, desc, 'success', duration);
  }

  error(title: string, desc: string, duration: number = 3000) {
    this.show(title, desc, 'error', duration);
  }

  info(title: string, desc: string, duration: number = 3000) {
    this.show(title, desc, 'info', duration);
  }

  warning(title: string, desc: string, duration: number = 3000) {
    this.show(title, desc, 'warning', duration);
  }

  dismiss() {
    this.toastComponentRef.instance.close();
    this.appRef.detachView(this.toastComponentRef.hostView);
    this.toastComponentRef.destroy();
  }
}
