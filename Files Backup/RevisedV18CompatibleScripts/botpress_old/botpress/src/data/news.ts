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
    const temp = await fetch('http://localhost:4200/api/server/get-news').then(
      (res) => res.json()
    );
    return temp;
  }
}
