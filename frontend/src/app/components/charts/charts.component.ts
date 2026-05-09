import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxChartModule,
  DxPieChartModule,
  DxSelectBoxModule,
  DxPolarChartModule,
} from 'devextreme-angular';
import { ApiService } from '../../services/api.service';

/**
 * Charts Component - Demonstrates DevExtreme Chart types:
 *
 * 1. Bar Chart - Sales by Region
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Bar_Series/
 *
 * 2. Line Chart - Monthly Sales Trend
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Line_Series/
 *
 * 3. Pie/Doughnut Chart - Sales by Category
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/PieChart/
 *
 * 4. Stacked Bar - Yearly Comparison by Category
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Stacked_Bar_Series/
 *
 * 5. Polar Chart - Category Distribution
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/PolarChart/
 */
@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [CommonModule, DxChartModule, DxPieChartModule, DxSelectBoxModule, DxPolarChartModule],
  template: `
    <div class="page-header">
      <h1>Charts</h1>
      <p>Various chart types powered by DevExtreme, data from .NET Web API</p>
    </div>

    <div class="charts-grid">
      <!-- ========== BAR CHART: Sales by Region ========== -->
      <div class="chart-card">
        <h3>Sales by Region (Bar Chart)</h3>
        <dx-chart
          [dataSource]="salesByRegion"
          [rotated]="false"
        >
          <dxo-title text="Revenue by Region"></dxo-title>
          <dxi-series argumentField="region" valueField="totalAmount" name="Revenue" type="bar" color="#1a237e">
            <dxo-label [visible]="true" format="currency"></dxo-label>
          </dxi-series>
          <dxo-tooltip [enabled]="true" format="currency"></dxo-tooltip>
          <dxo-legend [visible]="false"></dxo-legend>
          <dxo-argument-axis>
            <dxo-label [wordWrap]="'breakWord'" [overlappingBehavior]="'rotate'"></dxo-label>
          </dxo-argument-axis>
          <dxo-value-axis>
            <dxo-title text="Amount ($)"></dxo-title>
          </dxo-value-axis>
        </dx-chart>
      </div>

      <!-- ========== PIE CHART: Sales by Category ========== -->
      <div class="chart-card">
        <h3>Sales by Category (Pie Chart)</h3>
        <dx-pie-chart
          [dataSource]="salesByCategory"
          type="doughnut"
          [innerRadius]="0.5"
          palette="Material"
        >
          <dxo-title text="Category Distribution"></dxo-title>
          <dxi-series argumentField="category" valueField="totalAmount">
            <dxo-label [visible]="true" [customizeText]="formatPieLabel" position="columns">
              <dxo-connector [visible]="true" [width]="1"></dxo-connector>
            </dxo-label>
          </dxi-series>
          <dxo-tooltip [enabled]="true" format="currency" [customizeTooltip]="customizePieTooltip"></dxo-tooltip>
          <dxo-legend [visible]="true" horizontalAlignment="center" verticalAlignment="bottom" [itemTextPosition]="'right'"></dxo-legend>
        </dx-pie-chart>
      </div>

      <!-- ========== LINE CHART: Monthly Sales Trend ========== -->
      <div class="chart-card full-width">
        <h3>
          Monthly Sales Trend (Line Chart)
          <dx-select-box
            [dataSource]="years"
            [(value)]="selectedYear"
            (onValueChanged)="onYearChanged($event)"
            [width]="120"
            style="display: inline-block; margin-left: 16px;"
          ></dx-select-box>
        </h3>
        <dx-chart [dataSource]="monthlySales">
          <dxo-title text="Monthly Revenue by Category"></dxo-title>
          <dxo-common-series-settings argumentField="month" type="spline">
            <dxo-point [size]="8"></dxo-point>
          </dxo-common-series-settings>
          <dxi-series *ngFor="let cat of categories" [valueField]="cat" [name]="cat"></dxi-series>
          <dxo-tooltip [enabled]="true" [shared]="true" format="currency"></dxo-tooltip>
          <dxo-legend verticalAlignment="bottom" horizontalAlignment="center"></dxo-legend>
          <dxo-argument-axis [tickInterval]="1">
            <dxo-label [customizeText]="formatMonth"></dxo-label>
          </dxo-argument-axis>
          <dxo-value-axis>
            <dxo-title text="Amount ($)"></dxo-title>
          </dxo-value-axis>
        </dx-chart>
      </div>

      <!-- ========== STACKED BAR: Yearly Comparison ========== -->
      <div class="chart-card">
        <h3>Yearly Comparison (Stacked Bar)</h3>
        <dx-chart [dataSource]="yearlySales">
          <dxo-title text="Yearly Revenue by Category"></dxo-title>
          <dxo-common-series-settings argumentField="year" type="stackedBar"></dxo-common-series-settings>
          <dxi-series *ngFor="let cat of categories" [valueField]="cat" [name]="cat"></dxi-series>
          <dxo-tooltip [enabled]="true" format="currency"></dxo-tooltip>
          <dxo-legend verticalAlignment="bottom" horizontalAlignment="center"></dxo-legend>
          <dxo-value-axis>
            <dxo-title text="Amount ($)"></dxo-title>
          </dxo-value-axis>
        </dx-chart>
      </div>

      <!-- ========== ORDER STATUS SUMMARY ========== -->
      <div class="chart-card">
        <h3>Order Status (Pie Chart)</h3>
        <dx-pie-chart
          [dataSource]="orderSummary"
          palette="Soft Pastel"
        >
          <dxo-title text="Orders by Status"></dxo-title>
          <dxi-series argumentField="status" valueField="count">
            <dxo-label [visible]="true" [customizeText]="formatOrderLabel">
              <dxo-connector [visible]="true"></dxo-connector>
            </dxo-label>
          </dxi-series>
          <dxo-tooltip [enabled]="true"></dxo-tooltip>
          <dxo-legend horizontalAlignment="center" verticalAlignment="bottom"></dxo-legend>
        </dx-pie-chart>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .charts-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .chart-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      h3 {
        margin: 0 0 16px;
        color: #333;
        font-size: 16px;
        display: flex;
        align-items: center;
      }
      &.full-width {
        grid-column: 1 / -1;
      }
    }
  `],
})
export class ChartsComponent implements OnInit {
  salesByRegion: any[] = [];
  salesByCategory: any[] = [];
  monthlySales: any[] = [];
  yearlySales: any[] = [];
  orderSummary: any[] = [];
  categories = ['Electronics', 'Software', 'Services', 'Hardware', 'Cloud'];
  years = [2022, 2023, 2024, 2025];
  selectedYear = 2025;

