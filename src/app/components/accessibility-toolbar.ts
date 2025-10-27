import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessibilityService } from '../services/accessibility.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-accessibility-toolbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="accessibility-toolbar" role="toolbar" aria-label="Accessibility options">
      <!-- Toolbar Button -->
      <button
        (click)="toggleToolbar()"
        class="accessibility-button"
        aria-label="Toggle accessibility toolbar"
        aria-expanded="isOpen"
        aria-controls="a11y-panel"
        title="Accessibility (Alt + A)"
      >
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
          <path fill-rule="evenodd"
            d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
            clip-rule="evenodd"></path>
        </svg>
      </button>

      <!-- Toolbar Panel -->
      <div *ngIf="isOpen" id="a11y-panel" class="accessibility-panel" role="region" aria-label="Accessibility settings">
        <div class="accessibility-panel-header">
          <h3>Accessibility</h3>
          <button (click)="toggleToolbar()" aria-label="Close accessibility panel">
            ✕
          </button>
        </div>

        <div class="accessibility-panel-content">
          <!-- Font Size Control -->
          <div class="setting-group">
            <label for="font-size" class="setting-label">Text Size</label>
            <div class="font-size-controls">
              <button
                (click)="decreaseFont()"
                aria-label="Decrease text size"
                title="Smaller text (Ctrl + -)"
                class="size-control"
              >
                A−
              </button>
              <span class="font-size-display">{{ fontSize }}px</span>
              <button
                (click)="increaseFont()"
                aria-label="Increase text size"
                title="Larger text (Ctrl + +)"
                class="size-control"
              >
                A+
              </button>
              <button
                (click)="resetFont()"
                aria-label="Reset text size to default"
                class="reset-button"
              >
                Reset
              </button>
            </div>
          </div>

          <!-- Reduced Motion Info -->
          <div class="setting-group" *ngIf="prefersReducedMotion">
            <div class="info-box">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0z"
                  clip-rule="evenodd"></path>
              </svg>
              <span>Motion animations are reduced per your system preferences</span>
            </div>
          </div>

          <!-- High Contrast Info -->
          <div class="setting-group" *ngIf="highContrast">
            <div class="info-box">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0z"
                  clip-rule="evenodd"></path>
              </svg>
              <span>High contrast mode is enabled</span>
            </div>
          </div>

          <!-- Keyboard Navigation Info -->
          <div class="setting-group">
            <div class="info-box">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0z"
                  clip-rule="evenodd"></path>
              </svg>
              <span>Use Tab key to navigate, Enter to select</span>
            </div>
          </div>

          <!-- Skip to Main Content -->
          <div class="setting-group">
            <button
              (click)="skipToMainContent()"
              class="skip-link"
              aria-label="Skip to main content"
            >
              Skip to Main Content
            </button>
          </div>

          <!-- Help Information -->
          <div class="setting-group help-box">
            <h4>Keyboard Shortcuts</h4>
            <ul>
              <li><kbd>Tab</kbd> - Navigate forward</li>
              <li><kbd>Shift + Tab</kbd> - Navigate backward</li>
              <li><kbd>Enter</kbd> - Activate button</li>
              <li><kbd>Space</kbd> - Toggle checkbox</li>
              <li><kbd>Escape</kbd> - Close dialog</li>
              <li><kbd>Alt + A</kbd> - Toggle this panel</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --a11y-primary: #3b82f6;
      --a11y-muted: #6b7280;
      --a11y-surface: #ffffff;
      --a11y-surface-secondary: #f9fafb;
      --a11y-border: #e5e7eb;
    }

    .accessibility-toolbar {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 40;
    }

    .accessibility-button {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--a11y-primary);
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      font-size: 16px;
    }

    .accessibility-button:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    }

    .accessibility-button:focus {
      outline: 3px solid var(--a11y-primary);
      outline-offset: 2px;
    }

    .accessibility-panel {
      position: absolute;
      bottom: 4.5rem;
      right: 0;
      width: 320px;
      background: var(--a11y-surface);
      border: 1px solid var(--a11y-border);
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      animation: slideUp 0.3s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .accessibility-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid var(--a11y-border);
    }

    .accessibility-panel-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: #111827;
    }

    .accessibility-panel-header button {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 20px;
      color: var(--a11y-muted);
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .accessibility-panel-header button:focus {
      outline: 2px solid var(--a11y-primary);
      outline-offset: 2px;
      border-radius: 4px;
    }

    .accessibility-panel-content {
      padding: 1rem;
      max-height: 500px;
      overflow-y: auto;
    }

    .setting-group {
      margin-bottom: 1.5rem;
    }

    .setting-label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #111827;
    }

    .font-size-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .size-control {
      width: 36px;
      height: 36px;
      border: 1px solid var(--a11y-border);
      border-radius: 4px;
      background: var(--a11y-surface-secondary);
      cursor: pointer;
      font-weight: 600;
      color: #111827;
      transition: all 0.2s;
    }

    .size-control:hover {
      background: var(--a11y-border);
    }

    .size-control:focus {
      outline: 2px solid var(--a11y-primary);
      outline-offset: 2px;
    }

    .font-size-display {
      flex: 1;
      text-align: center;
      font-size: 14px;
      color: var(--a11y-muted);
    }

    .reset-button {
      padding: 0.5rem 1rem;
      border: 1px solid var(--a11y-border);
      background: var(--a11y-surface-secondary);
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      color: var(--a11y-primary);
      transition: all 0.2s;
    }

    .reset-button:hover {
      background: var(--a11y-primary);
      color: white;
      border-color: var(--a11y-primary);
    }

    .reset-button:focus {
      outline: 2px solid var(--a11y-primary);
      outline-offset: 2px;
    }

    .info-box {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      background: #f0f9ff;
      border: 1px solid #bfdbfe;
      border-radius: 4px;
      font-size: 13px;
      color: #1e40af;
    }

    .skip-link {
      width: 100%;
      padding: 0.75rem;
      background: var(--a11y-primary);
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s;
    }

    .skip-link:hover {
      background: #2563eb;
    }

    .skip-link:focus {
      outline: 2px solid white;
      outline-offset: 2px;
    }

    .help-box {
      margin-top: 1rem;
      padding: 0.75rem;
      background: var(--a11y-surface-secondary);
      border-radius: 4px;
      border: 1px solid var(--a11y-border);
    }

    .help-box h4 {
      margin: 0 0 0.5rem 0;
      font-size: 13px;
      font-weight: 600;
      color: #111827;
    }

    .help-box ul {
      margin: 0;
      padding-left: 1rem;
      list-style: none;
    }

    .help-box li {
      font-size: 12px;
      color: var(--a11y-muted);
      margin-bottom: 0.25rem;
      line-height: 1.4;
    }

    kbd {
      background: #e5e7eb;
      padding: 0.125rem 0.25rem;
      border-radius: 2px;
      font-family: monospace;
      font-size: 11px;
      font-weight: 600;
      color: #111827;
    }

    @media (max-width: 640px) {
      .accessibility-toolbar {
        bottom: 1rem;
        right: 1rem;
      }

      .accessibility-panel {
        width: 280px;
        max-height: 70vh;
      }
    }
  `],
})
export class AccessibilityToolbarComponent implements OnInit, OnDestroy {
  isOpen = false;
  fontSize = 16;
  prefersReducedMotion = false;
  highContrast = false;

  private destroy$ = new Subject<void>();
  private accessibilityService = inject(AccessibilityService);

  ngOnInit(): void {
    this.accessibilityService.getFontSize()
      .pipe(takeUntil(this.destroy$))
      .subscribe(size => {
        this.fontSize = size;
      });

    this.accessibilityService.getPrefersReducedMotion()
      .pipe(takeUntil(this.destroy$))
      .subscribe(reduced => {
        this.prefersReducedMotion = reduced;
      });

    this.accessibilityService.getHighContrast()
      .pipe(takeUntil(this.destroy$))
      .subscribe(high => {
        this.highContrast = high;
      });

    // Alt + A to toggle toolbar
    document.addEventListener('keydown', (e) => {
      if (e.altKey && e.key === 'a') {
        e.preventDefault();
        this.toggleToolbar();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleToolbar(): void {
    this.isOpen = !this.isOpen;
  }

  increaseFont(): void {
    this.accessibilityService.increaseFontSize();
  }

  decreaseFont(): void {
    this.accessibilityService.decreaseFontSize();
  }

  resetFont(): void {
    this.accessibilityService.resetFontSize();
  }

  skipToMainContent(): void {
    this.accessibilityService.skipToMainContent();
    this.isOpen = false;
  }
}
