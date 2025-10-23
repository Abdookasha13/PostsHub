import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Iuser } from '../../../Models/iuser';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Alert } from '../../alert/alert';
import { Loader } from '../../loader/loader';

@Component({
  selector: 'app-register',
  imports: [FormsModule, Alert, Loader],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  user: Iuser = {} as Iuser;
  previewImage: string | ArrayBuffer | null = null;
  alertMessage: string = '';
  alertType: 'success' | 'danger' | 'info' | 'warning' = 'success';
  isLoading: boolean = false;

  constructor(private httpClient: HttpClient, private router: Router) {}

  // ---------------Preview image-----------------
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => (this.previewImage = reader.result);
      reader.readAsDataURL(file);
    }
  }

  //----------------register-----------------
  onRegister(form: any) {
    if (form.valid && this.user.password === this.user.confirmPassword) {
      this.isLoading = true;
      this.httpClient.post('https://dummyjson.com/users/add', this.user).subscribe({
        next: (res) => {
          // console.log(res);
          this.alertMessage = 'Registration successful!';
          this.alertType = 'success';
          localStorage.setItem('registeredUser', JSON.stringify(this.user));
          localStorage.setItem('profileImage', this.previewImage as string);
          setTimeout(() => {
            this.isLoading = false;
            this.router.navigate(['login']);
          }, 3000);
        },
        error: (err) => console.error(err),
      });
    } else {
      this.alertMessage = 'Please check your inputs!';
      this.alertType = 'danger';
    }
  }
}
