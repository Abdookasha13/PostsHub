import { NgClass } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [NgClass],
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
})
export class Alert implements OnChanges {
  @Input() message: string = '';
  @Input() type: 'success' | 'danger' | 'warning' | 'info' = 'success';

  show: boolean = false;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['message'] && this.message) {
      this.open();
    }
  }

  open() {
    this.show = true;
    setTimeout(() => {
      this.show = false;
    }, 3000);
  }

  close() {
    this.show = false;
  }
}
