import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ErrorResponse } from 'src/app/Models/Errors/ErrorResponse/error-response';

/**
 * خدمة مركزية لمعالجة الأخطاء
 */
@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  constructor(private router: Router) {}

  /**
   * معالجة أخطاء HTTP
   * @param error خطأ HTTP
   * @returns رسالة خطأ واضحة للمستخدم
   */
  handleHttpError(error: HttpErrorResponse): string {
    if (!error || !error.error) {
      return 'An unexpected error occurred. Please try again.';
    }

    const errorResponse = error.error as ErrorResponse;

    // معالجة أخطاء محددة حسب status code
    switch (error.status) {
      case 400:
        return this.handleBadRequest(errorResponse);
      case 401:
        return this.handleUnauthorized();
      case 403:
        return this.handleForbidden();
      case 404:
        return this.handleNotFound(errorResponse);
      case 422:
        return this.handleValidationError(errorResponse);
      case 500:
        return this.handleServerError(errorResponse);
      default:
        return errorResponse.message || 'An error occurred. Please try again.';
    }
  }

  /**
   * معالجة خطأ 400 (Bad Request)
   */
  private handleBadRequest(errorResponse: ErrorResponse): string {
    if (errorResponse.message) {
      return errorResponse.message;
    }
    return 'Invalid request. Please check your input and try again.';
  }

  /**
   * معالجة خطأ 401 (Unauthorized)
   */
  private handleUnauthorized(): string {
    // إعادة توجيه للصفحة الرئيسية بعد فترة قصيرة
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
    return 'Your session has expired. Please login again.';
  }

  /**
   * معالجة خطأ 403 (Forbidden)
   */
  private handleForbidden(): string {
    return 'You do not have permission to perform this action.';
  }

  /**
   * معالجة خطأ 404 (Not Found)
   */
  private handleNotFound(errorResponse: ErrorResponse): string {
    if (errorResponse.message) {
      return errorResponse.message;
    }
    return 'The requested resource was not found.';
  }

  /**
   * معالجة خطأ 422 (Validation Error)
   */
  private handleValidationError(errorResponse: ErrorResponse): string {
    if (errorResponse.errors) {
      // جمع جميع رسائل التحقق
      const errorMessages = Object.values(errorResponse.errors)
        .flat()
        .join(', ');
      return `Validation failed: ${errorMessages}`;
    }
    return (
      errorResponse.message || 'Validation failed. Please check your input.'
    );
  }

  /**
   * معالجة خطأ 500 (Server Error)
   */
  private handleServerError(errorResponse: ErrorResponse): string {
    return errorResponse.message || 'Server error. Please try again later.';
  }

  /**
   * معالجة أخطاء الشبكة
   * @param error خطأ الشبكة
   * @returns رسالة خطأ واضحة
   */
  handleNetworkError(error: Error): string {
    if (
      error.message.includes('NetworkError') ||
      error.message.includes('Failed to fetch')
    ) {
      return 'Network error. Please check your internet connection and try again.';
    }
    return 'An unexpected error occurred. Please try again.';
  }

  /**
   * الحصول على رسالة خطأ آمنة للمستخدم
   * @param error أي نوع من الأخطاء
   * @returns رسالة خطأ واضحة
   */
  getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      return this.handleHttpError(error);
    }
    if (error instanceof Error) {
      return this.handleNetworkError(error);
    }
    return 'An unexpected error occurred. Please try again.';
  }
}
