import { Routes } from '@angular/router';
import { PostsList } from './Components/Posts/posts-list/posts-list';
import { PostDetails } from './Components/Posts/post-details/post-details';
import { Login } from './Components/Auth/login/login';
import { Register } from './Components/Auth/register/register';
import { NotFound } from './Components/not-found/not-found';
import { MyNetwork } from './Components/my-network/my-network';
import { routeGuard } from './Gaurd/route-guard';

export const routes: Routes = [
  { path: '', component: PostsList, title: 'Posts List' },
  { path: 'posts', component: PostsList, title: 'Explore' },
  { path: 'myNetwork', component: MyNetwork, title: 'my network', canActivate: [routeGuard] },
  { path: 'postDetails/:id', component: PostDetails, title: 'Post Details' },
  { path: 'login', component: Login, title: 'Login' },
  { path: 'register', component: Register, title: 'Register' },
  { path: '**', component: NotFound, title: 'page not found' },
];
