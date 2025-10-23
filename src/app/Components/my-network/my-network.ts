import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IuserNetwork } from '../../Models/iuser-network';
import { Alert } from '../alert/alert';

@Component({
  selector: 'app-my-network',
  imports: [Alert],
  templateUrl: './my-network.html',
  styleUrl: './my-network.scss',
})
export class MyNetwork implements OnInit {
  users: IuserNetwork[] = [];

  constructor(private httpClient: HttpClient) {}

  ngOnInit(): void {
    this.httpClient.get<IuserNetwork[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        this.users = data.map((user) => ({
          ...user,
          isClicked: false,
          alertMessage: '',
          alertType: 'success',
        }));
      },
    });
  }

  //-----------------add friend------------------
  connect(user: IuserNetwork) {
    user.isClicked = true;
    user.alertMessage = 'Send Request!';
    user.alertType = 'success';
  }

  cancel(user: IuserNetwork) {
    user.isClicked = false;
    user.alertMessage = 'Cancel Request!';
    user.alertType = 'warning';
  }
}
