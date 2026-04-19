import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TarasulDocumentRequest } from '../_models/tarasul-document-request.interface';
import { map, Observable } from 'rxjs';
import { TarasulDocumentResponse } from '../_models/tarasul-document-response.interface';

@Injectable({
  providedIn: 'root'
})
export class TarasulDocumentStatusService {
  private baseUrl!: string;
  private apiBaseUrl!: string;

  constructor(private http: HttpClient) {
    // if (environment.production || environment.staging) {
    //   this.baseUrl = environment.url;
    // }
    // else {
    //   this.baseUrl = "https://tst.swa.gov.sa";
    // }
    this.apiBaseUrl = environment.apiUrl;
  }
  // private authHeader = 'Basic ' + btoa('devatit' + ':' + 'S7aging$2025');
  // private headers = new HttpHeaders({
  //   'Authorization': this.authHeader
  // });

  // tarasulGetDocumentStatusOld(params: TarasulDocumentRequest): Observable<any> {
  //   let httpParams = new HttpParams();
  //   Object.entries(params).forEach(([key, value]) => {
  //     if (value !== undefined && value !== null) {
  //       httpParams = httpParams.set(key, String(value));
  //     }
  //   });
  //   // Set response type to text to avoid automatic JSON parsing
  //   const options = {
  //     headers: this.headers,
  //     params: httpParams,
  //     responseType: 'text' as 'json'
  //   };
  //   const endpoint = `${this.baseUrl}/proxy/api/GetDocumentStatus`;
  //   if (environment.url === 'https://tst.swa.gov.sa') {
  //     return this.http.get<TarasulDocumentResponse>(endpoint, options).pipe(
  //       map((response:any) =>  {
  //         try {
  //           return JSON.parse(response);
  //         } catch {
  //           return response;
  //         }
  //       })
  //     );
  //   }

  //   return this.http.get<TarasulDocumentResponse>(endpoint, options).pipe(
  //     map((response:any) =>  {
  //       try {
  //         return JSON.parse(response);
  //       } catch {
  //         return response;
  //       }
  //     })
  //   );
  // }

     
  tarasulGetDocumentStatus(params: TarasulDocumentRequest): Observable<TarasulDocumentResponse> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        httpParams = httpParams.set(key, String(value));
      }
    });
    return this.http.get<TarasulDocumentResponse>(
      `${this.apiBaseUrl}/api/Tarasul/GetDocumentStatusV2`,
      {
        params:httpParams,
        // responseType: 'text' as 'json'
      }
    );
  }

   tarasulGetExternalDepartmentList(): Observable<any> {
    const endpoint = `${this.apiBaseUrl}/api/Tarasul/GetExternalDepartmentList`;

    return this.http.get(endpoint, { responseType: 'text' as 'json' }).pipe(
      map((response: any) => this.parseExternalDepartmentResponse(response))
    );
  }
  

  // tarasulGetExternalDepartmentList_Old(): Observable<any> {
  //   const endpoint = `${this.baseUrl}/proxy/api/GetExternalDepartmentList`;

  //   // Set response type to text to avoid automatic JSON parsing
  //   const options = {
  //     headers: this.headers,
  //     responseType: 'text' as 'json'
  //   };

  //   if (environment.url === 'https://tst.swa.gov.sa') {
  //     return this.http.get(endpoint, options).pipe(
  //       map((response: any) => this.parseExternalDepartmentResponse(response))
  //     );
  //   }

  //   return this.http.get(endpoint, { responseType: 'text' as 'json' }).pipe(
  //     map((response: any) => this.parseExternalDepartmentResponse(response))
  //   );
  // }

  private parseExternalDepartmentResponse(response: any): any {
    if (typeof response !== 'string') {
      return response;
    }

    try {
      // Step 1: Replace single quotes with double quotes
      let fixedResponse = response.replace(/'/g, '"');

      // Step 2: Remove control characters that are invalid in JSON
      fixedResponse = fixedResponse.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');

      // Step 3: Fix any unescaped backslashes
      fixedResponse = fixedResponse.replace(/([^\\])\\([^"\\])/g, '$1\\\\$2');

      // Step 4: Fix JSON keys and values that have spaces or special characters
      fixedResponse = fixedResponse.replace(/([a-zA-Z0-9_]+)(\s*:)/g, '"$1"$2');

      // Parse the cleaned JSON string
      const parsedData = JSON.parse(fixedResponse);

      // If successful, return the parsed data
      return parsedData;
    } catch (error) {
      console.error("Error parsing response:", error);
      console.log("Problematic response:", response);

      // Fallback parsing approach
      try {
        // Try a more advanced approach for severe corruption
        // Extract just the DEPTLIST array by finding its pattern
        const match = response.match(/'DEPTLIST'\s*:\s*\[(.*)\]/s);
        if (match && match[1]) {
          // Get just the array content
          let arrayContent = match[1];

          // Replace single quotes with double quotes but preserve escaped ones
          arrayContent = arrayContent.replace(/([^\\])'/g, '$1"').replace(/^'/, '"');

          // Remove control characters
          arrayContent = arrayContent.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');

          // Try to parse just the array
          const deptArray = JSON.parse('[' + arrayContent + ']');

          // Return in the original structure
          return { DEPTLIST: deptArray };
        }
      } catch (fallbackError) {
        console.error("Fallback parsing also failed:", fallbackError);
      }

      // If all parsing fails, return an empty structure
      return { DEPTLIST: [] };
    }
  }

}