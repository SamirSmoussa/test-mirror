import { NewsData, NewsItem } from '../src/data/news';
import { EServicesData, EServicesItem, Requirement } from './data/eservices';
import { OpenData, OpenDataItem } from './data/openData';
import { PatentsData, PatentsItem } from './data/patents';
import { RegulationsData, RegulationsItem } from './data/regulations';
import { ReportsData, ReportsItem } from './data/reports';

import { Client } from '@botpress/client';
// Staging
const client = new Client({
  token: 'bp_pat_Dt44c5rs1b8FcqaGX162j4JXfmidQ3g6rRlG',
  botId: '79c561ad-5794-4a90-8612-a7947aa1799a',
  workspaceId: 'wkspace_01J5YTY9S7F7H166H987XPHHHA',
});

// Production
// const client = new Client({
//   token: 'bp_pat_Dt44c5rs1b8FcqaGX162j4JXfmidQ3g6rRlG',
//   botId: 'b883d4f3-cd73-48bc-a919-7f6aabc52669',
//   workspaceId: 'wkspace_01J5YTY9S7F7H166H987XPHHHA',
// });

export class Main {
  //Staging
  private baseUrl = "https://tst.swa.gov.sa";
  //Production
  // private baseUrl = "https://www.swa.gov.sa";
  private newsDataInstance!: NewsData;
  private PatentsDataInstance!: PatentsData;
  private ReportsDataInstance!: ReportsData;
  private OpenDataInstance!: OpenData;
  private RegulationInstance!: RegulationsData;
  private EServicesInstance!: EServicesData;

  private allNews!: any[];
  private allPatents!: any[];
  private allReportsEn!: any[];
  private allReportsAr!: any[];
  private allRegulations!: any[];
  private allEServicesData!: Promise<any[]>;

  private afterChangeNews!: NewsItem[];
  private afterChangePatents!: PatentsItem[];
  private ReportsTitle:string[]= ['Annual Reports', 'Specialized Reports', 'Research Papers', 'Guides'];
  private afterChangeReports: Array<ReportsItem[]> = [];
  // private afterChangeReports!: ReportsItem[];
  // private afterChangeAnnualReports!: ReportsItem[];
  // private afterChangeSpecializedReports!: ReportsItem[];
  // private afterChangeResearchReports!: ReportsItem[];
  private afterChangeRegulations!: RegulationsItem[];
  private allData!: Promise<OpenDataItem[]>;
  private allEServicesDataChanges!: EServicesItem[];

  constructor() {
    this.newsDataInstance = new NewsData();
    this.getAllNews();

    // this.PatentsDataInstance = new PatentsData();
    // this.getAllPatents();

    // this.ReportsDataInstance = new ReportsData();
    // this.allReportsEn = this.ReportsDataInstance.getAllReportsEn();
    // this.allReportsAr = this.ReportsDataInstance.getAllReportsAr();
    // this.getAllReports();

    // this.OpenDataInstance = new OpenData();
    // this.getAllOpenData();

    // this.RegulationInstance = new RegulationsData();
    // this.getAllRegulations();

    // this.EServicesInstance = new EServicesData();
    // this.getAllEServices();

  }

  async upsertNewsTable(): Promise<void> {
    //Delete all the existing rows so that if the new data doesn't have a specific row which is present 
    //in the table, that particular row will be flushed
    await client.deleteTableRows({
      table: 'NewsTable',
      deleteAllRows: true
    })
    await client.upsertTableRows({
      table: 'NewsTable',
      keyColumn: 'NewsNo',
      rows: this.afterChangeNews,
    });
  }

  async upsertPatentsTable(): Promise<void> {
    await client.deleteTableRows({
      table: 'PatentsTable',
      deleteAllRows: true
    })
    await client.upsertTableRows({
      table: 'PatentsTable',
      keyColumn: 'PatentNo',
      rows: this.afterChangePatents,
    });
  }

