import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../Services/auth-service';
import { Iuser } from '../../Models/iuser';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  //-----------data of user----------
  profileImage: string | null = null;
  user: Iuser = {} as Iuser;

  constructor(private router: Router, private auth: AuthService) {}

  ngOnInit(): void {
    // -----------------image from local storage-------------------
    this.profileImage = localStorage.getItem('profileImage');

    //--------------------user from local storage------------
    const savedUser = localStorage.getItem('registeredUser');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
  }

  //-----------links------------
  isShow: boolean = false;
  showLinks() {
    this.isShow = !this.isShow;
    this.isClicked = false;
  }

  // -----------user-info--------------
  isClicked: boolean = false;
  showUserInfo() {
    this.isClicked = !this.isClicked;
    this.isShow = false;
  }

  //---------------------logout----------------
  logout() {
    localStorage.removeItem('registeredUser');
    localStorage.removeItem('profileImage');
    this.user = {} as Iuser;
    this.profileImage = null;
    this.auth.logOut();
  }

  // --------------------login--------------------

  login() {
    this.router.navigate(['login']);
  }

  get isLogin(): boolean {
    return !!localStorage.getItem('registeredUser');
  }
}
