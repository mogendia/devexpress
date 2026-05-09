import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxSchedulerModule } from 'devextreme-angular';
import { ApiService } from '../../services/api.service';
import CustomStore from 'devextreme/data/custom_store';

/**
 * Scheduler Component - Demonstrates DevExtreme Scheduler:
 *
 * Features:
 * - Multiple views (Day, Week, Work Week, Month, Agenda)
 * - CRUD operations on appointments via .NET API
 * - Drag & drop appointment management
 * - Recurring appointments support
 * - Custom appointment template
 *
 * Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/
 * Views: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/Views/
 */
@Component({
  selector: 'app-scheduler',
  standalone: true,
  imports: [CommonModule, DxSchedulerModule],
  template: `
    <div class="page-header">
      <h1>Scheduler</h1>
      <p>Appointment management with drag & drop, recurring events, and multiple views</p>
    </div>

    <div class="scheduler-card">
      <dx-scheduler
        [dataSource]="appointmentStore"
        textExpr="text"
        descriptionExpr="description"
        startDateExpr="startDate"
        endDateExpr="endDate"
        allDayExpr="allDay"
        recurrenceRuleExpr="recurrenceRule"
        [currentDate]="currentDate"
        [startDayHour]="7"
        [endDayHour]="20"
        [height]="700"
        [showAllDayPanel]="true"
        [firstDayOfWeek]="0"
        [cellDuration]="30"
        currentView="week"
        [adaptivityEnabled]="false"
      >
        <dxi-view type="day" [maxAppointmentsPerCell]="5"></dxi-view>
        <dxi-view type="week" [maxAppointmentsPerCell]="3"></dxi-view>
        <dxi-view type="workWeek"></dxi-view>
        <dxi-view type="month" [maxAppointmentsPerCell]="2"></dxi-view>
        <dxi-view type="agenda" [agendaDuration]="14"></dxi-view>

        <dxo-editing
          [allowAdding]="true"
          [allowDeleting]="true"
          [allowUpdating]="true"
          [allowDragging]="true"
          [allowResizing]="true"
        ></dxo-editing>
      </dx-scheduler>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .scheduler-card {
      background: white;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `],
})
export class SchedulerComponent implements OnInit {
  appointmentStore!: CustomStore;
  currentDate = new Date();

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.appointmentStore = this.api.createAppointmentStore();
  }
}
