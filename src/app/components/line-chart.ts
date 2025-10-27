import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartDataPoint {
  label: string;
  value: number;
}

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <svg
        [attr.viewBox]="'0 0 ' + width + ' ' + height"
        class="w-full h-auto mb-4"
        role="img"
        [attr.aria-label]="ariaLabel"
        [attr.aria-describedby]="dataTableId"
      >
        <!-- Grid lines -->
        <line
          *ngFor="let i of gridLines"
          [attr.x1]="padding"
          [attr.y1]="padding + (i * (height - 2 * padding) / gridLines.length)"
          [attr.x2]="width - padding"
          [attr.y2]="padding + (i * (height - 2 * padding) / gridLines.length)"
          stroke="#e5e7eb"
          stroke-width="1"
        />

        <!-- Axes -->
        <line
          [attr.x1]="padding"
          [attr.y1]="padding"
          [attr.x2]="padding"
          [attr.y2]="height - padding"
          stroke="#d1d5db"
          stroke-width="2"
        />
        <line
          [attr.x1]="padding"
          [attr.y1]="height - padding"
          [attr.x2]="width - padding"
          [attr.y2]="height - padding"
          stroke="#d1d5db"
          stroke-width="2"
        />

        <!-- Line path -->
        <polyline
          [attr.points]="getPoints()"
          fill="none"
          stroke="hsl(var(--primary))"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />

        <!-- Data points -->
        <circle
          *ngFor="let point of data; let i = index"
          [attr.cx]="getPointX(i)"
          [attr.cy]="getPointY(point.value)"
          r="4"
          fill="hsl(var(--primary))"
          class="cursor-pointer hover:r-6 transition"
        />
      </svg>

      <!-- Data table for accessibility -->
      <table [id]="dataTableId" class="text-sm w-full mt-6 hidden">
        <caption class="sr-only">{{ ariaLabel }}</caption>
        <thead>
          <tr class="border-b border-ink/10">
            <th class="text-left font-semibold text-ink py-2">Label</th>
            <th class="text-right font-semibold text-ink py-2">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let point of data" class="border-b border-ink/5 hover:bg-surface">
            <td class="py-2 text-ink">{{ point.label }}</td>
            <td class="text-right py-2 text-muted">{{ point.value }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class LineChartComponent implements OnInit {
  @Input() data: ChartDataPoint[] = [];
  @Input() height = 300;
  @Input() width = 500;
  @Input() ariaLabel = 'Line chart';
  @Input() padding = 40;

  dataTableId = 'chart-table-' + Math.random().toString(36).substr(2, 9);
  gridLines: number[] = [];

  ngOnInit() {
    this.gridLines = Array.from({ length: 5 }, (_, i) => i);
  }

  getPoints(): string {
    if (this.data.length === 0) return '';

    const min = Math.min(...this.data.map(d => d.value));
    const max = Math.max(...this.data.map(d => d.value));
    const range = max - min || 1;

    return this.data
      .map((point, index) => {
        const x = this.getPointX(index);
        const y = this.getPointY(point.value);
        return `${x},${y}`;
      })
      .join(' ');
  }

  getPointX(index: number): number {
    const chartWidth = this.width - 2 * this.padding;
    return this.padding + (index / (this.data.length - 1)) * chartWidth;
  }

  getPointY(value: number): number {
    const min = Math.min(...this.data.map(d => d.value));
    const max = Math.max(...this.data.map(d => d.value));
    const range = max - min || 1;
    const chartHeight = this.height - 2 * this.padding;
    return this.height - this.padding - ((value - min) / range) * chartHeight;
  }
}
