import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Router } from '@angular/router';
import { DataService } from './services/API/data.service';
import { LoginResponse } from './Models/Register/Login/LoginResponse.model';
import { ErrorHandlerService } from './services/error/error-handler.service';

/**
 * Interceptor لإضافة Authorization header ومعالجة الأخطاء
 */
@Injectable()
export class AuthInterceptorInterceptor implements HttpInterceptor {
  constructor(
    private dataService: DataService,
    private router: Router,
    private errorHandler: ErrorHandlerService
  ) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<LoginResponse>> {
    const token = this.dataService.userToken$;

    // إضافة Authorization header إذا كان هناك token
    if (
      token &&
      !request.url.includes('/login') &&
      !request.url.includes('/signUp')
    ) {
      const modifiedReq = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
      return next.handle(modifiedReq).pipe(
        // Retry مرة واحدة للطلبات الفاشلة
        retry(1),
        catchError((error: HttpErrorResponse) => {
          // معالجة token expiration
          if (error.status === 401) {
            this.dataService.clearUser();
            this.router.navigate(['/login'], {
              queryParams: { returnUrl: this.router.url },
            });
          }
          return throwError(() => error);
        })
      );
    }

    return next.handle(request).pipe(
      retry(1),
      catchError((error: HttpErrorResponse) => {
        return throwError(() => error);
      })
    );
  }
}
