/* ==========================================================================
   SignSpec Studio — Multi-Tenant White-Label Configuration Registry
   Supports ?shop=logo-sign-shop (Dallas, TX) or any future US Sign Shop client,
   plus ?shop=demo for generic White-Label SaaS demonstrations.
   ========================================================================== */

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
      ownerDirectEmail: 'mariav@logosignshop.com',
      websiteUrl: 'https://www.logosignshop.com',
      subdomainPreview: 'quote.logosignshop.com',
      licenseBadge: 'TDLR License #18859 · UL 48 Listed',
      regulatoryNote:
        'Texas Electrical Sign Contractor License #18859 · UL Listed Sign Manufacturing Facility (UL 48 & NEC Article 600). Regulated by Texas Dept. of Licensing & Regulation (TDLR).',
      brandAccent: '#C41E2A',
      defaultSamplePhoto: '../logo-sign-shop/assets/district9-routed-cabinet.jpg',
      defaultSampleAddress: 'Dallas–Fort Worth Metroplex, TX',
      logoSvg: `<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
        <polygon points="4,29 15,7 22,29" fill="#C41E2A"/>
        <polygon points="15,7 25,13 22,29" fill="#8F141D"/>
        <polygon points="25,13 33,29 22,29" fill="#334155"/>
      </svg>`
    },

    demo: {
      slug: 'demo',
      shopName: 'SignSpec Studio Pro',
      legalEntity: 'UL-48 Commercial Sign Shop White-Label Module',
      cityState: 'United States (Imperial CAD)',
      address: 'Plug-and-Play Subdomain or Embed for Existing Sign Shop Websites',
      phone: '(800) 555-0199',
      phoneHref: 'tel:+18005550199',
      estimatorEmail: 'estimating@yoursignshop.com',
      ownerDirectEmail: 'estimating@yoursignshop.com',
      websiteUrl: 'https://fernandofilho.com',
      subdomainPreview: 'quote.yoursignshop.com',
      licenseBadge: 'UL 48 · NEC Art. 600 Ready',
      regulatoryNote:
        'All dimensions and electrical calculations are preliminary pre-permit specifications subject to field site survey and municipal sign code verification.',
      brandAccent: '#0F62FE',
      defaultSamplePhoto: '../logo-sign-shop/assets/district9-routed-cabinet.jpg',
      defaultSampleAddress: 'Commercial Corridor, USA',
      logoSvg: `<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
        <rect x="4" y="6" width="28" height="24" rx="5" fill="#0F62FE"/>
        <path d="M10 18h16M18 11v14" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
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
