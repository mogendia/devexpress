# DevExpress Angular + .NET Web API Demo

A comprehensive demo project showcasing **DevExtreme Angular components** integrated with a **.NET 8 Web API** backend. This project covers the most important DevExpress (DevExtreme) features with full Arabic-friendly data and detailed code comments referencing the official documentation.

## Architecture

```
┌─────────────────────┐     HTTP/REST      ┌──────────────────────┐
│   Angular 18        │  ←──────────────→  │   .NET 8 Web API     │
│   DevExtreme 24.2   │                    │   EF Core InMemory   │
│   Port: 4200        │                    │   Port: 5062         │
└─────────────────────┘                    └──────────────────────┘
```

## Quick Start

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/)
- npm 9+

### 1. Run the Backend

```bash
cd backend
dotnet run
```

The API will start at `http://localhost:5062` with Swagger UI at `http://localhost:5062/swagger`.

### 2. Run the Frontend

```bash
cd frontend
npm install
ng serve
```

The app will be available at `http://localhost:4200`.

---

## DevExtreme Components Covered

### 1. DataGrid (`/datagrid`)

The most powerful component in DevExtreme. Demonstrates:

| Feature | Description | Docs |
|---------|-------------|------|
| **Server-side Operations** | Filtering, sorting, paging, grouping via `DevExtreme.AspNet.Data` | [Data Binding](https://js.devexpress.com/Angular/Documentation/Guide/Data_Binding/Specify_a_Data_Source/Web_API,_PHP,_MongoDB/) |
| **CRUD Operations** | Create, Read, Update, Delete with popup editing | [Editing](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Editing/) |
| **Filter Row** | Per-column filtering | [Filtering](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Filtering/) |
| **Header Filter** | Column-value filter dropdowns | [Header Filter](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Filtering/Header_Filter/) |
| **Search Panel** | Global text search | [Search Panel](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Filtering/Search_Panel/) |
| **Grouping** | Drag columns to group panel | [Grouping](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Grouping/) |
| **Selection** | Multi-select with checkboxes | [Selection](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Selection/) |
| **Column Chooser** | Show/hide columns dynamically | [Column Chooser](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Columns/Column_Chooser/) |
| **Column Reordering** | Drag to reorder columns | [Columns](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Columns/) |
| **Summary** | Total & group summaries (count, avg, sum) | [Summaries](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Summaries/) |
| **Export** | Export to Excel | [Export](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Getting_Started_with_DataGrid/#Export_Data) |
| **Validation** | Required, email, pattern rules | [Validation](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DataGrid/Editing/#Data_Validation) |

**Backend Integration**: Uses `DevExtreme.AspNet.Data` NuGet package with `DataSourceLoader` for server-side processing.

```csharp
// .NET Controller
[HttpGet]
public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
{
    return await DataSourceLoader.LoadAsync(_context.Employees, loadOptions);
}
```

```typescript
// Angular Service
import { createStore } from 'devextreme-aspnet-data-nojquery';

createStore({
  key: 'id',
  loadUrl: 'http://localhost:5062/api/employees',
  insertUrl: 'http://localhost:5062/api/employees',
  updateUrl: 'http://localhost:5062/api/employees',
  deleteUrl: 'http://localhost:5062/api/employees',
});
```

### 2. Charts (`/charts`)

| Chart Type | Description | Docs |
|-----------|-------------|------|
| **Bar Chart** | Sales by region | [Bar Series](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Bar_Series/) |
| **Pie/Doughnut** | Category distribution | [PieChart](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/PieChart/) |
| **Line/Spline** | Monthly sales trend | [Line Series](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Line_Series/) |
| **Stacked Bar** | Yearly comparison | [Stacked Bar](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Chart/Series_Types/Stacked_Bar_Series/) |

Features: tooltips, legends, axis customization, palettes, dynamic data loading.

### 3. Form Editors (`/forms`)

| Component | Description | Docs |
|-----------|-------------|------|
| **DxForm** | Auto-generated form layout | [Form](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Form/) |
| **DxTextBox** | Text input with clear button, masks | [TextBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TextBox/) |
| **DxSelectBox** | Dropdown with search | [SelectBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/SelectBox/) |
| **DxTagBox** | Multi-select tags | [TagBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TagBox/) |
| **DxDateBox** | Date/DateTime picker | [DateBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DateBox/) |
| **DxNumberBox** | Numeric with spin buttons | [NumberBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/NumberBox/) |
| **DxTextArea** | Multi-line text | [TextArea](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TextArea/) |
| **DxSlider** | Range slider | [Slider](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Slider/) |
| **DxSwitch** | Toggle switch | [Switch](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Switch/) |
| **DxCheckBox** | Checkbox | [CheckBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/CheckBox/) |
| **DxRadioGroup** | Radio buttons | [RadioGroup](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/RadioGroup/) |
| **DxColorBox** | Color picker | [ColorBox](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ColorBox/) |
| **DxAutocomplete** | Auto-suggest | [Autocomplete](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Autocomplete/) |
| **Validation** | Required, email, pattern, range | [Validation](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Common/UI_Widgets/Data_Validation/) |

### 4. Scheduler (`/scheduler`)

| Feature | Description | Docs |
|---------|-------------|------|
| **Multiple Views** | Day, Week, Work Week, Month, Agenda | [Views](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/Views/) |
| **CRUD** | Add, edit, delete appointments | [Scheduler](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/) |
| **Drag & Drop** | Move/resize appointments | [Appointments](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/Appointments/) |
| **Recurring Events** | Repeat patterns | [Recurrence](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/Appointments/Recurrence/) |
| **All-Day Events** | Full-day appointments | [All-Day Panel](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Scheduler/Views/View_Types/) |

### 5. TreeView & List (`/treeview`)

| Component | Description | Docs |
|-----------|-------------|------|
| **DxTreeView** | Hierarchical data with search, selection | [TreeView](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TreeView/) |
| **DxList** | Searchable list with delete, grouping | [List](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/List/) |

### 6. Tabs & Panels (`/tabs`)

| Component | Description | Docs |
|-----------|-------------|------|
| **DxTabPanel** | Tabs with content panels | [TabPanel](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TabPanel/) |
| **DxTabs** | Simple tab navigation | [Tabs](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Tabs/) |
| **DxAccordion** | Collapsible panels | [Accordion](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Accordion/) |
| **DxGallery** | Image slideshow | [Gallery](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Gallery/) |
| **DxTileView** | Tile grid layout | [TileView](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TileView/) |

### 7. Popup & Overlays (`/popup`)

| Component | Description | Docs |
|-----------|-------------|------|
| **DxPopup** | Modal dialogs (basic, fullscreen, with toolbar) | [Popup](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Popup/) |
| **DxToast** | Notification messages (success, error, warning, info) | [Toast](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Toast/) |
| **DxLoadPanel** | Loading overlay | [LoadPanel](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/LoadPanel/) |
| **DxLoadIndicator** | Inline loading spinner | [LoadIndicator](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/LoadIndicator/) |
| **DxTooltip** | Hover tooltips | [Tooltip](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Tooltip/) |
| **DxPopover** | Rich content popover | [Popover](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Popover/) |
| **DxScrollView** | Scrollable container | [ScrollView](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ScrollView/) |
| **DxProgressBar** | Progress indicator | [ProgressBar](https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ProgressBar/) |

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/employees` | GET | Get employees (supports DevExtreme load options) |
| `/api/employees/{id}` | GET | Get employee by ID |
| `/api/employees` | POST | Create employee |
| `/api/employees/{id}` | PUT | Update employee |
| `/api/employees/{id}` | DELETE | Delete employee |
| `/api/employees/lookup/departments` | GET | Get department list |
| `/api/employees/lookup/positions` | GET | Get position list |
| `/api/orders` | GET | Get orders (supports DevExtreme load options) |
| `/api/orders/summary` | GET | Order status summary |
| `/api/appointments` | GET/POST/PUT/DELETE | CRUD appointments |
| `/api/sales/by-category` | GET | Sales grouped by category |
| `/api/sales/by-region` | GET | Sales grouped by region |
| `/api/sales/monthly` | GET | Monthly sales (optional `?year=`) |
| `/api/sales/yearly` | GET | Yearly sales summary |
| `/api/tree` | GET | Tree structure items |

---

## Key Integration Pattern: DevExtreme.AspNet.Data

The bridge between DevExtreme Angular components and .NET API:

### Backend (NuGet: `DevExtreme.AspNet.Data`)
```csharp
using DevExtreme.AspNet.Data;

[HttpGet]
public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
{
    return await DataSourceLoader.LoadAsync(_context.Employees, loadOptions);
}
```

### Frontend (npm: `devextreme-aspnet-data-nojquery`)
```typescript
import { createStore } from 'devextreme-aspnet-data-nojquery';

const store = createStore({
  key: 'id',
  loadUrl: '/api/employees',
  insertUrl: '/api/employees',
  updateUrl: '/api/employees',
  deleteUrl: '/api/employees',
});
```

This enables the DataGrid, Scheduler, and other components to automatically send server-side filtering, sorting, paging, and grouping requests to the .NET backend.

---

## Project Structure

```
├── backend/                          # .NET 8 Web API
│   ├── Controllers/
│   │   ├── EmployeesController.cs    # CRUD + DevExtreme data operations
│   │   ├── OrdersController.cs       # Orders with summary endpoint
│   │   ├── AppointmentsController.cs # Scheduler CRUD
│   │   ├── SalesController.cs        # Charts data (monthly, yearly, by-category/region)
│   │   └── TreeController.cs         # Hierarchical data
│   ├── Models/                       # Data models
│   ├── Data/
│   │   ├── AppDbContext.cs           # EF Core context
│   │   └── SeedData.cs              # 100 employees, 200 orders, 30 appointments, 240 sales records
│   └── Program.cs                    # App configuration with CORS, InMemory DB
│
├── frontend/                         # Angular 18 + DevExtreme 24.2
│   └── src/app/
│       ├── services/
│       │   └── api.service.ts        # API service with CustomStore factories
│       ├── components/
│       │   ├── sidebar/              # Navigation sidebar
│       │   ├── data-grid/            # DataGrid demo (employees + orders)
│       │   ├── charts/               # Bar, Pie, Line, Stacked charts
│       │   ├── forms/                # DxForm + 15+ editor components
│       │   ├── scheduler/            # Calendar with CRUD
│       │   ├── tree-view/            # TreeView + List
│       │   ├── tabs-demo/            # TabPanel, Accordion, Gallery, TileView
│       │   └── popup-demo/           # Popup, Toast, LoadPanel, Tooltip, Popover
│       ├── app.routes.ts             # Routing configuration
│       └── app.config.ts             # App providers
└── README.md
```

## Technologies

- **Backend**: .NET 8, ASP.NET Core Web API, Entity Framework Core (InMemory), DevExtreme.AspNet.Data
- **Frontend**: Angular 18, DevExtreme 24.2, TypeScript, SCSS
- **Theme**: Material Blue Light (`dx.material.blue.light.css`)

## Official Documentation

- [DevExtreme Angular Documentation](https://js.devexpress.com/Angular/Documentation/)
- [DevExtreme Demos](https://js.devexpress.com/Angular/Demos/)
- [DevExtreme.AspNet.Data GitHub](https://github.com/DevExpress/DevExtreme.AspNet.Data)
- [DevExtreme Theme Builder](https://devexpress.github.io/ThemeBuilder/)
