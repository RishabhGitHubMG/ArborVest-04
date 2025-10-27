import { Component, Input, ContentChildren, QueryList, AfterContentInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [hidden]="!isActive" role="tabpanel" [attr.aria-labelledby]="tabId">
      <ng-content></ng-content>
    </div>
  `,
})
export class TabComponent {
  @Input() label = '';
  @Input() isActive = false;

  tabId = 'tab-' + Math.random().toString(36).substr(2, 9);
}

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule, TabComponent],
  template: `
    <div>
      <div class="flex border-b border-ink/10" role="tablist">
        <button
          *ngFor="let tab of tabs; let i = index"
          (click)="selectTab(i)"
          [attr.role]="'tab'"
          [attr.aria-selected]="selectedIndex === i"
          [attr.aria-controls]="tab.tabId"
          [class]="getTabClasses(i)"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="mt-4">
        <ng-content></ng-content>
      </div>
    </div>
  `,
})
export class TabsComponent implements AfterContentInit {
  @ContentChildren(TabComponent) tabs!: QueryList<TabComponent>;

  selectedIndex = 0;

  ngAfterContentInit() {
    if (this.tabs.length > 0) {
      this.selectTab(0);
    }
  }

  selectTab(index: number) {
    this.selectedIndex = index;
    this.tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });
  }

  getTabClasses(index: number): string {
    const baseClasses = 'px-4 py-3 font-semibold text-sm transition border-b-2 border-transparent';
    const activeClasses = index === this.selectedIndex ? 'text-primary border-primary' : 'text-muted hover:text-ink';

    return `${baseClasses} ${activeClasses}`.trim();
  }
}
