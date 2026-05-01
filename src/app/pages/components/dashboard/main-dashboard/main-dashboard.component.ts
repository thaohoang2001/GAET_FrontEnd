import { Component } from '@angular/core';
import { SHARED_MODULES } from '../../../../shared/shared.module';

interface LogEntry {
  time: string;
  user: string;
  action: string;
  actionType: 'update' | 'login' | 'delete' | 'export' | 'grant' | 'view';
  target: string;
  ip: string;
}

@Component({
  selector: 'app-main-dashboard',
  imports: [SHARED_MODULES],
  templateUrl: './main-dashboard.component.html',
  styleUrl: './main-dashboard.component.scss'
})
export class MainDashboardComponent {
  bannerImages = [
    { src: 'images/image_baocao.png', alt: 'Hệ thống quản lý báo cáo' },
    { src: 'images/gaet_background.png', alt: 'GAET Dashboard' }
  ];

  kpiCards = [
    {
      label: 'TỔNG NGƯỜI DÙNG',
      value: 128,
      icon: 'pi pi-users',
      colorClass: 'kpi-primary'
    },
    {
      label: 'ĐANG HOẠT ĐỘNG',
      value: 98,
      icon: 'pi pi-check-circle',
      colorClass: 'kpi-secondary'
    },
    {
      label: 'CHƯA HOẠT ĐỘNG',
      value: 22,
      icon: 'pi pi-clock',
      colorClass: 'kpi-tertiary'
    },
    {
      label: 'BỊ KHÓA',
      value: 5,
      icon: 'pi pi-lock',
      colorClass: 'kpi-error'
    }
  ];

  roleDistributions = [
    { label: 'Quản trị viên', percent: 12, colorClass: 'bar-primary' },
    { label: 'Quản lý nghiệp vụ', percent: 28, colorClass: 'bar-secondary' },
    { label: 'Nhân viên vận hành', percent: 60, colorClass: 'bar-tint' }
  ];

  donutLegend = [
    { label: 'Văn phòng chính', colorClass: 'legend-primary' },
    { label: 'Chi nhánh', colorClass: 'legend-secondary' }
  ];

  logs: LogEntry[] = [
    {
      time: '14:22:05 15/05/2024',
      user: 'admin_super',
      action: 'Cập nhật',
      actionType: 'update',
      target: 'Báo cáo Q1-2024',
      ip: '192.168.1.45'
    },
    {
      time: '14:15:30 15/05/2024',
      user: 'nguyen.van.a',
      action: 'Đăng nhập',
      actionType: 'login',
      target: 'Hệ thống chính',
      ip: '10.0.4.122'
    },
    {
      time: '13:58:12 15/05/2024',
      user: 'tran.thi.b',
      action: 'Xóa',
      actionType: 'delete',
      target: 'Tài liệu nháp #44',
      ip: '192.168.2.11'
    },
    {
      time: '13:45:00 15/05/2024',
      user: 'le.quang.c',
      action: 'Xuất file',
      actionType: 'export',
      target: 'Dữ liệu nhân sự',
      ip: '172.16.0.4'
    },
    {
      time: '13:20:44 15/05/2024',
      user: 'admin_super',
      action: 'Cấp quyền',
      actionType: 'grant',
      target: 'User: hoang.m',
      ip: '192.168.1.45'
    },
    {
      time: '12:55:10 15/05/2024',
      user: 'vu.thi.e',
      action: 'Xem',
      actionType: 'view',
      target: 'Biểu đồ doanh thu',
      ip: '10.0.4.88'
    }
  ];

  searchKeyword = '';

  totalRecords = 1280;
  first = 0;
  rows = 6;

  getActionSeverity(type: string): string {
    const map: Record<string, string> = {
      update: 'update',
      login: 'login',
      delete: 'delete',
      export: 'export',
      grant: 'grant',
      view: 'view'
    };
    return map[type] || 'view';
  }

  onPageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }
}
