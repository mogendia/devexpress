import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createStore } from 'devextreme-aspnet-data-nojquery';
import CustomStore from 'devextreme/data/custom_store';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5062/api';

  constructor(private http: HttpClient) {}

  // ========== DevExtreme Custom Stores (for DataGrid, Scheduler, etc.) ==========

  /**
   * Creates a DevExtreme-compatible CustomStore that communicates with
   * the .NET API using DevExtreme.AspNet.Data protocol.
   * This enables server-side filtering, sorting, paging, and grouping.
   *
   * Docs: https://js.devexpress.com/Angular/Documentation/Guide/Data_Binding/Specify_a_Data_Source/Web_API,_PHP,_MongoDB/
   */
  createEmployeeStore(): CustomStore {
    return createStore({
      key: 'id',
      loadUrl: `${this.baseUrl}/employees`,
      insertUrl: `${this.baseUrl}/employees`,
      updateUrl: `${this.baseUrl}/employees`,
      deleteUrl: `${this.baseUrl}/employees`,
    });
  }

  createOrderStore(): CustomStore {
    return createStore({
      key: 'id',
      loadUrl: `${this.baseUrl}/orders`,
      insertUrl: `${this.baseUrl}/orders`,
      updateUrl: `${this.baseUrl}/orders`,
      deleteUrl: `${this.baseUrl}/orders`,
    });
  }

  createAppointmentStore(): CustomStore {
    return createStore({
      key: 'id',
      loadUrl: `${this.baseUrl}/appointments`,
      insertUrl: `${this.baseUrl}/appointments`,
      updateUrl: `${this.baseUrl}/appointments`,
      deleteUrl: `${this.baseUrl}/appointments`,
    });
  }

  // ========== Standard HTTP calls (for Charts, TreeView, etc.) ==========

  getSalesByCategory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/sales/by-category`);
  }

  getSalesByRegion(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/sales/by-region`);
  }

  getMonthlySales(year?: number): Observable<any[]> {
    const url = year
      ? `${this.baseUrl}/sales/monthly?year=${year}`
      : `${this.baseUrl}/sales/monthly`;
    return this.http.get<any[]>(url);
  }

  getYearlySales(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/sales/yearly`);
  }

  getOrderSummary(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/orders/summary`);
  }

  getTreeItems(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/tree`);
  }

  getDepartments(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/employees/lookup/departments`);
  }

  getPositions(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/employees/lookup/positions`);
  }
}
