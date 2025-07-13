import { Attachment } from './Attachment';

export interface AttachmentResponse {
  success: boolean;
  message: string;
  data: Attachment[];
}
