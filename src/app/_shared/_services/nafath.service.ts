import { Injectable, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { environment } from '../../../environments/environment';
import Swal from 'sweetalert2';
import { SweetAlertService } from './sweet-alert.service';
import { ToastrService } from 'ngx-toastr';
import { DgaToasterService } from '../_dga-toaster/services/dga-toaster.service';

@Injectable({
  providedIn: 'root',
})
export class NafathService {
  en = $localize`:@@en:en`;
  private baseUrl = environment.apiUrl;
  private timerInterval: ReturnType<typeof setInterval> | null = null;
  private statusCheckInterval: ReturnType<typeof setInterval> | null = null;
  private remainingTime: number = 119;
  private authStatusSubject = new Subject<string>();

  constructor(
    private http: HttpClient,
    private ngZone: NgZone,
    private sweetAlertService: SweetAlertService,
    private toastrService: ToastrService,
    private dgaToasterService: DgaToasterService

  ) { }

  sendRequest(nationalId: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/api/nafath/sendRequest`, {nationalId:nationalId}
    );
    // return this.http.get(
    //   `${this.baseUrl}/api/nafath/sendRequest?nationalId=${nationalId}`
    // );
  }

  checkStatus(
    nationalId: string,
    transId: string,
    randomNumber: string
  ): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/api/nafath/checkStatus?nationalId=${nationalId}&transId=${transId}&randomNumber=${randomNumber}`
    );
  }

  startNafathAuthentication(nationalId: string): Observable<string> {
    this.sendRequest(nationalId).subscribe(
      (response) => {
        if (response.isSuccess) {
          this.showNafathPopup(nationalId, response.transId, response.random);
        } else {
          this.handleErrorResponse(response);
        }
      },
      (error) => {
        this.showErrorAlert(
          `${this.en === 'en'
            ? 'Error in Nafath authentication: Please try again later'
            : 'خطأ في خدمة نفاذ: يرجى المحاولة لاحقاً'
          }`
        );
      }
    );

    return this.authStatusSubject.asObservable();
  }

  private showNafathPopup(
    nationalId: string,
    transId: string,
    randomNumber: string
  ) {
    this.remainingTime = 119;
    Swal.fire({
      html: this.getNafathPopupHtml(randomNumber),
      showConfirmButton: false,
      showCancelButton: true,
      confirmButtonText: this.en === 'en' ? 'Confirm' : 'تأكيد',
      cancelButtonText: this.en === 'en' ? 'Dismiss' : 'إلغاء',
      confirmButtonColor: '#11998E',
      cancelButtonColor: '#9CA3AF',
      allowOutsideClick: false,
      allowEscapeKey: false,
      customClass: {
        container: 'swal2-container-custom z-[999999999]',
        popup: 'swal2-popup-custom',
        actions: 'w-full px-3',
        confirmButton:
          'swal2-confirm w-full text-white rounded transition-all duration-300 ease-in-out',
        cancelButton:
          'swal2-cancel mt-6 w-full text-white rounded transition-all duration-300 ease-in-out',
      },
      didOpen: () => {
        Swal.showLoading();
        this.startTimer();
        this.statusCheckInterval = this.checkAuthStatus(
          nationalId,
          transId,
          randomNumber
        );
        this.styleSwalContainer();
      },
      willClose: () => {
        this.stopAllProcesses();
      },
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.cancel) {
        this.stopAllProcesses();
        this.authStatusSubject.next('CANCELLED');
      }
    });
  }

  private getNafathPopupHtml(randomNumber: string): string {
    return `
      <div class="nafath-popup text-center">
        <h2 class="font-semibold text-3xl mb-6 mt-6">${this.en === 'en' ? 'Identity Verification' : 'التحقق من الهوية'
      }</h2>
        <p class="font-normal mb-12">${this.en === 'en'
        ? 'For Saudi citizens or residents with a Saudi residency'
        : 'للمواطن السعودي أو المقيم الذي يحمل إقامة سعودية'
      }</p>
        <img class="w-1/2 mx-auto mb-12" src="/assets/images/nafath.svg" alt="${this.en === 'en' ? 'Nafath Logo' : 'شعار نفاذ'
      }" />
        <p class="mb-6">${this.en === 'en'
        ? 'To complete the verification process, please log in to the Nafath app and select the code'
        : 'لإكمال عملية التحقق يرجى الدخول إلى تطبيق نفاذ واختيار الرمز'
      }</p>
        <div class="nafath-number font-semibold text-3xl mb-6">${randomNumber}</div>
        <p id="remaining-time" class="mb-3">${this.en === 'en' ? 'Remaining time: 01:59' : 'الوقت المتبقي: 01:59'
      }</p>
      </div>
    `;
  }

  private startTimer() {
    this.timerInterval = setInterval(() => {
      this.ngZone.run(() => {
        this.remainingTime--;
        this.updateTimerDisplay();
        if (this.remainingTime <= 0) {
          this.stopAllProcesses();
          Swal.close();
          this.showErrorAlert(
            this.en === 'en'
              ? 'Authentication time expired. Please try again.'
              : 'انتهت صلاحية المصادقة. يرجى المحاولة مرة أخرى.'
          );
          this.authStatusSubject.next('EXPIRED');
        }
      });
    }, 1000);
  }

  private stopAllProcesses() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (this.statusCheckInterval) {
      clearInterval(this.statusCheckInterval);
      this.statusCheckInterval = null;
    }
  }

  private updateTimerDisplay() {
    const minutes = Math.floor(this.remainingTime / 60);
    const seconds = this.remainingTime % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
    const timerElement = document.getElementById('remaining-time');
    if (timerElement) {
      timerElement.textContent =
        this.en === 'en'
          ? `Remaining time: ${timeString}`
          : `الوقت المتبقي: ${timeString}`;
    }
  }

  private styleSwalContainer() {
    const container = Swal.getContainer();
    const popup = Swal.getPopup();
    if (container && popup) {
      container.classList.add(
        'flex',
        'items-center',
        'justify-center',
        'min-h-screen'
      );
      popup.style.width = '40rem';
      popup.style.maxWidth = '95%';
    }
  }

  private checkAuthStatus(
    nationalId: string,
    transId: string,
    randomNumber: string
  ): ReturnType<typeof setInterval> {
    return setInterval(() => {
      this.checkStatus(nationalId, transId, randomNumber).subscribe(
        (response) => {
          this.ngZone.run(() => {
            switch (response.status) {
              case 'COMPLETED':
                this.stopAllProcesses();
                Swal.close();
                this.authStatusSubject.next('COMPLETED');
                break;
              case 'WAITING':
                // Still waiting, do nothing
                break;
              case 'EXPIRED':
              case 'NOTFOUND':
              default:
                this.stopAllProcesses();
                Swal.close();
                this.showErrorAlert(
                  `${this.en === 'en'
                    ? 'Authentication failed:'
                    : 'فشل المصادقة:'
                  } ${response.status}`
                );
                this.authStatusSubject.next(response.status);
            }
          });
        },
        (error) => {
          this.ngZone.run(() => {
            this.stopAllProcesses();
            Swal.close();
            this.showErrorAlert(
              `${this.en === 'en'
                ? 'Error checking status:'
                : 'خطأ في التحقق من الحالة:'
              } ` + (error.error?.detail || error.message)
            );
            this.authStatusSubject.next('ERROR');
          });
        }
      );
    }, 5000);
  }

  private handleErrorResponse(response: any) {
    if (response.errorCode === 'NAFATH THERE IS ACTIVE TRX') {
      this.handleActiveTransaction(response);
      this.authStatusSubject.next('ACTIVE_TRX');
    } else {
      this.sweetAlertService.warning(
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'An error occurred during the authentication process through Nafath.'
          : 'حدث خطأ في عملية التحقق عبر نفاذ.',
        this.en === 'en' ? 'Ok' : 'حسناً'

      )
      this.authStatusSubject.next('ERROR');
    }
  }

  private handleActiveTransaction(response: any) {
    const message =
      this.en === 'en'
        ? 'There is an active authentication request. please try again soon.'
        : 'هناك طلب مصادقة نشط. يرجى المحاولة بعد قليل.';

    this.sweetAlertService.warning(
      this.en === 'en' ? 'Active Request' : 'لا يمكن طلب رمز نفاذ الان',
      message,
      this.en === 'en' ? 'Ok' : 'حسناً'
    );

    // Note: We're not starting a retry timer here as it's handled in the component
  }

  private startRetryTimer(seconds: number) {
    let remainingSeconds = seconds;
    const timerInterval = setInterval(() => {
      this.ngZone.run(() => {
        remainingSeconds--;
        if (remainingSeconds <= 0) {
          clearInterval(timerInterval);
          this.sweetAlertService.warning(
            this.en === 'en' ? 'Ready to Try Again' : 'جاهز للمحاولة مرة أخرى',
            this.en === 'en'
              ? 'You can now start a new authentication request.'
              : 'يمكنك الآن بدء طلب مصادقة جديد.',
            this.en === 'en' ? 'Ok' : 'حسناً'
          );
        }
      });
    }, 1000);
  }

  private showErrorAlert(message: string) {
    this.sweetAlertService.error(
      this.en === 'en' ? 'Error' : 'خطأ',
      message,
      this.en === 'en' ? 'Dismiss' : 'إلغاء'
    ).then((res) => {
      if (res.isConfirmed) {
        window.location.reload();
      }
      if (res.isDismissed) {
        window.location.reload();
      }
    });
  }

  public showAuthenticationError(status: string): void {
    let title = this.en === 'en' ? 'Error' : 'خطأ';
    let message = '';
    const confirmButtonText = this.en === 'en' ? 'OK' : 'موافق';

    switch (status) {
      case 'CANCELLED':
        message =
          this.en === 'en'
            ? 'Authentication through Nafath was cancelled by the user.'
            : 'تم إلغاء عملية التحقق عبر نفاذ بواسطة المستخدم.';

        title = this.en === 'en' ? 'Info' : 'معلومات';
        break;
      case 'EXPIRED':
        message =
          this.en === 'en'
            ? 'The authentication process through Nafath has expired.'
            : 'انتهت صلاحية عملية التحقق عبر نفاذ.';
        break;
      case 'NOTFOUND':
        message =
          this.en === 'en'
            ? 'The authentication process through Nafath was not found.'
            : 'عملية التحقق عبر نفاذ غير موجودة.';
        break;
      case 'ERROR':
        message =
          this.en === 'en'
            ? 'An error occurred during the authentication process through Nafath.'
            : 'حدث خطأ أثناء عملية التحقق عبر نفاذ.';
        break;
      default:
        message =
          this.en === 'en'
            ? 'Unknown status during authentication through Nafath.'
            : 'حالة غير معروفة أثناء عملية التحقق عبر نفاذ.';
        break;
    }

    status == 'CANCELLED'
      ? this.dgaToasterService.info(title, message)
      : this.dgaToasterService.error(title, message);
  }
}
