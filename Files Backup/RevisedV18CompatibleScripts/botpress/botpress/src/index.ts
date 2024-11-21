import { NewsData, NewsItem } from '../src/data/news';
import { OpenData, OpenDataItem } from './data/openData';
import { PatentsData, PatentsItem } from './data/patents';
import { RegulationsData, RegulationsItem } from './data/regulations';
import { ReportsData, ReportsItem } from './data/reports';

import { Client } from '@botpress/client';

const client = new Client({
  token: 'bp_pat_Dt44c5rs1b8FcqaGX162j4JXfmidQ3g6rRlG',
  botId: '79c561ad-5794-4a90-8612-a7947aa1799a',
  workspaceId: 'wkspace_01J5YTY9S7F7H166H987XPHHHA',
});

export class Main {
  private newsDataInstance!: NewsData;
  private PatentsDataInstance!: PatentsData;
  private ReportsDataInstance!: ReportsData;
  private OpenDataInstance!: OpenData;
  private RegulationInstance!: RegulationsData;

  private allNews!: any[];
  private allPatents!: any[];
  private allReportsEn!: any[];
  private allReportsAr!: any[];
  private allRegulations!: any[];

  private afterChangeNews!: NewsItem[];
  private afterChangePatents!: PatentsItem[];
  private afterChangeReports!: ReportsItem[];
  private allData!: Promise<OpenDataItem[]>;
  private afterChangeRegulations!: RegulationsItem[];

  constructor() {
    this.newsDataInstance = new NewsData();
    this.getAllNews();

    this.PatentsDataInstance = new PatentsData();
    this.getAllPatents();

    this.ReportsDataInstance = new ReportsData();
    this.allReportsEn = this.ReportsDataInstance.getAllReportsEn();
    this.allReportsAr = this.ReportsDataInstance.getAllReportsAr();
    this.getAllReports();

    this.OpenDataInstance = new OpenData();
    // this.getAllOpenData();

    this.RegulationInstance = new RegulationsData();
    this.getAllRegulations();
  }

  async upsertNewsTable(): Promise<void> {
    await client.upsertTableRows({
      table: 'NewsTable',
      keyColumn: 'NewsNo',
      rows: this.afterChangeNews,
    });
  }

  async upsertPatentsTable(): Promise<void> {
    await client.upsertTableRows({
      table: 'PatentsTable',
      keyColumn: 'PatentNo',
      rows: this.afterChangePatents,
    });
  }

  async upsertReportsTable(): Promise<void> {
    await client.upsertTableRows({
      table: 'ReportsTable',
      keyColumn: 'File Url English',
      rows: this.afterChangeReports,
    });
  }

  async upsertOpenDataTable(): Promise<void> {
    await client.upsertTableRows({
      table: 'OpenDataTable',
      keyColumn: 'XLSX_URL',
      rows: await this.allData,
    });
  }

  async upsertRegulationsTable(): Promise<void> {
    await client.upsertTableRows({
      table: 'RegulationsRulesAndDecisionsTable',
      keyColumn: 'id',
      rows: await this.afterChangeRegulations,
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
        Date: this.formatDate(item.dateEn),
        'URL English': `https://tst.swa.gov.sa/en/news/${item.id}`,
        'URL Arabic': `https://tst.swa.gov.sa/ar/news/${item.id}`,
        'Short Title English': item.shortTitle,
        'Short Title Arabic': item.shortTitleAr,
        'Title English': item.title,
        'Title Arabic': item.titleAr,
      }))
      .sort((a, b) => {
        return new Date(b.Date).getTime() - new Date(a.Date).getTime();
      });
    // console.log(this.afterChangeNews);
    this.upsertNewsTable();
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

  getAllReports() {
    this.afterChangeReports = this.allReportsEn
      .map((enReport, index) => {
        const arReport = this.allReportsAr[index];
        return {
          'Title English': enReport.description,
          'Title Arabic': arReport.description,
          'Description English': enReport.title,
          'Description Arabic': arReport.title,
          'File Url English': enReport.fileUrl,
          'File Url Arabic': arReport.fileUrl,
          Date: parseInt(enReport.date),
        };
      })
      .sort((a, b) => b.Date - a.Date);
    // console.log(this.afterChangeReports);
    this.upsertReportsTable();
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
    }));
    // console.log(this.afterChangeRegulations);
    this.upsertRegulationsTable();
  }
}

new Main();
