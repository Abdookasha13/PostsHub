import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isUserLoged: BehaviorSubject<boolean>;

  constructor() {
    const initialState =
      typeof window !== 'undefined' && localStorage.getItem('userToken') ? true : false;

    this.isUserLoged = new BehaviorSubject<boolean>(initialState);
  }

  login(email: string, password: string) {
    const token = '22222';
    if (typeof window !== 'undefined') {
      localStorage.setItem('userToken', token);
      this.isUserLoged.next(true);
    }
  }

  logOut() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('userToken');
      this.isUserLoged.next(false);
    }
  }

  get checkUserLoged(): boolean {
    return typeof window !== 'undefined' && !localStorage.getItem('userToken');
  }
}
