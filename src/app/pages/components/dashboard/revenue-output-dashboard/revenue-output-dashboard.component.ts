import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SHARED_MODULES } from '../../../../shared/shared.module';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-revenue-output-dashboard',
  standalone: true,
  imports: [SHARED_MODULES],
  templateUrl: './revenue-output-dashboard.component.html',
  styleUrl: './revenue-output-dashboard.component.scss'
})
export class RevenueOutputDashboardComponent implements OnInit {
  dateRange: Date[] = [];

  // KPI Data
  kpiCards = [
    { label: 'TỔNG SẢN LƯỢNG', value: '12,458.6 Tấn', trend: '18.4% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-shopping-bag', colorClass: 'blue-icon' },
    { label: 'DOANH THU VLN', value: '842.5B', trend: '18.3% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-money-bill', colorClass: 'green-icon' },
    { label: 'KẾ HOẠCH', value: '780.0B', trend: 'Mục tiêu năm 2026', trendUp: true, iconClass: 'pi pi-calendar', colorClass: 'blue-icon' },
    { label: 'CHÊNH LỆCH', value: '62.5B', trend: '8.0% vs kế hoạch', trendUp: true, iconClass: 'pi pi-chart-line', colorClass: 'orange-icon' },
    { label: 'ĐƠN HÀNG', value: '5,317', trend: '14.2% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-shopping-cart', colorClass: 'purple-icon' }
  ];

  // Chart Data
  branchBarData: any;
  branchBarOptions: any;

  outputDonutData: any;
  outputDonutOptions: any;

  revenueDonutData: any;
  revenueDonutOptions: any;

  trendComboData: any;
  trendComboOptions: any;

  // Table Data
  branchDetails = [
    { name: 'Miền Bắc', output: '3,245.6', revenue: '236.5', plan: '220.0', diff: '16.5', diffPercent: '7.5%' },
    { name: 'Miền Trung', output: '2,589.6', revenue: '178.9', plan: '165.0', diff: '13.9', diffPercent: '8.4%' },
    { name: 'Miền Nam', output: '3,256.8', revenue: '221.3', plan: '200.0', diff: '21.3', diffPercent: '10.7%' },
    { name: 'Tây Nguyên', output: '1,785.2', revenue: '132.7', plan: '120.0', diff: '12.7', diffPercent: '10.6%' },
    { name: 'Xuất khẩu', output: '1,102.3', revenue: '72.5', plan: '65.0', diff: '7.5', diffPercent: '11.5%' },
    { name: 'Khác', output: '479.3', revenue: '20.6', plan: '10.0', diff: '10.6', diffPercent: '106.0%' }
  ];

  ngOnInit() {
    this.initCharts();
  }

  initCharts() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color') || '#475569';
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary') || '#64748b';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#f1f5f9';

    // 1. Branch Bar Chart
    this.branchBarData = {
      labels: ['Miền Bắc', 'Miền Trung', 'Miền Nam', 'Tây Nguyên', 'Xuất khẩu', 'Khác'],
      datasets: [
        {
          label: 'Doanh thu VLN',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          barThickness: 30,
          data: [236.5, 178.9, 221.3, 132.7, 72.5, 20.6]
        }
      ]
    };

    this.branchBarOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.5,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { size: 11 } },
          grid: { display: false, drawBorder: false }
        },
        y: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder, drawBorder: false }
        }
      }
    };

    // 2. Output Donut Chart
    this.outputDonutData = {
      labels: ['Amonit', 'Nhũ tương', 'ANFO', 'Thuốc nổ khác'],
      datasets: [
        {
          data: [42.7, 29.4, 17.2, 10.5],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'],
          borderWidth: 0
        }
      ]
    };

    this.outputDonutOptions = {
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

    // 3. Revenue Donut Chart
    this.revenueDonutData = {
      labels: ['Amonit', 'Nhũ tương', 'ANFO', 'Thuốc nổ khác'],
      datasets: [
        {
          data: [41.8, 30.1, 17.0, 11.1],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'],
          borderWidth: 0
        }
      ]
    };

    this.revenueDonutOptions = {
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

    // 4. Trend Combo Chart
    this.trendComboData = {
      labels: ['Th01/2020', 'Th02/2020', 'Th03/2020', 'Th04/2020', 'Th05/2020'],
      datasets: [
        {
          type: 'line',
          label: 'Doanh thu (B)',
          borderColor: '#10b981',
          borderWidth: 2,
          pointBackgroundColor: '#10b981',
          fill: false,
          data: [136.9, 150.2, 170.9, 187.7, 197.9],
          yAxisID: 'y1'
        },
        {
          type: 'bar',
          label: 'Sản lượng (Tấn)',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          data: [1987, 2105, 2438, 2790, 3138],
          yAxisID: 'y'
        }
      ]
    };

    this.trendComboOptions = {
      maintainAspectRatio: true,
      aspectRatio: 2.2,
      plugins: {
        legend: { labels: { color: textColor, usePointStyle: true, boxWidth: 8 }, position: 'top', align: 'start' }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          ticks: { color: textColorSecondary },
          grid: { color: surfaceBorder }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { drawOnChartArea: false, color: surfaceBorder }
        }
      }
    };
  }
}
