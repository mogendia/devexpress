import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxPopupModule,
  DxButtonModule,
  DxScrollViewModule,
  DxTextBoxModule,
  DxToastModule,
  DxLoadIndicatorModule,
  DxLoadPanelModule,
  DxTooltipModule,
  DxPopoverModule,
  DxProgressBarModule,
} from 'devextreme-angular';

/**
 * Popup & Dialog Component - Demonstrates overlay components:
 *
 * 1. DxPopup - Modal dialog
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Popup/
 *
 * 2. DxToast - Notification messages
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Toast/
 *
 * 3. DxLoadPanel - Loading indicator overlay
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/LoadPanel/
 *
 * 4. DxTooltip - Hover tooltips
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Tooltip/
 *
 * 5. DxPopover - Rich content popover
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/Popover/
 *
 * 6. DxScrollView - Scrollable container
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ScrollView/
 *
 * 7. DxProgressBar - Progress indicator
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/ProgressBar/
 *
 * 8. DxLoadIndicator - Inline loading spinner
 *    Docs: https://js.devexpress.com/Angular/Documentation/Guide/UI_Components/LoadIndicator/
 */
@Component({
  selector: 'app-popup-demo',
  standalone: true,
  imports: [
    CommonModule, DxPopupModule, DxButtonModule, DxScrollViewModule,
    DxTextBoxModule, DxToastModule, DxLoadIndicatorModule,
    DxLoadPanelModule, DxTooltipModule, DxPopoverModule, DxProgressBarModule,
  ],
  template: `
    <div class="page-header">
      <h1>Popup, Toast & Overlays</h1>
      <p>Modal dialogs, notifications, loading indicators, tooltips, and more</p>
    </div>

    <div class="demo-grid">
      <!-- ========== POPUP / DIALOG ========== -->
      <div class="demo-card">
        <h3>DxPopup (Modal Dialog)</h3>
        <p>Click the buttons below to see different popup configurations.</p>
        <div class="button-group">
          <dx-button text="Basic Popup" type="default" (onClick)="showBasicPopup = true"></dx-button>
          <dx-button text="Full Screen" type="success" (onClick)="showFullscreenPopup = true"></dx-button>
          <dx-button text="With Toolbar" type="normal" (onClick)="showToolbarPopup = true"></dx-button>
        </div>

        <!-- Basic Popup -->
        <dx-popup
          [(visible)]="showBasicPopup"
          [dragEnabled]="true"
          [hideOnOutsideClick]="true"
          [showCloseButton]="true"
          [showTitle]="true"
          title="Basic Popup"
          [width]="500"
          [height]="300"
        >
          <div class="popup-content">
            <h3>Welcome to DevExtreme Popup!</h3>
            <p>This is a basic popup with drag, close button, and outside click dismiss.</p>
            <p>Features:</p>
            <ul>
              <li>Draggable header</li>
              <li>Close button</li>
              <li>Click outside to dismiss</li>
              <li>Resizable (optional)</li>
            </ul>
          </div>
        </dx-popup>

        <!-- Fullscreen Popup -->
        <dx-popup
          [(visible)]="showFullscreenPopup"
          [fullScreen]="true"
          [showCloseButton]="true"
          [showTitle]="true"
          title="Full Screen Popup"
        >
          <dx-scroll-view [height]="'100%'">
            <div class="popup-content">
              <h3>Full Screen Content</h3>
              <p>This popup takes up the entire screen. Useful for detail views or forms.</p>
              <p>The DxScrollView component provides a scrollable container.</p>
              <div *ngFor="let i of [1,2,3,4,5,6,7,8,9,10]">
                <h4>Section {{ i }}</h4>
                <p>Content paragraph {{ i }}. ScrollView handles overflow gracefully.</p>
              </div>
            </div>
          </dx-scroll-view>
        </dx-popup>

        <!-- Popup with Toolbar -->
        <dx-popup
          [(visible)]="showToolbarPopup"
          [showCloseButton]="false"
          [showTitle]="true"
          title="Confirm Action"
          [width]="450"
          [height]="250"
          [toolbarItems]="toolbarPopupButtons"
        >
          <div class="popup-content">
            <p>Are you sure you want to proceed? This popup has custom toolbar buttons.</p>
            <dx-text-box placeholder="Enter a reason..." [showClearButton]="true"></dx-text-box>
          </div>
        </dx-popup>
      </div>

      <!-- ========== TOAST NOTIFICATIONS ========== -->
      <div class="demo-card">
        <h3>DxToast (Notifications)</h3>
        <p>Click the buttons to show different toast types.</p>
        <div class="button-group">
          <dx-button text="Success" type="success" (onClick)="showToast('success', 'Operation completed!')"></dx-button>
          <dx-button text="Error" type="danger" (onClick)="showToast('error', 'Something went wrong!')"></dx-button>
          <dx-button text="Warning" type="default" (onClick)="showToast('warning', 'Please check your input!')"></dx-button>
          <dx-button text="Info" type="normal" (onClick)="showToast('info', 'New updates available!')"></dx-button>
        </div>

        <dx-toast
          [(visible)]="toastVisible"
          [type]="toastType"
          [message]="toastMessage"
          [displayTime]="3000"
        ></dx-toast>
      </div>

      <!-- ========== LOADING INDICATORS ========== -->
      <div class="demo-card">
        <h3>Loading Indicators</h3>

        <h4>DxLoadIndicator (Inline)</h4>
        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
          <dx-load-indicator [visible]="showInlineLoader" [height]="40" [width]="40"></dx-load-indicator>
          <dx-button
            [text]="showInlineLoader ? 'Stop Loading' : 'Start Loading'"
            type="default"
            (onClick)="showInlineLoader = !showInlineLoader"
          ></dx-button>
        </div>

        <h4>DxLoadPanel (Overlay)</h4>
        <dx-button text="Show Load Panel (2s)" type="default" (onClick)="showLoadPanel()"></dx-button>
        <dx-load-panel
          [(visible)]="loadPanelVisible"
          [showIndicator]="true"
          [showPane]="true"
          [shading]="true"
          [shadingColor]="'rgba(0,0,0,0.4)'"
          message="Loading data..."
        ></dx-load-panel>

        <h4 style="margin-top: 16px;">DxProgressBar</h4>
        <dx-progress-bar
          [min]="0"
          [max]="100"
          [value]="progressValue"
          [showStatus]="true"
          [statusFormat]="formatProgress"
          [width]="'100%'"
        ></dx-progress-bar>
        <div style="margin-top: 8px;">
          <dx-button text="Start Progress" type="success" (onClick)="startProgress()"></dx-button>
          <dx-button text="Reset" type="normal" (onClick)="progressValue = 0" style="margin-left: 8px;"></dx-button>
        </div>
      </div>

      <!-- ========== TOOLTIP & POPOVER ========== -->
      <div class="demo-card">
        <h3>Tooltip & Popover</h3>

        <h4>DxTooltip</h4>
        <dx-button id="tooltipTarget" text="Hover over me" type="default"></dx-button>
        <dx-tooltip
          target="#tooltipTarget"
          showEvent="mouseenter"
          hideEvent="mouseleave"
          position="top"
        >
          <div *dxTemplate="let data of 'content'">
            This is a <strong>DevExtreme Tooltip</strong>!
          </div>
        </dx-tooltip>

        <h4 style="margin-top: 16px;">DxPopover</h4>
        <dx-button id="popoverTarget" text="Click for Popover" type="success" (onClick)="popoverVisible = !popoverVisible"></dx-button>
        <dx-popover
          target="#popoverTarget"
          [(visible)]="popoverVisible"
          position="bottom"
          [width]="300"
          title="DevExtreme Popover"
          [showTitle]="true"
        >
          <div *dxTemplate="let data of 'content'">
            <p>Popovers can contain rich content including:</p>
            <ul>
              <li>Formatted text</li>
              <li>Images</li>
              <li>Interactive elements</li>
            </ul>
            <dx-button text="Close" (onClick)="popoverVisible = false"></dx-button>
          </div>
        </dx-popover>

        <h4 style="margin-top: 16px;">DxScrollView</h4>
        <dx-scroll-view [height]="150" [width]="'100%'">
          <div style="padding: 10px;">
            <p *ngFor="let i of [1,2,3,4,5,6,7,8,9,10]">
              Scrollable content line {{ i }}. DxScrollView provides touch-friendly scrolling.
            </p>
          </div>
        </dx-scroll-view>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
      h1 { margin: 0; color: #1a237e; font-size: 24px; }
      p { margin: 4px 0 0; color: #666; font-size: 14px; }
    }
    .demo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .demo-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      h3 { margin: 0 0 12px; color: #333; }
      h4 { margin: 16px 0 8px; color: #555; font-size: 14px; }
      p { color: #666; font-size: 14px; }
    }
    .button-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 12px;
    }
    .popup-content {
      padding: 16px;
      h3 { color: #1a237e; }
      p { color: #666; line-height: 1.6; }
    }
  `],
})
export class PopupDemoComponent {
  showBasicPopup = false;
  showFullscreenPopup = false;
  showToolbarPopup = false;

