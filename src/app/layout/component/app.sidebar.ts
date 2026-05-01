import { Component, ElementRef } from '@angular/core';
import { AppMenu } from './app.menu';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../service/layout.service';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [AppMenu, CommonModule, ButtonModule],
    template: `
    <div class="layout-sidebar">
        <!-- Sidebar Header: Logo + GAET on one line + Toggle Button -->
        <div class="sidebar-header">
            <div class="logo-container">
                <img src="images/logoLogin.png" alt="GAET Logo" class="sidebar-logo">
                <span class="logo-text">GAET</span>
            </div>
            <button class="layout-sidebar-anchor p-link" type="button" (click)="layoutService.onMenuToggle()">
                <i class="pi pi-bars"></i>
            </button>
        </div>

        <!-- Sidebar Content: Menu -->
        <div class="sidebar-content">
            <app-menu></app-menu>
        </div>
    </div>`
})
export class AppSidebar {
    constructor(public el: ElementRef, public layoutService: LayoutService) { }
}
