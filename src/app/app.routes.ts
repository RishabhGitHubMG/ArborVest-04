import { Routes } from '@angular/router';

import { HomePage } from './pages/home.page';
import { HowItWorksPage } from './pages/how-it-works.page';
import { PortfoliosPage } from './pages/portfolios.page';
import { PortfolioDetailPage } from './pages/portfolio-detail.page';
import { LearnPage } from './pages/learn.page';
import { PricingPage } from './pages/pricing.page';
import { AboutPage } from './pages/about.page';
import { ContactPage } from './pages/contact.page';
import { DashboardPage } from './pages/dashboard.page';
import { AuthPage } from './pages/auth.page';
import { AdminPage } from './pages/admin.page';

// misc pages
import { FaqPage, CareersPage, BlogPage, TermsPage, PrivacyPage } from './pages/misc-pages';

// additional pages
import { FundingPage } from './pages/funding.page';
import { SettingsPage } from './pages/settings.page';
import { OnboardingPage } from './pages/onboarding.page';
import { SupportPage } from './pages/support.page';
import { NotFoundPage } from './pages/not-found.page';
import { ErrorDetailPage } from './pages/error-detail.page';
import { Error500Page } from './pages/error-500.page';

// Guards
import { authGuard, guestGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'how-it-works', component: HowItWorksPage },
  { path: 'portfolios', component: PortfoliosPage },
  { path: 'portfolios/:slug', component: PortfolioDetailPage },
  { path: 'learn', component: LearnPage },
  { path: 'pricing', component: PricingPage },
  { path: 'about', component: AboutPage },
  { path: 'contact', component: ContactPage },
  { path: 'dashboard', component: DashboardPage, canActivate: [authGuard] },
  { path: 'admin', component: AdminPage, canActivate: [authGuard] },
  { path: 'auth', component: AuthPage, canActivate: [guestGuard] },
  { path: 'faq', component: FaqPage },
  { path: 'careers', component: CareersPage },
  { path: 'blog', component: BlogPage },
  { path: 'terms', component: TermsPage },
  { path: 'privacy', component: PrivacyPage },
  { path: 'funding', component: FundingPage, canActivate: [authGuard] },
  { path: 'settings', component: SettingsPage, canActivate: [authGuard] },
  { path: 'onboarding', component: OnboardingPage, canActivate: [guestGuard] },
  { path: 'support', component: SupportPage },
  { path: 'error/:id', component: ErrorDetailPage },
  { path: 'error-500', component: Error500Page },
  { path: '**', component: NotFoundPage }
];
