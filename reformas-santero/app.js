/* ==========================================================================
   Reformas Santero — Interactive 2D Architectural CAD Planner, CTE Specifier,
   Phase Timeline & ES/EN Bilingual Switcher (Zero 3D, Zero Euro Figures)
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    es: {
      skip: 'Saltar al contenido principal',
      brand_sub: 'Reformas · Aluminio & PVC',
      nav_works: 'Obras en Madrid',
      nav_planner: 'Estudio Técnico 2D',
      nav_trades: 'Oficios Propios',
      nav_offices: 'Chamberí & Carabanchel',
      cta_visit: 'Solicitar Visita',
      hero_h1: 'Reformas integrales y carpintería propia de aluminio y PVC en Madrid.',
      hero_lead:
        'Ejecutamos viviendas completas sin subcontratar los gremios críticos: albañilería, cocinas y baños a medida, cerrajería metálica en hierro y cerramientos térmicos fabricados por nuestro propio equipo desde Chamberí y General Ricardos.',
      hero_cta_2d: 'Planificar Reforma en 2D',
      led_1_dt: 'Desde 1995',
      led_1_dd: 'Carpintería de Aluminio Santero, S.L. · Tres décadas de oficio en Madrid',
      led_2_dt: '2 estudios en Madrid',
      led_2_dd: 'Atención presencial en C/ Escosura 3 (Chamberí) y C/ General Ricardos 136',
      led_3_dd: 'Valoración máxima verificada de propietarios reales en Google Maps',
      led_4_dt: 'Inversión & Hogar',
      led_4_dd: 'Reformas de vivienda habitual y asesoramiento técnico para rentabilidad inmobiliaria',
      w_h2_main: 'Viviendas ejecutadas en Chamberí, Salamanca y Centro.',
      w_h2_muted: 'Fotografías reales de obras entregadas por nuestro equipo técnico en Madrid.',
      f_all: 'Todas las Obras',
      f_integral: 'Reforma Integral',
      f_kitchen: 'Cocina & Carpintería',
      f_pvc: 'Cerramientos & Baño',
      tag_integral: 'Reforma Integral',
      tag_kitchen: 'Cocina & Cerrajería',
      tag_pvc: 'PVC Acústico & Loft',
      tag_wood: 'Carpintería a Medida',
      tag_bath: 'Baño a Cota Cero',
      w1_desc: 'Cocina abierta en laca azul pizarra y roble con isla Calacatta, cerramiento en hierro negro y carpintería exterior RPT grafito.',
      w2_desc: 'Frentes de suelo a techo en roble nudoso con desayunador escamoteable, fregadero bajo encimera negro mate y herrajes ocultos.',
      w3_desc: 'Recuperación de muro de ladrillo macizo y pilar visto combinada con pavimento continuo y carpintería oscilobatiente de PVC.',
      w4_desc: 'Frente de armario corredero con cuarterones de vidrio mateado, cajoneras interiores a medida y tiras LED integradas por sensor.',
      w5_desc: 'Rehabilitación de buhardilla histórica respetando viguería original de madera con armarios bajo cubierta y luz indirecta 2700K.',
      w6_desc: 'Plato de ducha enrasado con mampara a medida, mobiliario suspendido en antracita mate, radiador toallero negro y ventana oscilobatiente.',
      btn_load_2d: 'Simular esta tipología en 2D →',
      pl_h2_main: 'Estudio técnico 2D de distribución, cerramientos y plazos.',
      pl_h2_muted: 'Configure la superficie y carpintería de su piso en Madrid para obtener el esquema técnico 1:75 y el cronograma por fases.',
      lbl_scope: 'Alcance de la intervención',
      sc_integral: 'Reforma Integral Piso',
      sc_kitchen: 'Cocina & Cerramiento',
      sc_bath: 'Baño & Carpintería',
      sc_windows: 'Ventanas PVC / Alum.',
      lbl_sqm: 'Superficie útil vivienda',
      lbl_win: 'Huecos / balcones exteriores',
      lbl_system: 'Carpintería técnica y división interior',
      sys1_t: 'PVC RPT Exterior + Cerramiento Interior en Hierro y Vidrio',
      sys1_s: 'Luz pasante salón-cocina (estilo Cea Bermúdez) · Atenuación fachada 42 dB',
      sys2_t: 'PVC Oscilobatiente Triple Junta + Bajo Emisivo Argón',
      sys2_s: 'Máximo aislamiento térmico CTE Zona D3 Madrid · Uw 1,1 W/m²K',
      sys3_t: 'Aluminio con Rotura de Puente Térmico (RPT) Perfil Minimalista',
      sys3_s: 'Acabado bicolor para comunidades de Chamberí/Salamanca · Mayor superficie acristalada',
      lbl_goal: 'Finalidad del inmueble',
      goal_home: 'Vivienda Habitual',
      goal_invest: 'Inversión / Alquiler Madrid',
      btn_send_study: 'Solicitar Visita con Este Estudio',
      btn_export_svg: 'Descargar Plano 2D (.SVG)',
      tl_label: 'Cronograma técnico estimado por fases (gremios coordinados)',
      tr_h2_main: 'Taller propio de aluminio, PVC y cerrajería junto a obra civil.',
      tr_h2_muted: 'Un único interlocutor técnico en Madrid desde la demolición hasta el ajuste final de cada hoja.',
      t1_h: 'Reformas Integrales, Cocinas y Baños',
      t1_p: 'Redistribución completa de tabiquería, fontanería, electricidad, foseados de iluminación indirecta, islas en piedra sinterizada y platos de ducha enrasados.',
      t2_h: 'Fabricación e Instalación de PVC y Aluminio RPT',
      t2_p: 'Ventanas oscilobatientes, correderas elevables, persianas motorizadas y acristalamientos acústicos adaptados a las exigencias estéticas de cada finca madrileña.',
      t3_h: 'Cerrajería Metálica & Estudio de Inversiones',
      t3_p: 'Cerramientos interiores en perfil de hierro lacado al horno y asesoramiento técnico-inmobiliario para propietarios que reforman para comprar, vender o alquilar en Madrid.',
      of_h2_main: 'Dos estudios de atención presencial en Madrid.',
      of_h2_muted: 'Visítenos en Chamberí o Carabanchel, o solicite medición sin compromiso en su vivienda.',
      of1_name: 'Estudio Chamberí · Arapiles',
      of2_name: 'Estudio & Taller General Ricardos',
      of_mail_lbl: 'Correo técnico directo:',
      fm_title: 'Solicitar Visita Técnica y Medición',
      fm_name: 'Nombre y apellidos',
      fm_phone: 'Teléfono',
      fm_email: 'Correo electrónico',
      fm_office: 'Estudio de preferencia',
      opt_ch: 'Chamberí — C/ Escosura, 3',
      opt_gr: 'Carabanchel — C/ General Ricardos, 136',
      opt_home: 'Medición directa en la vivienda',
      fm_notes: 'Barrio, superficie aproximada y trabajos a realizar',
      fm_submit: 'Enviar Solicitud a info@aluminiosantero.com',
      fm_rgpd:
        'Responsable: Carpintería de Aluminio Santero, S.L. (CIF B81127078). Finalidad: atender su solicitud de visita técnica y presupuesto conforme al RGPD y LOPDGDD 3/2018.',
      ok_title: 'Solicitud preparada para Reformas Santero.',
      ok_desc: 'Se ha abierto su gestor de correo con el resumen técnico dirigido a info@aluminiosantero.com. También puede copiar los datos a continuación.',
      ok_btn_mail: 'Abrir Correo',
      ok_btn_copy: 'Copiar Resumen',
      ft_entity:
        'CIF: B81127078 · Inscrita en el Registro Mercantil de Madrid\nEstudios: C/ Escosura, 3 (28015 Madrid) · C/ General Ricardos, 136 (28019 Madrid)\nTeléfonos: +34 91 025 08 30 / +34 91 471 87 66 · info@aluminiosantero.com',
      ft_lssi: 'Aviso Legal (LSSI-CE Ley 34/2002)',
      ft_priv: 'Política de Privacidad (RGPD / LOPDGDD)',
      ft_cook: 'Configuración de Cookies (Guía AEPD)',
      btn_close: 'Cerrar',
      ck_text:
        'Utilizamos únicamente cookies técnicas necesarias para el funcionamiento del estudio 2D. No activamos cookies analíticas ni publicitarias sin su consentimiento expreso (Guía AEPD / LOPDGDD 3/2018).',
      ck_reject: 'Rechazar',
      ck_accept: 'Aceptar',
      unit_win_1: 'hueco',
      unit_win_n: 'huecos'
    },
    en: {
      skip: 'Skip to main content',
      brand_sub: 'Renovations · Aluminium & PVC',
      nav_works: 'Madrid Projects',
      nav_planner: '2D Technical Study',
      nav_trades: 'In-House Trades',
      nav_offices: 'Chamberí & Carabanchel',
      cta_visit: 'Book Site Visit',
      hero_h1: 'Full apartment renovations and in-house aluminium & PVC joinery in Madrid.',
      hero_lead:
        'We execute complete residential renovations without subcontracting critical trades: masonry, bespoke kitchens and bathrooms, architectural steel-and-glass partitions, and thermal windows manufactured by our own Madrid team.',
      hero_cta_2d: 'Plan Renovation in 2D',
      led_1_dt: 'Since 1995',
      led_1_dd: 'Carpintería de Aluminio Santero, S.L. · Three decades of craftsmanship in Madrid',
      led_2_dt: '2 Madrid studios',
      led_2_dd: 'In-person studios at C/ Escosura 3 (Chamberí) & C/ General Ricardos 136',
      led_3_dd: 'Verified 5.0 maximum homeowner rating on Google Maps',
      led_4_dt: 'Home & Investment',
      led_4_dd: 'Primary residences and technical advisory for Madrid rental & resale yield',
      w_h2_main: 'Completed residences across Chamberí, Salamanca and Centro.',
      w_h2_muted: 'Real photographs of apartments delivered by our in-house engineering and trade teams.',
      f_all: 'All Projects',
      f_integral: 'Full Renovation',
      f_kitchen: 'Kitchen & Joinery',
      f_pvc: 'Glazing & Bathroom',
      tag_integral: 'Full Renovation',
      tag_kitchen: 'Kitchen & Steelwork',
      tag_pvc: 'Acoustic PVC & Loft',
      tag_wood: 'Bespoke Woodwork',
      tag_bath: 'Zero-Threshold Bath',
      w1_desc: 'Slate-blue lacquer and oak open kitchen with Calacatta island, black steel-and-glass partition and graphite thermal-break glazing.',
      w2_desc: 'Floor-to-ceiling knotted oak cabinetry with pocket breakfast bar, matte-black undermount sink and concealed hardware.',
      w3_desc: 'Restored solid exposed Madrid brickwork paired with continuous flooring and acoustic tilt-and-turn PVC windows.',
      w4_desc: 'Custom sliding wardrobe in dark timber and frosted glass mullions with tailored drawers and sensor LED strips.',
      w5_desc: 'Historic La Latina attic renovation preserving original timber beams with custom eaves storage and 2700K cove lighting.',
      w6_desc: 'Flush walk-in shower with custom screen, wall-hung anthracite vanity, matte-black heated towel rail and tilt-turn window.',
      btn_load_2d: 'Load this layout in 2D →',
      pl_h2_main: '2D technical floorplan, glazing and schedule study.',
      pl_h2_muted: 'Configure your Madrid apartment area and glazing specification to generate a 1:75 layout and coordinated phase timeline.',
      lbl_scope: 'Intervention scope',
      sc_integral: 'Full Apartment Renovation',
      sc_kitchen: 'Kitchen & Steel Partition',
      sc_bath: 'Bathroom & Joinery',
      sc_windows: 'PVC / Aluminium Windows',
      lbl_sqm: 'Net floor area',
      lbl_win: 'Exterior openings / balconies',
      lbl_system: 'Glazing specification & interior partition',
      sys1_t: 'Exterior RPT PVC + Interior Black Steel & Glass Partition',
      sys1_s: 'Borrowing natural light kitchen-to-living (Cea Bermúdez spec) · 42 dB facade isolation',
      sys2_t: 'Triple-Gasket Tilt-and-Turn PVC + Low-E Argon Glass',
      sys2_s: 'Maximum thermal insulation for Madrid CTE Climate Zone D3 · Uw 1.1 W/m²K',
      sys3_t: 'Minimalist Thermal-Break Aluminium (RPT)',
      sys3_s: 'Dual-colour HOA facade compliance for Chamberí/Salamanca · Slim sightlines',
      lbl_goal: 'Property objective',
      goal_home: 'Primary Residence',
      goal_invest: 'Madrid Buy-to-Let / Investment',
      btn_send_study: 'Request Site Visit with This Study',
      btn_export_svg: 'Download 2D Plan (.SVG)',
      tl_label: 'Estimated coordinated phase schedule (in-house trades)',
      tr_h2_main: 'In-house aluminium, PVC and steel workshop paired with civil works.',
      tr_h2_muted: 'One accountable technical team in Madrid from demolition to final window adjustment.',
      t1_h: 'Full Renovations, Kitchens & Bathrooms',
      t1_p: 'Complete partition redesign, plumbing, electrical rewiring, architectural LED ceiling trays, sintered stone islands and flush walk-in showers.',
      t2_h: 'In-House PVC & Thermal-Break Aluminium Manufacturing',
      t2_p: 'Tilt-and-turn casements, lift-and-slide doors, motorised shutters and acoustic glazing tailored to Madrid building facade rules.',
      t3_h: 'Architectural Steelwork & Property Investment Advisory',
      t3_p: 'Oven-lacquered steel-and-glass interior partitions plus technical advisory for owners renovating to buy, sell or rent in Madrid.',
      of_h2_main: 'Two in-person studios in Madrid.',
      of_h2_muted: 'Visit us in Chamberí or Carabanchel, or book an on-site measurement at your apartment.',
      of1_name: 'Chamberí · Arapiles Studio',
      of2_name: 'General Ricardos Studio & Workshop',
      of_mail_lbl: 'Direct technical desk:',
      fm_title: 'Book Technical Visit & On-Site Measurement',
      fm_name: 'Full name',
      fm_phone: 'Phone number',
      fm_email: 'Email address',
      fm_office: 'Preferred studio',
      opt_ch: 'Chamberí — C/ Escosura, 3',
      opt_gr: 'Carabanchel — C/ General Ricardos, 136',
      opt_home: 'Direct visit at my Madrid property',
      fm_notes: 'District, approximate sqm and scope of work',
      fm_submit: 'Send Request to info@aluminiosantero.com',
      fm_rgpd:
        'Controller: Carpintería de Aluminio Santero, S.L. (Tax ID B81127078). Purpose: handle your technical visit and quotation request under EU GDPR & Spanish LOPDGDD 3/2018.',
      ok_title: 'Technical request ready for Reformas Santero.',
      ok_desc: 'Your email client has been opened addressed to info@aluminiosantero.com. You may also copy the summary below.',
      ok_btn_mail: 'Open Email App',
      ok_btn_copy: 'Copy Summary',
      ft_entity:
        'Tax ID (CIF): B81127078 · Registered at Registro Mercantil de Madrid\nStudios: C/ Escosura, 3 (28015 Madrid) · C/ General Ricardos, 136 (28019 Madrid)\nPhones: +34 91 025 08 30 / +34 91 471 87 66 · info@aluminiosantero.com',
      ft_lssi: 'Legal Notice (Spanish LSSI-CE Act 34/2002)',
      ft_priv: 'Privacy Policy (GDPR / LOPDGDD)',
      ft_cook: 'Cookie Preferences (AEPD Guide)',
      btn_close: 'Close',
      ck_text:
        'We only use strictly necessary technical storage for the 2D planner. No analytics or advertising cookies run without explicit consent (Spanish AEPD Guide / LOPDGDD 3/2018).',
      ck_reject: 'Reject',
      ck_accept: 'Accept',
      unit_win_1: 'opening',
      unit_win_n: 'openings'
    }
  };

  const LEGAL_COPY = {
    es: {
      lssi:
        'AVISO LEGAL (Ley 34/2002 LSSI-CE, Art. 10): Titular: Carpintería de Aluminio Santero, S.L. · CIF: B81127078 · Domicilio social y estudios en C/ Escosura, 3 (28015 Madrid) y C/ General Ricardos, 136 (28019 Madrid). Inscrita en el Registro Mercantil de Madrid. Contacto directo: info@aluminiosantero.com · Tel. +34 91 025 08 30.',
      rgpd:
        'POLÍTICA DE PRIVACIDAD (RGPD UE 2016/679 y LOPDGDD 3/2018): Responsable: Carpintería de Aluminio Santero, S.L. (CIF B81127078). Sus datos se tratan exclusivamente para gestionar su solicitud de medición y presupuesto técnico, sin cesiones a terceros salvo obligación legal. Derechos de acceso, rectificación y supresión en info@aluminiosantero.com.'
    },
    en: {
      lssi:
        'LEGAL NOTICE (Spanish LSSI-CE Act 34/2002, Art. 10): Entity: Carpintería de Aluminio Santero, S.L. · Tax ID (CIF): B81127078 · Studios at C/ Escosura, 3 (28015 Madrid) & C/ General Ricardos, 136 (28019 Madrid). Registered with Registro Mercantil de Madrid. Contact: info@aluminiosantero.com · +34 91 025 08 30.',
      rgpd:
        'PRIVACY POLICY (EU GDPR 2016/679 & Spanish LOPDGDD 3/2018): Controller: Carpintería de Aluminio Santero, S.L. (CIF B81127078). Data submitted is processed solely to arrange on-site measurement and technical quotations, with no third-party transfers. Exercise access, rectification or erasure rights via info@aluminiosantero.com.'
    }
  };

  const state = {
    lang: 'es',
    scope: 'integral',
    sqm: 90,
    windows: 4,
    sys: 'hierro',
    goal: 'hogar',
    refLabel: 'Carpintería Santero · Madrid'
  };

  const elSvg = document.getElementById('madrid-plan-svg');
  const elOutSqm = document.getElementById('out-sqm');
  const elOutWin = document.getElementById('out-win');
  const elInpSqm = document.getElementById('inp-sqm');
  const elInpWin = document.getElementById('inp-win');
  const elBpCode = document.getElementById('bp-code');
  const elBpRef = document.getElementById('bp-ref');
  const elCteTitle = document.getElementById('cte-title');
  const elCteDesc = document.getElementById('cte-desc');
  const elTlTotal = document.getElementById('tl-total-weeks');
  const elTlBars = document.getElementById('timeline-bars');

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-lang', state.lang);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setLang === state.lang);
    });

    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'ft_entity') {
        node.innerHTML = dict[key].replace(/\n/g, '<br />');
      } else {
        node.textContent = dict[key];
      }
    });

    const sName = document.getElementById('s-name');
    const sNotes = document.getElementById('s-notes');
    if (sName) {
      sName.placeholder = state.lang === 'en' ? 'e.g. Carlos Mendoza' : 'Ej.: Carlos Mendoza';
    }
    if (sNotes && !sNotes.dataset.prefilled) {
      sNotes.placeholder =
        state.lang === 'en'
          ? 'Madrid district or street, approximate sqm, and whether you need a full renovation, kitchen, bathroom or windows.'
          : 'Indique zona o calle de Madrid, metros aproximados y si desea reforma integral, cocina, baño o ventanas.';
    }

    renderPlanner();
  }

  /* ------------------------------------------------------------------------
     2D ARCHITECTURAL CAD RENDERER + COORDINATED TIMELINE (ZERO PRICES)
     ------------------------------------------------------------------------ */
  function getSpecs() {
    const isEn = state.lang === 'en';
    const sysInfo = {
      hierro: {
        uw: '1,1 W/m²K',
        db: '42 dB',
        winStroke: '#151A1F',
        winFill: '#DCE6EE',
        labelEs: 'PVC RPT + HIERRO Y VIDRIO',
        labelEn: 'RPT PVC + STEEL & GLASS',
        noteEs: 'Cerramiento interior hierro lacado al horno + fachada acústica CTE D3.',
        noteEn: 'Oven-lacquered steel-and-glass partition + CTE D3 acoustic facade.'
      },
      pvc: {
        uw: '1,1 W/m²K',
        db: '43 dB',
        winStroke: '#294356',
        winFill: '#F2F6FA',
        labelEs: 'PVC TRIPLE JUNTA + ARGÓN',
        labelEn: 'TRIPLE-GASKET PVC + ARGON',
        noteEs: 'Máxima hermeticidad térmica y acústica para calles de tráfico en Madrid.',
        noteEn: 'Peak thermal and acoustic sealing for busy Madrid avenues.'
      },
      aluminio: {
        uw: '1,3 W/m²K',
        db: '39 dB',
        winStroke: '#465866',
        winFill: '#E3EAF0',
        labelEs: 'ALUMINIO RPT BICOLOR',
        labelEn: 'DUAL-COLOUR RPT ALUMINIUM',
        noteEs: 'Perfil minimalista homologado para comunidades clásicas de Chamberí y Salamanca.',
        noteEn: 'Slim sightline profile compliant with classic Chamberí & Salamanca facades.'
      }
    }[state.sys];

    const scopeNames = {
      integral: isEn ? 'FULL RENOVATION' : 'REFORMA INTEGRAL',
      cocina: isEn ? 'KITCHEN & STEEL PARTITION' : 'COCINA & CERRAMIENTO',
      bano: isEn ? 'BATHROOM & JOINERY' : 'BAÑO & CARPINTERÍA',
      ventanas: isEn ? 'EXTERIOR GLAZING' : 'VENTANAS PVC / ALUM.'
    };

    let totalLabel = '';
    let phases = [];

    if (state.scope === 'ventanas') {
      const installDays = state.windows <= 4 ? '1 – 2' : '2 – 3';
      totalLabel = isEn
        ? `3 weeks fab. + ${installDays} days install`
        : `3 sem. taller + ${installDays} días montaje`;
      phases = [
        {
          name: isEn ? '1. Laser site measurement' : '1. Medición láser en vivienda',
          left: 0,
          width: 16,
          dur: isEn ? '1 day' : '1 día',
          accent: false
        },
        {
          name: isEn ? '2. Santero workshop manufacturing' : '2. Fabricación taller propio Santero',
          left: 16,
          width: 60,
          dur: isEn ? '3 wks' : '3 sem.',
          accent: true
        },
        {
          name: isEn ? '3. Clean installation & sealing' : '3. Montaje sin obra y sellado CTE',
          left: 76,
          width: 24,
          dur: isEn ? `${installDays} d` : `${installDays} días`,
          accent: false
        }
      ];
    } else if (state.scope === 'bano') {
      totalLabel = isEn ? '3 – 4 weeks' : '3 – 4 semanas';
      phases = [
        {
          name: isEn ? '1. Strip-out & plumbing' : '1. Demolición y fontanería nueva',
          left: 0,
          width: 28,
          dur: isEn ? '1 wk' : '1 sem.',
          accent: false
        },
        {
          name: isEn ? '2. Waterproofing & flush tray' : '2. Impermeabilización y cota cero',
          left: 26,
          width: 34,
          dur: isEn ? '1.5 wks' : '1,5 sem.',
          accent: false
        },
        {
          name: isEn ? '3. Custom screen, PVC & vanity' : '3. Mampara, ventana PVC y mueble',
          left: 58,
          width: 42,
          dur: isEn ? '1 wk' : '1 sem.',
          accent: true
        }
      ];
    } else if (state.scope === 'cocina') {
      totalLabel = isEn ? '4 – 6 weeks' : '4 – 6 semanas';
      phases = [
        {
          name: isEn ? '1. MEP & ceiling LED trays' : '1. Instalaciones y foseados LED',
          left: 0,
          width: 30,
          dur: isEn ? '1.5 wks' : '1,5 sem.',
          accent: false
        },
        {
          name: isEn ? '2. Flooring & workshop steel/PVC' : '2. Solado + fabricación hierro/PVC',
          left: 24,
          width: 40,
          dur: isEn ? '2 wks' : '2 sem.',
          accent: true
        },
        {
          name: isEn ? '3. Cabinetry, Calacatta & glass' : '3. Mobiliario, encimera y cerramiento',
          left: 62,
          width: 38,
          dur: isEn ? '1.5 wks' : '1,5 sem.',
          accent: false
        }
      ];
    } else {
      const minW = Math.max(7, Math.round(5 + state.sqm / 24));
      const maxW = minW + 2;
      totalLabel = isEn ? `${minW} – ${maxW} weeks` : `${minW} – ${maxW} semanas`;
      phases = [
        {
          name: isEn ? '1. Demolition, partitions & MEP' : '1. Demolición, tabiquería e instal.',
          left: 0,
          width: 30,
          dur: isEn ? `${Math.max(2, Math.round(minW * 0.3))} wks` : `${Math.max(2, Math.round(minW * 0.3))} sem.`,
          accent: false
        },
        {
          name: isEn ? '2. Masonry, tiling & LED coves' : '2. Albañilería, baños y foseados',
          left: 28,
          width: 32,
          dur: isEn ? `${Math.max(2, Math.round(minW * 0.32))} wks` : `${Math.max(2, Math.round(minW * 0.32))} sem.`,
          accent: false
        },
        {
          name: isEn ? '3. Santero PVC/Alum. & steelwork' : '3. Taller propio PVC/Alum. y hierro',
          left: 44,
          width: 30,
          dur: isEn ? 'Parallel' : 'En paralelo',
          accent: true
        },
        {
          name: isEn ? '4. Woodwork, kitchen & handover' : '4. Carpintería, cocina y entrega',
          left: 72,
          width: 28,
          dur: isEn ? `${Math.max(2, Math.round(minW * 0.28))} wks` : `${Math.max(2, Math.round(minW * 0.28))} sem.`,
          accent: false
        }
      ];
    }

    return { sysInfo, scopeName: scopeNames[state.scope], totalLabel, phases };
  }

  function renderPlanner() {
    const isEn = state.lang === 'en';
    const dict = I18N[state.lang];
    const { sysInfo, scopeName, totalLabel, phases } = getSpecs();

    if (elOutSqm) elOutSqm.textContent = `${state.sqm} m²`;
    if (elOutWin) {
      const unit = state.windows === 1 ? dict.unit_win_1 : dict.unit_win_n;
      elOutWin.textContent = `${state.windows} ${unit}`;
    }

    const winWord = isEn ? 'OPENINGS' : 'HUECOS';
    if (elBpCode) {
      elBpCode.textContent = `${isEn ? '2D PLAN 1:75' : 'ESQUEMA 2D 1:75'} · ${scopeName} (${state.sqm} m² · ${state.windows} ${winWord})`;
    }
    if (elBpRef) {
      elBpRef.textContent = state.refLabel;
    }

    if (elCteTitle && elCteDesc) {
      const goalTail =
        state.goal === 'inversion'
          ? isEn
            ? ' Durable low-maintenance finishes optimised for Madrid rental yield.'
            : ' Acabados de alta durabilidad optimizados para rentabilidad y alquiler en Madrid.'
          : isEn
            ? ' Direct coordination of in-house masonry, joinery and glazing teams.'
            : ' Coordinación integral de gremios propios sin tiempos muertos entre obra y taller.';
      elCteTitle.textContent = isEn
        ? `CTE DB-HE Zone D3 (Madrid) · Uw ${sysInfo.uw} · -${sysInfo.db}`
        : `Cumplimiento CTE DB-HE Zona D3 (Madrid) · Uw ${sysInfo.uw} · -${sysInfo.db}`;
      elCteDesc.textContent = sysInfo[isEn ? 'noteEn' : 'noteEs'] + goalTail;
    }

    if (elTlTotal) elTlTotal.textContent = totalLabel;
    if (elTlBars) {
      elTlBars.innerHTML = phases
        .map(
          (p) => `
          <div class="tl-row">
            <span class="tl-name" title="${p.name}">${p.name}</span>
            <div class="tl-track">
              <span class="tl-fill ${p.accent ? 'is-accent' : ''}" style="left:${p.left}%;width:${p.width}%"></span>
            </div>
            <span class="tl-dur">${p.dur}</span>
          </div>`
        )
        .join('');
    }

    drawBlueprintSvg(sysInfo, isEn);
  }

  function drawBlueprintSvg(sysInfo, isEn) {
    if (!elSvg) return;

    // Proportional real-world dimensions in meters (aspect ~1.48 typical Madrid exterior flat)
    const ratio = 1.48;
    const widthM = Math.sqrt(state.sqm * ratio);
    const depthM = state.sqm / widthM;
    const fmtM = (n) => (isEn ? n.toFixed(2) : n.toFixed(2).replace('.', ',')) + ' m';

    // Scaled box inside 740 x 465 viewBox with generous outer margins
    const t = (state.sqm - 45) / (180 - 45);
    const W = Math.round(500 + t * 92); // 500..592
    const H = Math.round(262 + t * 44); // 262..306
    const x0 = Math.round((740 - W) / 2) + 10;
    const y0 = 76;
    const x1 = x0 + W;
    const y1 = y0 + H;

    const xSplit = Math.round(x0 + W * 0.53);
    const yKitchen = Math.round(y0 + H * 0.55);
    const yMidR = Math.round(y0 + H * 0.49);
    const xBathEnd = Math.round(xSplit + (x1 - xSplit) * 0.47);

    // Highlight fills by scope
    const hlIntegral = state.scope === 'integral' ? 'rgba(41, 67, 86, 0.055)' : 'none';
    const hlKitchen =
      state.scope === 'cocina' || state.scope === 'integral'
        ? 'rgba(41, 67, 86, 0.09)'
        : '#FFFFFF';
    const hlBath =
      state.scope === 'bano' || state.scope === 'integral'
        ? 'rgba(181, 68, 42, 0.08)'
        : '#FFFFFF';
    const hlLiving = state.scope === 'integral' ? 'rgba(41, 67, 86, 0.045)' : '#FFFFFF';

    // Build exterior facade openings (2..8 huecos) along top wall y0
    const winCount = state.windows;
    const usableSpan = W - 48;
    const slotW = usableSpan / winCount;
    const winW = Math.min(48, Math.max(26, Math.round(slotW * 0.62)));
    let windowsSvg = '';

    for (let i = 0; i < winCount; i++) {
      const cx = Math.round(x0 + 24 + slotW * (i + 0.5));
      const wx = Math.round(cx - winW / 2);
      const isWinFocus = state.scope === 'ventanas';
      const frameColor = isWinFocus ? '#B5442A' : sysInfo.winStroke;

      // Clear wall gap + Madrid wrought-iron balcony projection + thermal frame + tilt-turn swing
      windowsSvg += `
        <g>
          <rect x="${wx}" y="${y0 - 9}" width="${winW}" height="6" fill="none" stroke="#6B7A88" stroke-width="1" />
          <rect x="${wx - 1}" y="${y0 - 4}" width="${winW + 2}" height="8" fill="${sysInfo.winFill}" stroke="${frameColor}" stroke-width="2" />
          <line x1="${wx}" y1="${y0}" x2="${wx + winW}" y2="${y0}" stroke="${frameColor}" stroke-width="1.2" />
          <path d="M ${wx + 2} ${y0 + 4} L ${wx + 2} ${y0 + 18} A 14 14 0 0 0 ${cx} ${y0 + 4}" fill="none" stroke="#8C9AA8" stroke-width="0.9" stroke-dasharray="2,2" />
          ${
            isWinFocus
              ? `<circle cx="${cx}" cy="${y0}" r="11" fill="none" stroke="#B5442A" stroke-width="1.1" stroke-dasharray="2,2" />`
              : ''
          }
        </g>`;
    }

    // Interior partition between Living & Kitchen: Black Steel & Glass (Cea Bermúdez) vs Open
    const partEnd = xSplit - 46;
    let kitchenPartitionSvg = '';
    if (state.sys === 'hierro') {
      const mullions = 5;
      let ticks = '';
      for (let m = 1; m < mullions; m++) {
        const mx = Math.round(x0 + ((partEnd - x0) / mullions) * m);
        ticks += `<line x1="${mx}" y1="${yKitchen - 3.5}" x2="${mx}" y2="${yKitchen + 3.5}" stroke="#151A1F" stroke-width="1.6" />`;
      }
      kitchenPartitionSvg = `
        <g>
          <line x1="${x0 + 4}" y1="${yKitchen}" x2="${partEnd}" y2="${yKitchen}" stroke="#151A1F" stroke-width="4" />
          <line x1="${x0 + 6}" y1="${yKitchen}" x2="${partEnd - 2}" y2="${yKitchen}" stroke="#A8C5DA" stroke-width="1.8" />
          ${ticks}
          <line x1="${partEnd}" y1="${yKitchen - 6}" x2="${xSplit - 8}" y2="${yKitchen - 6}" stroke="#B5442A" stroke-width="1.5" stroke-dasharray="3,2" />
        </g>`;
    } else {
      kitchenPartitionSvg = `
        <line x1="${x0 + 4}" y1="${yKitchen}" x2="${x0 + 46}" y2="${yKitchen}" stroke="#2B3642" stroke-width="3.5" />
        <rect x="${partEnd - 4}" y="${yKitchen - 4}" width="8" height="8" fill="#2B3642" />`;
    }

    // Island inside kitchen
    const islW = Math.round((xSplit - x0) * 0.46);
    const islH = 26;
    const islX = Math.round(x0 + (xSplit - x0 - islW) / 2);
    const islY = Math.round(yKitchen + (y1 - yKitchen) * 0.28);

    // Living LED perimeter tray (foseado)
    const ledPad = 14;
    const ledW = xSplit - x0 - ledPad * 2;
    const ledH = yKitchen - y0 - ledPad * 2 - 6;

    // Master bedroom bed & bottom built-in wardrobe (clear of top facade windows)
    const bedW = 54;
    const bedH = 48;
    const bedX = x1 - bedW - 14;
    const bedY = y0 + 30;

    // Bathroom zero-threshold shower tray (bottom-left of bath)
    const shW = 44;
    const shH = 34;
    const shX = xSplit + 6;
    const shY = y1 - shH - 6;

    const lblStreet = isEn
      ? `MADRID STREET FACADE · ${winCount} THERMAL GLAZED OPENINGS (-${sysInfo.db})`
      : `FACHADA EXTERIOR CALLE · ${winCount} HUECOS TÉRMICOS (-${sysInfo.db})`;
    const lblTopL = isEn ? '2D TECHNICAL LAYOUT · SCALE 1:75' : 'PLANTA TÉCNICA MADRID · ESCALA 1:75';
    const lblTopR = `CTE ZONA D3 · ${sysInfo[isEn ? 'labelEn' : 'labelEs']}`;

    const lblSalon = isEn ? 'EXTERIOR LIVING' : 'SALÓN EXTERIOR';
    const lblSalonSub = isEn ? 'Perimeter LED tray' : 'Foseado LED perimetral';
    const lblKitchen = isEn ? 'CUSTOM KITCHEN' : 'COCINA & ISLA';
    const lblKitchenSub =
      state.sys === 'hierro'
        ? isEn
          ? 'Steel & glass partition'
          : 'Cerramiento hierro y vidrio'
        : isEn
          ? 'Calacatta island'
          : 'Isla piedra Calacatta';
    const lblBed1 = isEn ? 'PRIMARY SUITE' : 'DORMITORIO 1';
    const lblBed1Sub = isEn ? 'Built-in LED wardrobe' : 'Armario LED a medida';
    const lblBath = isEn ? 'BATHROOM' : 'BAÑO COTA 0';
    const lblStudy = isEn ? 'BEDROOM 2' : 'ESTUDIO / D2';

    elSvg.innerHTML = `
      <defs>
        <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#EAEEF3" stroke-width="0.8" />
        </pattern>
      </defs>

      <rect width="740" height="465" fill="#FAFBFD" />
      <rect width="740" height="465" fill="url(#cad-grid)" />

      <!-- Top Technical Header -->
      <text x="28" y="25" font-family="Outfit, sans-serif" font-size="10.5" font-weight="600" fill="#294356" letter-spacing="0.06em">${lblTopL}</text>
      <text x="712" y="25" text-anchor="end" font-family="Work Sans, sans-serif" font-size="10" font-weight="600" fill="#485461">${lblTopR}</text>
      <line x1="28" y1="34" x2="712" y2="34" stroke="#D7DEE6" stroke-width="1" />

      <!-- Street Facade Callout -->
      <text x="${Math.round((x0 + x1) / 2)}" y="55" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="9.5" font-weight="600" fill="#B5442A" letter-spacing="0.05em">${lblStreet}</text>

      <!-- Base Apartment Footprint & Zone Fills -->
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#FFFFFF" />
      <rect x="${x0}" y="${y0}" width="${xSplit - x0}" height="${yKitchen - y0}" fill="${hlLiving}" />
      <rect x="${x0}" y="${yKitchen}" width="${xSplit - x0}" height="${y1 - yKitchen}" fill="${hlKitchen}" />
      <rect x="${xSplit}" y="${y0}" width="${x1 - xSplit}" height="${yMidR - y0}" fill="${hlIntegral}" />
      <rect x="${xSplit}" y="${yMidR}" width="${xBathEnd - xSplit}" height="${y1 - yMidR}" fill="${hlBath}" />
      <rect x="${xBathEnd}" y="${yMidR}" width="${x1 - xBathEnd}" height="${y1 - yMidR}" fill="${hlIntegral}" />

      <!-- Living Room LED Cove Tray & Furniture Outlines -->
      <rect x="${x0 + ledPad}" y="${y0 + ledPad + 6}" width="${ledW}" height="${ledH}" rx="3" fill="none" stroke="#C5D0DC" stroke-width="1" stroke-dasharray="4,3" />
      <rect x="${x0 + 22}" y="${y0 + 30}" width="64" height="24" rx="2" fill="none" stroke="#9AA8B6" stroke-width="1.1" />
      <rect x="${x0 + 22}" y="${y0 + 30}" width="64" height="6" fill="none" stroke="#9AA8B6" stroke-width="1" />

      <!-- Kitchen Wall Run + Central Calacatta Island -->
      <rect x="${x0 + 6}" y="${y1 - 18}" width="${xSplit - x0 - 52}" height="14" fill="#F1F5F8" stroke="#8C9AA8" stroke-width="1.1" />
      <rect x="${islX}" y="${islY}" width="${islW}" height="${islH}" rx="2" fill="#F8FAFC" stroke="#294356" stroke-width="1.3" />
      <circle cx="${islX + 18}" cy="${islY + 13}" r="5" fill="none" stroke="#6B7A88" stroke-width="1" />
      <rect x="${islX + islW - 30}" y="${islY + 7}" width="18" height="12" fill="none" stroke="#6B7A88" stroke-width="1" />

      <!-- Bedroom 1 Furniture & Built-in LED Wardrobe (bottom wall of bedroom, clear of top windows) -->
      <rect x="${bedX}" y="${bedY}" width="${bedW}" height="${bedH}" rx="2" fill="none" stroke="#9AA8B6" stroke-width="1.1" />
      <rect x="${bedX + 36}" y="${bedY + 6}" width="12" height="16" fill="none" stroke="#9AA8B6" stroke-width="0.9" />
      <rect x="${bedX + 36}" y="${bedY + 26}" width="12" height="16" fill="none" stroke="#9AA8B6" stroke-width="0.9" />
      <rect x="${xSplit + 34}" y="${yMidR - 14}" width="${x1 - xSplit - 46}" height="11" fill="#EEF2F6" stroke="#6B7A88" stroke-width="1.1" />

      <!-- Zero-Threshold Bathroom Walk-in Shower & Vanity -->
      <rect x="${shX}" y="${shY}" width="${shW}" height="${shH}" fill="#F4F7FA" stroke="#7D8C9B" stroke-width="1.1" />
      <line x1="${shX}" y1="${shY}" x2="${shX + shW}" y2="${shY + shH}" stroke="#B8C4D0" stroke-width="0.8" />
      <line x1="${shX + shW}" y1="${shY}" x2="${shX}" y2="${shY + shH}" stroke="#B8C4D0" stroke-width="0.8" />
      <circle cx="${shX + shW / 2}" cy="${shY + shH / 2}" r="2.5" fill="#294356" />
      <rect x="${xBathEnd - 18}" y="${yMidR + 18}" width="13" height="30" fill="none" stroke="#7D8C9B" stroke-width="1.1" />

      <!-- Bedroom 2 / Study Built-in Wardrobe -->
      <rect x="${x1 - 16}" y="${yMidR + 16}" width="11" height="${y1 - yMidR - 32}" fill="#EEF2F6" stroke="#6B7A88" stroke-width="1.1" />

      <!-- Interior Partitions -->
      <line x1="${xSplit}" y1="${y0}" x2="${xSplit}" y2="${yMidR - 26}" stroke="#2B3642" stroke-width="3.2" />
      <line x1="${xSplit}" y1="${yMidR}" x2="${xSplit}" y2="${y1 - 36}" stroke="#2B3642" stroke-width="3.2" />
      <line x1="${xSplit}" y1="${yMidR}" x2="${x1}" y2="${yMidR}" stroke="#2B3642" stroke-width="3.2" />
      <line x1="${xBathEnd}" y1="${yMidR + 24}" x2="${xBathEnd}" y2="${y1}" stroke="#2B3642" stroke-width="3" />
      ${kitchenPartitionSvg}

      <!-- Entrance Door (Bottom Corridor) -->
      <line x1="${xSplit - 26}" y1="${y1}" x2="${xSplit}" y2="${y1}" stroke="#FAFBFD" stroke-width="9" />
      <path d="M ${xSplit - 26} ${y1} L ${xSplit - 26} ${y1 - 24} A 24 24 0 0 1 ${xSplit - 2} ${y1}" fill="none" stroke="#B5442A" stroke-width="1.3" />

      <!-- Outer Structural Walls -->
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="none" stroke="#1E2933" stroke-width="6.5" />
      <!-- Re-clear entrance opening -->
      <line x1="${xSplit - 25}" y1="${y1}" x2="${xSplit - 2}" y2="${y1}" stroke="#FFFFFF" stroke-width="7.5" />

      <!-- Exterior Facade Thermal Openings -->
      ${windowsSvg}

      <!-- Unobstructed Room Labels -->
      <g font-family="Outfit, sans-serif" text-anchor="middle">
        <text x="${Math.round(x0 + (xSplit - x0) * 0.56)}" y="${Math.round(y0 + (yKitchen - y0) * 0.52)}" font-size="11" font-weight="600" fill="#151A1F">${lblSalon}</text>
        <text x="${Math.round(x0 + (xSplit - x0) * 0.56)}" y="${Math.round(y0 + (yKitchen - y0) * 0.52) + 14}" font-family="Work Sans, sans-serif" font-size="9.2" fill="#52606E">${lblSalonSub}</text>

        <text x="${islX + Math.round(islW / 2)}" y="${islY + islH + 17}" font-size="10.5" font-weight="600" fill="#151A1F">${lblKitchen}</text>
        <text x="${islX + Math.round(islW / 2)}" y="${islY + islH + 29}" font-family="Work Sans, sans-serif" font-size="9" fill="#294356">${lblKitchenSub}</text>

        <text x="${Math.round(xSplit + (x1 - xSplit) * 0.36)}" y="${Math.round(y0 + (yMidR - y0) * 0.48)}" font-size="10.5" font-weight="600" fill="#151A1F">${lblBed1}</text>
        <text x="${Math.round(xSplit + (x1 - xSplit) * 0.36)}" y="${Math.round(y0 + (yMidR - y0) * 0.48) + 13}" font-family="Work Sans, sans-serif" font-size="9" fill="#52606E">${lblBed1Sub}</text>

        <text x="${Math.round(xSplit + (xBathEnd - xSplit) * 0.46)}" y="${yMidR + 28}" font-size="9.8" font-weight="600" fill="#151A1F">${lblBath}</text>

        <text x="${Math.round(xBathEnd + (x1 - xBathEnd) * 0.45)}" y="${Math.round(yMidR + (y1 - yMidR) * 0.52)}" font-size="9.8" font-weight="600" fill="#151A1F">${lblStudy}</text>
      </g>

      <!-- Outer CAD Dimension Lines (Meters) -->
      <g stroke="#5C6B7A" stroke-width="1" fill="#294356" font-family="Work Sans, sans-serif" font-size="10" font-weight="600">
        <!-- Bottom Width Dimension -->
        <line x1="${x0}" y1="${y1 + 22}" x2="${x1}" y2="${y1 + 22}" />
        <line x1="${x0}" y1="${y1 + 16}" x2="${x0}" y2="${y1 + 28}" />
        <line x1="${x1}" y1="${y1 + 16}" x2="${x1}" y2="${y1 + 28}" />
        <rect x="${Math.round((x0 + x1) / 2) - 30}" y="${y1 + 14}" width="60" height="16" fill="#FAFBFD" stroke="none" />
        <text x="${Math.round((x0 + x1) / 2)}" y="${y1 + 26}" text-anchor="middle" stroke="none">${fmtM(widthM)}</text>

        <!-- Left Depth Dimension -->
        <line x1="${x0 - 22}" y1="${y0}" x2="${x0 - 22}" y2="${y1}" />
        <line x1="${x0 - 28}" y1="${y0}" x2="${x0 - 16}" y2="${y0}" />
        <line x1="${x0 - 28}" y1="${y1}" x2="${x0 - 16}" y2="${y1}" />
        <text x="${x0 - 28}" y="${Math.round((y0 + y1) / 2)}" text-anchor="middle" stroke="none" transform="rotate(-90 ${x0 - 28} ${Math.round((y0 + y1) / 2)})">${fmtM(depthM)}</text>
      </g>

      <!-- Bottom Legend Strip -->
      <g font-family="Work Sans, sans-serif" font-size="9.2" fill="#485461">
        <rect x="28" y="440" width="11" height="6" fill="${sysInfo.winFill}" stroke="${sysInfo.winStroke}" stroke-width="1.5" />
        <text x="45" y="446">${isEn ? 'Thermal glazing (Uw ' + sysInfo.uw + ')' : 'Carpintería térmica (Uw ' + sysInfo.uw + ')'}</text>

        <line x1="255" y1="443" x2="272" y2="443" stroke="#151A1F" stroke-width="3.2" />
        <text x="278" y="446">${isEn ? 'Workshop steel & glass' : 'Cerrajería hierro y cristal'}</text>

        <line x1="468" y1="443" x2="486" y2="443" stroke="#9AA8B6" stroke-width="1.2" stroke-dasharray="3,2" />
        <text x="492" y="446">${isEn ? 'Indirect LED cove · Zero-step bath' : 'Foseado LED · Baño cota cero'}</text>
      </g>
    `;
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
     ------------------------------------------------------------------------ */

  // Language switcher
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  // Portfolio category filter
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.work-card').forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.cat === cat);
      });
    });
  });

  // Load portfolio preset into 2D planner
  document.querySelectorAll('[data-plan-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parts = (btn.dataset.planPreset || '').split('|');
      if (parts.length >= 5) {
        state.scope = parts[0];
        state.sqm = Number(parts[1]) || 90;
        state.windows = Number(parts[2]) || 4;
        state.sys = parts[3];
        state.refLabel = parts[4];

        if (elInpSqm) elInpSqm.value = String(state.sqm);
        if (elInpWin) elInpWin.value = String(state.windows);

        document.querySelectorAll('.scope-btn').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.scope === state.scope)
        );
        document.querySelectorAll('.sys-btn').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.sys === state.sys)
        );

        renderPlanner();
        const target = document.getElementById('estudio-2d');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Planner controls
  document.querySelectorAll('.scope-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scope = btn.dataset.scope;
      document.querySelectorAll('.scope-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlanner();
    });
  });

  if (elInpSqm) {
    elInpSqm.addEventListener('input', () => {
      state.sqm = Number(elInpSqm.value);
      renderPlanner();
    });
  }

  if (elInpWin) {
    elInpWin.addEventListener('input', () => {
      state.windows = Number(elInpWin.value);
      renderPlanner();
    });
  }

  document.querySelectorAll('.sys-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sys = btn.dataset.sys;
      document.querySelectorAll('.sys-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlanner();
    });
  });

  document.querySelectorAll('.goal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goal = btn.dataset.goal;
      document.querySelectorAll('.goal-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlanner();
    });
  });

  // Export standalone 2D SVG blueprint
  const btnExportSvg = document.getElementById('btn-export-svg');
  if (btnExportSvg && elSvg) {
    btnExportSvg.addEventListener('click', () => {
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(elSvg);
      if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
        source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reformas-santero-plano-2d-${state.sqm}m2.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  // Send 2D technical study into consultation form
  const btnSendStudy = document.getElementById('btn-send-study');
  if (btnSendStudy) {
    btnSendStudy.addEventListener('click', () => {
      const { sysInfo, scopeName, totalLabel } = getSpecs();
      const sNotes = document.getElementById('s-notes');
      if (sNotes) {
        const isEn = state.lang === 'en';
        sNotes.dataset.prefilled = '1';
        sNotes.value = isEn
          ? `2D Study Summary: ${scopeName} · ${state.sqm} m² · ${state.windows} exterior openings · Spec: ${sysInfo.labelEn} (Uw ${sysInfo.uw}, -${sysInfo.db}) · Est. schedule: ${totalLabel}. District / street in Madrid: `
          : `Estudio Técnico 2D: ${scopeName} · ${state.sqm} m² · ${state.windows} huecos exteriores · Sistema: ${sysInfo.labelEs} (Uw ${sysInfo.uw}, -${sysInfo.db}) · Plazo estimado: ${totalLabel}. Calle / barrio en Madrid: `;
      }
      const oficinas = document.getElementById('oficinas');
      if (oficinas) oficinas.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const sName = document.getElementById('s-name');
        if (sName) sName.focus();
      }, 450);
    });
  }

  // Consultation form submission (mailto + copy fallback)
  const form = document.getElementById('santero-form');
  const fmError = document.getElementById('fm-error');
  const fmSuccess = document.getElementById('fm-success');
  const okMailto = document.getElementById('ok-mailto');
  const okCopy = document.getElementById('ok-copy');
  let lastSummary = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isEn = state.lang === 'en';
      const name = (document.getElementById('s-name')?.value || '').trim();
      const phone = (document.getElementById('s-phone')?.value || '').trim();
      const email = (document.getElementById('s-email')?.value || '').trim();
      const office = document.getElementById('s-office')?.value || '';
      const notes = (document.getElementById('s-notes')?.value || '').trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fmError) {
          fmError.hidden = false;
          fmError.textContent = isEn
            ? 'Please enter your name and a valid email address so our Madrid technical desk can reply.'
            : 'Por favor, indique su nombre y un correo electrónico válido para confirmar la visita técnica.';
        }
        return;
      }

      if (fmError) fmError.hidden = true;

      const subject = isEn
        ? `Technical Visit Request — ${name} (${state.sqm} m² Madrid)`
        : `Solicitud de Visita Técnica y Medición — ${name} (${state.sqm} m²)`;

      lastSummary = [
        `Nombre / Name: ${name}`,
        `Teléfono / Phone: ${phone || '—'}`,
        `Email: ${email}`,
        `Estudio: ${office}`,
        `Detalle / Scope: ${notes || `${state.scope} · ${state.sqm} m² · ${state.windows} huecos`}`
      ].join('\n');

      const mailtoHref = `mailto:info@aluminiosantero.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastSummary)}`;
      if (okMailto) okMailto.href = mailtoHref;
      form.hidden = true;
      if (fmSuccess) fmSuccess.hidden = false;
      window.location.href = mailtoHref;
    });
  }

  if (okCopy) {
    okCopy.addEventListener('click', () => {
      if (!lastSummary || !navigator.clipboard) return;
      navigator.clipboard.writeText(lastSummary).then(() => {
        const orig = okCopy.textContent;
        okCopy.textContent = state.lang === 'en' ? 'Copied ✓' : 'Copiado ✓';
        setTimeout(() => {
          okCopy.textContent = orig;
        }, 1800);
      });
    });
  }

  // LSSI-CE & RGPD expandable legal drawer
  const legalDrawer = document.getElementById('legal-drawer');
  const legalDrawerText = document.getElementById('legal-drawer-text');
  const btnCloseLegal = document.getElementById('btn-close-legal');

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.openLegal;
      if (!legalDrawer || !legalDrawerText) return;
      legalDrawerText.textContent = LEGAL_COPY[state.lang][key] || '';
      legalDrawer.hidden = false;
      legalDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  if (btnCloseLegal && legalDrawer) {
    btnCloseLegal.addEventListener('click', () => {
      legalDrawer.hidden = true;
    });
  }

  // Symmetric AEPD cookie consent bar
  const cookieBanner = document.getElementById('cookie-banner');
  const ckAccept = document.getElementById('ck-accept');
  const ckReject = document.getElementById('ck-reject');
  const btnReopenCookies = document.getElementById('btn-reopen-cookies');
  const CK_KEY = 'santero_aepd_cookies_v1';

  try {
    if (cookieBanner && !localStorage.getItem(CK_KEY)) {
      cookieBanner.hidden = false;
    }
  } catch (_) {
    if (cookieBanner) cookieBanner.hidden = false;
  }

  function saveCookies(choice) {
    try {
      localStorage.setItem(CK_KEY, choice);
    } catch (_) {}
    if (cookieBanner) cookieBanner.hidden = true;
  }

  if (ckAccept) ckAccept.addEventListener('click', () => saveCookies('accepted'));
  if (ckReject) ckReject.addEventListener('click', () => saveCookies('rejected'));
  if (btnReopenCookies && cookieBanner) {
    btnReopenCookies.addEventListener('click', () => {
      cookieBanner.hidden = false;
    });
  }

  // Initial render
  renderPlanner();
})();
