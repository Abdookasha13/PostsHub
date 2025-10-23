declare const bootstrap: any;

import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { PostsService } from '../../../Services/posts-service';
import { FormsModule } from '@angular/forms';
import { Iposts } from './../../../Models/iposts';

@Component({
  selector: 'app-post-form',
  imports: [FormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.scss',
})
export class PostForm {
  @Input() profileImage: string | null = null;
  post: Iposts = {} as Iposts;
  previewUrl: string | ArrayBuffer | null = null;
  uploadType: 'image' | 'video' | null = null;

  constructor(private postsService: PostsService) {}

  @ViewChild('createPostModal') modal!: ElementRef;

  //--------------open modal-----------------
  openModal() {
    const modalElement = document.getElementById('createPostModal');
    if (modalElement) {
      const modalInstance =
        bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  //-------------------add  photo-----------------
  addPhoto() {
    this.uploadType = 'image';
    this.openModal();
    setTimeout(() => document.getElementById('imageInput')?.click(), 200);
  }

  // -------------------add video-------------------
  addVideo() {
    this.uploadType = 'video';
    this.openModal();
    setTimeout(() => document.getElementById('videoInput')?.click(), 200);
  }

  //-------------- photo or video preview-----------------
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result;
        this.post.image = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  //-------------------add post-------------------
  addPost() {
    this.postsService.addPost(this.post).subscribe((newPost) => {
      this.postsService.updatePostsList(newPost);

      const modalElement = document.getElementById('createPostModal');
      if (modalElement) {
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance?.hide();
      }
    });
  }
}
