export interface IAttachment {
  id?: number;
  title: string;
  size: number;
  storedTitle: string;
}
export interface IAttachmentNew {
  id?: number;
  fileName: string;
  fileSize: number;
  objectKey: string;
  fileUrl: string;
  contentType: string;
  filePublicUrl?: string;
}
