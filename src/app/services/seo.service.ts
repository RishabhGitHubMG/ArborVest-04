import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private meta = inject(Meta);
  private title = inject(Title);
  private router = inject(Router);

  private readonly defaultTitle = 'ArborVest - Invest Small. Grow Steady.';
  private readonly defaultDescription =
    'Invest in professionally managed portfolios starting with just $1. Automatic investing, themed portfolios, and fractional shares.';
  private readonly defaultUrl = 'https://arbor-vest.com';
  private readonly defaultImage = 'https://arbor-vest.com/og-image.png';

  constructor() {
    this.initializeSEO();
  }

  private initializeSEO(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        // Update meta tags on navigation
        window.scrollTo(0, 0);
      });
  }

  setPageTitle(title: string): void {
    this.title.setTitle(title);
    this.updateMetaTag('og:title', title);
    this.updateMetaTag('twitter:title', title);
  }

  setPageDescription(description: string): void {
    this.updateMetaTag('description', description);
    this.updateMetaTag('og:description', description);
    this.updateMetaTag('twitter:description', description);
  }

  setPageKeywords(keywords: string): void {
    this.updateMetaTag('keywords', keywords);
  }

  setCanonicalUrl(url: string): void {
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
    this.updateMetaTag('og:url', url);
  }

  setPageImage(imageUrl: string): void {
    this.updateMetaTag('og:image', imageUrl);
    this.updateMetaTag('twitter:image', imageUrl);
  }

  setPageType(type: string): void {
    this.updateMetaTag('og:type', type);
  }

  setTwitterCard(cardType: string = 'summary_large_image'): void {
    this.updateMetaTag('twitter:card', cardType);
  }

  setSocialMeta(options: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: string;
  }): void {
    const {
      title = this.defaultTitle,
      description = this.defaultDescription,
      image = this.defaultImage,
      url = this.defaultUrl,
      type = 'website',
    } = options;

    this.setPageTitle(title);
    this.setPageDescription(description);
    this.setPageImage(image);
    this.setCanonicalUrl(url);
    this.setPageType(type);
  }

  setStructuredData(data: any): void {
    let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  setOrganizationSchema(): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ArborVest',
      url: this.defaultUrl,
      logo: 'https://arbor-vest.com/logo.png',
      description: this.defaultDescription,
      sameAs: [
        'https://www.twitter.com/arbor-vest',
        'https://www.linkedin.com/company/arbor-vest',
        'https://www.instagram.com/arbor-vest',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        telephone: '+1-800-INVEST-1',
        email: 'support@arbor-vest.com',
      },
    };
    this.setStructuredData(schema);
  }

  setProductSchema(product: any): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.imageUrl,
      offers: {
        '@type': 'Offer',
        price: product.minInvestment,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating || 4.5,
        ratingCount: product.ratingCount || 100,
      },
    };
    this.setStructuredData(schema);
  }

  setArticleSchema(article: any): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      image: article.imageUrl,
      datePublished: article.publishedDate,
      dateModified: article.modifiedDate,
      author: {
        '@type': 'Person',
        name: article.authorName,
      },
      publisher: {
        '@type': 'Organization',
        name: 'ArborVest',
        logo: {
          '@type': 'ImageObject',
          url: 'https://arbor-vest.com/logo.png',
        },
      },
    };
    this.setStructuredData(schema);
  }

  private updateMetaTag(name: string, content: string): void {
    const tag = this.meta.getTag(`name="${name}"`) || this.meta.getTag(`property="${name}"`);

    if (tag) {
      this.meta.updateTag({ name, content });
    } else {
      if (name.startsWith('og:') || name.startsWith('twitter:')) {
        this.meta.addTag({ property: name, content });
      } else {
        this.meta.addTag({ name, content });
      }
    }
  }

  setHomepageMeta(): void {
    this.setSocialMeta({
      title: this.defaultTitle,
      description: this.defaultDescription,
      type: 'website',
    });
    this.setOrganizationSchema();
  }

  setPortfolioPageMeta(portfolio: any): void {
    this.setSocialMeta({
      title: `${portfolio.name} - Investment Portfolio | ArborVest`,
      description: portfolio.description,
      image: portfolio.imageUrl || this.defaultImage,
      type: 'product',
    });
    this.setProductSchema(portfolio);
  }

  setArticlePageMeta(article: any): void {
    this.setSocialMeta({
      title: article.title,
      description: article.description,
      image: article.imageUrl,
      type: 'article',
    });
    this.setArticleSchema(article);
  }

  resetToDefaults(): void {
    this.setSocialMeta({
      title: this.defaultTitle,
      description: this.defaultDescription,
    });
  }
}
