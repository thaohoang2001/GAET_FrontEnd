import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  loading = signal(false); // Thay BehaviorSubject bằng signal

  show() {
    this.loading.set(true);
  }

  hide() {
    this.loading.set(false);
  }
}