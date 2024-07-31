import { Component, OnInit } from '@angular/core';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
} from '@angular/forms';

import { Router } from '@angular/router';
import { DataService } from 'src/app/services/API/data.service';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { LoadingService } from 'src/app/services/loading/loading.service';
import { LoginError } from 'src/app/Models/Errors/Login/login-error';
// import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
interface Alert {
  type: string;
  message: string;
}

const ALERTS: Alert[] = [
  {
    type: 'success',
    message: 'This is an success alert',
  },
  {
    type: 'info',
    message: 'This is an info alert',
  },
  {
    type: 'warning',
    message: 'This is a warning alert',
  },
  {
    type: 'danger',
    message: 'This is a danger alert',
  },
  {
    type: 'primary',
    message: 'This is a primary alert',
  },
  {
    type: 'secondary',
    message: 'This is a secondary alert',
  },
  {
    type: 'light',
    message: 'This is a light alert',
  },
  {
    type: 'dark',
    message: 'This is a dark alert',
  },
];
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  myForm!: FormGroup;
  loginForm!: Login;
  isLoading = false;
  loginError!: LoginError;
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
    this.loginError = {
      email: null,
      password: null,
    };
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
    this.dataService.login(this.loginForm).subscribe(
      (res: LoginResponse) => {
        localStorage.setItem('user', btoa(JSON.stringify(res)));
        this.router.navigate(['/']);
        this.loadingService.hide();
      },
      (error: any) => {
        this.loadingService.hide();
        this.loginError = {
          email: error.error.errors.email,
          password: error.error.errors.password,
        };
        console.log(error.error.errors);
      }
    );
  }
}
