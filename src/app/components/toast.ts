import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isVisible"
      class="fixed top-6 right-6 rounded-[var(--r-md)] shadow-lg p-4 max-w-sm z-50 animate-in fade-in slide-in-from-right-5 duration-300"
      [class]="getToastClasses()"
      role="alert"
      [attr.aria-live]="type === 'error' ? 'assertive' : 'polite'"
    >
      <div class="flex items-start gap-3">
        <span class="text-xl flex-shrink-0">{{ getIcon() }}</span>
        <div class="flex-1">
          <h3 class="font-semibold">{{ title }}</h3>
          <p class="text-sm mt-1">{{ message }}</p>
        </div>
        <button
          (click)="close()"
          class="flex-shrink-0 text-lg hover:opacity-70 transition"
          aria-label="Close notification"
        >
          ✕
        </button>
      </div>
    </div>
  `,
})
export class ToastComponent implements OnInit {
  @Input() type: ToastType = 'info';
  @Input() title = '';
  @Input() message = '';
  @Input() duration = 4000;

  isVisible = false;

  ngOnInit() {
    this.isVisible = true;
    if (this.duration > 0) {
      setTimeout(() => this.close(), this.duration);
    }
  }

  close() {
    this.isVisible = false;
  }

  getToastClasses(): string {
    const typeClasses = {
      success: 'bg-success/90 text-white',
      error: 'bg-danger/90 text-white',
      info: 'bg-primary/90 text-white',
      warning: 'bg-yellow-500/90 text-white',
    };

    return typeClasses[this.type];
  }

  getIcon(): string {
    const icons = {
      success: '✓',
      error: '✕',
      info: 'ℹ',
      warning: '⚠',
    };

    return icons[this.type];
  }
}
