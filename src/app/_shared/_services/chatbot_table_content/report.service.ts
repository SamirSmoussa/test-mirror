import { Injectable } from '@angular/core';
import { DgaReportsComponent } from 'src/app/dga-reports/dga-reports.component';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private dgaInstance: DgaReportsComponent;

  constructor(private dgaReportComponent: DgaReportsComponent) {
    this.dgaInstance = dgaReportComponent;
  }

  getReportsData(): any[] {
    return this.dgaInstance.getallReports();
  }
}
