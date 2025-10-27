import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="mb-4">
      <label
        [for]="fieldId"
        class="block text-sm font-semibold text-ink mb-2"
      >
        {{ label }}
        <span *ngIf="required" class="text-danger">*</span>
      </label>
      <input
        [id]="fieldId"
        [type]="type"
        [placeholder]="placeholder"
        [required]="required"
        [disabled]="disabled"
        [(ngModel)]="value"
        (blur)="onBlur()"
        (change)="onChange()"
        class="input-field"
        [attr.aria-label]="label"
        [attr.aria-describedby]="error ? errorId : null"
      />
      <p
        *ngIf="error"
        [id]="errorId"
        class="text-sm text-danger mt-2"
        role="alert"
      >
        {{ error }}
      </p>
      <p *ngIf="helper && !error" class="text-sm text-muted mt-2">
        {{ helper }}
      </p>
    </div>
  `,
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() error = '';
  @Input() helper = '';
  @Input() value = '';

  fieldId = 'field-' + Math.random().toString(36).substr(2, 9);
  errorId = 'error-' + Math.random().toString(36).substr(2, 9);

  onBlur() {
    // Validation logic can be extended here
  }

  onChange() {
    // Change handling can be extended here
  }
}
