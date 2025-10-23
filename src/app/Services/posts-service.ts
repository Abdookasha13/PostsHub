import { Iposts } from './../Models/iposts';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  postsSubject = new BehaviorSubject<Iposts[]>([]);
  posts$ = this.postsSubject.asObservable();

  constructor(private httpClient: HttpClient) {}

  clearPostsList() {
    const currentPosts = this.postsSubject.value;
    currentPosts.shift();
    this.postsSubject.next([...currentPosts]);
  }

  updatePostsList(newPost: Iposts) {
    const currentPosts = this.postsSubject.value;
    this.postsSubject.next([newPost, ...currentPosts]);
  }

  getAllPosts(): Observable<Iposts[]> {
    return this.httpClient.get<Iposts[]>(`http://localhost:3000/posts`);
  }

  getPostById(id: number): Observable<Iposts> {
    return this.httpClient.get<Iposts>(`http://localhost:3000/posts/${id}`);
  }

  addPost(post: Iposts): Observable<Iposts> {
    return this.httpClient.post<Iposts>('http://localhost:3000/posts', post);
  }

  deletePost(id: number): Observable<Iposts> {
    return this.httpClient.delete<Iposts>(`http://localhost:3000/posts/${id}`);
  }

  updatePost(id: number, post: Iposts): Observable<Iposts> {
    return this.httpClient.patch<Iposts>(`http://localhost:3000/posts/${id}`, post);
  }
}
