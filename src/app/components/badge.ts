import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'primary' | 'success' | 'danger' | 'warning' | 'muted';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="getBadgeClasses()">
      <ng-content></ng-content>
    </span>
  `,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'primary';

  getBadgeClasses(): string {
    const baseClasses = 'inline-block px-3 py-1 rounded-full text-xs font-semibold';

    const variantClasses = {
      primary: 'bg-primary/20 text-primary',
      success: 'bg-success/20 text-success',
      danger: 'bg-danger/20 text-danger',
      warning: 'bg-yellow-500/20 text-yellow-700',
      muted: 'bg-muted/20 text-muted',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }
}
