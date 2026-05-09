import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTabPanelModule,
  DxTabsModule,
  DxAccordionModule,
  DxGalleryModule,
  DxTileViewModule,
} from 'devextreme-angular';

/**
 * Tabs & Panels Component - Demonstrates navigation/layout components:
 *
 * 1. DxTabPanel - Tabs with content panels
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TabPanel/
 *
 * 2. DxTabs - Simple tab bar
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Tabs/
 *
 * 3. DxAccordion - Collapsible panels
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Accordion/
 *
 * 4. DxGallery - Image gallery
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Gallery/
 */
@Component({
  selector: 'app-tabs-demo',
  standalone: true,
  imports: [CommonModule, DxTabPanelModule, DxTabsModule, DxAccordionModule, DxGalleryModule, DxTileViewModule],
  template: `
    <div class="page-header">
      <h1>Tabs, Accordion & Gallery</h1>
      <p>Layout and navigation components for organizing content</p>
    </div>

    <div class="tabs-grid">
      <!-- ========== TAB PANEL ========== -->
      <div class="demo-card full-width">
        <h3>DxTabPanel</h3>
        <dx-tab-panel
          [dataSource]="tabPanelItems"
          [selectedIndex]="0"
          [loop]="true"
          [animationEnabled]="true"
          [swipeEnabled]="true"
          [height]="300"
        >
          <div *dxTemplate="let item of 'item'">
            <div class="tab-content">
              <h4>{{ item.title }}</h4>
              <p>{{ item.content }}</p>
              <div *ngIf="item.features">
                <ul>
                  <li *ngFor="let f of item.features">{{ f }}</li>
                </ul>
              </div>
            </div>
          </div>
        </dx-tab-panel>
      </div>

      <!-- ========== ACCORDION ========== -->
      <div class="demo-card">
        <h3>DxAccordion</h3>
        <dx-accordion
          [dataSource]="accordionItems"
          [collapsible]="true"
          [multiple]="true"
          [animationDuration]="300"
        >
          <div *dxTemplate="let item of 'title'">
            <h4 style="margin: 0;">{{ item.title }}</h4>
          </div>
          <div *dxTemplate="let item of 'item'">
            <p>{{ item.content }}</p>
            <div *ngIf="item.code" class="code-block">
              <pre><code>{{ item.code }}</code></pre>
            </div>
          </div>
        </dx-accordion>
      </div>

      <!-- ========== SIMPLE TABS ========== -->
      <div class="demo-card">
        <h3>DxTabs</h3>
        <dx-tabs
          [dataSource]="simpleTabs"
          [selectedIndex]="0"
          (onItemClick)="onTabClick($event)"
        ></dx-tabs>
        <div class="tab-result">
          <p>Selected tab: <strong>{{ selectedTab }}</strong></p>
        </div>

        <h3 style="margin-top: 24px;">DxTabs (with icons)</h3>
        <dx-tabs
          [dataSource]="iconTabs"
          [selectedIndex]="0"
        ></dx-tabs>
      </div>

      <!-- ========== GALLERY ========== -->
      <div class="demo-card full-width">
        <h3>DxGallery - Image Slideshow</h3>
        <dx-gallery
          [dataSource]="galleryImages"
          [height]="300"
          [slideshowDelay]="3000"
          [loop]="true"
          [showNavButtons]="true"
          [showIndicator]="true"
        ></dx-gallery>
      </div>

      <!-- ========== TILE VIEW ========== -->
      <div class="demo-card full-width">
        <h3>DxTileView</h3>
        <dx-tile-view
          [dataSource]="tileItems"
          [height]="300"
          [baseItemHeight]="120"
          [baseItemWidth]="185"
          [itemMargin]="10"
          direction="horizontal"
        >
          <div *dxTemplate="let item of 'item'" class="tile-content" [style.background]="item.color">
            <div class="tile-text">
              <i class="dx-icon dx-icon-{{item.icon}}" style="font-size: 32px; margin-bottom: 8px;"></i>
              <br>
              {{ item.text }}
            </div>
          </div>
        </dx-tile-view>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .tabs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .demo-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      h3 { margin: 0 0 16px; color: #333; }
      &.full-width { grid-column: 1 / -1; }
    }
    .tab-content {
      padding: 20px;
      h4 { margin: 0 0 8px; color: #1a237e; }
      p { color: #666; }
    }
    .tab-result {
      padding: 16px;
      background: #f5f5f5;
      border-radius: 4px;
      margin-top: 12px;
    }
    .code-block {
      background: #263238;
      color: #a5d6a7;
      padding: 12px;
      border-radius: 4px;
      overflow-x: auto;
      pre { margin: 0; }
    }
    .tile-content {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: white;
      border-radius: 6px;
    }
    .tile-text {
      text-align: center;
      font-weight: 500;
    }
  `],
})
export class TabsDemoComponent {
  selectedTab = 'DataGrid';

