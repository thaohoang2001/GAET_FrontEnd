// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingComponent } from './app/layout/component/app.loading';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoadingComponent, RouterOutlet],
  template: `
    <app-loading></app-loading>
    <router-outlet></router-outlet>
  `
})
export class AppComponent { }
