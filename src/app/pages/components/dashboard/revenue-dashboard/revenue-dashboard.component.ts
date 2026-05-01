import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SHARED_MODULES } from '../../../../shared/shared.module';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-revenue-dashboard',
  standalone: true,
  imports: [SHARED_MODULES],
  templateUrl: './revenue-dashboard.component.html',
  styleUrl: './revenue-dashboard.component.scss'
})
export class RevenueDashboardComponent implements OnInit {
  dateRange: Date[] = [];

  // KPI Data
  kpiCards = [
    { label: 'TỔNG DOANH THU', value: '1,248.9B', trend: '18.6% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-money-bill', colorClass: 'blue-icon' },
    { label: 'DOANH THU THUẦN', value: '1,168.3B', trend: '17.2% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-wallet', colorClass: 'green-icon' },
    { label: 'LỢI NHUẬN GỘP', value: '285.7B', trend: '20.3% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-chart-line', colorClass: 'orange-icon' },
    { label: 'BIÊN LỢI NHUẬN GỘP', value: '24.47%', trend: '2.1% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-percentage', colorClass: 'purple-icon' },
    { label: 'ĐƠN HÀNG', value: '8,452', trend: '15.4% vs cùng kỳ', trendUp: true, iconClass: 'pi pi-shopping-cart', colorClass: 'blue-icon' }
  ];

  // Chart Data
  lineChartData: any;
  lineChartOptions: any;

  barChartData: any;
  barChartOptions: any;

  donutChartData: any;
  donutChartOptions: any;

  comboChartData: any;
  comboChartOptions: any;

  // Table Data
  branchResults = [
    { name: 'Miền Bắc', revenue: '356.6B', profit: '86.6B', margin: '24.27%' },
    { name: 'Miền Trung', revenue: '265.4B', profit: '63.7B', margin: '24.00%' },
    { name: 'Miền Nam', revenue: '318.8B', profit: '77.8B', margin: '24.40%' },
    { name: 'Tây Nguyên', revenue: '160.2B', profit: '38.6B', margin: '24.12%' },
    { name: 'Xuất khẩu', revenue: '67.3B', profit: '16.0B', margin: '23.78%' },
    { name: 'Khác', revenue: '20.0B', profit: '3.1B', margin: '15.50%' }
  ];

  ngOnInit() {
    this.initCharts();
  }

  initCharts() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color') || '#475569';
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary') || '#64748b';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#f1f5f9';

    // 1. Line Chart
    this.lineChartData = {
      labels: ['Th01/2020', 'Th02/2020', 'Th03/2020', 'Th04/2020', 'Th05/2020'],
      datasets: [
        {
          label: 'Doanh thu thuần',
          data: [180.5, 192.4, 234.6, 260.8, 300.0],
          fill: false,
          borderColor: '#3b82f6',
          tension: 0.4
        },
        {
          label: 'Lợi nhuận gộp',
          data: [40.8, 45.6, 56.9, 64.2, 78.2],
          fill: false,
          borderColor: '#10b981',
          tension: 0.4
        }
      ]
    };

    this.lineChartOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.8,
      plugins: {
        legend: {
          labels: { color: textColor, usePointStyle: true, boxWidth: 8, font: { weight: '600' } },
          position: 'top',
          align: 'start'
        }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary },
          grid: { color: surfaceBorder, drawBorder: false, display: false }
        },
        y: {
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
          grid: { color: surfaceBorder, drawBorder: false }
        }
      }
    };

    // 2. Bar Chart
    this.barChartData = {
      labels: ['Miền Bắc', 'Miền Trung', 'Miền Nam', 'Tây Nguyên', 'Xuất khẩu', 'Khác'],
      datasets: [
        {
          label: 'Doanh thu thuần',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          barThickness: 30,
          data: [356.6, 265.4, 318.8, 160.2, 67.3, 20.0]
        }
      ]
    };

    this.barChartOptions = {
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

    // 3. Donut Chart
    this.donutChartData = {
      labels: ['Miền Bắc', 'Miền Trung', 'Miền Nam', 'Tây Nguyên', 'Xuất khẩu'],
      datasets: [
        {
          data: [30.5, 22.7, 27.2, 13.7, 5.7],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#14b8a6'],
          hoverBackgroundColor: ['#2563eb', '#059669', '#7c3aed', '#d97706', '#0d9488'],
          borderWidth: 0
        }
      ]
    };

    this.donutChartOptions = {
      maintainAspectRatio: true,
      aspectRatio: 1.3,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: textColor, usePointStyle: true, boxWidth: 6, padding: 10, font: { size: 10 } }
        }
      },
      cutout: '70%'
    };

    // 4. Combo Chart
    this.comboChartData = {
      labels: ['Th01/2020', 'Th02/2020', 'Th03/2020', 'Th04/2020', 'Th05/2020', 'Th06/2020', 'Th07/2020', 'Th08/2020', 'Th09/2020', 'Th10/2020', 'Th11/2020', 'Th12/2020', 'Th01/2021', 'Th02/2021', 'Th03/2021', 'Th04/2021', 'Th05/2021'],
      datasets: [
        {
          type: 'line',
          label: 'Lợi nhuận gộp',
          borderColor: '#10b981',
          borderWidth: 2,
          pointBackgroundColor: '#10b981',
          fill: false,
          data: [40.8, 45.6, 56.9, 64.2, 78.2, 53.6, 50.8, 60.1, 66.3, 75.8, 82.6, 70.2, 78.2, 83.2, 90.5, 78.8, 71.2],
          yAxisID: 'y1'
        },
        {
          type: 'bar',
          label: 'Doanh thu thuần',
          backgroundColor: '#3b82f6',
          borderRadius: 4,
          data: [180.5, 192.4, 234.6, 260.8, 300.0, 220.5, 210.4, 245.6, 270.3, 310.2, 330.6, 280.4, 300.0, 320.8, 350.0, 310.8, 280.6],
          yAxisID: 'y'
        }
      ]
    };

    this.comboChartOptions = {
      maintainAspectRatio: true,
      aspectRatio: 2.5,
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
          ticks: { color: textColorSecondary, callback: function (value: any) { return value + 'B'; } },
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
