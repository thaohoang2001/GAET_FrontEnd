import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { DatePickerModule } from 'primeng/datepicker';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
    selector: 'app-activit-log',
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
        DatePickerModule,
        IconFieldModule,
        InputIconModule
    ],
    templateUrl: './activit-log.component.html',
    styleUrl: './activit-log.component.scss'
})
export class ActivitLogComponent {
    actors = [
        { label: 'Tất cả', value: null },
        { label: 'Phạm Minh Quân', value: 'Phạm Minh Quân' },
        { label: 'Nguyễn Thị Mai', value: 'Nguyễn Thị Mai' },
        { label: 'Lê Thanh Tùng', value: 'Lê Thanh Tùng' }
    ];

    actions = [
        { label: 'Tất cả', value: null },
        { label: 'Thêm mới', value: 'Thêm mới' },
        { label: 'Cập nhật', value: 'Cập nhật' },
        { label: 'Xóa', value: 'Xóa' },
        { label: 'Đăng nhập', value: 'Đăng nhập' },
        { label: 'Đăng xuất', value: 'Đăng xuất' },
        { label: 'Phân quyền', value: 'Phân quyền' }
    ];

    objects = [
        { label: 'Tất cả', value: null },
        { label: 'Sản phẩm', value: 'Sản phẩm' },
        { label: 'Đơn hàng', value: 'Đơn hàng' },
        { label: 'Tài khoản', value: 'Tài khoản' },
        { label: 'Hệ thống', value: 'Hệ thống' },
        { label: 'Khách hàng', value: 'Khách hàng' },
        { label: 'Báo cáo', value: 'Báo cáo' }
    ];

    results = [
        { label: 'Tất cả', value: null },
        { label: 'Thành công', value: 'Thành công' },
        { label: 'Thất bại', value: 'Thất bại' }
    ];

    logs = [
        { id: 1, time: '01/06/2026 10:15:23', actor: 'Phạm Minh Quân', initial: 'PM', color: 'bg-blue-100 text-blue-600', action: 'Thêm mới', object: 'Sản phẩm', description: 'Thêm mới sản phẩm SP00015 - Ống thép D42', ip: '192.168.1.10', result: 'Thành công' },
        { id: 2, time: '01/06/2026 09:48:11', actor: 'Nguyễn Thị Mai', initial: 'NT', color: 'bg-purple-100 text-purple-600', action: 'Cập nhật', object: 'Sản phẩm', description: 'Cập nhật giá chuẩn sản phẩm SP00003', ip: '192.168.1.15', result: 'Thành công' },
        { id: 3, time: '01/06/2026 09:30:05', actor: 'Lê Thanh Tùng', initial: 'LT', color: 'bg-green-100 text-green-600', action: 'Xóa', object: 'Sản phẩm', description: 'Xóa sản phẩm SP00012 - Kê góc V50', ip: '192.168.1.12', result: 'Thành công' },
        { id: 4, time: '01/06/2026 09:12:47', actor: 'Vũ Đức Anh', initial: 'VD', color: 'bg-orange-100 text-orange-600', action: 'Cập nhật', object: 'Đơn hàng', description: 'Cập nhật trạng thái đơn hàng DH000125', ip: '192.168.1.20', result: 'Thành công' },
        { id: 5, time: '01/06/2026 08:55:33', actor: 'Hoàng Hải', initial: 'HH', color: 'bg-indigo-100 text-indigo-600', action: 'Cập nhật', object: 'Tài khoản', description: 'Cập nhật thông tin tài khoản user: nhanvien01', ip: '192.168.1.18', result: 'Thành công' },
        { id: 6, time: '01/06/2026 08:40:21', actor: 'Phạm Minh Quân', initial: 'PM', color: 'bg-blue-100 text-blue-600', action: 'Đăng nhập', object: 'Hệ thống', description: 'Đăng nhập hệ thống', ip: '192.168.1.10', result: 'Thành công' },
        { id: 7, time: '01/06/2026 08:25:09', actor: 'Nguyễn Thị Mai', initial: 'NT', color: 'bg-purple-100 text-purple-600', action: 'Thêm mới', object: 'Khách hàng', description: 'Thêm mới khách hàng KH00045 - Công ty ABC', ip: '192.168.1.15', result: 'Thành công' },
        { id: 8, time: '01/06/2026 08:10:02', actor: 'Lê Thanh Tùng', initial: 'LT', color: 'bg-green-100 text-green-600', action: 'Cập nhật', object: 'Báo cáo', description: 'Xuất báo cáo doanh thu tháng 06/2026', ip: '192.168.1.12', result: 'Thành công' },
        { id: 9, time: '01/06/2026 07:58:44', actor: 'Hoàng Hải', initial: 'HH', color: 'bg-indigo-100 text-indigo-600', action: 'Đăng xuất', object: 'Hệ thống', description: 'Đăng xuất hệ thống', ip: '192.168.1.18', result: 'Thành công' },
        { id: 10, time: '01/06/2026 07:45:30', actor: 'Vũ Đức Anh', initial: 'VD', color: 'bg-orange-100 text-orange-600', action: 'Phân quyền', object: 'Tài khoản', description: 'Phân quyền cho user: nhanvien02', ip: '192.168.1.20', result: 'Thành công' }
    ];

    selectedActor: any;
    selectedAction: any;
    selectedObject: any;
    selectedResult: any;
    dateRange: any;
    searchValue: string = '';

    getActionSeverity(action: string) {
        switch (action) {
            case 'Thêm mới':
                return 'success';
            case 'Cập nhật':
                return 'info';
            case 'Xóa':
                return 'warn';
            case 'Đăng nhập':
                return 'primary';
            case 'Đăng xuất':
                return 'danger';
            case 'Phân quyền':
                return 'secondary';
            default:
                return 'info';
        }
    }
}
