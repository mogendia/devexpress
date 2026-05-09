import { Routes } from '@angular/router';
import { DataGridComponent } from './components/data-grid/data-grid.component';
import { ChartsComponent } from './components/charts/charts.component';
import { FormsComponent } from './components/forms/forms.component';
import { SchedulerComponent } from './components/scheduler/scheduler.component';
import { TreeViewComponent } from './components/tree-view/tree-view.component';
import { TabsDemoComponent } from './components/tabs-demo/tabs-demo.component';
import { PopupDemoComponent } from './components/popup-demo/popup-demo.component';

export const routes: Routes = [
  { path: '', redirectTo: 'datagrid', pathMatch: 'full' },
  { path: 'datagrid', component: DataGridComponent },
  { path: 'charts', component: ChartsComponent },
  { path: 'forms', component: FormsComponent },
  { path: 'scheduler', component: SchedulerComponent },
  { path: 'treeview', component: TreeViewComponent },
  { path: 'tabs', component: TabsDemoComponent },
  { path: 'popup', component: PopupDemoComponent },
];
