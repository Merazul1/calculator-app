import React, { useEffect } from 'react';
import { Language, PageId, ToolId } from '../types';
import { TRANSLATIONS } from '../translations';
import { SITE, absUrl, buildPath, isLocalizedPage, isIndexable, indexableLangs } from '../lib/routes';
import { GUIDES } from '../data/guides';

interface SEOHeadProps {
  currentLang: Language;
  currentPage: PageId;
  guideSlug?: string | null;
}

const OG_LOCALE: Record<string, string> = {
  en: 'en_US', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE', ar: 'ar_AR', hi: 'hi_IN',
};

export const SEOHead: React.FC<SEOHeadProps> = ({ currentLang, currentPage, guideSlug = null }) => {
  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    const canonicalUrl = absUrl(currentLang, currentPage, guideSlug);

    // Guides: English-only URL; update title/desc dynamically on SPA navigation
    if (currentPage === 'guides') {
      const guide = guideSlug ? GUIDES.find((g) => g.slug === guideSlug) : null;
      const gTitle = guide
        ? `${guide.title} | ${t.siteName}`
        : 'Financial, Mortgage & Health Educational Guides | SmartCalcLab';
      const gDesc = guide
        ? guide.summary
        : 'In-depth financial calculation guides, mortgage amortization schedules, take-home pay tax withholdings, and health metrics published by SmartCalcLab.';
      document.title = gTitle;
      const setGuideMeta = (attr: string, key: string, val: string) => {
        let el = document.querySelector(`meta[${attr}="${key}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, key);
          document.head.appendChild(el);
        }
        el.setAttribute('content', val);
      };
      setGuideMeta('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
      setGuideMeta('name', 'description', gDesc);
      setGuideMeta('name', 'title', gTitle);
      setGuideMeta('property', 'og:title', gTitle);
      setGuideMeta('property', 'og:description', gDesc);
      setGuideMeta('property', 'og:url', canonicalUrl);
      let c = document.querySelector('link[rel="canonical"]');
      if (!c) {
        c = document.createElement('link');
        c.setAttribute('rel', 'canonical');
        document.head.appendChild(c);
      }
      c.setAttribute('href', canonicalUrl);
      document.querySelectorAll('link[data-dynamic-hreflang="true"]').forEach((el) => el.remove());
      const sch = document.getElementById('dynamic-page-schema');
      if (sch) sch.remove();
      return;
    }

    const isTool = ['loan', 'autoloan', 'currency', 'bmi', 'percentage', 'compound', 'salary'].includes(currentPage);
    
    let title = currentLang === 'en'
      ? 'SmartCalcLab - Free Finance, Health & Math Calculators'
      : `${t.siteName} - ${t.tagline}`;
    let desc = 'Free online calculators for mortgage loans, car payments, live currency exchange, BMI (kg & cm), and annual to gross salary in 7 global languages.';

    if (currentPage === 'indexfunds') {
      title = 'Calculadora de Fondos Indexados | SmartCalcLab Español';
      desc = 'Simula tus inversiones en fondos indexados (MSCI World, S&P 500) con interés compuesto, impacto real de comisiones TER e inflación año a año.';
    } else if (isTool) {
      const tool = t.tools[currentPage as ToolId];
      title = `${tool.seo.title} | ${t.siteName}`;
      desc = tool.seo.metaDesc;
    } else if (currentPage === 'privacy') {
      title = `${t.legal.privacyTitle} | ${t.siteName}`;
      desc = 'Official Privacy Policy and Cookie Disclosures for SmartCalcLab.com.';
    } else if (currentPage === 'terms') {
      title = `${t.legal.termsTitle} | ${t.siteName}`;
      desc = 'Terms of Service and legal agreement for using SmartCalcLab tools.';
    } else if (currentPage === 'about') {
      title = `${t.legal.aboutTitle} | ${t.siteName}`;
      desc = 'Learn more about the mission, precision, and technology behind SmartCalcLab.';
    } else if (currentPage === 'contact') {
      title = `${t.legal.contactTitle} | ${t.siteName}`;
      desc = 'Contact the engineering and support team at SmartCalcLab for feedback or tool suggestions.';
    } else if (currentPage === 'disclaimer') {
      title = `${t.legal.disclaimerTitle} | ${t.siteName}`;
      desc = 'Financial and health calculation disclaimers for SmartCalcLab users.';
    } else if (currentPage === 'methodology') {
      title = `How the calculators work | ${t.siteName}`;
      desc = 'The formula each SmartCalcLab calculator runs, a worked example you can check by hand, and what the tool leaves out.';
    }

    // 1. Update Title
    document.title = title;

    // 2. Helper to set or create meta tag
    const setMetaTag = (attribute: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const isLegalNoindex = ['privacy', 'terms', 'disclaimer', 'contact'].includes(currentPage);
    setMetaTag('name', 'robots', isIndexable(currentLang, currentPage) && !isLegalNoindex
      ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
      : 'noindex, follow');
    setMetaTag('name', 'description', desc);
    setMetaTag('name', 'title', title);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:locale', OG_LOCALE[currentLang] || 'en_US');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', desc);

    // 3. Update Self-Referencing Canonical Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. hreflang: only for pages that exist in every language (path-based URLs)
    document.querySelectorAll('link[data-dynamic-hreflang="true"]').forEach((el) => el.remove());
    if (isLocalizedPage(currentPage) && isIndexable(currentLang, currentPage)) {
      const addAlt = (hreflang: string, href: string) => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'alternate');
        l.setAttribute('hreflang', hreflang);
        l.setAttribute('data-dynamic-hreflang', 'true');
        l.setAttribute('href', href);
        document.head.appendChild(l);
      };
      indexableLangs(currentPage).forEach((code) => addAlt(code, SITE + buildPath(code, currentPage)));
      addAlt('x-default', SITE + buildPath('en', currentPage));
    }

    // 4. Inject Dynamic Schema.org JSON-LD (FAQPage + SoftwareApplication) only on pages that need it
    const existingSchemaScript = document.getElementById('dynamic-page-schema') as HTMLScriptElement | null;
    if (currentPage !== 'indexfunds' && !isTool) {
      if (existingSchemaScript) existingSchemaScript.remove();
      return;
    }

    let schemaScript = existingSchemaScript;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'dynamic-page-schema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    if (currentPage === 'indexfunds') {
      const indexSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            'name': 'Calculadora de Fondos Indexados e Interés Compuesto',
            'operatingSystem': 'All',
            'applicationCategory': 'FinanceApplication',
            'description': desc,
            'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR' },
          },
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': absUrl('es', 'home') },
              { '@type': 'ListItem', 'position': 2, 'name': 'Calculadora de Fondos Indexados', 'item': canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': '¿Qué rentabilidad anual realista puedo usar para simular un fondo indexado?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Históricamente, índices globales como el MSCI World o el S&P 500 han promediado alrededor de un 7 % a 9 % anual nominal en periodos de 20 a 30 años, aunque con caídas temporales. Para planificar con margen de seguridad, prueba escenarios del 5 % al 7 % neto o descuenta un 2,5 % de inflación.',
                },
              },
              {
                '@type': 'Question',
                'name': '¿Cuánto dinero me quita una comisión TER del 1,75 % frente a un 0,20 %?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Con 5.000 € iniciales y 300 €/mes al 8 % bruto, un fondo indexado con 0,20 % de TER alcanza 196.052 € en 20 años y 480.880 € en 30 años, frente a 160.188 € y 348.622 € en un fondo tradicional al 1,75 %: una diferencia de 35.864 € a 20 años y 132.258 € a 30 años.',
                },
              },
              {
                '@type': 'Question',
                'name': '¿Conviene elegir fondos de acumulación o de distribución?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Para aprovechar el interés compuesto a largo plazo suele preferirse un fondo indexado de acumulación, porque reinvierte automáticamente los dividendos dentro del propio fondo sin tributar en cada cobro.',
                },
              },
              {
                '@type': 'Question',
                'name': '¿Es mejor invertir todo de golpe o hacer aportaciones mensuales (DCA)?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Las aportaciones periódicas mensuales (DCA) encajan con el ahorro del sueldo mensual y compran más participaciones cuando el mercado baja y menos cuando sube.',
                },
              },
              {
                '@type': 'Question',
                'name': '¿Cuál es la diferencia entre un fondo indexado y un ETF?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Los ETFs cotizan en bolsa en tiempo real durante la sesión, mientras que los fondos indexados tradicionales operan a valor liquidativo diario y en países como España permiten traspasos sin tributación inmediata.',
                },
              },
            ],
          },
        ],
      };
      schemaScript.textContent = JSON.stringify(indexSchema);
    } else if (isTool) {
      const tool = t.tools[currentPage as ToolId];
      const faqSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            'name': tool.name,
            'operatingSystem': 'All',
            'applicationCategory': 'UtilitiesApplication',
            'description': tool.shortDesc,
            'offers': {
              '@type': 'Offer',
              'price': '0',
              'priceCurrency': 'USD',
            },
          },
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': absUrl(currentLang, 'home'),
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': tool.name,
                'item': canonicalUrl,
              },
            ],
          },
          {
            '@type': 'FAQPage',
            'mainEntity': tool.seo.faqs.map((faq) => ({
              '@type': 'Question',
              'name': faq.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.a,
              },
            })),
          },
        ],
      };
      schemaScript.textContent = JSON.stringify(faqSchema);
    }
  }, [currentLang, currentPage, guideSlug, t]);

  return null;
};
