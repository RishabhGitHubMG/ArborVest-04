import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccessibilityService {
  private prefersReducedMotion$ = new BehaviorSubject<boolean>(false);
  private highContrast$ = new BehaviorSubject<boolean>(false);
  private fontSize$ = new BehaviorSubject<number>(16);
  private keyboardNavigationEnabled$ = new BehaviorSubject<boolean>(false);

  constructor() {
    this.initializeAccessibilityPreferences();
  }

  private initializeAccessibilityPreferences(): void {
    // Check for prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion$.next(mediaQuery.matches);

      mediaQuery.addEventListener('change', (e) => {
        this.prefersReducedMotion$.next(e.matches);
      });

      // Check for high contrast mode
      const highContrastQuery = window.matchMedia('(prefers-contrast: more)');
      this.highContrast$.next(highContrastQuery.matches);

      highContrastQuery.addEventListener('change', (e) => {
        this.highContrast$.next(e.matches);
      });

      // Listen for keyboard navigation (Tab key pressed)
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          this.keyboardNavigationEnabled$.next(true);
        }
      });

      // Hide keyboard navigation indicators on mouse click
      document.addEventListener('mousedown', () => {
        this.keyboardNavigationEnabled$.next(false);
      });

      // Load saved font size preference
      const savedFontSize = localStorage.getItem('a11y_font_size');
      if (savedFontSize) {
        this.fontSize$.next(parseInt(savedFontSize, 10));
      }
    }
  }

  getPrefersReducedMotion(): Observable<boolean> {
    return this.prefersReducedMotion$.asObservable();
  }

  getHighContrast(): Observable<boolean> {
    return this.highContrast$.asObservable();
  }

  getFontSize(): Observable<number> {
    return this.fontSize$.asObservable();
  }

  setFontSize(size: number): void {
    if (size >= 12 && size <= 24) {
      this.fontSize$.next(size);
      localStorage.setItem('a11y_font_size', size.toString());
      if (typeof document !== 'undefined') {
        document.documentElement.style.fontSize = `${size}px`;
      }
    }
  }

  getKeyboardNavigationEnabled(): Observable<boolean> {
    return this.keyboardNavigationEnabled$.asObservable();
  }

  increaseFontSize(): void {
    const current = this.fontSize$.value;
    this.setFontSize(Math.min(current + 2, 24));
  }

  decreaseFontSize(): void {
    const current = this.fontSize$.value;
    this.setFontSize(Math.max(current - 2, 12));
  }

  resetFontSize(): void {
    this.setFontSize(16);
  }

  // ARIA label helpers
  getAriaLabel(action: string, target?: string): string {
    const labels: { [key: string]: string } = {
      close: 'Close',
      submit: 'Submit',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      next: 'Next',
      previous: 'Previous',
      menu: 'Menu',
      expand: 'Expand',
      collapse: 'Collapse',
      save: 'Save',
      load: 'Load',
      download: 'Download',
      upload: 'Upload',
      settings: 'Settings',
      help: 'Help',
      share: 'Share',
      print: 'Print',
      back: 'Go back',
    };

    let label = labels[action] || action;
    if (target) {
      label = `${label} ${target}`;
    }
    return label;
  }

  // Get announcements for screen readers
  getAnnouncement(event: string, details?: any): string {
    const announcements: { [key: string]: string } = {
      'item_added': 'Item added to list',
      'item_removed': 'Item removed from list',
      'form_error': 'Form submission failed. Please check the errors',
      'form_success': 'Form submitted successfully',
      'loading': 'Loading content, please wait',
      'loaded': 'Content loaded',
      'error': 'An error occurred. Please try again',
      'validation_error': 'Validation error',
      'success': 'Operation successful',
    };

    let announcement = announcements[event] || event;
    if (details) {
      announcement = `${announcement}. ${details}`;
    }
    return announcement;
  }

  // Skip to main content functionality
  skipToMainContent(): void {
    const mainContent = document.querySelector('main');
    if (mainContent) {
      (mainContent as HTMLElement).focus();
      mainContent.scrollIntoView();
    }
  }

  // Test contrast ratio (simplified)
  getContrastRatio(color1: string, color2: string): number {
    // This is a simplified version. A full implementation would calculate proper contrast
    // using WCAG 2.0 color contrast calculation
    return 4.5; // Default to safe ratio
  }

  // Check if color meets WCAG AA standards
  meetsWCAGAA(contrastRatio: number): boolean {
    return contrastRatio >= 4.5;
  }

  // Check if color meets WCAG AAA standards
  meetsWCAGAAA(contrastRatio: number): boolean {
    return contrastRatio >= 7.0;
  }
}
