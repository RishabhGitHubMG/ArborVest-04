import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

export interface AnalyticsEvent {
  name: string;
  category?: string;
  label?: string;
  value?: number;
  timestamp: Date;
  userId?: string;
  sessionId?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  private sessionId = this.generateSessionId();
  private pageViews: Map<string, number> = new Map();
  private eventLog: AnalyticsEvent[] = [];
  private readonly maxEvents = 1000;

  constructor(private router: Router) {
    this.initializeTracking();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeTracking(): void {
    // Track page views
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.trackPageView(event.urlAfterRedirects);
      });

    // Send analytics periodically (every 30 seconds)
    setInterval(() => {
      this.flushAnalytics();
    }, 30000);

    // Send analytics on page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.flushAnalytics();
      });
    }
  }

  private trackPageView(url: string): void {
    const normalizedUrl = this.normalizeUrl(url);
    const count = this.pageViews.get(normalizedUrl) || 0;
    this.pageViews.set(normalizedUrl, count + 1);

    this.trackEvent({
      name: 'page_view',
      category: 'engagement',
      label: normalizedUrl,
    });
  }

  private normalizeUrl(url: string): string {
    return url.split('?')[0]; // Remove query params
  }

  trackEvent(event: Omit<AnalyticsEvent, 'timestamp' | 'sessionId'>): void {
    const analyticsEvent: AnalyticsEvent = {
      ...event,
      timestamp: new Date(),
      sessionId: this.sessionId,
    };

    this.eventLog.push(analyticsEvent);

    // Keep only the last maxEvents
    if (this.eventLog.length > this.maxEvents) {
      this.eventLog.shift();
    }

    console.debug('Analytics Event:', analyticsEvent);
  }

  trackInvestment(amount: number, portfolioId: string): void {
    this.trackEvent({
      name: 'investment_completed',
      category: 'conversion',
      label: portfolioId,
      value: amount,
    });
  }

  trackSignup(method: 'email' | 'google' | 'apple'): void {
    this.trackEvent({
      name: 'signup',
      category: 'conversion',
      label: method,
    });
  }

  trackLogin(method: 'email' | 'google' | 'apple'): void {
    this.trackEvent({
      name: 'login',
      category: 'conversion',
      label: method,
    });
  }

  trackSearch(query: string): void {
    this.trackEvent({
      name: 'search',
      category: 'engagement',
      label: query,
    });
  }

  trackPortfolioView(portfolioId: string, portfolioName: string): void {
    this.trackEvent({
      name: 'portfolio_viewed',
      category: 'engagement',
      label: portfolioName,
      value: parseFloat(portfolioId),
    });
  }

  trackError(errorId: string, message: string): void {
    this.trackEvent({
      name: 'error',
      category: 'error',
      label: errorId,
      value: 1,
    });
  }

  trackCTAClick(buttonName: string, location: string): void {
    this.trackEvent({
      name: 'cta_click',
      category: 'engagement',
      label: `${buttonName} - ${location}`,
    });
  }

  trackFeatureUsage(featureName: string): void {
    this.trackEvent({
      name: 'feature_used',
      category: 'engagement',
      label: featureName,
    });
  }

  trackUserProperty(property: string, value: any): void {
    this.trackEvent({
      name: 'user_property',
      category: 'user',
      label: property,
      value: typeof value === 'number' ? value : undefined,
    });
  }

  setUserId(userId: string): void {
    const events = this.eventLog.slice(-1);
    events.forEach((e) => {
      e.userId = userId;
    });
  }

  getEventLog(): AnalyticsEvent[] {
    return [...this.eventLog];
  }

  getPageViews(): Record<string, number> {
    return Object.fromEntries(this.pageViews);
  }

  getSessionId(): string {
    return this.sessionId;
  }

  private flushAnalytics(): void {
    if (this.eventLog.length === 0) {
      return;
    }

    // In a real application, this would send to an analytics service
    const analyticsData = {
      sessionId: this.sessionId,
      timestamp: new Date(),
      events: this.eventLog,
      pageViews: this.getPageViews(),
    };

    // Simulate sending to server
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      try {
        navigator.sendBeacon(
          '/api/analytics',
          JSON.stringify(analyticsData),
        );
      } catch (error) {
        console.warn('Failed to send analytics:', error);
      }
    }
  }

  // Privacy-aware tracking: allow users to opt-out
  private isTrackingEnabled = true;

  disableTracking(): void {
    this.isTrackingEnabled = false;
    localStorage.setItem('analytics_disabled', 'true');
  }

  enableTracking(): void {
    this.isTrackingEnabled = true;
    localStorage.removeItem('analytics_disabled');
  }

  isTrackingActive(): boolean {
    return this.isTrackingEnabled && localStorage.getItem('analytics_disabled') !== 'true';
  }

  // GDPR compliance
  deleteAllAnalytics(): void {
    this.eventLog = [];
    this.pageViews.clear();
  }

  exportAnalytics(): string {
    const data = {
      sessionId: this.sessionId,
      startDate: new Date(),
      pageViews: this.getPageViews(),
      events: this.eventLog,
    };
    return JSON.stringify(data, null, 2);
  }
}
