import { Injectable, inject } from '@angular/core';
import { trigger, transition, style, animate, state } from '@angular/animations';
import { AccessibilityService } from './accessibility.service';

@Injectable({
  providedIn: 'root',
})
export class AnimationsService {
  private accessibilityService = inject(AccessibilityService);
  private prefersReducedMotion = false;

  constructor() {
    this.accessibilityService.getPrefersReducedMotion().subscribe((reduced) => {
      this.prefersReducedMotion = reduced;
    });
  }

  // Get duration based on prefers-reduced-motion
  private getDuration(normalDuration: number): number {
    return this.prefersReducedMotion ? 0 : normalDuration;
  }

  // Fade in animation
  fadeIn = trigger('fadeIn', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate(`${this.getDuration(300)}ms ease-in`, style({ opacity: 1 })),
    ]),
    transition(':leave', [
      animate(`${this.getDuration(300)}ms ease-out`, style({ opacity: 0 })),
    ]),
  ]);

  // Fade out animation
  fadeOut = trigger('fadeOut', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate(`${this.getDuration(300)}ms ease-out`, style({ opacity: 1 })),
    ]),
    transition(':leave', [
      animate(`${this.getDuration(300)}ms ease-in`, style({ opacity: 0 })),
    ]),
  ]);

  // Slide in from left
  slideInLeft = trigger('slideInLeft', [
    transition(':enter', [
      style({ transform: 'translateX(-100%)', opacity: 0 }),
      animate(
        `${this.getDuration(400)}ms ease-out`,
        style({ transform: 'translateX(0)', opacity: 1 }),
      ),
    ]),
  ]);

  // Slide in from right
  slideInRight = trigger('slideInRight', [
    transition(':enter', [
      style({ transform: 'translateX(100%)', opacity: 0 }),
      animate(
        `${this.getDuration(400)}ms ease-out`,
        style({ transform: 'translateX(0)', opacity: 1 }),
      ),
    ]),
  ]);

  // Scale in animation
  scaleIn = trigger('scaleIn', [
    transition(':enter', [
      style({ transform: 'scale(0.95)', opacity: 0 }),
      animate(
        `${this.getDuration(300)}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        style({ transform: 'scale(1)', opacity: 1 }),
      ),
    ]),
  ]);

  // Pulse animation for notifications
  pulse = trigger('pulse', [
    state('active', style({ opacity: 1 })),
    transition('* => active', [
      animate(`${this.getDuration(2000)}ms ease-in-out`, style({ opacity: 0.5 })),
    ]),
  ]);

  // Bounce animation
  bounce = trigger('bounce', [
    transition(':enter', [
      style({ transform: 'translateY(100%)', opacity: 0 }),
      animate(
        `${this.getDuration(500)}ms cubic-bezier(0.34, 1.56, 0.64, 1)`,
        style({ transform: 'translateY(0)', opacity: 1 }),
      ),
    ]),
  ]);

  // Rotate animation
  rotate = trigger('rotate', [
    state('normal', style({ transform: 'rotate(0deg)' })),
    state('rotated', style({ transform: 'rotate(180deg)' })),
    transition('normal <=> rotated', animate(`${this.getDuration(300)}ms ease-in-out`)),
  ]);

  // Collapse/Expand animation
  expandCollapse = trigger('expandCollapse', [
    state(
      'collapsed',
      style({
        height: '0',
        overflow: 'hidden',
        opacity: '0',
      }),
    ),
    state(
      'expanded',
      style({
        height: '*',
        overflow: 'visible',
        opacity: '1',
      }),
    ),
    transition('collapsed <=> expanded', [
      animate(`${this.getDuration(300)}ms ease-in-out`),
    ]),
  ]);

  // Form field focus animation
  formFieldFocus = trigger('formFieldFocus', [
    state(
      'focused',
      style({
        borderColor: 'var(--color-primary)',
        boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
      }),
    ),
    transition('* => focused', animate(`${this.getDuration(200)}ms ease-out`)),
  ]);

  // Success/Error feedback animation
  feedback = trigger('feedback', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(-10px)' }),
      animate(
        `${this.getDuration(300)}ms ease-out`,
        style({ opacity: 1, transform: 'translateY(0)' }),
      ),
    ]),
    transition(':leave', [
      animate(
        `${this.getDuration(300)}ms ease-in`,
        style({ opacity: 0, transform: 'translateY(10px)' }),
      ),
    ]),
  ]);

  // Stagger animation for lists
  staggerAnimation(index: number, staggerDelay: number = 50): { [key: string]: any } {
    const delay = this.prefersReducedMotion ? 0 : index * staggerDelay;
    return {
      style: {
        animation: `fadeIn ${this.getDuration(300)}ms ease-out`,
        animationDelay: `${delay}ms`,
        animationFillMode: 'both',
      },
    };
  }

  // Tooltip animation
  tooltipAnimation = trigger('tooltip', [
    transition(':enter', [
      style({ opacity: 0, transform: 'scale(0.95) translateY(-8px)' }),
      animate(
        `${this.getDuration(200)}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        style({ opacity: 1, transform: 'scale(1) translateY(0)' }),
      ),
    ]),
    transition(':leave', [
      animate(
        `${this.getDuration(150)}ms ease-in`,
        style({ opacity: 0, transform: 'scale(0.95) translateY(-8px)' }),
      ),
    ]),
  ]);

  // Page transition animation
  pageTransition = trigger('pageTransition', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate(`${this.getDuration(300)}ms ease-out`, style({ opacity: 1 })),
    ]),
    transition(':leave', [
      animate(`${this.getDuration(300)}ms ease-in`, style({ opacity: 0 })),
    ]),
  ]);

  // Get animation configuration for custom use
  getAnimationConfig(type: 'fast' | 'normal' | 'slow'): { duration: number; easing: string } {
    const durations = {
      fast: this.getDuration(150),
      normal: this.getDuration(300),
      slow: this.getDuration(600),
    };

    return {
      duration: durations[type],
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    };
  }

  // CSS animation helpers
  getCSSTransition(property: string = 'all', speed: 'fast' | 'normal' | 'slow' = 'normal'): string {
    const config = this.getAnimationConfig(speed);
    return `${property} ${config.duration}ms ${config.easing}`;
  }

  // Get animation class names for external CSS
  getAnimationClass(type: string): string {
    if (this.prefersReducedMotion) {
      return 'no-animation';
    }
    return `animate-${type}`;
  }
}
