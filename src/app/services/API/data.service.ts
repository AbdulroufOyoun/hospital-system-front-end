import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private httpClient: HttpClient) {}
  headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  Url: string = 'http://127.0.0.1:8000/api/';

  login(data: Login) {
    return this.httpClient.post<LoginResponse>(this.Url + 'login', data, {
      headers: this.headers,
    });
  }

  private IsLoggedIn = new BehaviorSubject<boolean>(false);
  status() {
    const localData: any = localStorage.getItem('user');
    if (!localData) {
      this.IsLoggedIn.next(false);
      console.log('User not logged in ');
    } else {
      const userObj = JSON.parse(localData);
      const token_expires_at = new Date(userObj.token_expires_at);
      const current_date = new Date();
      if (token_expires_at > current_date) {
        this.IsLoggedIn.next(true);
      } else {
        this.IsLoggedIn.next(false);
        console.log('Token Expires!!');
      }
    }
    return this.IsLoggedIn.asObservable();
  }
}
