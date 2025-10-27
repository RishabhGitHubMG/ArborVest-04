import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center gap-6">
      <svg
        [attr.viewBox]="'0 0 100 100'"
        class="w-32 h-32"
        role="img"
        [attr.aria-label]="ariaLabel"
      >
        <circle cx="50" cy="50" r="45" fill="none" stroke="#f3f4f6" stroke-width="20" />
        <circle
          *ngFor="let segment of segments; let i = index"
          cx="50"
          cy="50"
          r="45"
          fill="none"
          [attr.stroke]="segment.color"
          stroke-width="20"
          [attr.stroke-dasharray]="getSegmentDasharray(i)"
          [attr.stroke-dashoffset]="getSegmentOffset(i)"
          [style.transform]="'rotate(' + getRotation(i) + 'deg)'"
          style="transform-origin: 50% 50%"
        />
      </svg>

      <div class="w-full">
        <div *ngFor="let segment of segments" class="flex items-center justify-between text-sm mb-2">
          <div class="flex items-center gap-2">
            <div
              class="w-4 h-4 rounded-full"
              [style.backgroundColor]="segment.color"
            ></div>
            <span class="text-ink">{{ segment.label }}</span>
          </div>
          <span class="font-semibold text-ink">{{ segment.value }}%</span>
        </div>
      </div>

      <table class="text-xs mt-4 w-full hidden" role="presentation">
        <tbody>
          <tr *ngFor="let segment of segments">
            <td class="text-ink font-semibold">{{ segment.label }}</td>
            <td class="text-right text-muted">{{ segment.value }}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class DonutChartComponent implements OnInit {
  @Input() segments: DonutSegment[] = [];
  @Input() ariaLabel = 'Donut chart showing portfolio allocation';

  chartSegments: DonutSegment[] = [];
  totalValue = 0;

  ngOnInit() {
    this.chartSegments = this.segments;
    this.totalValue = this.segments.reduce((sum, s) => sum + s.value, 0);
  }

  getSegmentDasharray(index: number): number {
    const segment = this.segments[index];
    const circumference = 283; // 2 * π * 45
    return (segment.value / 100) * circumference;
  }

  getSegmentOffset(index: number): number {
    let offset = 0;
    for (let i = 0; i < index; i++) {
      const circumference = 283;
      offset += (this.segments[i].value / 100) * circumference;
    }
    return offset;
  }

  getRotation(index: number): number {
    let rotation = -90;
    for (let i = 0; i < index; i++) {
      rotation += (this.segments[i].value / 100) * 360;
    }
    return rotation;
  }
}
