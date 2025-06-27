import { Routes } from '@angular/router';
import { ButtonDemo } from './buttondemo';
import { FormLayoutDemo } from './formlayoutdemo';
import { InputDemo } from './inputdemo';
import { OverlayDemo } from './overlaydemo';
import { MessagesDemo } from './messagedemo';
import { TableDemo } from './tabledemo/tabledemo.component';
import { DetailComponent } from './tabledemo/detail/detail.component';

export default [
    { path: 'button', data: { breadcrumb: 'Button' }, component: ButtonDemo },
    { path: 'formlayout', data: { breadcrumb: 'Form Layout' }, component: FormLayoutDemo },
    { path: 'input', data: { breadcrumb: 'Input' }, component: InputDemo },
    { path: 'table', data: { breadcrumb: 'Table' }, component: TableDemo },
    { path: 'table/:id', data: { breadcrumb: 'Table' }, component: DetailComponent },
    { path: 'message', data: { breadcrumb: 'message' }, component: MessagesDemo },
    { path: 'overlay', data: { breadcrumb: 'Overlay' }, component: OverlayDemo },
    { path: '**', redirectTo: '/notfound' }
] as Routes;