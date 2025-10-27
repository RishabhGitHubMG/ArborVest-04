import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sparkline-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + width + ' ' + height"
      [class]="cssClass"
      role="img"
      [attr.aria-label]="ariaLabel"
    >
      <polyline
        [attr.points]="getPoints()"
        fill="none"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  `,
})
export class SparklineChartComponent implements OnInit {
  @Input() data: number[] = [];
  @Input() width = 100;
  @Input() height = 40;
  @Input() color = 'currentColor';
  @Input() cssClass = 'w-full h-auto';
  @Input() ariaLabel = 'Sparkline chart';

  points = '';

  ngOnInit() {
    this.points = this.getPoints();
  }

  getPoints(): string {
    if (this.data.length === 0) return '';

    const min = Math.min(...this.data);
    const max = Math.max(...this.data);
    const range = max - min || 1;

    const pointsArray = this.data.map((value, index) => {
      const x = (index / (this.data.length - 1)) * this.width;
      const y = this.height - ((value - min) / range) * this.height;
      return `${x},${y}`;
    });

    return pointsArray.join(' ');
  }
}
