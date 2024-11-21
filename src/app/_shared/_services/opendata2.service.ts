import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OpenDataService2 {
  private apiUrl = 'https://open.data.gov.sa/data/api/organizations';
  private organizationId = '34a5b638-71b4-4cc9-ae56-28583334ec77';

  constructor(private http: HttpClient) {}

  getOrganizationData(): Observable<any> {
    const params = new HttpParams()
      .set('version', '-1')
      .set('organization', this.organizationId);

    return this.http.get(this.apiUrl, { params, withCredentials: true });
  }
}
