import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Empty } from './empty/empty';
import { ProductManagementComponent } from './product/product';
import { AccountManagerComponent } from './components/account/account-manager/account-manager.component';
import { ActivitLogComponent } from './components/activity-log/activit-log/activit-log.component';
import { AccountsPayableDashboardComponent } from './components/dashboard/accounts-payable-dashboard/accounts-payable-dashboard.component';
import { MainDashboardComponent } from './components/dashboard/main-dashboard/main-dashboard.component';
import { RevenueDashboardComponent } from './components/dashboard/revenue-dashboard/revenue-dashboard.component';
import { RevenueOutputDashboardComponent } from './components/dashboard/revenue-output-dashboard/revenue-output-dashboard.component';
import { ProductManagerComponent } from './components/product/product-manager/product-manager.component';

export default [
    { path: 'dashboard', component: MainDashboardComponent },
    { path: 'dashboard/revenue', component: RevenueDashboardComponent },
    { path: 'dashboard/revenue-output', component: RevenueOutputDashboardComponent },
    { path: 'dashboard/account-payable', component: AccountsPayableDashboardComponent },
    { path: 'dashboard/cong-no', component: AccountsPayableDashboardComponent },
    { path: 'product-manager', component: ProductManagerComponent },
    { path: 'account-manager', component: AccountManagerComponent },
    { path: 'activity-log', component: ActivitLogComponent },
    { path: 'empty', component: Empty },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
