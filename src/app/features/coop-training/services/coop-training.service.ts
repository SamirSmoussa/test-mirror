import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

export interface CooperativeTrainingRequest {
  requesterNameAr: string;
  requesterNameEn: string;
  requesterIdentityId: number;
  requesterBirthday: Date;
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
  startTrainingDate: Date;
  endTrainingDate: Date;
  graduationDate: Date;
  academicRegistryAttachment?: File;
  academicLetterAttachment?: File;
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

    if(environment.url === 'https://tst.swa.gov.sa'){

    const observable=this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSector`,{ 
      headers: this.headers,
      params: params 
    });
    observable.subscribe(
      (response) => console.log('Sectors response:', response),
      (error) => console.error('Error fetching sectors:', error)
    );
    
    return observable;
  }
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSector`);
  }

  //Get All Departments
  getAllDepartments(sectorId: number, language: number): Observable<[]> {
    let params = new HttpParams()
    .set('sectorId', sectorId.toString())
    .set('language', language.toString());
    
    if(environment.url === 'https://tst.swa.gov.sa'){
    const observable=this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupDepartment`,{ 
      headers: this.headers,
      params: params 
    });
    observable.subscribe(
      (response) => console.log('Sectors response:', response),
      (error) => console.error('Error fetching sectors:', error)
    );
    
    return observable;
  
  }
    return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupDepartment`);
  }

    //Get Qulaifications
    getQualifications(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable= this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupQualification`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupQualification`);
    }

    //Get Required Training area
    getRequiredTrainingList(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable=this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupRequiredTrainingArea`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupRequiredTrainingArea`);
    }

    //Get All Specialization
    getSpecialization(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable=this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSpecialization`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupSpecialization`);
    }

    //Get All Gender
    getAllGender(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable= this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupGender`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupGender`);
    }

    //Get All Universities
    getAllUniversities(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable= this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupUniversity`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetLookupUniversity`);
    }

    //Get All Cities
    getAllCities(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable=this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetKsaCity`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetKsaCity`);
    }
    
    //Get GPA Types
    getGPATypes(language: number): Observable<[]> {
      let params = new HttpParams()
      .set('language', language.toString());
      
      if(environment.url === 'https://tst.swa.gov.sa'){
      const observable= this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetGpaType`,{ 
        headers: this.headers,
        params: params 
      });
      observable.subscribe(
        (response) => console.log('Sectors response:', response),
        (error) => console.error('Error fetching sectors:', error)
      );
      
      return observable;
    }
      return this.http.get<[]>(`${this.baseUrl}/api/CooperativeTraining/GetGpaType`);
    }


    //Submit form
    saveCooperativeTraining(trainingData: CooperativeTrainingRequest): Observable<any> {
      // const url = `${this.baseUrl}/api/CooperativeTraining/SaveCooperativeTraining`;
      const url = `https://apitest.swcc.gov.sa/K2Intgration/api/CooperativeTraining/SaveCooperativeTraining`;
      
      // Set headers with API key
      const headers = new HttpHeaders({
        'API-Key': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ikpv'
      });
      
      // Create FormData object to handle multipart/form-data
      const formData = new FormData();
      
      // Add text fields to the form data
      formData.append('RequesterNameAr', trainingData.requesterNameAr);
      formData.append('RequesterNameEn', trainingData.requesterNameEn);
      formData.append('RequesterIdentityId', trainingData.requesterIdentityId.toString());
      formData.append('RequesterBirthday', trainingData.requesterBirthday.toISOString());
      formData.append('RequesterPhoneNumber', trainingData.requesterPhoneNumber);
      formData.append('RequesterEmail', trainingData.requesterEmail);
      formData.append('UniversityQualificationId', trainingData.universityQualificationId.toString());
      formData.append('SpecializationId', trainingData.specializationId.toString());
      formData.append('RequiredTrainingAreaId', trainingData.requiredTrainingAreaId.toString());
      formData.append('UniversityId', trainingData.universityId.toString());
      
      if (trainingData.otherUniversity) {
        formData.append('OtherUniversity', trainingData.otherUniversity);
      }
      
      formData.append('GpatypeId', trainingData.gpatypeId.toString());
      formData.append('Gpa', trainingData.gpa);
      formData.append('AreaId', trainingData.areaId.toString());
      formData.append('GenderId', trainingData.genderId.toString());
      formData.append('StartTrainingDate', trainingData.startTrainingDate.toISOString());
      formData.append('EndTrainingDate', trainingData.endTrainingDate.toISOString());
      formData.append('GraduationDate', trainingData.graduationDate.toISOString());
      
      // Add file attachments if they exist
      if (trainingData.academicRegistryAttachment) {
        formData.append('AcademicRegistryAttachment', trainingData.academicRegistryAttachment);
      }
      
      if (trainingData.academicLetterAttachment) {
        formData.append('AcademicLetterAttachment', trainingData.academicLetterAttachment);
      }
      
      return this.http.post(url, formData, { headers });
    }


}
