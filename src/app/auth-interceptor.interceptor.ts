import { inject, Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaderResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './services/API/data.service';
import { LoginResponse } from './Models/Register/Login/LoginResponse.model';

@Injectable()
export class AuthInterceptorInterceptor implements HttpInterceptor {
  constructor(private dataService: DataService) {}
  // dataService = inject(DataService);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<LoginResponse>> {
    try {
      let token: string = this.dataService.userToken$;
      let modifiedReq: any = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
      return next.handle(modifiedReq);
    } catch (err) {
      console.error('token not exist');
      return next.handle(request);
    }
  }
}
