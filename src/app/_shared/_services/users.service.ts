import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User } from '../_models/user';
import { RegisterUserModel, UserModel } from '../_models/user-model';
import { Observable, map, of } from 'rxjs';
import { PaginatedResult } from '../_models/pagination';
import { UserParams } from '../_models/userParams';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  baseUrl = environment.apiUrl;
  users: UserModel[] = [];

  constructor(private http: HttpClient) {}

  getUsers(): Observable<UserModel[]> {
    // return this.http.get<UserModel[]>(this.baseUrl + 'users/');
    return this.http.get<UserModel[]>(this.baseUrl + 'admin/users-with-roles/');
  }
  getUser(username: String) {
    return this.http.get<UserModel>(this.baseUrl + 'users/user/' + username);
  }

  updateUser(userModel: UserModel) {
    return this.http.put(this.baseUrl + 'users', userModel);
  }

  addUser(userModel: RegisterUserModel): Observable<UserModel> {
    return this.http.post<UserModel>(this.baseUrl + 'account/register', userModel);
  }

  toggleUserStatus(username: string, isActive: boolean) {
    return this.http.put(`${this.baseUrl}users/toggle-status?username=${username}&isActive=${isActive}`, {});
  }

  getRoles(): Observable<{ id: number; name: string }[]> {
    return this.http.get<{ id: number; name: string }[]>(this.baseUrl + 'admin/roles');
  }

  updateUserRoles(username: string, roles: string[]): Observable<void> {
    const params = new HttpParams().set('roles', roles.join(','));
    return this.http.post<void>(`${this.baseUrl}admin/edit-roles/${username}`, {}, { params });
  }

  // -------- NOT USE METHODS -------- //

  // paginatedResult: PaginatedResult<UserModel[]> = new PaginatedResult<UserModel[]>(); // to store the paginated users

  // Paginated
  getUsersPaginated(userParams: UserParams) {
    let params = this.getPaginationHeaders(userParams.pageNumber, userParams.pageSize);

    params = params.append('minAge', userParams.minAge.toString());
    params = params.append('maxAge', userParams.maxAge.toString());

    return this.getPaginatedResult<UserModel[]>(this.baseUrl + 'users', params);
  }

  private getPaginatedResult<T>(url: string, params: HttpParams) {
    const paginatedResult: PaginatedResult<T> = new PaginatedResult<T>();
    return this.http.get<T>(url, { observe: 'response', params }).pipe(
      map((response) => {
        if (response.body) {
          paginatedResult.result = response.body;
        }
        const pagination = response.headers.get('Pagination');
        if (pagination) {
          paginatedResult.pagination = JSON.parse(pagination);
        }
        return paginatedResult;
      })
    );
  }

  private getPaginationHeaders(pageNumber: number, pageSize: number) {
    let params = new HttpParams();

    params = params.append('pageNumber', pageNumber.toString());
    params = params.append('pageSize', pageSize.toString());

    return params;
  }

  updateUserOld(userModel: UserModel) {
    return this.http.put(this.baseUrl + 'users', userModel).pipe(
      map(() => {
        const index = this.users.indexOf(userModel);
        this.users[index] = { ...this.users[index], ...userModel }; // update the user in the array of existing local list
      })
    );
  }
}
