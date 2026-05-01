import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
    selector: 'app-account-manager',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        SelectModule,
        TagModule,
        AvatarModule,
        IconFieldModule,
        InputIconModule
    ],
    templateUrl: './account-manager.component.html',
    styleUrl: './account-manager.component.scss'
})
export class AccountManagerComponent {
    roles = [
        { label: 'Tất cả', value: null },
        { label: 'Quản trị viên', value: 'Quản trị viên' },
        { label: 'Trưởng phòng', value: 'Trưởng phòng' },
        { label: 'Nhân viên', value: 'Nhân viên' },
        { label: 'Kế toán', value: 'Kế toán' }
    ];

    statuses = [
        { label: 'Tất cả', value: null },
        { label: 'Hoạt động', value: 'Hoạt động' },
        { label: 'Tạm khóa', value: 'Tạm khóa' },
        { label: 'Ngừng hoạt động', value: 'Ngừng hoạt động' }
    ];

    branches = [
        { label: 'Tất cả', value: null },
        { label: 'Hà Nội', value: 'Hà Nội' },
        { label: 'Đà Nẵng', value: 'Đà Nẵng' },
        { label: 'Hồ Chí Minh', value: 'Hồ Chí Minh' }
    ];

    accounts = [
        { id: 1, name: 'Phạm Minh Quân', username: 'pquan', email: 'pquan@gaet.com.vn', role: 'Quản trị viên', branch: 'Hà Nội', status: 'Hoạt động', date: '01/06/2026 08:15', initial: 'PM', color: 'bg-blue-100 text-blue-600' },
        { id: 2, name: 'Nguyễn Thị Mai', username: 'ntmai', email: 'ntmai@gaet.com.vn', role: 'Quản trị viên', branch: 'Đà Nẵng', status: 'Hoạt động', date: '28/05/2026 09:30', initial: 'NT', color: 'bg-purple-100 text-purple-600' },
        { id: 3, name: 'Lê Thanh Tùng', username: 'ltung', email: 'ltung@gaet.com.vn', role: 'Trưởng phòng', branch: 'Hồ Chí Minh', status: 'Hoạt động', date: '25/05/2026 10:20', initial: 'LT', color: 'bg-green-100 text-green-600' },
        { id: 4, name: 'Vũ Đức Anh', username: 'vdanh', email: 'vdanh@gaet.com.vn', role: 'Nhân viên', branch: 'Hà Nội', status: 'Hoạt động', date: '20/05/2026 11:05', initial: 'VD', color: 'bg-orange-100 text-orange-600' },
        { id: 5, name: 'Hoàng Hải', username: 'hhai', email: 'hhai@gaet.com.vn', role: 'Nhân viên', branch: 'Đà Nẵng', status: 'Hoạt động', date: '18/05/2026 14:45', initial: 'HH', color: 'bg-indigo-100 text-indigo-600' },
        { id: 6, name: 'Nguyễn Văn Hùng', username: 'nvhung', email: 'nvhung@gaet.com.vn', role: 'Nhân viên', branch: 'Hồ Chí Minh', status: 'Tạm khóa', date: '15/05/2026 08:40', initial: 'NH', color: 'bg-yellow-100 text-yellow-600' },
        { id: 7, name: 'Phạm Thùy Trang', username: 'ptrang', email: 'ptrang@gaet.com.vn', role: 'Kế toán', branch: 'Hà Nội', status: 'Hoạt động', date: '12/05/2026 16:10', initial: 'PT', color: 'bg-cyan-100 text-cyan-600' },
        { id: 8, name: 'Đỗ Quốc Bảo', username: 'dbao', email: 'dbao@gaet.com.vn', role: 'Kế toán', branch: 'Đà Nẵng', status: 'Hoạt động', date: '10/05/2026 09:25', initial: 'DQ', color: 'bg-teal-100 text-teal-600' },
        { id: 9, name: 'Trần Linh', username: 'tlinh', email: 'tlinh@gaet.com.vn', role: 'Nhân viên', branch: 'Hồ Chí Minh', status: 'Ngừng hoạt động', date: '05/05/2026 13:30', initial: 'TL', color: 'bg-red-100 text-red-600' },
        { id: 10, name: 'Võ Minh', username: 'vminh', email: 'vminh@gaet.com.vn', role: 'Nhân viên', branch: 'Hà Nội', status: 'Hoạt động', date: '03/05/2026 07:50', initial: 'VM', color: 'bg-emerald-100 text-emerald-600' }
    ];

    selectedRole: any;
    selectedStatus: any;
    selectedBranch: any;
    searchValue: string = '';

    getStatusSeverity(status: string) {
        switch (status) {
            case 'Hoạt động':
                return 'success';
            case 'Tạm khóa':
                return 'warn';
            case 'Ngừng hoạt động':
                return 'danger';
            default:
                return 'info';
        }
    }

    getRoleSeverity(role: string) {
        switch (role) {
            case 'Quản trị viên':
                return 'primary';
            case 'Trưởng phòng':
                return 'secondary';
            case 'Kế toán':
                return 'warn';
            default:
                return 'info';
        }
    }
}
