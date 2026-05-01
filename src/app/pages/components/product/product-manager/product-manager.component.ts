import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
    selector: 'app-product-manager',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        SelectModule,
        TagModule,
        IconFieldModule,
        InputIconModule
    ],
    templateUrl: './product-manager.component.html',
    styleUrl: './product-manager.component.scss'
})
export class ProductManagerComponent {
    categories = [
        { label: 'Tất cả', value: null },
        { label: 'Thép', value: 'Thép' },
        { label: 'Xi măng', value: 'Xi măng' }
    ];

    statuses = [
        { label: 'Tất cả', value: null },
        { label: 'Đang kinh doanh', value: 'Đang kinh doanh' },
        { label: 'Ngừng kinh doanh', value: 'Ngừng kinh doanh' }
    ];

    units = [
        { label: 'Tất cả', value: null },
        { label: 'Tấn', value: 'Tấn' },
        { label: 'm³', value: 'm³' },
        { label: 'Kg', value: 'Kg' }
    ];

    syncJobs = [
        {
            name: 'Đồng bộ sản phẩm',
            frequency: 'Hàng ngày (01:00)',
            status: 'Active',
            lastRun: '01/06/2026 01:00:15',
            result: 'Thành công',
            resultStatus: 'success'
        },
        {
            name: 'Đồng bộ giá sản phẩm',
            frequency: 'Hàng giờ (00 phút)',
            status: 'Warning',
            lastRun: '01/06/2026 09:00:12',
            result: 'Cảnh báo (2)',
            resultStatus: 'warning'
        }
    ];

    products = [
        { id: 1, code: 'SP00001', name: 'Thép tấm cán nóng', category: 'Thép', unit: 'Tấn', price: 15250000, status: 'Đang kinh doanh', updatedDate: '20/05/2026 09:15' },
        { id: 2, code: 'SP00002', name: 'Thép hộp chữ nhật', category: 'Thép', unit: 'Tấn', price: 18500000, status: 'Đang kinh doanh', updatedDate: '20/05/2026 09:15' },
        { id: 3, code: 'SP00003', name: 'Thép ống đúc', category: 'Thép', unit: 'Tấn', price: 22300000, status: 'Đang kinh doanh', updatedDate: '19/05/2026 14:30' },
        { id: 4, code: 'SP00004', name: 'Xi măng PCB30', category: 'Xi măng', unit: 'Tấn', price: 1450000, status: 'Đang kinh doanh', updatedDate: '19/05/2026 10:20' },
        { id: 5, code: 'SP00005', name: 'Cát vàng xây dựng', category: 'Vật liệu xây dựng', unit: 'm³', price: 320000, status: 'Đang kinh doanh', updatedDate: '18/05/2026 16:45' },
        { id: 6, code: 'SP00006', name: 'Đá 1x2', category: 'Vật liệu xây dựng', unit: 'm³', price: 280000, status: 'Đang kinh doanh', updatedDate: '18/05/2026 16:45' },
        { id: 7, code: 'SP00007', name: 'Sơn chống thấm', category: 'Hóa chất', unit: 'Kg', price: 95000, status: 'Đang kinh doanh', updatedDate: '17/05/2026 11:05' },
        { id: 8, code: 'SP00008', name: 'Dầu thủy lực 32', category: 'Dầu nhớt', unit: 'Lít', price: 85000, status: 'Ngừng kinh doanh', updatedDate: '16/05/2026 08:30' },
        { id: 9, code: 'SP00009', name: 'Bu lông M16', category: 'Cơ khí', unit: 'Cái', price: 8500, status: 'Đang kinh doanh', updatedDate: '15/05/2026 15:20' },
        { id: 10, code: 'SP00010', name: 'Ống nhựa PVC D60', category: 'Nhựa', unit: 'm', price: 12500, status: 'Đang kinh doanh', updatedDate: '15/05/2026 15:20' }
    ];

    selectedCategory: any;
    selectedStatus: any;
    selectedUnit: any;
    searchValue: string = '';

    getSeverity(status: string) {
        switch (status) {
            case 'Active':
            case 'Đang kinh doanh':
            case 'Thành công':
                return 'success';
            case 'Warning':
            case 'Cảnh báo (2)':
                return 'warn';
            case 'Ngừng kinh doanh':
                return 'danger';
            default:
                return 'info';
        }
    }
}
