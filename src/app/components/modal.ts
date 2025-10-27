import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      *ngIf="isOpen"
      (click)="onBackdropClick()"
      role="dialog"
      [attr.aria-modal]="true"
      [attr.aria-labelledby]="titleId"
    >
      <div
        class="bg-surface rounded-[var(--r-lg)] shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <div class="p-6 border-b border-ink/10 flex items-center justify-between">
          <h2 [id]="titleId" class="text-xl font-semibold text-ink">{{ title }}</h2>
          <button
            (click)="close()"
            class="text-muted hover:text-ink transition"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div class="p-6">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class ModalComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() closeable = true;
  @Output() closeEvent = new EventEmitter<void>();

  titleId = 'modal-title-' + Math.random().toString(36).substr(2, 9);

  close() {
    this.closeEvent.emit();
  }

  onBackdropClick() {
    if (this.closeable) {
      this.close();
    }
  }
}
