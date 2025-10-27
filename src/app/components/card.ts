import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type CardSize = 'default' | 'large';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getCardClasses()">
      <div *ngIf="header" class="border-b border-ink/10 pb-4 mb-4">
        <h3 class="text-lg font-semibold text-ink">{{ header }}</h3>
      </div>
      <ng-content></ng-content>
    </div>
  `,
})
export class CardComponent {
  @Input() size: CardSize = 'default';
  @Input() header: string = '';

  getCardClasses(): string {
    const baseClasses = 'bg-surface rounded-[var(--r-md)] shadow-card';
    const sizeClasses = {
      default: 'p-4',
      large: 'p-6',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }
}
