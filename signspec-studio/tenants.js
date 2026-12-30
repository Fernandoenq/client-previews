(function (global) {
  'use strict';

  const TENANTS = {
    'logo-sign-shop': {
      slug: 'logo-sign-shop',
      shopName: 'Logo Sign Shop',
      legalEntity: 'Sort Thru Solutions, LLC dba Logo Sign Shop',
      cityState: 'Dallas–Fort Worth, TX',
      address: '10720 N. Stemmons Fwy, Dallas, TX 75220',
      phone: '(972) 247-1707',
      phoneHref: 'tel:+19722471707',
      estimatorEmail: 'sales@logosignshop.com',
      intakeEndpoint: '',
      websiteUrl: 'https://www.logosignshop.com',
      subdomainPreview: 'quote.logosignshop.com',
      licenseBadge: 'TDLR #18859 · UL 48',
      regulatoryNote:
        'Texas Electrical Sign Contractor License #18859 · UL Listed Sign Manufacturing Facility (UL 48 & NEC Article 600). Regulated by Texas Dept. of Licensing & Regulation (TDLR).',
      brandAccent: '#C41E2A',
      defaultSamplePhoto: 'assets/sample-storefront.jpg',
      defaultSampleAddress: 'Dallas–Fort Worth Metroplex, TX',
      pricing: {
        enabledByDefault: true,
        allowToggle: true,
        permitAllowanceUsd: 450,
        spreadPct: 0.12
      },
      logoSvg: `<svg viewBox="0 0 36 36" width="26" height="26" aria-hidden="true">
        <polygon points="4,29 15,7 22,29" fill="#C41E2A"/>
        <polygon points="15,7 25,13 22,29" fill="#8F141D"/>
        <polygon points="25,13 33,29 22,29" fill="#334155"/>
      </svg>`
    },

    demo: {
      slug: 'demo',
      shopName: 'SignSpec Studio',
      legalEntity: 'Commercial Sign CAD & Submittal Workbench',
      cityState: 'United States (Imperial CAD)',
      address: 'Standalone Domain & Embed Module for Licensed Sign Manufacturers',
      phone: '(800) 555-0199',
      phoneHref: 'tel:+18005550199',
      estimatorEmail: 'estimating@yoursignshop.com',
      intakeEndpoint: '',
      websiteUrl: 'https://fernandofilho.com',
      subdomainPreview: 'quote.yoursignshop.com',
      licenseBadge: 'UL 48 · NEC 600',
      regulatoryNote:
        'Preliminary pre-permit architectural & electrical sign specifications subject to field site survey and municipal sign code verification.',
      brandAccent: '#0057FF',
      defaultSamplePhoto: 'assets/sample-storefront.jpg',
      defaultSampleAddress: 'Commercial Corridor, USA',
      pricing: {
        enabledByDefault: true,
        allowToggle: true,
        permitAllowanceUsd: 450,
        spreadPct: 0.12
      },
      logoSvg: `<svg viewBox="0 0 36 36" width="26" height="26" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" fill="none" stroke="#111111" stroke-width="2.5"/>
        <line x1="9" y1="27" x2="27" y2="9" stroke="#0057FF" stroke-width="4"/>
      </svg>`
    }
  };

  function resolveActiveTenant() {
    try {
      const params = new URLSearchParams(global.location.search);
      const requested = (params.get('shop') || params.get('tenant') || 'logo-sign-shop')
        .trim()
        .toLowerCase();
      return TENANTS[requested] || TENANTS['logo-sign-shop'];
    } catch (_e) {
      return TENANTS['logo-sign-shop'];
    }
  }

  global.SIGNSPEC_TENANTS = TENANTS;
  global.getActiveSignTenant = resolveActiveTenant;
})(window);