  private monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.api.getSalesByRegion().subscribe(data => this.salesByRegion = data);
    this.api.getSalesByCategory().subscribe(data => this.salesByCategory = data);
    this.api.getOrderSummary().subscribe(data => this.orderSummary = data);
    this.loadMonthlySales();
    this.loadYearlySales();
  }

  loadMonthlySales() {
    this.api.getMonthlySales(this.selectedYear).subscribe(data => {
      this.monthlySales = this.pivotData(data, 'month', 'category', 'totalAmount');
    });
  }

  loadYearlySales() {
    this.api.getYearlySales().subscribe(data => {
      this.yearlySales = this.pivotData(data, 'year', 'category', 'totalAmount');
    });
  }

  onYearChanged(e: any) {
    this.selectedYear = e.value;
    this.loadMonthlySales();
  }

  formatMonth = (info: any) => {
    return this.monthNames[info.value] || info.value;
  };

  formatPieLabel = (info: any) => {
    return `${info.argumentText}: ${info.percentText}`;
  };

  formatOrderLabel = (info: any) => {
    return `${info.argumentText}: ${info.valueText}`;
  };

  customizePieTooltip = (info: any) => {
    return { text: `${info.argumentText}\n$${info.valueText}\n${info.percentText}` };
  };

  private pivotData(data: any[], keyField: string, categoryField: string, valueField: string): any[] {
    const map = new Map<any, any>();
    for (const item of data) {
      const key = item[keyField];
      if (!map.has(key)) {
        map.set(key, { [keyField]: key });
      }
      map.get(key)[item[categoryField]] = item[valueField];
    }
    return Array.from(map.values());
  }
}
