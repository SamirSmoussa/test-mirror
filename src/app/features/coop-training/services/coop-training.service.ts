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



  //Get All Sectors
  getSectors(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSector`);
  }

  //Get All Departments
  getAllDepartments(sectorId: number): Observable<[]> {
    const params = new HttpParams()
      .set('sectorId', sectorId.toString())

    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupDepartment`, {
      params: params,
    });
  }

  //Get Qulaifications
  getQualifications(): Observable<[]> {


    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupQualification`);
  }

  //Get Required Training area
  getRequiredTrainingList(): Observable<[]> {

    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupRequiredTrainingArea`);
  }

  //Get All Specialization
  getSpecialization(): Observable<[]> {

    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSpecialization`);
  }


  //Get All Gender
  // Get All Gender
  getAllGender(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupGender`);
  }

  // Get All Universities
  getAllUniversities(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupUniversity`);
  }

  // Get All Cities
  getAllCities(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetKsaCity`);
  }

  // Get GPA Types
  getGPATypes(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetGpaType`);
  }

  // Submit Cooperative Training Form
  saveCooperativeTraining(formData: any): Observable<any> {
    console.log('Training data:', formData);
    return this.http.post(`${this.baseUrl}/api/CooperativeTraining/SaveCooperativeTraining`, formData);
  }



}
