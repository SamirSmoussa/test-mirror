import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, map } from 'rxjs';
import { User } from '../_models/user';
import { UserModel } from '../_models/user-model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  baseUrl = environment.apiUrl;
  // BehaviorSubject is a type of Subject, a special type of Observable that allows values to be multicasted to many Observers.
  private currentUserSource = new BehaviorSubject<User | null>(null);
  // $ is a convention that indicates currentUser$ is an Observable
  currentUser$ = this.currentUserSource.asObservable();

  // private currentUserModelSource = new BehaviorSubject<UserModel | null>(null);
  // currentUserModel$ = this.currentUserModelSource.asObservable();

  constructor(private http: HttpClient) {}

  // username: string;
  // password: string;
  // recaptchaToken: string;
  getOTP(model: any) {
    return this.http.post<any>(this.baseUrl + 'account/getOTP', model).pipe(
      map((response: any) => {
        console.log(response);
        return response;
      })
    );
  }

  // username: string;
  // recaptchaToken: string;
  getOTPForRegistration(model: any) {
    return this.http
      .post<any>(
        this.baseUrl +
          `account/getOTPForRegistration?phoneNumber=${model.phoneNumber}&recaptchaToken=${model.recaptchaToken}`,
        {}
      )
      .pipe(
        map((response: any) => {
          console.log(response);
          return response;
        })
      );
  }

  // phoneNumber: string;
  // code: string;
  loginWithPhoneNumberAndCode(model: any) {
    console.log(model);
    const formData = new HttpParams().set('phoneNumber', model.phoneNumber).set('code', model.code);
    return this.http.post<User>(this.baseUrl + 'account/login-with-code', formData).pipe(
      map((response: User) => {
        const user = response;
        // console.log(user);
        if (user) {
          this.setCurrentUser(user);
        }
      })
    );
  }

  // This method is used to login the user
  login(model: any) {
    return this.http.post<User>(this.baseUrl + 'account/login', model).pipe(
      map((response: User) => {
        const user = response;
        // console.log(user);
        if (user) {
          this.setCurrentUser(user);
        }
      })
    );
  }

  register(model: any) {
    return this.http.post<User>(this.baseUrl + 'account/register', model).pipe(
      map((user) => {
        if (user) {
          this.setCurrentUser(user);
        }
      })
    );
  }

  isUsernameExist(username: string, recaptchaToken: string) {
    return this.http.post<any>(
      this.baseUrl +
        `account/isUsernameExist?username=${username}&recaptchaToken=${recaptchaToken}`,
      {}
    );
  }

  isMobileExist(phoneNumber: string) {
    return this.http.post<any>(
      this.baseUrl + `account/isMobileExist?phoneNumber=${phoneNumber}`,
      {}
    );
  }

  loginAsPersonalOrBusiness(companyId: string) {
    // console.log('model');
    // const formData = this.createFormData(model);
    const formData = new FormData();
    formData.append('companyId', companyId);
    return this.http.post<User>(this.baseUrl + 'account/LoginAsPersonalOrBusiness', formData).pipe(
      map((user: User) => {
        if (user) {
          // console.log('user');
          // console.log(user);
          user.islogedinasCompany = false;
          user.islogedinasCompany = user.chosenCompany ? true : false;
          this.setCurrentUser(user);
          // return user;
        }
      })
    );
  }

  // This method is used to set the current user in the BehaviorSubject
  setCurrentUser(user: User) {
    if (!user.roles || user.roles.length === 0) {
      const decodedToken = this.getDecodedToken(user.token);
      const roles = decodedToken.role;
      user.roles = Array.isArray(roles) ? roles : roles ? [roles] : [];
    }
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSource.next(user);
  }

  // This method is used to remove the current user from the BehaviorSubject and local storage
  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('remainingSeconds');
    localStorage.removeItem('registerremainingSeconds');
    this.currentUserSource.next(null);
  }

  getInitials(name: string): string {
    if (!name) return '';
    const names = name.split(' ');
    const initials = names.map((name) => name.charAt(0).toUpperCase()).join('');
    return initials.substring(0, 2); // Get only the first 2 initials
  }

  getInitialsFirstTwoLetters(name: string): string {
    if (!name) return '';
    const initials = name.substring(0, 2).toUpperCase();

    return initials;
  }

  getDecodedToken(token: string) {
    //we're getting the middle part of the token which is the payload including the roles
    return JSON.parse(atob(token.split('.')[1]));
  }

  private createFormData(model: any): FormData {
    const formData = new FormData();
    Object.keys(model).forEach((key) => {
      const value = (model as any)[key];
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });
    return formData;
  }

  //   HEADER:ALGORITHM & TOKEN TYPE

  // {
  //   "alg": "HS512",
  //   "typ": "JWT"
  // }
  // PAYLOAD:DATA

  // {
  //   "nameid": "admin",
  //   "role": [
  //     "Moderator",
  //     "Admin"
  //   ],
  //   "nbf": 1718479079,
  //   "exp": 1719083879,
  //   "iat": 1718479079
  // }
  // VERIFY SIGNATURE

  // HMACSHA512(
  //   base64UrlEncode(header) + "." +
  //   base64UrlEncode(payload),

  // your-256-bit-secret

  // ) secret base64 encoded
}
