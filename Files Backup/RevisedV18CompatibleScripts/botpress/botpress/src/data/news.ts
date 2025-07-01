import path from 'path';

export interface NewsItem {
  NewsNo: number;
  'Short Title English': string;
  'Short Title Arabic': string;
  'Title English': string;
  'Title Arabic': string;
  Date: string;
  'URL English': string;
  'URL Arabic': string;
}

export class NewsData {
  private newsData!: any[];
  constructor() {}

  async getAllNews(): Promise<any[]> {
    const temp = await fetch('https://e-services-api.swa.gov.sa/api/news/news-for-nahla').then(
      (res) => res.json()
    );
    return temp;
  }
}
