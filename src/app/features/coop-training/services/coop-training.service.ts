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
  LocationID: number;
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
  candidateCVAttachment: File;
}

@Injectable({
  providedIn: 'root'
})
export class CoopTrainingService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }



  //Get All Sectors
  getSectors(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupSector`);
  }

  //Get All Departments
  getAllDepartments(sectorId: number): Observable<[]> {
    const params = new HttpParams()
      .set('sectorId', sectorId.toString())

    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupDepartment`, {
      params: params,
    });
  }

  //Get Qulaifications
  getQualifications(): Observable<[]> {


    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupQualification`);
  }

  //Get Required Training area
  getRequiredTrainingList(): Observable<[]> {

    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupRequiredTrainingArea`);
  }

  //Get All Specialization
  getSpecialization(): Observable<[]> {

    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupSpecialization`);
  }


  //Get All Gender
  // Get All Gender
  getAllGender(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupGender`);
  }

  // Get All Universities
  getAllUniversities(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetLookupUniversity`);
  }

  // Get All Cities
  getAllCities(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetKsaCity`);
  }

  // Get GPA Types
  getGPATypes(): Observable<[]> {
    return this.http.get<[]>(`${this.baseUrl}/api/CoopTraining/GetGpaType`);
  }

  // Submit Cooperative Training Form
  saveCooperativeTraining(formData: any): Observable<any> {
    console.log('Training data:', formData);
    return this.http.post(`${this.baseUrl}/api/CoopTraining/SaveCooperativeTraining`, formData);
  }

  getLocation(): Observable<any> {
    return this.http.get(`${this.baseUrl}/api/CoopTraining/GetLookupLocation`);
  }



}