  async upsertReportsTable(title: string): Promise<void> {
    const tableName= `${title}Table`.replace(' ', '');
    await client.deleteTableRows({
      table: tableName,
      deleteAllRows: true
    })
    await client.upsertTableRows({
      table: tableName,
      keyColumn: 'File Url English',
      rows: this.afterChangeReports[this.ReportsTitle.indexOf(title)]
    });
  }

  async upsertOpenDataTable(): Promise<void> {
    await client.deleteTableRows({
      table: 'OpenDataTable',
      deleteAllRows: true
    })
    await client.upsertTableRows({
      table: 'OpenDataTable',
      keyColumn: 'XLSX_URL',
      rows: await this.allData,
    });
  }

  async upsertRegulationsTable(): Promise<void> {
    await client.deleteTableRows({
      table: 'RegulationsRulesAndDecisionsTable',
      deleteAllRows: true
    })
    await client.upsertTableRows({
      table: 'RegulationsRulesAndDecisionsTable',
      keyColumn: 'id',
      rows: await this.afterChangeRegulations,
    });
  }

  async upsertEServicesTable(): Promise<void> {
    await client.deleteTableRows({
      table: 'EServicesTable',
      deleteAllRows: true
    })

    await client.upsertTableRows({
      table: 'EServicesTable',
      keyColumn: 'Service Title English',
      rows: await this.allEServicesDataChanges,
    });
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  async getAllNews() {
    this.allNews = await this.newsDataInstance.getAllNews();
    this.afterChangeNews = this.allNews
      .map((item) => ({
        NewsNo: item.id,
        Date: this.formatDate(item.newsDate),
        'URL English': `${this.baseUrl}/en/news/${item.slug}`,
        'URL Arabic': `${this.baseUrl}/ar/news/${item.slug}`,
        'Short Title English': item.newsEn?.shortTitle || item.newsAr?.shortTitle || 'null',
        'Short Title Arabic': item.newsAr?.shortTitle || item.newsEn?.shortTitle || 'null',
        'Title English': this.stripHtml(item.newsEn?.title) || this.stripHtml(item.newsAr?.title) || 'null',
        'Title Arabic': this.stripHtml(item.newsAr?.title) || this.stripHtml(item.newsEn?.title) || 'null',
      }))
      .sort((a, b) => {
        return new Date(b.Date).getTime() - new Date(a.Date).getTime();
      });
    console.log(this.afterChangeNews);
    // this.upsertNewsTable();
  }

  stripHtml(html: any): string {
  if (!html) return '';
  
  // Remove HTML tags using regex
  return html
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
    .replace(/&amp;/g, '&') // Replace &amp; with &
    .replace(/&lt;/g, '<') // Replace &lt; with 
    .replace(/&gt;/g, '>') // Replace &gt; with >
    .replace(/&quot;/g, '"') // Replace &quot; with "
    .replace(/&#39;/g, "'") // Replace &#39; with '
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim(); // Trim whitespace
}

  async getAllPatents() {
    this.allPatents = await this.PatentsDataInstance.getAllPatents();
    this.afterChangePatents = this.allPatents
      .map((item) => ({
        ...item,
        PatentNo: item.id,
        Date: parseInt(item.date),
        URL: item.url,
        'Title English': item.TitleEn,
        'Title Arabic': item.TitleAr,
        'Type English': item.typeEn,
        'Type Arabic': item.typeAr,
        'Status English': item.statusEn,
        'Status Arabic': item.statusAr,
      }))
      .sort((a, b) => b.Date - a.Date);
    // console.log(this.allPatents);
    this.upsertPatentsTable();
  }

  // getAllReports() {
  //   for(const title of this.ReportsTitle){
  //   const tempValue = this.allReportsEn
  //     .filter(enReport => enReport.title === title)
  //     .map((enReport, index) => {
  //       console.log(enReport);
  //       console.log(index);
  //       const arReport = this.allReportsAr[index];
  //       console.log(arReport);
  //       return {
  //         'Title-1 English': enReport.description,
  //         'Title-1 Arabic': arReport.description,
  //         'Title-2 English': enReport.title,
  //         'Title-2 Arabic': arReport.title,
  //         'File Url English': enReport.fileUrl,
  //         'File Url Arabic': arReport.fileUrl,
  //         Date: parseInt(enReport.date),
  //       };
  //     })
  //     .sort((a, b) => b.Date - a.Date);
  //     this.afterChangeReports.push(tempValue);
  //   // console.log(this.afterChangeReports);
  //   // this.upsertReportsTable(title);
  //   }
  // }


  getAllReports() {
    for (const title of this.ReportsTitle) {
      const tempValue = this.allReportsEn
        .filter(enReport => enReport.title === title)
        .map(enReport => {
          // Find the index of the English report in the original array
          const originalIndex = this.allReportsEn.findIndex(report => 
            report.title === enReport.title && 
            report.description === enReport.description
          );
          
          // Get the corresponding Arabic report using the same index
          const arReport = this.allReportsAr[originalIndex];
  
          return {
            'Title-1 English': enReport.description + " \n " +  arReport.description,
            'Title-1 Arabic': arReport.description,
            'Title-2 English': enReport.title,
            'Title-2 Arabic': arReport.title,
            'File Url English': enReport.fileUrl,
            'File Url Arabic': arReport.fileUrl,
            Date: parseInt(enReport.date),
          };
        })
        .sort((a, b) => b.Date - a.Date);
  
      this.afterChangeReports.push(tempValue);
      // console.log(this.afterChangeReports);
      this.upsertReportsTable(title);
    }
  }

  getAllOpenData() {
    this.allData = this.OpenDataInstance.getAllData();
    this.upsertOpenDataTable();
  }


  getAllRegulations() {
    this.allRegulations = this.RegulationInstance.getAllRegulations();
    this.afterChangeRegulations = this.allRegulations.map((item) => ({
      id: parseInt(item.id),
      'Title English': item.TitleEn,
      'Title Arabic': item.TitleAr,
      'Category English': item.categoryEn,
      'Category Arabic': item.categoryAr,
      'Url English': this.baseUrl+'/assets/regulationsRules/'+item.id+'.pdf',
      'Url Arabic': this.baseUrl+'/assets/regulationsRules/'+item.id+'.pdf'
    }));
    // console.log(this.afterChangeRegulations);
    this.upsertRegulationsTable();
  }

 getAllEServices(){
    this.EServicesInstance.getAllEServices().then(async (data)=>{
      this.allEServicesDataChanges=data.map((services, index)=>(
        {
        'Category': services.category,
        'Service Title Arabic': services.serviceTitleAr,
        'Service Title English': services.serviceTitle,
        'Service Description English': services.serviceDescription,
        'Service Description Arabic': services.serviceDescriptionAr,
        'Service Type English': services.serviceType,
        'Service Type Arabic': services.serviceTypeAr,
        'Application Method English': services.applicationMethod,
        'Application Method Arabic': services.applicationMethodAr,
        'Duration English': services.duration,
        'Duration Arabic': services.durationAr,
        'Concerned Parties English': services.concernedParties,
        'Concerned Parties Arabic': services.concernedPartiesAr,
        'Contact Email': services.contactEmail,
        'Contact Number': services.contactNumber,
        'Url English': this.baseUrl+'/en/services/'+services.slug,
        'Url Arabic': this.baseUrl+'/ar/services/'+services.slug,
        'Beneficiaries English': services.beneficiaries,
        'Beneficiaries Arabic': services.beneficiariesAr
      }));
      this.upsertEServicesTable();
    }).catch((error) => {
      console.error('Error fetching EServices:', error);
    });
 }

}
//server search statitc dependency
//search eservices 



new Main();
