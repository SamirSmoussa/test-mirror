export interface OpenDataItem {
  'Title English': string;
  'Title Arabic': string;
  'XLSX_Description English': string;
  'XLSX_Description Arabic': string;
  XLSX_URL: string;
  'CSV_Description English': string;
  'CSV_Description Arabic': string;
  CSV_URL: string;
}

export class OpenData {
  openData: OpenDataItem[] = [];

  async getAllData(): Promise<OpenDataItem[]> {
    const list = await fetch(
      'https://open.data.gov.sa/data/api/organizations?version=-1&organization=34a5b638-71b4-4cc9-ae56-28583334ec77'
    ).then((res) => res.json());
    // console.log(list.datasets.length);
    for (let i = 0; i < list.datasets.length; i++) {
      const temp = await fetch(
        `https://open.data.gov.sa/data/api/datasets/resources?version=-1&dataset=${list.datasets[i].id}`
      ).then((res) => res.json());
      //   console.log(temp.resources);
      for (const resource of temp.resources) {
        if (resource.format === 'XLSX') var XLSXResource = resource;
        else if (resource.format === 'CSV') var CSVResource = resource;
      }

      this.openData.push({
        'Title English': list.datasets[i].titleEn,
        'Title Arabic': list.datasets[i].titleAr,
        'XLSX_Description English': XLSXResource.descriptionEn,
        'XLSX_Description Arabic': XLSXResource.descriptionAr,
        XLSX_URL: XLSXResource.downloadUrl,
        'CSV_Description English': CSVResource.descriptionEn,
        'CSV_Description Arabic': CSVResource.descriptionAr,
        CSV_URL: CSVResource.downloadUrl,
      });
    }
    // console.log(this.openData);
    return this.openData;
  }
}
