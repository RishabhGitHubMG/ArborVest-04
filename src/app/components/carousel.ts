import { Component, Input, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationsService } from '../services/animations.service';
import { Subject, interval } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export interface CarouselItem {
  id: string;
  title: string;
  description?: string;
  content: any;
  imageUrl?: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="carousel-container" role="region" aria-label="Carousel">
      <!-- Main Carousel -->
      <div class="carousel-main">
        <div class="carousel-track" [style.transform]="'translateX(-' + (currentIndex * 100) + '%)'">
          <div *ngFor="let item of items; let i = index" 
            class="carousel-slide"
            [attr.role]="'tabpanel'"
            [attr.aria-hidden]="i !== currentIndex"
            [attr.aria-labelledby]="'carousel-indicator-' + i">
            <div class="carousel-content">
              <ng-container *ngTemplateOutlet="itemTemplate; context: { item: item }"></ng-container>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <div class="carousel-controls">
        <button
          (click)="previousSlide()"
          class="carousel-button carousel-button-prev"
          [disabled]="items.length <= 1"
          aria-label="Previous slide"
        >
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clip-rule="evenodd"></path>
          </svg>
        </button>
        <button
          (click)="nextSlide()"
          class="carousel-button carousel-button-next"
          [disabled]="items.length <= 1"
          aria-label="Next slide"
        >
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clip-rule="evenodd"></path>
          </svg>
        </button>
      </div>

      <!-- Indicators -->
      <div class="carousel-indicators" role="tablist" aria-label="Slide indicators">
        <button
          *ngFor="let item of items; let i = index"
          [id]="'carousel-indicator-' + i"
          (click)="goToSlide(i)"
          [class.active]="i === currentIndex"
          class="carousel-indicator"
          [attr.role]="'tab'"
          [attr.aria-selected]="i === currentIndex"
          [attr.aria-label]="'Go to slide ' + (i + 1)"
        ></button>
      </div>

      <!-- Auto-play Controls -->
      <div class="carousel-autoplay-controls" *ngIf="allowAutoplay">
        <button
          (click)="toggleAutoplay()"
          [attr.aria-pressed]="isAutoplayActive"
          class="autoplay-button"
          [attr.aria-label]="isAutoplayActive ? 'Pause carousel' : 'Play carousel'"
        >
          {{ isAutoplayActive ? 'Pause' : 'Play' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .carousel-container {
      position: relative;
      width: 100%;
      overflow: hidden;
      border-radius: 8px;
      background: #f3f4f6;
    }

    .carousel-main {
      position: relative;
      width: 100%;
      overflow: hidden;
      background: white;
    }

    .carousel-track {
      display: flex;
      transition: transform 0.5s ease-in-out;
      width: 100%;
    }

    .carousel-slide {
      min-width: 100%;
      width: 100%;
      padding: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .carousel-content {
      width: 100%;
      text-align: center;
    }

    .carousel-controls {
      position: absolute;
      top: 50%;
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 0 1rem;
      transform: translateY(-50%);
      pointer-events: none;
      z-index: 10;
    }

    .carousel-button {
      pointer-events: auto;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #1f2937;
      transition: all 0.3s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .carousel-button:hover:not(:disabled) {
      background: white;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      transform: scale(1.05);
    }

    .carousel-button:focus {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }

    .carousel-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .carousel-indicators {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      padding: 1rem 1rem 1.5rem 1rem;
    }

    .carousel-indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #d1d5db;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .carousel-indicator:hover {
      background: #9ca3af;
    }

    .carousel-indicator.active {
      background: #3b82f6;
      width: 32px;
      border-radius: 6px;
    }

    .carousel-indicator:focus {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }

    .carousel-autoplay-controls {
      display: flex;
      justify-content: center;
      padding-bottom: 1rem;
    }

    .autoplay-button {
      padding: 0.5rem 1.5rem;
      border: 1px solid #d1d5db;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: #1f2937;
      transition: all 0.3s ease;
    }

    .autoplay-button:hover {
      background: #f3f4f6;
      border-color: #9ca3af;
    }

    .autoplay-button:focus {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }

    @media (max-width: 640px) {
      .carousel-slide {
        padding: 1.5rem 1rem;
      }

      .carousel-button {
        width: 36px;
        height: 36px;
      }

      .carousel-controls {
        padding: 0 0.5rem;
      }
    }
  `],
})
export class CarouselComponent implements OnInit, OnDestroy {
  @Input() items: CarouselItem[] = [];
  @Input() itemTemplate: any;
  @Input() autoplayInterval: number = 5000;
  @Input() allowAutoplay: boolean = true;

  currentIndex = 0;
  isAutoplayActive = false;

  private destroy$ = new Subject<void>();
  private animationsService = inject(AnimationsService);

  ngOnInit(): void {
    if (this.allowAutoplay && this.items.length > 1) {
      this.startAutoplay();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
  }

  previousSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
  }

  toggleAutoplay(): void {
    if (this.isAutoplayActive) {
      this.stopAutoplay();
    } else {
      this.startAutoplay();
    }
  }

  private startAutoplay(): void {
    this.isAutoplayActive = true;
    interval(this.autoplayInterval)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (this.isAutoplayActive) {
          this.nextSlide();
        }
      });
  }

  private stopAutoplay(): void {
    this.isAutoplayActive = false;
  }
}
