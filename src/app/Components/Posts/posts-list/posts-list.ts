import { Iuser } from './../../../Models/iuser';
import { Component, OnInit } from '@angular/core';
import { Iposts } from '../../../Models/iposts';
import { PostsService } from '../../../Services/posts-service';
import { Router } from '@angular/router';
import { Alert } from '../../alert/alert';
import { Cardfr } from '../../cardfr/cardfr';
import { PostForm } from '../post-form/post-form';
import { AuthService } from '../../../Services/auth-service';

@Component({
  selector: 'app-posts-list',
  imports: [Alert, Cardfr, PostForm],
  templateUrl: './posts-list.html',
  styleUrl: './posts-list.scss',
})
export class PostsList implements OnInit {
  postsList: Iposts[] = [];
  profileImage: string | null = null;
  user: Iuser = {} as Iuser;
  constructor(
    private postsService: PostsService,
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    // this.postsService.getAllPosts().subscribe((data) => {
    //   this.postsList = data.reverse();
    // });

    this.postsService.getAllPosts().subscribe((data) => {
      this.postsService.postsSubject.next(data.reverse());
    });

    this.postsService.posts$.subscribe((updatedPosts) => {
      this.postsList = updatedPosts;
    });

    // -----------------image from local storage-------------------
    this.profileImage = localStorage.getItem('profileImage');

    //--------------------user from local storage------------
    const savedUser = localStorage.getItem('registeredUser');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
  }

  //---------------------logout----------------
  logout() {
    localStorage.removeItem('registeredUser');
    localStorage.removeItem('profileImage');
    this.user = {} as Iuser;
    this.profileImage = null;
    this.postsService.clearPostsList();
    this.auth.logOut();
  }

  // --------------------login--------------------

  login() {
    this.router.navigate(['login']);
  }

  get isLogin(): boolean {
    return !!localStorage.getItem('registeredUser');
  }

  //-----------------add friend------------------
  isClicked: boolean = false;
  alertMessage: string = '';
  alertType: 'success' | 'danger' | 'info' | 'warning' = 'success';
  addFriend() {
    this.alertMessage = 'Send Request!';
    this.alertType = 'success';
    this.isClicked = true;
  }

  cancel() {
    this.alertMessage = 'Cancel Request!';
    this.alertType = 'success';
    this.isClicked = false;
  }

  // ---------------------notifcation-----------------
  isClosed: boolean = false;
  closedAlert() {
    this.isClosed = true;
  }
}
