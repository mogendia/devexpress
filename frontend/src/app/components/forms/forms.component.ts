import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxFormModule,
  DxTextBoxModule,
  DxSelectBoxModule,
  DxDateBoxModule,
  DxNumberBoxModule,
  DxCheckBoxModule,
  DxButtonModule,
  DxValidatorModule,
  DxValidationGroupModule,
  DxValidationSummaryModule,
  DxTagBoxModule,
  DxTextAreaModule,
  DxSliderModule,
  DxSwitchModule,
  DxRadioGroupModule,
  DxColorBoxModule,
  DxAutocompleteModule,
} from 'devextreme-angular';
import { ApiService } from '../../services/api.service';

/**
 * Forms Component - Demonstrates DevExtreme Form & Editor components:
 *
 * 1. DxForm - Auto-generated form from data model
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Form/
 *
 * 2. Individual editors:
 *    - DxTextBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TextBox/
 *    - DxSelectBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/SelectBox/
 *    - DxDateBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/DateBox/
 *    - DxNumberBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/NumberBox/
 *    - DxTagBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/TagBox/
 *    - DxSlider: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Slider/
 *    - DxSwitch: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Switch/
 *    - DxColorBox: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ColorBox/
 *    - DxRadioGroup: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/RadioGroup/
 *    - DxAutocomplete: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Autocomplete/
 *
 * 3. Validation:
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Common/UI_Widgets/Data_Validation/
 */
