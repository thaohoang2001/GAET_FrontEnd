import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { LayoutService } from '../service/layout.service';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `
    <div class="menu-header-toggle lg:hidden">
        <button pButton icon="pi pi-times" (click)="layoutService.onMenuToggle()" class="p-button-text p-button-secondary p-button-rounded"></button>
    </div>
    <ul class="layout-menu">
        <ng-container *ngFor="let item of model; let i = index">
            <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
            <li *ngIf="item.separator" class="menu-separator"></li>
        </ng-container>
    </ul> `
})
export class AppMenu {
    model: any[] = [];

    constructor(private router: Router, public layoutService: LayoutService) { }

    ngOnInit() {
        this.model = [
            {
                label: '',
                items: [
                    { label: 'Tổng quan', icon: 'pi pi-fw pi-th-large', routerLink: ['/dashboard'] },
                    {
                        label: 'Dashboard',
                        icon: 'pi pi-fw pi-chart-bar',
                        items: [
                            { label: 'Doanh thu', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/dashboard/revenue'] },
                            { label: 'VLN - Sản lượng', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/dashboard/revenue-output'] },
                            { label: 'Công nợ', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/dashboard/cong-no'] }
                        ]
                    },
                    { label: 'Quản lý sản phẩm', icon: 'pi pi-fw pi-history', routerLink: ['/product-manager'] },
                    { label: 'Quản lý tài khoản', icon: 'pi pi-fw pi-id-card', routerLink: ['/account-manager'] },
                    { label: 'Phân quyền người dùng', icon: 'pi pi-fw pi-users', routerLink: ['1'] },
                    { label: 'Nhật ký hoạt động', icon: 'pi pi-fw pi-file', routerLink: ['/activity-log'] },
                    { label: 'Hỗ trợ', icon: 'pi pi-fw pi-question-circle', routerLink: ['/dashboard/ho-tro'] },
                    { label: 'Đăng xuất', icon: 'pi pi-fw pi-sign-out', command: () => this.onLogout() }
                ]
            },
        ];
    }

    onLogout() {
        localStorage.clear();
        this.router.navigate(['/login']);
    }
}
