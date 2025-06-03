import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

export interface CooperativeTrainingRequest {
  requesterNameAr: string;
  requesterNameEn: string;
  requesterIdentityId: number;
  requesterBirthday: string;
  requesterPhoneNumber: string;
  requesterEmail: string;
  universityQualificationId: number;
  specializationId: number;
  requiredTrainingAreaId: number;
  universityId: number;
  otherUniversity?: string;
  gpatypeId: number;
  gpa: string;
  areaId: number;
  genderId: number;
  startTrainingDate: string;
  endTrainingDate: string;
  graduationDate: string;
  academicRegistryAttachment: File;
  academicLetterAttachment: File;
}

@Injectable({
  providedIn: 'root'
})
export class CoopTrainingService {
  private baseUrl = environment.url;

  constructor(private http: HttpClient) { }

  private authHeader = 'Basic ' + btoa('devatit' + ':' + 'S7aging$2025');
  private headers = new HttpHeaders({
    'Authorization': this.authHeader
  });

  //Get All Sectors
  getSectors(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      console.log(environment.url)

      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupSector`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupSector`);
  }

  //Get All Departments
  getAllDepartments(sectorId: number, language: number): Observable<[]> {
    let params = new HttpParams()
      .set('sectorId', sectorId.toString())
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupDepartment`, {
        headers: this.headers,
        params: params
      });
      return observable;

    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupDepartment`);
  }

  //Get Qulaifications
  getQualifications(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupQualification`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupQualification`);
  }

  //Get Required Training area
  getRequiredTrainingList(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupRequiredTrainingArea`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupRequiredTrainingArea`);
  }

  //Get All Specialization
  getSpecialization(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupSpecialization`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupSpecialization`);
  }

  //Get All Gender
  getAllGender(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupGender`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupGender`);
  }

  //Get All Universities
  getAllUniversities(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupUniversity`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetLookupUniversity`);
  }

  //Get All Cities
  getAllCities(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetKsaCity`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetKsaCity`);
  }

  //Get GPA Types
  getGPATypes(language: number): Observable<[]> {
    let params = new HttpParams()
      .set('language', language.toString());

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetGpaType`, {
        headers: this.headers,
        params: params
      });
      return observable;
    }
    return this.http.get<[]>(`${this.baseUrl}/proxy/api/CooperativeTraining/GetGpaType`);
  }


  //Submit form
  saveCooperativeTraining(formData: any): Observable<any> {
    console.log('Training data:', formData);



    if (environment.url === 'https://tst.swa.gov.sa') {
      return this.http.post(`${this.baseUrl}/proxy/api/CooperativeTraining/SaveCooperativeTraining`, formData, {
        headers: this.headers
      });
    }
    return this.http.post(`${this.baseUrl}/proxy/api/CooperativeTraining/SaveCooperativeTraining`, formData);


  }


}
