import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SHARED_MODULES } from '../../../../shared/shared.module';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-accounts-payable-dashboard',
  standalone: true,
  imports: [SHARED_MODULES],
  templateUrl: './accounts-payable-dashboard.component.html',
  styleUrl: './accounts-payable-dashboard.component.scss'
})
export class AccountsPayableDashboardComponent implements OnInit {
  dateRange: Date[] = [];

  // KPI Data
  kpiCards = [
    { label: 'TỔNG CÔNG NỢ', value: '486.9B', trend: '18.4% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-money-bill', colorClass: 'orange-icon' },
    { label: 'TRONG HẠN', value: '307.6B', trend: '63.1% tổng công nợ', trendUp: true, iconClass: 'pi pi-calendar-check', colorClass: 'green-icon' },
    { label: 'QUÁ HẠN', value: '179.3B', trend: '36.9% tổng công nợ', trendUp: false, iconClass: 'pi pi-exclamation-circle', colorClass: 'orange-icon' },
    { label: 'QUÁ HẠN > 90 NGÀY', value: '62.8B', trend: '12.9% tổng công nợ', trendUp: false, iconClass: 'pi pi-bell', colorClass: 'purple-icon' },
    { label: 'DSO (NGÀY)', value: '58', trend: '-6 vs cùng kỳ', trendUp: false, iconClass: 'pi pi-calendar', colorClass: 'blue-icon' }
  ];

  // Chart Data
  agingBarData: any;
  agingBarOptions: any;

  regionDonutData: any;
  regionDonutOptions: any;

  regionHorizontalBarData: any;
  regionHorizontalBarOptions: any;

  timelineComboData: any;
  timelineComboOptions: any;

  trendLineData: any;
  trendLineOptions: any;

  // Table Data
  topCustomers = [
    { id: 1, name: 'Công ty TNHH Hòa Phát', total: '45.6B', overdue: '28.4B', ratio: '37.2%', dso: 28 },
    { id: 2, name: 'Công ty CP Than Khoáng sản', total: '32.8B', overdue: '18.9B', ratio: '42.4%', dso: 19 },
    { id: 3, name: 'Công ty TNHH Xây dựng Miền Anh', total: '29.7B', overdue: '20.1B', ratio: '32.3%', dso: 17 },
    { id: 4, name: 'Công ty CP Đầu tư & Phát triển', total: '24.4B', overdue: '16.2B', ratio: '33.4%', dso: 15 },
    { id: 5, name: 'Công ty TNHH Nam Hải', total: '21.8B', overdue: '15.8B', ratio: '26.8%', dso: 14 },
    { id: 6, name: 'Công ty CP Xây dựng', total: '18.7B', overdue: '12.6B', ratio: '33.2%', dso: 12 },
    { id: 7, name: 'Công ty TNHH Bắc Sơn', total: '17.6B', overdue: '11.0B', ratio: '37.5%', dso: 11 },
    { id: 8, name: 'Công ty TNHH Thái Dương', total: '15.4B', overdue: '10.3B', ratio: '31.7%', dso: 10 },
    { id: 9, name: 'Công ty CP Vật liệu Miền Trung', total: '13.9B', overdue: '9.5B', ratio: '31.7%', dso: 9 },
    { id: 10, name: 'Công ty TNHH Hoàng Nam', total: '11.5B', overdue: '8.7B', ratio: '24.3%', dso: 8 }
  ];

  ngOnInit() {
    this.initCharts();
  }

  initCharts() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color') || '#475569';
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary') || '#64748b';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#f1f5f9';

    // 1. Aging Bar Chart
    this.agingBarData = {
      labels: ['Trong hạn', '0 - 30 ngày', '31 - 60 ngày', '61 - 90 ngày', '> 90 ngày'],
      datasets: [
        {
          label: 'Giá trị',
          data: [307.6, 62.4, 43.5, 31.4, 62.8],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'],
          borderRadius: 4,
          barThickness: 40
        }
      ]
    };

    this.agingBarOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.5,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder }
        }
      }
    };

    // 2. Region Donut Chart
    this.regionDonutData = {
      labels: ['Miền Bắc', 'Miền Trung', 'Miền Nam', 'Tây Nguyên', 'Xuất khẩu'],
      datasets: [
        {
          data: [36.3, 22.1, 29.7, 7.8, 6.1],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#14b8a6'],
          borderWidth: 0
        }
      ]
    };

    this.regionDonutOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.3,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: textColor, usePointStyle: true, boxWidth: 6, padding: 8, font: { size: 10 } }
        }
      },
      cutout: '70%'
    };

    // 3. Region Horizontal Bar Chart
    this.regionHorizontalBarData = {
      labels: ['Miền Bắc', 'Miền Nam', 'Miền Trung', 'Tây Nguyên', 'Xuất khẩu'],
      datasets: [
        {
          label: 'Công nợ',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          barThickness: 20,
          data: [177.0, 144.6, 107.7, 38.0, 19.6]
        }
      ]
    };

    this.regionHorizontalBarOptions = {
      indexAxis: 'y',
      maintainAspectRatio: true,
      aspectRatio: 1.5,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder }
        },
        y: {
          ticks: { color: textColorSecondary },
          grid: { display: false }
        }
      }
    };

    // 4. Timeline Combo Chart
    this.timelineComboData = {
      labels: ['Nov 2019', 'Dec 2019', 'Jan 2020', 'Feb 2020', 'Mar 2020', 'Apr 2020', 'May 2020'],
      datasets: [
        {
          type: 'line',
          label: 'Công nợ quá hạn',
          borderColor: '#ef4444',
          borderWidth: 2,
          pointBackgroundColor: '#ef4444',
          fill: false,
          data: [116.5, 130.6, 142.6, 151.5, 161.7, 171.2, 179.3]
        },
        {
          type: 'bar',
          label: 'Tổng công nợ',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          data: [355.0, 375.6, 395.8, 415.2, 435.6, 460.2, 486.9]
        }
      ]
    };

    this.timelineComboOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.5,
      plugins: {
        legend: { labels: { color: textColor, usePointStyle: true, boxWidth: 8 }, position: 'top', align: 'start' }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder }
        }
      }
    };

    // 5. Trend Line Chart
    this.trendLineData = {
      labels: ['Nov 2019', 'Dec 2019', 'Jan 2020', 'Feb 2020', 'Mar 2020', 'Apr 2020', 'May 2020'],
      datasets: [
        {
          label: 'Tổng công nợ',
          borderColor: '#3b82f6',
          borderWidth: 2,
          fill: false,
          data: [355.0, 375.6, 395.8, 415.2, 435.6, 460.2, 486.9]
        },
        {
          label: 'Công nợ quá hạn',
          borderColor: '#ef4444',
          borderWidth: 2,
          fill: false,
          data: [116.5, 130.6, 142.6, 151.5, 161.7, 171.2, 179.3]
        }
      ]
    };

    this.trendLineOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.5,
      plugins: {
        legend: { labels: { color: textColor, usePointStyle: true, boxWidth: 8 }, position: 'top', align: 'start' }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder }
        }
      }
    };
  }
}