  tabPanelItems = [
    {
      title: 'DataGrid',
      content: 'The DevExtreme DataGrid is a feature-rich data table for Angular that supports server-side operations.',
      features: ['Server-side filtering & sorting', 'CRUD operations', 'Grouping & aggregation', 'Column customization', 'Export to Excel/PDF'],
    },
    {
      title: 'Charts',
      content: 'DevExtreme Charts provide 30+ chart types for data visualization.',
      features: ['Bar, Line, Area charts', 'Pie & Doughnut', 'Polar charts', 'Real-time updates', 'Tooltips & legends'],
    },
    {
      title: 'Form',
      content: 'DevExtreme Form auto-generates layouts from data models with built-in validation.',
      features: ['Auto layout generation', '20+ editor types', 'Validation rules', 'Grouped layouts', 'Responsive design'],
    },
    {
      title: 'Scheduler',
      content: 'The Scheduler provides a calendar interface for managing appointments.',
      features: ['Day/Week/Month views', 'Drag & drop', 'Recurring events', 'Multiple resources', 'Agenda view'],
    },
  ];

  accordionItems = [
    {
      title: 'Installation',
      content: 'Install DevExtreme for Angular using npm:',
      code: 'npm install devextreme devextreme-angular',
    },
    {
      title: 'Theme Setup',
      content: 'Add the DevExtreme CSS theme to your angular.json styles array:',
      code: '"styles": [\n  "node_modules/devextreme/dist/css/dx.material.blue.light.css"\n]',
    },
    {
      title: 'Using Components',
      content: 'Import the component module and use the directive in your template:',
      code: 'import { DxDataGridModule } from "devextreme-angular";\n\n<dx-data-grid [dataSource]="data">\n  <dxi-column dataField="name"></dxi-column>\n</dx-data-grid>',
    },
    {
      title: 'API Integration',
      content: 'Use devextreme-aspnet-data-nojquery to connect to .NET Web API:',
      code: 'import { createStore } from "devextreme-aspnet-data-nojquery";\n\nconst store = createStore({\n  key: "id",\n  loadUrl: "/api/data",\n});',
    },
  ];

  simpleTabs = ['DataGrid', 'Charts', 'Form', 'Scheduler', 'TreeView'];

  iconTabs = [
    { text: 'Home', icon: 'home' },
    { text: 'Users', icon: 'group' },
    { text: 'Settings', icon: 'preferences' },
    { text: 'Messages', icon: 'message' },
    { text: 'Help', icon: 'help' },
  ];

  galleryImages = [
    'https://picsum.photos/800/300?random=1',
    'https://picsum.photos/800/300?random=2',
    'https://picsum.photos/800/300?random=3',
    'https://picsum.photos/800/300?random=4',
  ];

  tileItems = [
    { text: 'DataGrid', icon: 'detailslayout', color: '#1a237e' },
    { text: 'Charts', icon: 'chart', color: '#0d47a1' },
    { text: 'Forms', icon: 'textdocument', color: '#1565c0' },
    { text: 'Scheduler', icon: 'event', color: '#1976d2' },
    { text: 'TreeView', icon: 'hierarchy', color: '#1e88e5' },
    { text: 'Popup', icon: 'message', color: '#2196f3' },
    { text: 'List', icon: 'bulletlist', color: '#42a5f5' },
    { text: 'Tabs', icon: 'tableproperties', color: '#64b5f6' },
  ];

  onTabClick(e: any) {
    this.selectedTab = e.itemData;
  }
}
