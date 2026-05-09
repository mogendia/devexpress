import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar">
      <div class="sidebar-header">
        <h2>DevExtreme Demo</h2>
        <p>.NET API + Angular</p>
      </div>
      <nav class="sidebar-nav">
        <a *ngFor="let item of menuItems"
           [routerLink]="item.path"
           routerLinkActive="active"
           class="nav-item">
          <i class="dx-icon dx-icon-{{item.icon}}"></i>
          <span>{{ item.text }}</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <small>Powered by DevExpress</small>
      </div>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      min-height: 100vh;
      background: linear-gradient(135deg, #1a237e 0%, #0d47a1 100%);
      color: white;
      display: flex;
      flex-direction: column;
      box-shadow: 2px 0 10px rgba(0,0,0,0.2);
    }
    .sidebar-header {
      padding: 24px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      h2 { margin: 0; font-size: 20px; font-weight: 600; }
      p { margin: 4px 0 0; font-size: 12px; opacity: 0.7; }
    }
    .sidebar-nav {
      flex: 1;
      padding: 12px 0;
    }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 12px 20px;
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      transition: all 0.2s;
      border-left: 3px solid transparent;
      i {
        font-size: 20px;
        margin-right: 12px;
        width: 24px;
        text-align: center;
      }
      &:hover {
        background: rgba(255,255,255,0.1);
        color: white;
      }
      &.active {
        background: rgba(255,255,255,0.15);
        color: white;
        border-left-color: #64b5f6;
        font-weight: 500;
      }
    }
    .sidebar-footer {
      padding: 16px 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
      text-align: center;
      opacity: 0.5;
    }
  `],
})
export class SidebarComponent {
  menuItems = [
    { path: '/datagrid', text: 'DataGrid', icon: 'detailslayout' },
    { path: '/charts', text: 'Charts', icon: 'chart' },
    { path: '/forms', text: 'Forms', icon: 'textdocument' },
    { path: '/scheduler', text: 'Scheduler', icon: 'event' },
    { path: '/treeview', text: 'TreeView', icon: 'hierarchy' },
    { path: '/tabs', text: 'Tabs & Panels', icon: 'tableproperties' },
    { path: '/popup', text: 'Popup & Dialog', icon: 'message' },
  ];
}