@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [
    CommonModule, DxFormModule, DxTextBoxModule, DxSelectBoxModule,
    DxDateBoxModule, DxNumberBoxModule, DxCheckBoxModule, DxButtonModule,
    DxValidatorModule, DxValidationGroupModule, DxValidationSummaryModule,
    DxTagBoxModule, DxTextAreaModule, DxSliderModule, DxSwitchModule,
    DxRadioGroupModule, DxColorBoxModule, DxAutocompleteModule,
  ],
  template: `
    <div class="page-header">
      <h1>Form Components</h1>
      <p>DevExtreme form editors with validation, auto-generated layout, and individual editor demos</p>
    </div>

    <div class="forms-grid">
      <!-- ========== AUTO-GENERATED FORM (DxForm) ========== -->
      <div class="form-card full-width">
        <h3>DxForm - Auto-Generated Employee Form</h3>
        <p class="description">DxForm automatically generates the layout from data. Groups, tabs, and validation are built-in.</p>
        <dx-form
          [(formData)]="employeeData"
          [colCount]="2"
          labelLocation="top"
          [showValidationSummary]="true"
        >
          <dxi-item itemType="group" caption="Personal Information" [colSpan]="2" [colCount]="2">
            <dxi-item dataField="firstName" [editorOptions]="{ placeholder: 'Enter first name' }">
              <dxi-validation-rule type="required" message="First name is required"></dxi-validation-rule>
            </dxi-item>
            <dxi-item dataField="lastName" [editorOptions]="{ placeholder: 'Enter last name' }">
              <dxi-validation-rule type="required" message="Last name is required"></dxi-validation-rule>
            </dxi-item>
            <dxi-item dataField="email" [editorOptions]="{ placeholder: 'email@example.com', mode: 'email' }">
              <dxi-validation-rule type="required" message="Email is required"></dxi-validation-rule>
              <dxi-validation-rule type="email" message="Invalid email format"></dxi-validation-rule>
            </dxi-item>
            <dxi-item dataField="phone" [editorOptions]="{ placeholder: '+20-xxx-xxxxxxx', mask: '+00-000-0000000' }">
            </dxi-item>
          </dxi-item>

          <dxi-item itemType="group" caption="Job Details" [colSpan]="2" [colCount]="2">
            <dxi-item dataField="department" editorType="dxSelectBox"
              [editorOptions]="{ dataSource: departments, placeholder: 'Select department' }">
              <dxi-validation-rule type="required" message="Department is required"></dxi-validation-rule>
            </dxi-item>
            <dxi-item dataField="position" editorType="dxSelectBox"
              [editorOptions]="{ dataSource: positions, placeholder: 'Select position' }">
            </dxi-item>
            <dxi-item dataField="hireDate" editorType="dxDateBox"
              [editorOptions]="{ displayFormat: 'yyyy-MM-dd', type: 'date' }">
            </dxi-item>
            <dxi-item dataField="salary" editorType="dxNumberBox"
              [editorOptions]="{ format: 'currency', min: 0, step: 1000 }">
              <dxi-validation-rule type="range" [min]="0" message="Salary must be positive"></dxi-validation-rule>
            </dxi-item>
          </dxi-item>

          <dxi-item itemType="group" caption="Location" [colSpan]="2" [colCount]="2">
            <dxi-item dataField="city"></dxi-item>
            <dxi-item dataField="country" editorType="dxSelectBox"
              [editorOptions]="{ dataSource: countries, placeholder: 'Select country' }">
            </dxi-item>
          </dxi-item>

          <dxi-item dataField="isActive" editorType="dxCheckBox" [colSpan]="2"></dxi-item>

          <dxi-item itemType="button" [colSpan]="2"
            [buttonOptions]="{ text: 'Save Employee', type: 'success', useSubmitBehavior: false, onClick: onFormSubmit }">
          </dxi-item>
        </dx-form>
      </div>

      <!-- ========== INDIVIDUAL EDITORS SHOWCASE ========== -->
      <div class="form-card">
        <h3>Individual Editors</h3>

        <div class="editor-row">
          <label>TextBox (with placeholder & clear button)</label>
          <dx-text-box
            placeholder="Type something..."
            [showClearButton]="true"
            mode="text"
          ></dx-text-box>
        </div>

        <div class="editor-row">
          <label>TextArea</label>
          <dx-text-area
            placeholder="Enter description..."
            [height]="80"
            [maxLength]="500"
          ></dx-text-area>
        </div>

        <div class="editor-row">
          <label>SelectBox (with search)</label>
          <dx-select-box
            [dataSource]="departments"
            placeholder="Choose department..."
            [searchEnabled]="true"
          ></dx-select-box>
        </div>

        <div class="editor-row">
          <label>TagBox (multi-select)</label>
          <dx-tag-box
            [dataSource]="skills"
            placeholder="Select skills..."
            [searchEnabled]="true"
            [showSelectionControls]="true"
          ></dx-tag-box>
        </div>

        <div class="editor-row">
          <label>Autocomplete</label>
          <dx-autocomplete
            [dataSource]="cities"
            placeholder="Start typing a city..."
            [minSearchLength]="1"
          ></dx-autocomplete>
        </div>

        <div class="editor-row">
          <label>DateBox</label>
          <dx-date-box
            type="date"
            displayFormat="yyyy-MM-dd"
            placeholder="Select date..."
          ></dx-date-box>
        </div>

        <div class="editor-row">
          <label>DateBox (DateTime)</label>
          <dx-date-box
            type="datetime"
            displayFormat="yyyy-MM-dd HH:mm"
            placeholder="Select date & time..."
          ></dx-date-box>
        </div>

        <div class="editor-row">
          <label>NumberBox (with spin buttons)</label>
          <dx-number-box
            [value]="1000"
            [min]="0"
            [max]="100000"
            [step]="100"
            [showSpinButtons]="true"
            format="currency"
          ></dx-number-box>
        </div>
      </div>

      <div class="form-card">
        <h3>More Editors</h3>

        <div class="editor-row">
          <label>Slider</label>
          <dx-slider
            [min]="0"
            [max]="100"
            [value]="50"
            [tooltip]="{ enabled: true, showMode: 'always', position: 'bottom' }"
          ></dx-slider>
        </div>

        <div class="editor-row">
          <label>Switch</label>
          <dx-switch [value]="true"></dx-switch>
        </div>

        <div class="editor-row">
          <label>CheckBox</label>
          <dx-check-box text="I agree to terms" [value]="false"></dx-check-box>
        </div>

        <div class="editor-row">
          <label>RadioGroup</label>
          <dx-radio-group
            [dataSource]="priorities"
            [value]="'Medium'"
            layout="horizontal"
          ></dx-radio-group>
        </div>

        <div class="editor-row">
          <label>ColorBox</label>
          <dx-color-box value="#1a237e"></dx-color-box>
        </div>

        <!-- Validation Demo -->
        <h3 style="margin-top: 24px;">Validation Demo</h3>
        <dx-validation-group>
          <div class="editor-row">
            <label>Required Field</label>
            <dx-text-box placeholder="This field is required">
              <dx-validator>
                <dxi-validation-rule type="required" message="This field is required"></dxi-validation-rule>
              </dx-validator>
            </dx-text-box>
          </div>
          <div class="editor-row">
            <label>Email Validation</label>
            <dx-text-box placeholder="Enter valid email">
              <dx-validator>
                <dxi-validation-rule type="required"></dxi-validation-rule>
                <dxi-validation-rule type="email" message="Invalid email"></dxi-validation-rule>
              </dx-validator>
            </dx-text-box>
          </div>
          <div class="editor-row">
            <label>Pattern (Phone)</label>
            <dx-text-box placeholder="+20-1xx-xxxxxxx">
              <dx-validator>
                <dxi-validation-rule type="pattern" [pattern]="phonePattern" message="Invalid phone format"></dxi-validation-rule>
              </dx-validator>
            </dx-text-box>
          </div>
          <div class="editor-row">
            <label>Range (1-100)</label>
            <dx-number-box [value]="50">
              <dx-validator>
                <dxi-validation-rule type="range" [min]="1" [max]="100" message="Value must be 1-100"></dxi-validation-rule>
              </dx-validator>
            </dx-number-box>
          </div>
          <dx-validation-summary></dx-validation-summary>
          <dx-button text="Validate All" type="default" (onClick)="validateGroup($event)"></dx-button>
        </dx-validation-group>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .forms-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .form-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      h3 { margin: 0 0 16px; color: #333; }
      .description { color: #888; font-size: 13px; margin: -8px 0 16px; }
      &.full-width { grid-column: 1 / -1; }
    }
    .editor-row {
      margin-bottom: 16px;
      label {
        display: block;
        margin-bottom: 6px;
        font-weight: 500;
        color: #555;
        font-size: 13px;
      }
    }
  `],
})
export class FormsComponent implements OnInit {
  employeeData: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    hireDate: new Date(),
    salary: 15000,
    city: '',
    country: '',
    isActive: true,
  };

  departments: string[] = [];
  positions: string[] = [];
  countries = ['Egypt', 'Saudi Arabia', 'UAE', 'Jordan', 'Lebanon', 'Turkey'];
  cities = ['Cairo', 'Alexandria', 'Giza', 'Riyadh', 'Dubai', 'Amman', 'Beirut', 'Istanbul'];
  skills = ['Angular', 'React', 'Vue', '.NET', 'Node.js', 'Python', 'Java', 'TypeScript', 'SQL', 'DevOps'];
  priorities = ['Low', 'Medium', 'High', 'Critical'];
  phonePattern = /^\+\d{2}-\d{3}-\d{7}$/;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDepartments().subscribe(d => this.departments = d);
    this.api.getPositions().subscribe(p => this.positions = p);
  }

  onFormSubmit = () => {
    alert('Form submitted!\n' + JSON.stringify(this.employeeData, null, 2));
  };

  validateGroup(e: any) {
    const result = e.validationGroup.validate();
    if (result.isValid) {
      alert('All validations passed!');
    }
  }
}
