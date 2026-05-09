import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTreeViewModule,
  DxListModule,
  DxTextBoxModule,
} from 'devextreme-angular';
import { ApiService } from '../../services/api.service';

/**
 * TreeView Component - Demonstrates DevExtreme TreeView:
 *
 * Features:
 * - Hierarchical data display
 * - Search filtering
 * - Selection modes (single, multiple)
 * - Expand/collapse
 * - Item selection events
 *
 * Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TreeView/
 *
 * Also demos DxList component:
 * Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/List/
 */
@Component({
  selector: 'app-tree-view',
  standalone: true,
  imports: [CommonModule, DxTreeViewModule, DxListModule, DxTextBoxModule],
  template: `
    <div class="page-header">
      <h1>TreeView & List</h1>
      <p>Hierarchical data display with search, selection, and List component demo</p>
    </div>

    <div class="tree-grid">
      <!-- ========== TREEVIEW WITH SEARCH ========== -->
      <div class="tree-card">
        <h3>TreeView - Company Structure</h3>
        <dx-text-box
          placeholder="Search..."
          [showClearButton]="true"
          (onValueChanged)="onSearchChanged($event)"
          style="margin-bottom: 12px;"
        ></dx-text-box>
        <dx-tree-view
          [items]="treeItems"
          keyExpr="id"
          parentIdExpr="parentId"
          displayExpr="text"
          [searchEnabled]="false"
          [searchExpr]="'text'"
          [height]="400"
          selectionMode="multiple"
          showCheckBoxesMode="normal"
          (onItemClick)="onItemClick($event)"
          (onItemSelectionChanged)="onSelectionChanged($event)"
          #treeView
        ></dx-tree-view>

        <div class="selection-info" *ngIf="selectedItems.length">
          <h4>Selected Items:</h4>
          <ul>
            <li *ngFor="let item of selectedItems">{{ item }}</li>
          </ul>
        </div>
      </div>

      <!-- ========== TREEVIEW WITH ICONS ========== -->
      <div class="tree-card">
        <h3>TreeView - With Custom Icons</h3>
        <dx-tree-view
          [items]="treeItems"
          keyExpr="id"
          parentIdExpr="parentId"
          displayExpr="text"
          [height]="400"
          selectionMode="single"
          [selectByClick]="true"
          [expandEvent]="'click'"
        >
        </dx-tree-view>
      </div>

      <!-- ========== LIST COMPONENT ========== -->
      <div class="tree-card">
        <h3>DxList - Departments</h3>
        <dx-list
          [dataSource]="departments"
          [height]="400"
          [searchEnabled]="true"
          searchExpr="this"
          selectionMode="multiple"
          [showSelectionControls]="true"
          [allowItemDeleting]="true"
          itemDeleteMode="slideItem"
        >
        </dx-list>
      </div>

      <!-- ========== LIST WITH GROUPING ========== -->
      <div class="tree-card">
        <h3>DxList - Grouped Items</h3>
        <dx-list
          [dataSource]="groupedData"
          [grouped]="true"
          [height]="400"
          [searchEnabled]="true"
          [collapsibleGroups]="true"
        >
        </dx-list>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .tree-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .tree-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      h3 { margin: 0 0 16px; color: #333; }
    }
    .selection-info {
      margin-top: 16px;
      padding: 12px;
      background: #e3f2fd;
      border-radius: 4px;
      h4 { margin: 0 0 8px; font-size: 14px; }
      ul { margin: 0; padding-left: 20px; font-size: 13px; }
    }
  `],
})
export class TreeViewComponent implements OnInit {
  treeItems: any[] = [];
  departments: string[] = [];
  selectedItems: string[] = [];

  groupedData = [
    {
      key: 'Engineering',
      items: ['Frontend Team', 'Backend Team', 'DevOps Team', 'QA Team'],
    },
    {
      key: 'Marketing',
      items: ['Content Team', 'Design Team', 'SEO Team', 'Social Media'],
    },
    {
      key: 'Sales',
      items: ['Enterprise Sales', 'SMB Sales', 'Partnerships', 'Account Management'],
    },
  ];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getTreeItems().subscribe(data => this.treeItems = data);
    this.api.getDepartments().subscribe(data => this.departments = data);
  }

  onSearchChanged(e: any) {
    // Manual search filtering if needed
  }

  onItemClick(e: any) {
    console.log('Clicked:', e.itemData.text);
  }

  onSelectionChanged(e: any) {
    if (e.node) {
      const selected = e.component.getSelectedNodes().map((n: any) => n.text);
      this.selectedItems = selected;
    }
  }
}
