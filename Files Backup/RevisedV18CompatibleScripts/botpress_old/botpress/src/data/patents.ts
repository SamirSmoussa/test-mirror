export interface PatentsItem {
  id: number;
  'Title English': string;
  'Title Arabic': string;
  'Type English': string;
  'Type Arabic': string;
  'Status English': string;
  'Status Arabic': string;
  Date: number;
  URL: string;
}

export class PatentsData {
  async getAllPatents(): Promise<any[]> {
    const temp = await fetch(
      'http://localhost:4200/api/server/get-patents'
    ).then((res) => res.json());
    return temp;
  }
}
