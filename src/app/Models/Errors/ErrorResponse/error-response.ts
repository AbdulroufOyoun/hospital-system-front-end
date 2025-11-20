/**
 * واجهة لاستجابة الأخطاء من API
 */
export interface ErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
  error?: string;
}

/**
 * واجهة لخطأ HTTP
 */
export interface HttpErrorResponse {
  error: ErrorResponse;
  status: number;
  statusText: string;
  message: string;
}
