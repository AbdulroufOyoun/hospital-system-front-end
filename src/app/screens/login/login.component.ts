import { Component, OnInit } from '@angular/core';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/services/API/data.service';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { LoadingService } from 'src/app/services/loading/loading.service';
import { Alert } from 'src/app/Models/alert';
import { FullLoginResponse } from 'src/app/Models/Register/FullLogin/full-login-response';
import { HttpErrorResponse } from 'src/app/Models/Errors/ErrorResponse/error-response';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  myForm!: FormGroup;
  loginForm!: Login;
  isLoading = false;
  alerts!: Alert[];

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router,
    private loadingService: LoadingService
  ) {}

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }

  ngOnInit() {
    this.myForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
    this.loadingService.loading$.subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
  }

  onSubmit(form: FormGroup) {
    this.loadingService.show();
    this.loginForm = {
      email: form.value.email,
      password: form.value.password,
    };
    this.dataService.login(this.loginForm).subscribe({
      next: (res: FullLoginResponse) => {
        localStorage.setItem('user', btoa(JSON.stringify(res.data)));
        this.dataService.user$.next(res.data);
        this.dataService.userToken$ = res.data.token;
        this.dataService.updateLoginStatus();
        this.loadingService.hide();
        this.router.navigate(['/dashboard']);
      },
      error: (error: HttpErrorResponse) => {
        this.loadingService.hide();
        this.alerts = [
          {
            type: 'danger',
            message:
              error.error?.message ||
              'Login failed. Please check your credentials.',
          },
        ];
      },
    });
  }
}
