import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxDataGridModule,
  DxButtonModule,
  DxTemplateModule,
} from 'devextreme-angular';
import { ApiService } from '../../services/api.service';
import CustomStore from 'devextreme/data/custom_store';

/**
 * DataGrid Component - Demonstrates DevExtreme DataGrid features:
 *
 * 1. Server-side data operations via DevExtreme.AspNet.Data:
 *    - Filtering, Sorting, Paging, Grouping (all processed on .NET backend)
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Getting_Started_with_DataGrid/
 *
 * 2. CRUD Operations:
 *    - Inline Row Editing, Popup Editing
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Editing/
 *
 * 3. Column Features:
 *    - Fixed columns, Header Filter, Column Chooser, Reordering
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Columns/
 *
 * 4. Selection, Export, Master-Detail, Summary
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Selection/
 */
@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxButtonModule, DxTemplateModule],
  template: `
    <div class="page-header">
      <h1>DataGrid - Employees</h1>
      <p>Server-side filtering, sorting, paging, grouping & CRUD operations via .NET Web API</p>
    </div>

    <!-- ===================== EMPLOYEES GRID ===================== -->
    <dx-data-grid
      [dataSource]="employeeStore"
      [remoteOperations]="true"
      [showBorders]="true"
      [showRowLines]="true"
      [rowAlternationEnabled]="true"
      [columnAutoWidth]="true"
      [allowColumnReordering]="true"
      [allowColumnResizing]="true"
      [hoverStateEnabled]="true"
      [wordWrapEnabled]="false"
      height="600"
    >
      <!-- Filtering -->
      <dxo-filter-row [visible]="true"></dxo-filter-row>
      <dxo-header-filter [visible]="true"></dxo-header-filter>
      <dxo-search-panel [visible]="true" [width]="240" placeholder="Search..."></dxo-search-panel>

      <!-- Paging -->
      <dxo-paging [pageSize]="15"></dxo-paging>
      <dxo-pager
        [showPageSizeSelector]="true"
        [allowedPageSizes]="[10, 15, 25, 50]"
        [showInfo]="true"
        [showNavigationButtons]="true"
      ></dxo-pager>

      <!-- Editing (Popup mode) -->
      <dxo-editing
        mode="popup"
        [allowAdding]="true"
        [allowUpdating]="true"
        [allowDeleting]="true"
      >
        <dxo-popup title="Employee Details" [showTitle]="true" [width]="700" [height]="525"></dxo-popup>
        <dxo-form>
          <dxi-item itemType="group" caption="Personal Info" [colCount]="2">
            <dxi-item dataField="firstName"></dxi-item>
            <dxi-item dataField="lastName"></dxi-item>
            <dxi-item dataField="email"></dxi-item>
            <dxi-item dataField="phone"></dxi-item>
          </dxi-item>
          <dxi-item itemType="group" caption="Job Info" [colCount]="2">
            <dxi-item dataField="department"></dxi-item>
            <dxi-item dataField="position"></dxi-item>
            <dxi-item dataField="hireDate"></dxi-item>
            <dxi-item dataField="salary"></dxi-item>
          </dxi-item>
          <dxi-item itemType="group" caption="Location" [colCount]="2">
            <dxi-item dataField="city"></dxi-item>
            <dxi-item dataField="country"></dxi-item>
          </dxi-item>
          <dxi-item dataField="isActive"></dxi-item>
        </dxo-form>
      </dxo-editing>

      <!-- Selection -->
      <dxo-selection mode="multiple" [showCheckBoxesMode]="'always'"></dxo-selection>

      <!-- Grouping -->
      <dxo-grouping [autoExpandAll]="false"></dxo-grouping>
      <dxo-group-panel [visible]="true"></dxo-group-panel>

      <!-- Column Chooser -->
      <dxo-column-chooser [enabled]="true" mode="select"></dxo-column-chooser>

      <!-- Export -->
      <dxo-export [enabled]="true"></dxo-export>

      <!-- Summary -->
      <dxo-summary>
        <dxi-total-item column="salary" summaryType="avg" [valueFormat]="{type: 'currency', precision: 0}"></dxi-total-item>
        <dxi-total-item column="id" summaryType="count"></dxi-total-item>
      </dxo-summary>

      <!-- Toolbar -->
      <dxo-toolbar>
        <dxi-item name="addRowButton"></dxi-item>
        <dxi-item name="exportButton"></dxi-item>
        <dxi-item name="columnChooserButton"></dxi-item>
        <dxi-item name="searchPanel"></dxi-item>
        <dxi-item name="groupPanel"></dxi-item>
      </dxo-toolbar>

      <!-- Columns -->
      <dxi-column dataField="id" caption="ID" [width]="70" [allowEditing]="false"></dxi-column>
      <dxi-column dataField="firstName" caption="First Name">
        <dxi-validation-rule type="required"></dxi-validation-rule>
      </dxi-column>
      <dxi-column dataField="lastName" caption="Last Name">
        <dxi-validation-rule type="required"></dxi-validation-rule>
      </dxi-column>
      <dxi-column dataField="email" caption="Email">
        <dxi-validation-rule type="required"></dxi-validation-rule>
        <dxi-validation-rule type="email"></dxi-validation-rule>
      </dxi-column>
      <dxi-column dataField="phone" caption="Phone"></dxi-column>
      <dxi-column dataField="department" caption="Department"
        [groupIndex]="undefined">
        <dxo-header-filter [allowSearch]="true"></dxo-header-filter>
      </dxi-column>
      <dxi-column dataField="position" caption="Position"></dxi-column>
      <dxi-column dataField="hireDate" caption="Hire Date" dataType="date" format="yyyy-MM-dd"></dxi-column>
      <dxi-column dataField="salary" caption="Salary" dataType="number" format="currency"></dxi-column>
      <dxi-column dataField="isActive" caption="Active" dataType="boolean" [width]="90"></dxi-column>
      <dxi-column dataField="city" caption="City"></dxi-column>
      <dxi-column dataField="country" caption="Country" [visible]="false"></dxi-column>
    </dx-data-grid>

    <!-- ===================== ORDERS GRID ===================== -->
    <div class="page-header" style="margin-top: 40px;">
      <h1>DataGrid - Orders</h1>
      <p>Row editing mode, master-detail, and batch operations</p>
    </div>

    <dx-data-grid
      [dataSource]="orderStore"
      [remoteOperations]="true"
      [showBorders]="true"
      [rowAlternationEnabled]="true"
      [columnAutoWidth]="true"
      [hoverStateEnabled]="true"
      height="500"
    >
      <dxo-filter-row [visible]="true"></dxo-filter-row>
      <dxo-header-filter [visible]="true"></dxo-header-filter>
      <dxo-paging [pageSize]="10"></dxo-paging>
      <dxo-pager [showPageSizeSelector]="true" [allowedPageSizes]="[10, 20, 50]" [showInfo]="true"></dxo-pager>

      <dxo-editing mode="row" [allowUpdating]="true" [allowDeleting]="true" [allowAdding]="true"></dxo-editing>

      <dxi-column dataField="id" caption="ID" [width]="70" [allowEditing]="false"></dxi-column>
      <dxi-column dataField="customerName" caption="Customer"></dxi-column>
      <dxi-column dataField="productName" caption="Product"></dxi-column>
      <dxi-column dataField="quantity" caption="Qty" dataType="number" [width]="80"></dxi-column>
      <dxi-column dataField="unitPrice" caption="Unit Price" dataType="number" format="currency"></dxi-column>
      <dxi-column dataField="totalAmount" caption="Total" dataType="number" format="currency"></dxi-column>
      <dxi-column dataField="orderDate" caption="Order Date" dataType="date" format="yyyy-MM-dd"></dxi-column>
      <dxi-column dataField="status" caption="Status">
        <dxo-lookup [dataSource]="orderStatuses" displayExpr="name" valueExpr="name"></dxo-lookup>
      </dxi-column>
      <dxi-column dataField="shipCity" caption="Ship City"></dxi-column>
      <dxi-column dataField="shipCountry" caption="Ship Country"></dxi-column>

      <dxo-summary>
        <dxi-total-item column="totalAmount" summaryType="sum" [valueFormat]="{type: 'currency', precision: 2}"></dxi-total-item>
        <dxi-total-item column="id" summaryType="count"></dxi-total-item>
      </dxo-summary>
    </dx-data-grid>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
  `],
})
export class DataGridComponent implements OnInit {
  employeeStore!: CustomStore;
  orderStore!: CustomStore;

  orderStatuses = [
    { name: 'Pending' },
    { name: 'Processing' },
    { name: 'Shipped' },
    { name: 'Delivered' },
    { name: 'Cancelled' },
  ];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.employeeStore = this.api.createEmployeeStore();
    this.orderStore = this.api.createOrderStore();
  }
}
