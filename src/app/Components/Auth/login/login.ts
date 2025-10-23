import { AuthService } from './../../../Services/auth-service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Alert } from '../../alert/alert';
import { Router } from '@angular/router';
import { Loader } from '../../loader/loader';

@Component({
  selector: 'app-login',
  imports: [FormsModule, Alert, Loader],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginData = { email: '', password: '' };
  alertMessage: string = '';
  alertType: 'success' | 'danger' | 'info' | 'warning' = 'success';
  isLoading: boolean = false;

  constructor(private router: Router, private auth: AuthService) {}

  onLogin(form: any) {
    if (form.valid) {
      const savedUser = localStorage.getItem('registeredUser');
      if (savedUser) {
        const user = JSON.parse(savedUser);

        if (user.email === this.loginData.email && user.password === this.loginData.password) {
          this.isLoading = true;
          this.alertMessage = 'Login successful!';
          this.alertType = 'success';
          this.auth.login(this.loginData.email, this.loginData.password);
          setTimeout(() => {
            this.isLoading = false;
            this.router.navigate(['posts']);
          }, 3000);
        } else {
          this.alertMessage = 'Invalid credentials!';
          this.alertType = 'danger';
        }
      } else {
        this.alertMessage = 'No registered user found. Please register first.';
        this.alertType = 'warning';
      }
    }
  }
}