  toastVisible = false;
  toastType: any = 'info';
  toastMessage = '';

  showInlineLoader = false;
  loadPanelVisible = false;
  popoverVisible = false;
  progressValue = 0;

  showToast(type: string, message: string) {
    this.toastType = type;
    this.toastMessage = message;
    this.toastVisible = true;
  }

  toolbarPopupButtons: any[] = [
    {
      widget: 'dxButton',
      toolbar: 'bottom',
      location: 'after',
      options: { text: 'Save', type: 'success', onClick: () => { this.showToolbarPopup = false; this.showToast('success', 'Saved!'); } },
    },
    {
      widget: 'dxButton',
      toolbar: 'bottom',
      location: 'after',
      options: { text: 'Cancel', onClick: () => { this.showToolbarPopup = false; } },
    },
  ];

  showLoadPanel() {
    this.loadPanelVisible = true;
    setTimeout(() => this.loadPanelVisible = false, 2000);
  }

  startProgress() {
    this.progressValue = 0;
    const interval = setInterval(() => {
      this.progressValue += 5;
      if (this.progressValue >= 100) {
        clearInterval(interval);
        this.showToast('success', 'Progress complete!');
      }
    }, 200);
  }

  formatProgress = (ratio: number) => {
    return `Loading: ${Math.round(ratio * 100)}%`;
  };
}
