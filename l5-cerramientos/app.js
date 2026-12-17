/* ==========================================================================
   L-5, S.L. (L5 CERRAMIENTO DE TERRAZAS) — FLAGSHIP APPLICATION & 3D ENGINE
   Visual World #27 · Madrid, España (es-ES + EN)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. COMPLETE BILINGUAL DICTIONARY (PENINSULAR SPANISH es-ES + ENGLISH EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      page_title: 'L5 Cerramiento de Terrazas | Arquitectura en Vidrio y Aluminio en Madrid desde 1989',
      skip_link: 'Saltar al contenido principal',
      brand_title: 'Cerramiento de Terrazas',
      brand_sub: 'Fabricantes en Madrid · Desde 1989',
      nav_3d: 'Configurador 3D',
      nav_works: 'Obras en Madrid',
      nav_compare: '365 Días',
      nav_systems: 'Sistemas',
      nav_showroom: 'Salamanca',
      nav_cta: 'Estudio técnico',

      hero_notice: 'Exposición en C/ Florestán Aguilar, 9 BIS (Salamanca) · Fábrica en Arganda del Rey',
      hero_h1: 'Arquitectura móvil en vidrio y aluminio para habitar su terraza todo el año.',
      hero_lead: 'Diseñamos, fabricamos e instalamos techos móviles panorámicos, pérgolas bioclimáticas y cortinas de cristal estancas sin perfiles verticales, respetando la estética de cada fachada en Madrid.',
      hero_cta_primary: 'Configurar terraza en 3D',
      hero_cta_secondary: 'Cita en exposición',
      fact_1_dt: 'Trayectoria propia',
      fact_1_dd: '37 años como fabricantes en Madrid',
      fact_2_dt: 'Obra ejecutada',
      fact_2_dd: 'áticos, chalets y locales',
      fact_3_dt: 'Reputación verificada',
      fact_3_dd: '211 reseñas en Google',
      fact_4_dt: 'Tratamiento aluminio',
      fact_4_dd: 'Qualicoat Seaside y Qualanod',

      cfg_h2: 'Laboratorio espacial 3D en tiempo real.',
      cfg_h2_muted: 'Simule la apertura motorizada de cubierta, el plegado sin perfiles y la incidencia solar en Madrid.',
      cam_ext: 'Exterior',
      cam_int: 'Interior',
      cam_zen: 'Cenital',
      cfg_drag_hint: 'Arrastre para orbitar 360° · Rueda para acercar',
      tel_area_dt: 'Superficie habitable',
      tel_open_dt: 'Apertura de cubierta',
      tel_acoustic_dt: 'Atenuación acústica',
      tel_glass_dt: 'Composición modular',

      ctrl_sys_label: 'Sistema constructivo L5',
      sys_opt_1_title: 'T-3000N Motorizado Panorámico',
      sys_opt_1_sub: 'Cubierta deslizante 75% + Cortina E-45',
      sys_opt_2_title: 'Pérgola Bioclimática P-4500',
      sys_opt_2_sub: 'Lamas orientables 0°–135° + Cortina E-20',
      sys_opt_3_title: 'Techo Fijo Laminar + Ventana V-300',
      sys_opt_3_sub: 'Vidrio 5+5 / Fotovoltaico + Plegable S-70 RPT',

      ctrl_roof_t3000n: 'Apertura motorizada de cubierta',
      ctrl_roof_p4500: 'Orientación de lamas bioclimáticas',
      ctrl_roof_fijo70: 'Apertura ventana cenital V-300',
      ctrl_curtain_slide: 'Apertura cortinas de cristal',
      ctrl_width: 'Ancho frontal',
      ctrl_depth: 'Saliente',
      ctrl_ral_label: 'Lacado Qualicoat Seaside / Qualanod',
      ral_7016: 'RAL 7016 Antracita',
      ral_oxiron: 'Oxirón Bronce',
      ral_9016: 'RAL 9016 Blanco',
      ral_inox: 'Anodizado Inox',
      ctrl_sun_label: 'Soleamiento en Madrid e iluminación',
      sun_morning: '09:30 Este',
      sun_noon: '14:00 Cenital',
      sun_dusk: '20:00 + LED',
      cfg_export_cta: 'Enviar configuración al estudio técnico',

      works_h2: 'Obras ejecutadas en la Comunidad de Madrid.',
      works_h2_muted: 'Cuatro proyectos reales fabricados en Arganda del Rey y montados por equipos propios.',
      ch1_loc: 'Madrid Capital · Edificio de Oficinas',
      ch1_title: 'Cubierta estructural con ventana V-300 y carpintería COR 70 HO RPT',
      ch1_desc: 'Transformación de azotea corporativa en sala polivalente climatizada combinando techo fijo de vidrio laminar, panel autoportante de 125 mm e iluminación LED integrada en perfilería.',
      ch2_loc: 'Sierra Noroeste de Madrid · Pabellón de Piscina',
      ch2_title: 'Cerramiento panorámico en aluminio antracita y hojas sin perfiles',
      ch2_desc: 'Integración sobre mampostería de granito que habilita el salón exterior frente a la piscina los 365 días del año con apertura perimetral completa en verano.',
      ch3_loc: 'Majadahonda · Terraza de Vivienda',
      ch3_title: 'Vidrio laminar de seguridad 5+5 y hojas abatibles de 10 mm',
      ch3_desc: 'Transición continua entre salón interior y terraza ajardinada mediante hojas de vidrio templado apilables en extremo y perfilería en gris antracita con canalización oculta.',
      ch4_loc: 'Boadilla del Monte · Porche Unifamiliar',
      ch4_title: 'Frente plegable Serie S-35 con doble acristalamiento y guía enrasada',
      ch4_desc: 'Apertura total hacia la zona de piscina sin obstáculo en el paso gracias a la guía inferior empotrada a ras de solado y cierre hermético frente al viento invernal.',
      tab_1_city: 'Madrid Capital',
      tab_1_sys: 'Oficinas · COR 70 RPT',
      tab_2_city: 'Sierra de Madrid',
      tab_2_sys: 'Piscina · Panorámico',
      tab_3_city: 'Majadahonda',
      tab_3_sys: 'Laminar 5+5 + E-45',
      tab_4_city: 'Boadilla del Monte',
      tab_4_sys: 'Plegable Serie S-35',

      comp_h2: 'Un mismo porche en apertura de verano y en cierre estanco de invierno.',
      comp_h2_muted: 'Obra real en San Agustín del Guadalix fotografiada en sus dos estados operativos.',
      comp_p1: 'En esta vivienda unifamiliar de San Agustín del Guadalix integramos un techo móvil motorizado T-3000N Panorámico en acabado Oxirón, cortinas abatibles Serie E-45, un paño fijo lateral en vidrio mate para privacidad con la parcela colindante y toldo palillero interior.',
      comp_p2: 'Deslice el divisor sobre la fotografía real de obra para comprobar cómo las hojas de cristal templado desaparecen apiladas en un extremo durante el verano y sellan por completo el perímetro frente a lluvia, frío y ruido exterior en invierno.',
      comp_btn_open: 'Ver abierto',
      comp_btn_50: '50 / 50',
      comp_btn_closed: 'Ver cerrado estanco',
      comp_spec_1_dt: 'Cubierta instalada',
      comp_spec_1_dd: 'Techo móvil T-3000N Panorámico + Toldo interior',
      comp_spec_2_dt: 'Cerramiento vertical',
      comp_spec_2_dd: 'Cortina abatible Serie E-45 + Fijo lateral vidrio mate',
      comp_spec_3_dt: 'Estanqueidad',
      comp_spec_3_dd: 'Juntas discretas anti-lluvia y evacuación oculta en pilares',
      ba_tag_closed: 'Invierno · Cierre estanco',
      ba_tag_open: 'Verano · Apertura libre',

      sys_h2: 'Ingeniería propia en seis familias constructivas.',
      sys_h2_muted: 'Fabricación a medida sin intermediarios para viviendas particulares, arquitectos y hostelería.',
      fam_1_title: 'Cortinas de Cristal sin Perfiles',
      fam_1_desc: 'Sistemas correderos, abatibles y apilables en vidrio templado de 10 mm que no alteran la estética de la fachada del edificio y permiten apertura panorámica total.',
      fam_2_title: 'Techos Móviles Motorizados y Manuales',
      fam_2_desc: 'Cubiertas deslizantes con apertura de hasta el 75% de la superficie, disponibles en vidrio de control solar, laminar de seguridad, policarbonato o panel sándwich.',
      fam_3_title: 'Pérgolas Bioclimáticas Orientables y Retráctiles',
      fam_3_desc: 'Lamas de aluminio extruido motorizadas para regular ventilación natural, radiación solar y sellado pluvial hermético con iluminación perimetral integrada.',
      fam_4_title: 'Techos Fijos y Vidrio Fotovoltaico',
      fam_4_desc: 'Ampliaciones permanentes de vivienda con aislamiento termoacústico continuo o generación solar integrada en vidrio estructural.',
      fam_5_title: 'Suelo Pisable Estructural para Patios Ingleses',
      fam_5_desc: 'Cubrición transitable de alta resistencia mecánica que multiplica la entrada de luz natural a plantas inferiores manteniendo seguridad antideslizante.',
      fam_6_title: 'Puertas Plegables y Carpintería Minimalista RPT',
      fam_6_desc: 'Ventanales elevables, correderos minimalistas y hojas plegables con rotura de puente térmico para máximo aislamiento energético en invierno y verano.',
      sys_prev_app_k: 'Aplicación habitual',
      sys_prev_spec_k: 'Especificación clave',
      sys_prev_cta: 'Solicitar desglose técnico de esta serie',

      proof_h2: 'Fábrica en Arganda del Rey y exposición en Salamanca.',
      proof_h2_muted: 'Control directo desde la extrusión y el corte hasta el montaje limpio en su vivienda.',
      fac_1_title: 'Exposición Barrio de Salamanca',
      fac_1_tag: 'Atención con cita previa',
      fac_1_hours: 'Lunes a Jueves: 09:00–14:00 y 16:00–19:00 · Viernes: 09:00–16:00',
      fac_1_note: 'Pruebe en persona el deslizamiento real de los techos móviles T-3000N, los herrajes de las cortinas E-45 y los muestrarios de vidrio y aluminio lacado.',
      fac_2_title: 'Fábrica Propia L-5, S.L.',
      fac_2_tag: 'Desde 1989 · Producción propia',
      fac_2_hours: 'Ingeniería, mecanizado a medida y servicio posventa directo de fábrica',
      cert_caption: 'Sellos oficiales Qualicoat Seaside y Qualanod frente a corrosión e intemperie',
      rev_summary: 'Basado en 211 reseñas verificadas en Google Maps (Madrid)',
      rev_maps_link: 'Ver ficha en Google Maps',
      rev_1_text: '“Encargamos el cerramiento de nuestra terraza al equipo de Pablo y Sonia, y no podemos estar más contentos con el cambio. Consiguiendo un aislamiento excelente que se nota muchísimo en el día a día. Han transformado el espacio sumándole a nuestra casa una habitación extra donde ahora pasamos tiempo en todas las épocas del año.”',
      rev_2_text: '“L5 Cerramiento de terrazas ha realizado un trabajo excepcional en mi casa. Han ejecutado el trabajo en el tiempo previsto; me ha llamado la atención la limpieza y cuidado en la realización del cerramiento, adoptando las medidas de protección necesarias. Agradezco la tranquilidad de los tres profesionales y a Pablo por su supervisión.”',
      rev_3_text: '“I just had a project done with L5 and I am extremely satisfied with the outcome. Pablo will explain everything before starting the works. Muy profesionales y adaptables, un resultado espectacular.”',
      rev_verified: 'Reseña verificada en Google',

      quote_h2: 'Solicite su estudio técnico o agende visita en Salamanca.',
      quote_h2_muted: 'Atendemos a particulares, estudios de arquitectura y proyectos de hostelería en toda la Comunidad de Madrid.',
      cd_showroom_dt: 'Exposición central (Salamanca)',
      cd_factory_dt: 'Planta de fabricación',
      cd_phone_dt: 'Teléfono técnico y citas',
      cd_email_dt: 'Correo corporativo',
      proc_1_t: 'Cita en exposición y medición en obra',
      proc_1_d: 'Evaluamos orientación solar, evacuación de aguas, cargas y normativa estética de la fachada.',
      proc_2_t: 'Fabricación propia a medida en Arganda',
      proc_2_d: 'Corte, mecanizado y ensamblaje sin intermediarios con trazabilidad total de vidrio y perfilería.',
      proc_3_t: 'Instalación limpia y posventa directa',
      proc_3_d: 'Montaje con protección integral de la vivienda por plantilla propia de L-5, S.L.',

      f_name_label: 'Nombre o estudio de arquitectura *',
      f_name_ph: 'Ej. Carlos Mendoza / Estudio',
      f_phone_label: 'Teléfono de contacto *',
      f_email_label: 'Correo electrónico *',
      f_zone_label: 'Municipio o distrito en Madrid *',
      f_zone_ph: 'Ej. Salamanca, Pozuelo, Las Rozas',
      f_space_label: 'Tipología del espacio',
      opt_atico: 'Terraza de ático',
      opt_porche: 'Porche de chalet / jardín',
      opt_terraza: 'Terraza de vivienda',
      opt_patio: 'Patio inglés (cristal pisable)',
      opt_b2b: 'Hostelería / Sede corporativa',
      f_mode_label: 'Modalidad preferida',
      opt_visit: 'Cita en Exposición Salamanca',
      opt_remote: 'Estudio técnico con medidas',
      opt_arch: 'Colaboración Arquitectura / Obra',
      f_spec_label: 'Configuración 3D y dimensiones aproximadas',
      f_notes_label: 'Detalles del proyecto',
      f_notes_ph: 'Orientación, planta, si busca aislamiento térmico total o apertura motorizada...',
      rgpd_consent: 'He leído y acepto la Política de Privacidad para la gestión de mi solicitud técnica o cita previa.',
      rgpd_layer1: '<strong>Información básica RGPD / LOPDGDD:</strong> Responsable: <strong>L-5, S.L.</strong> (CIF B-79104642 · C/ Florestán Aguilar, 9 BIS, 28028 Madrid). Finalidad: atender su solicitud de estudio técnico o cita en exposición. Legitimación: consentimiento del interesado (Art. 6.1.a RGPD). Destinatarios: no se cederán datos a terceros salvo obligación legal. Derechos: acceso, rectificación, supresión y oposición en info@l5sl.com.',
      f_submit: 'Preparar solicitud para info@l5sl.com',
      f_direct_note: 'Respuesta directa del equipo técnico en horario L–V.',
      f_ok_title: 'Solicitud técnica preparada para L-5, S.L.',
      f_ok_desc: 'Se ha abierto su cliente de correo con la especificación completa dirigida a info@l5sl.com. También puede confirmar cita inmediata en el +34 91 309 06 43.',
      f_err_fields: 'Por favor, complete su nombre, teléfono, correo electrónico y municipio en Madrid.',
      f_err_rgpd: 'Para continuar conforme al RGPD / LOPDGDD, marque la aceptación de la Política de Privacidad.',

      ft_tagline: 'L-5, S.L. · CIF B-79104642 · Fabricantes e instaladores de cerramientos arquitectónicos de aluminio y cristal en Madrid desde 1989.',
      ft_col_sys: 'Sistemas propios',
      ft_s1: 'Cortinas de cristal E-20 / E-45 / Área-45',
      ft_s2: 'Techos móviles T-3000N Panorámico y T-5000',
      ft_s3: 'Pérgolas bioclimáticas P-3000 y P-4500',
      ft_s4: 'Techos fijos, fotovoltaicos y cristal pisable',
      ft_s5: 'Puertas plegables S-70 RPT y COR Vision',
      ft_col_loc: 'Sedes en Madrid',
      ft_exp_lbl: 'Exposición:',
      ft_fab_lbl: 'Fábrica:',
      ft_hours: 'L–J 09:00–14:00 / 16:00–19:00 · V 09:00–16:00',
      ft_rights: 'Todos los derechos reservados. Fotografías de obras reales ejecutadas por L-5, S.L. en Madrid.',
      leg_aviso: 'Aviso Legal (LSSI-CE)',
      leg_priv: 'Política de Privacidad',
      leg_cookies: 'Política de Cookies (AEPD)',

      cookie_text: '<strong>Privacidad y Cookies (Guía AEPD):</strong> Utilizamos cookies técnicas estrictamente necesarias y, únicamente bajo su consentimiento expreso, cookies analíticas de medición. No aplicamos consentimiento por continuar navegando.',
      cookie_reject: 'Rechazar',
      cookie_accept: 'Aceptar analíticas'
    },

    en: {
      page_title: 'L5 Terrace Enclosures | Kinetic Glass & Aluminum Architecture in Madrid since 1989',
      skip_link: 'Skip to main content',
      brand_title: 'Terrace Enclosures',
      brand_sub: 'Manufacturers in Madrid · Since 1989',
      nav_3d: '3D Configurator',
      nav_works: 'Madrid Projects',
      nav_compare: '365-Day Proof',
      nav_systems: 'Systems',
      nav_showroom: 'Salamanca Showroom',
      nav_cta: 'Technical Study',

      hero_notice: 'Showroom at C/ Florestán Aguilar, 9 BIS (Salamanca) · Factory in Arganda del Rey',
      hero_h1: 'Kinetic glass and aluminum architecture to inhabit your terrace all year round.',
      hero_lead: 'We design, manufacture, and install motorized panoramic roofs, bioclimatic pergolas, and frameless watertight glass curtains, respecting every building facade across Madrid.',
      hero_cta_primary: 'Configure Terrace in 3D',
      hero_cta_secondary: 'Book Showroom Visit',
      fact_1_dt: 'In-house heritage',
      fact_1_dd: '37 years manufacturing in Madrid',
      fact_2_dt: 'Completed works',
      fact_2_dd: 'penthouses, villas & hospitality',
      fact_3_dt: 'Verified reputation',
      fact_3_dd: '211 Google reviews',
      fact_4_dt: 'Aluminum certification',
      fact_4_dd: 'Qualicoat Seaside & Qualanod',

      cfg_h2: 'Real-time 3D spatial laboratory.',
      cfg_h2_muted: 'Simulate motorized roof travel, frameless perimeter stacking, and Madrid sun exposure.',
      cam_ext: 'Exterior',
      cam_int: 'Interior',
      cam_zen: 'Top Plan',
      cfg_drag_hint: 'Drag to orbit 360° · Scroll to zoom',
      tel_area_dt: 'Habitable floor area',
      tel_open_dt: 'Roof aperture',
      tel_acoustic_dt: 'Acoustic attenuation',
      tel_glass_dt: 'Modular breakdown',

      ctrl_sys_label: 'L5 engineering system',
      sys_opt_1_title: 'T-3000N Motorized Panoramic Roof',
      sys_opt_1_sub: '75% sliding glass roof + E-45 Curtain',
      sys_opt_2_title: 'P-4500 Bioclimatic Pergola',
      sys_opt_2_sub: '0°–135° rotating louvers + E-20 Curtain',
      sys_opt_3_title: 'Fixed Laminated Roof + V-300 Vent',
      sys_opt_3_sub: '5+5 / Photovoltaic glass + S-70 Thermal Bi-Fold',

      ctrl_roof_t3000n: 'Motorized roof aperture',
      ctrl_roof_p4500: 'Bioclimatic louver tilt angle',
      ctrl_roof_fijo70: 'V-300 skylight hatch opening',
      ctrl_curtain_slide: 'Frameless glass curtain opening',
      ctrl_width: 'Front width',
      ctrl_depth: 'Projection',
      ctrl_ral_label: 'Qualicoat Seaside / Qualanod finish',
      ral_7016: 'RAL 7016 Anthracite',
      ral_oxiron: 'Oxirón Textured Bronze',
      ral_9016: 'RAL 9016 Pure White',
      ral_inox: 'Natural Anodized Inox',
      ctrl_sun_label: 'Madrid solar path & lighting',
      sun_morning: '09:30 East',
      sun_noon: '14:00 Zenith',
      sun_dusk: '20:00 + LED',
      cfg_export_cta: 'Load 3D configuration into technical study',

      works_h2: 'Executed architecture across Madrid.',
      works_h2_muted: 'Four real installations manufactured in Arganda del Rey and fitted by our own crews.',
      ch1_loc: 'Central Madrid · Corporate Headquarters',
      ch1_title: 'Structural skylight roof with V-300 hatch & COR 70 HO thermal break',
      ch1_desc: 'Corporate rooftop transformed into a climate-controlled multipurpose hall combining laminated safety glass, 125 mm self-supporting panels, and integrated rafter LED lighting.',
      ch2_loc: 'Northwest Madrid Sierra · Poolside Pavilion',
      ch2_title: 'Anthracite aluminum structure & frameless glass curtains',
      ch2_desc: 'Granite-masonry integration turning a poolside lounge into a 365-day room with complete perimeter stacking in summer.',
      ch3_loc: 'Majadahonda · Private Terrace',
      ch3_title: '5+5 laminated safety glass roof & 10 mm folding tempered panels',
      ch3_desc: 'Seamless indoor-outdoor continuity using corner-stacking tempered glass sheets and anthracite profiles with concealed rainwater drainage.',
      ch4_loc: 'Boadilla del Monte · Poolside Villa Porch',
      ch4_title: 'Serie S-35 bi-fold glazing with double glass & flush recessed track',
      ch4_desc: 'Full span opening toward the swimming pool with zero trip threshold thanks to the recessed bottom guide and hermetic winter sealing.',
      tab_1_city: 'Madrid HQ',
      tab_1_sys: 'Offices · COR 70 RPT',
      tab_2_city: 'Madrid Sierra',
      tab_2_sys: 'Poolside · Panoramic',
      tab_3_city: 'Majadahonda',
      tab_3_sys: 'Laminated 5+5 + E-45',
      tab_4_city: 'Boadilla del Monte',
      tab_4_sys: 'Bi-Fold Serie S-35',

      comp_h2: 'The exact same porch fully open in summer and sealed tight in winter.',
      comp_h2_muted: 'Real residential project in San Agustín del Guadalix photographed in both states.',
      comp_p1: 'For this villa in San Agustín del Guadalix, we engineered a T-3000N Motorized Panoramic glass roof in Oxirón bronze, Serie E-45 folding glass curtains, a frosted lateral privacy glass wall, and an interior retractable shade.',
      comp_p2: 'Drag the divider across the real job-site photograph to inspect how the 10 mm tempered glass panels stack cleanly out of sight in summer and seal hermetically against rain, wind, and winter cold.',
      comp_btn_open: 'View open',
      comp_btn_50: '50 / 50',
      comp_btn_closed: 'View sealed tight',
      comp_spec_1_dt: 'Installed roof',
      comp_spec_1_dd: 'T-3000N Panoramic Sliding Roof + Interior shade',
      comp_spec_2_dt: 'Perimeter glazing',
      comp_spec_2_dd: 'Serie E-45 folding curtain + Frosted lateral privacy panel',
      comp_spec_3_dt: 'Weatherproofing',
      comp_spec_3_dd: 'Discreet weather seals & concealed column drainage',
      ba_tag_closed: 'Winter · Hermetic seal',
      ba_tag_open: 'Summer · Open air',

      sys_h2: 'In-house engineering across six structural families.',
      sys_h2_muted: 'Custom-built without middlemen for homeowners, architects, and hospitality terraces.',
      fam_1_title: 'Frameless Glass Curtains',
      fam_1_desc: 'Sliding, folding, and corner-stacking 10 mm tempered glass systems that preserve building facade rules while enabling full panoramic opening.',
      fam_2_title: 'Motorized & Manual Sliding Roofs',
      fam_2_desc: 'Telescopic roofs opening up to 75% of the span, engineered in solar-control glass, safety laminate, polycarbonate, or insulated sandwich panels.',
      fam_3_title: 'Orientable & Retractable Bioclimatic Pergolas',
      fam_3_desc: 'Motorized extruded aluminum louvers regulating natural airflow, solar shading, and watertight rain drainage with integrated perimeter LEDs.',
      fam_4_title: 'Fixed Glass & Photovoltaic Skylight Roofs',
      fam_4_desc: 'Permanent living-space extensions featuring continuous thermal-acoustic insulation or structural solar-generating photovoltaic glass.',
      fam_5_title: 'Walkable Structural Glass Floors',
      fam_5_desc: 'High-load 10+10+6 mm anti-slip laminated glass coverings for English courtyards that flood lower floors with natural daylight.',
      fam_6_title: 'Thermal-Break Bi-Fold & Minimalist Glazing',
      fam_6_desc: 'Lift-and-slide, ultra-slim COR Vision frames, and thermal-break folding doors built for maximum year-round energy efficiency.',
      sys_prev_app_k: 'Primary application',
      sys_prev_spec_k: 'Key specification',
      sys_prev_cta: 'Request technical breakdown for this series',

      proof_h2: 'Factory in Arganda del Rey and showroom in Salamanca.',
      proof_h2_muted: 'End-to-end quality control from aluminum machining to spotless installation at home.',
      fac_1_title: 'Barrio de Salamanca Showroom',
      fac_1_tag: 'Visits by appointment',
      fac_1_hours: 'Mon–Thu: 09:00–14:00 & 16:00–19:00 · Fri: 09:00–16:00',
      fac_1_note: 'Test full-scale T-3000N motorized sliding roofs, E-45 glass hardware, and certified RAL aluminum finishes in person.',
      fac_2_title: 'L-5, S.L. Manufacturing Plant',
      fac_2_tag: 'Since 1989 · Own production',
      fac_2_hours: 'Engineering, bespoke CNC machining, and direct factory after-sales support',
      cert_caption: 'Official Qualicoat Seaside and Qualanod European architectural durability seals',
      rev_summary: 'Based on 211 verified Google Maps reviews (Madrid)',
      rev_maps_link: 'View on Google Maps',
      rev_1_text: '“We entrusted our terrace enclosure to Pablo and Sonia’s team and could not be happier. Outstanding insulation you feel every day—they added a true year-round room to our home.”',
      rev_2_text: '“L5 delivered exceptional craftsmanship on schedule. Their cleanliness, care, and protective measures inside the house stood out, along with Pablo’s direct technical supervision.”',
      rev_3_text: '“I just had a project done with L5 and I am extremely satisfied with the outcome. Pablo will explain everything before starting the works. Highly professional and adaptable.”',
      rev_verified: 'Verified Google Review',

      quote_h2: 'Request a technical study or book a Salamanca showroom visit.',
      quote_h2_muted: 'Serving private residences, architecture practices, and hospitality venues across Greater Madrid.',
      cd_showroom_dt: 'Central Showroom (Salamanca)',
      cd_factory_dt: 'Manufacturing Plant',
      cd_phone_dt: 'Technical desk & appointments',
      cd_email_dt: 'Corporate email',
      proc_1_t: 'Showroom consultation & laser site survey',
      proc_1_d: 'We assess solar orientation, rainwater evacuation, structural loads, and community facade guidelines.',
      proc_2_t: 'Bespoke factory production in Arganda',
      proc_2_d: 'Direct cutting, machining, and assembly without subcontractors and full glass/profile traceability.',
      proc_3_t: 'Spotless installation & direct after-sales',
      proc_3_d: 'Fitted with full interior home protection by L-5, S.L.’s own technical staff.',

      f_name_label: 'Full name or architecture studio *',
      f_name_ph: 'e.g. Carlos Mendoza / Studio',
      f_phone_label: 'Phone number *',
      f_email_label: 'Email address *',
      f_zone_label: 'District or municipality in Madrid *',
      f_zone_ph: 'e.g. Salamanca, Pozuelo, Las Rozas',
      f_space_label: 'Space typology',
      opt_atico: 'Penthouse terrace',
      opt_porche: 'Villa porch / garden pavilion',
      opt_terraza: 'Apartment terrace',
      opt_patio: 'English courtyard (walkable glass)',
      opt_b2b: 'Hospitality / Corporate headquarters',
      f_mode_label: 'Preferred next step',
      opt_visit: 'Salamanca Showroom Appointment',
      opt_remote: 'Technical Study with Dimensions',
      opt_arch: 'Trade Collaboration (Architect / Builder)',
      f_spec_label: 'Selected 3D configuration & approximate dimensions',
      f_notes_label: 'Project notes',
      f_notes_ph: 'Orientation, floor level, full thermal break or motorized roof preferences...',
      rgpd_consent: 'I have read and accept the Privacy Policy so L-5, S.L. can process my technical inquiry or appointment.',
      rgpd_layer1: '<strong>GDPR / LOPDGDD Basic Notice:</strong> Controller: <strong>L-5, S.L.</strong> (Tax ID CIF B-79104642 · C/ Florestán Aguilar, 9 BIS, 28028 Madrid). Purpose: handling your technical estimate or showroom appointment. Legal basis: explicit user consent (Art. 6.1.a GDPR). Recipients: no third-party transfers except legal obligation. Rights: access, rectification, erasure, and objection via info@l5sl.com.',
      f_submit: 'Prepare inquiry for info@l5sl.com',
      f_direct_note: 'Direct reply from our Madrid engineering desk Mon–Fri.',
      f_ok_title: 'Technical inquiry prepared for L-5, S.L.',
      f_ok_desc: 'Your mail client has opened with your complete specification addressed to info@l5sl.com. You may also confirm an appointment immediately at +34 91 309 06 43.',
      f_err_fields: 'Please enter your name, phone number, email address, and location in Madrid.',
      f_err_rgpd: 'Please accept the GDPR Privacy Policy checkbox before sending your request.',

      ft_tagline: 'L-5, S.L. · Tax ID CIF B-79104642 · Manufacturers and installers of architectural glass and aluminum enclosures in Madrid since 1989.',
      ft_col_sys: 'Proprietary systems',
      ft_s1: 'E-20 / E-45 / Área-45 frameless glass curtains',
      ft_s2: 'T-3000N Panoramic & T-5000 sliding roofs',
      ft_s3: 'P-3000 & P-4500 bioclimatic pergolas',
      ft_s4: 'Fixed, photovoltaic & walkable glass roofs',
      ft_s5: 'S-70 thermal bi-fold & COR Vision glazing',
      ft_col_loc: 'Madrid facilities',
      ft_exp_lbl: 'Showroom:',
      ft_fab_lbl: 'Factory:',
      ft_hours: 'Mon–Thu 09:00–14:00 / 16:00–19:00 · Fri 09:00–16:00',
      ft_rights: 'All rights reserved. Photographs depict real projects executed by L-5, S.L. in Madrid.',
      leg_aviso: 'Legal Notice (LSSI-CE)',
      leg_priv: 'Privacy Policy (GDPR)',
      leg_cookies: 'Cookie Policy (AEPD)',

      cookie_text: '<strong>Privacy & Cookies (Spanish AEPD Standard):</strong> We use strictly necessary technical cookies and, only upon your explicit opt-in, analytics cookies. Continuing to browse never implies consent.',
      cookie_reject: 'Reject',
      cookie_accept: 'Accept analytics'
    }
  };

  const SYSTEMS_CATALOG = [
    {
      img: 'assets/l5-panoramico-2560.jpg',
      series: 'Cortinas de Cristal sin Perfiles (Series E-20 · E-45 · Área-45)',
      seriesEn: 'Frameless Glass Curtains (Series E-20 · E-45 · Área-45)',
      appEs: 'Áticos, terrazas residenciales con vistas y fachadas sujetas a estética comunitaria',
      appEn: 'Penthouses, scenic residential terraces, and strict HOA building facades',
      specEs: 'Vidrio templado 10 mm · Guía inferior empotrable · Sin perfiles verticales',
      specEn: '10 mm tempered safety glass · Flush recessed bottom track · Zero vertical mullions'
    },
    {
      img: 'assets/obra-campodon-1.jpg',
      series: 'Techos Móviles Motorizados (Series T-3000N Panorámico · T-5000)',
      seriesEn: 'Motorized Sliding Roofs (Series T-3000N Panoramic · T-5000)',
      appEs: 'Porches de vivienda, áticos durante todo el año y terrazas gastronómicas',
      appEn: 'Year-round villa porches, rooftop terraces, and fine-dining patios',
      specEs: 'Apertura motorizada hasta 75% · Vidrio control solar, laminar o panel sándwich',
      specEn: 'Up to 75% motorized opening · Solar-control glass, safety laminate, or insulated panel'
    },
    {
      img: 'assets/obra-las-rozas-atico.jpg',
      series: 'Pérgolas Bioclimáticas (Series P-3000 · P-4500 Orientable y Retráctil)',
      seriesEn: 'Bioclimatic Pergolas (Series P-3000 · P-4500 Orientable & Retractable)',
      appEs: 'Jardines, zonas junto a piscina y espacios exteriores independientes o adosados',
      appEn: 'Gardens, poolside lounges, and freestanding or wall-mounted outdoor rooms',
      specEs: 'Lamas orientables motorizadas · Evacuación pluvial interna · LED perimetral',
      specEn: 'Motorized rotating aluminum louvers · Concealed gutter drainage · Integrated LED'
    },
    {
      img: 'assets/obra-las-tablas-1.jpg',
      series: 'Techos Fijos de Vidrio, Panel 125 mm y Vidrio Fotovoltaico',
      seriesEn: 'Fixed Glass, 125 mm Insulated Panel & Photovoltaic Skylight Roofs',
      appEs: 'Ampliación permanente de salones, despachos en ático y cerramientos corporativos',
      appEn: 'Permanent living-room extensions, penthouse studios, and corporate rooftops',
      specEs: 'Vidrio laminar 5+5 / Fotovoltaico · Panel autoportante 125 mm · Opción ventana V-300',
      specEn: '5+5 laminated or Photovoltaic glass · 125 mm structural panel · Optional V-300 hatch'
    },
    {
      img: 'assets/obra-arganda-pisable.jpg',
      series: 'Suelo Pisable Estructural 10+10+6 mm (Patios Ingleses)',
      seriesEn: 'Walkable 10+10+6 mm Structural Glass Floors (English Courtyards)',
      appEs: 'Cubrición transitable de patios ingleses y lucernarios a nivel de pavimento',
      appEn: 'Walkable courtyard skylights multiplying daylight into lower residential levels',
      specEs: 'Triple vidrio 10+10+6 mm templado antideslizante · Alta capacidad portante',
      specEn: 'Triple 10+10+6 mm anti-slip tempered laminate · Heavy structural load rating'
    },
    {
      img: 'assets/obra-boadilla-1.jpg',
      series: 'Puertas Plegables y Carpintería Minimalista (Serie-70 RPT · COR Vision · COR 4600)',
      seriesEn: 'Thermal-Break Bi-Fold & Minimalist Glazing (Serie-70 RPT · COR Vision · COR 4600)',
      appEs: 'Conexión salón-jardín con aislamiento térmico máximo y paso libre total',
      appEn: 'Living-to-garden openings demanding maximum thermal break and flush thresholds',
      specEs: 'Rotura de puente térmico (RPT) · Doble vidrio bajo emisivo · Guía enrasada',
      specEn: 'Full Thermal Break (RPT) · Low-E argon double glazing · Flush floor track'
    }
  ];

  const LEGAL_DOCS = {
    es: {
      aviso: {
        title: 'Aviso Legal · LSSI-CE (Ley 34/2002, Art. 10)',
        html: `
          <h4>1. Datos identificativos del titular</h4>
          <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos identificativos de la entidad titular:</p>
          <p><strong>Denominación social:</strong> L-5, S.L. (L5 Cerramiento de Terrazas)<br>
          <strong>CIF / NIF:</strong> B-79104642<br>
          <strong>Domicilio social y exposición:</strong> Calle de Florestán Aguilar, Nº 9 BIS, 28028 Madrid (España)<br>
          <strong>Centro de fabricación:</strong> Calle Abedul, 15–17–19, 28500 Arganda del Rey, Madrid<br>
          <strong>Teléfono:</strong> +34 91 309 06 43 · <strong>Correo electrónico:</strong> info@l5sl.com</p>
          <h4>2. Objeto y propiedad intelectual</h4>
          <p>El presente espacio técnico muestra los sistemas propios de fabricación e instalación de cerramientos arquitectónicos de L-5, S.L., así como fotografías de obras reales ejecutadas por la compañía en la Comunidad de Madrid. Queda prohibida su reproducción total o parcial sin autorización expresa de L-5, S.L.</p>
          <h4>3. Legislación aplicable</h4>
          <p>Las relaciones establecidas a través de este portal se rigen por la normativa española vigente y la jurisdicción de los Juzgados y Tribunales de Madrid.</p>`
      },
      privacidad: {
        title: 'Política de Privacidad · RGPD (UE) 2016/679 y LOPDGDD 3/2018',
        html: `
          <h4>1. Responsable del tratamiento</h4>
          <p><strong>L-5, S.L.</strong> · CIF <strong>B-79104642</strong> · Dirección postal: C/ Florestán Aguilar, Nº 9 BIS, 28028 Madrid · Correo electrónico de contacto en materia de privacidad: <strong>info@l5sl.com</strong>.</p>
          <h4>2. Finalidad y base jurídica</h4>
          <p>Los datos facilitados mediante el formulario de estudio técnico o solicitud de cita previa se tratan exclusivamente para elaborar propuestas técnicas personalizadas, coordinar visitas a la exposición o mediciones en obra, bajo el consentimiento expreso del interesado (Art. 6.1.a RGPD) y la aplicación de medidas precontractuales a petición de este (Art. 6.1.b RGPD).</p>
          <h4>3. Conservación y destinatarios</h4>
          <p>Los datos se conservarán durante el tiempo estrictamente necesario para atender su consulta y las responsabilidades legales derivadas. No se cederán datos a terceros salvo obligación legal.</p>
          <h4>4. Derechos ARSULIPO</h4>
          <p>Puede ejercer sus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición dirigiendo comunicación escrita a <strong>info@l5sl.com</strong>, así como presentar reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>`
      },
      cookies: {
        title: 'Política de Cookies · Guía AEPD vigente',
        html: `
          <h4>1. Cumplimiento estricto de la Guía de Cookies de la AEPD</h4>
          <p>De conformidad con el artículo 22.2 de la LSSI-CE y los criterios obligatorios de la Agencia Española de Protección de Datos (AEPD), este sitio <strong>no utiliza la opción de “continuar navegando”</strong> como forma de consentimiento y presenta botones de <strong>Aceptar</strong> y <strong>Rechazar</strong> al mismo nivel visual en primera capa.</p>
          <h4>2. Tipología de cookies</h4>
          <p><strong>Cookies técnicas (exentas):</strong> almacenan únicamente su preferencia de idioma (ES/EN) y su decisión sobre el banner de privacidad en almacenamiento local sin seguimiento publicitario.<br>
          <strong>Cookies analíticas (opcionales):</strong> solo se activan si pulsa expresamente «Aceptar analíticas», permaneciendo bloqueadas por defecto.</p>`
      }
    },
    en: {
      aviso: {
        title: 'Legal Notice · Spanish LSSI-CE Act (Law 34/2002, Art. 10)',
        html: `
          <h4>1. Corporate Identification</h4>
          <p>Pursuant to Article 10 of Spain’s Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the owner of this website is:</p>
          <p><strong>Legal Entity:</strong> L-5, S.L. (L5 Cerramiento de Terrazas)<br>
          <strong>Spanish Tax ID (CIF):</strong> B-79104642<br>
          <strong>Registered Office & Showroom:</strong> Calle de Florestán Aguilar, 9 BIS, 28028 Madrid, Spain<br>
          <strong>Manufacturing Plant:</strong> Calle Abedul, 15–17–19, 28500 Arganda del Rey, Madrid, Spain<br>
          <strong>Telephone:</strong> +34 91 309 06 43 · <strong>Email:</strong> info@l5sl.com</p>
          <h4>2. Intellectual Property</h4>
          <p>All architectural enclosure specifications and executed Madrid project photographs belong to L-5, S.L. Reproduction without written consent is prohibited.</p>`
      },
      privacidad: {
        title: 'Privacy Policy · EU GDPR 2016/679 & Spanish LOPDGDD 3/2018',
        html: `
          <h4>1. Data Controller</h4>
          <p><strong>L-5, S.L.</strong> · Tax ID CIF <strong>B-79104642</strong> · C/ Florestán Aguilar, 9 BIS, 28028 Madrid · Contact: <strong>info@l5sl.com</strong>.</p>
          <h4>2. Purpose & Legal Basis</h4>
          <p>Personal data submitted via the technical briefing form is processed solely to prepare custom architectural estimates and schedule showroom or site-survey appointments, based on explicit consent (Art. 6.1.a GDPR) and pre-contractual steps requested by you (Art. 6.1.b GDPR).</p>
          <h4>3. Data Subject Rights</h4>
          <p>You may exercise access, rectification, erasure, restriction, portability, and objection rights at <strong>info@l5sl.com</strong>, or lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).</p>`
      },
      cookies: {
        title: 'Cookie Policy · Spanish AEPD Standard',
        html: `
          <h4>1. Explicit Opt-In Compliance</h4>
          <p>In full compliance with the Spanish AEPD Cookie Guidelines, browsing never implies consent. Equal-prominence <strong>Accept</strong> and <strong>Reject</strong> controls are provided in the first layer, and non-essential analytics remain disabled unless explicitly accepted.</p>`
      }
    }
  };

  let currentLang = 'es';
  let activeSystemPreviewIndex = 0;

  /* ------------------------------------------------------------------------
     2. HERO LINE-BY-LINE WORD-MASK ENTRANCE (ACCESSIBLE & RESIZE-SAFE)
     ------------------------------------------------------------------------ */
  let heroEntranceTimer = null;

  function runHeroEntrance() {
    const h1 = document.getElementById('heroHeading');
    if (!h1) return;

    const fullText = h1.textContent.trim();
    h1.setAttribute('aria-label', fullText);

    if (prefersReducedMotion()) {
      document.documentElement.classList.add('m-enter-done');
      return;
    }

    const words = fullText.split(/\s+/);
    h1.innerHTML = '';
    const spans = words.map((word, idx) => {
      const s = document.createElement('span');
      s.textContent = word + (idx < words.length - 1 ? ' ' : '');
      s.style.display = 'inline-block';
      s.style.whiteSpace = 'pre';
      h1.appendChild(s);
      return s;
    });

    const lines = [];
    let currentTop = null;
    let bucket = [];

    spans.forEach((sp) => {
      const top = Math.round(sp.offsetTop);
      if (currentTop === null || Math.abs(top - currentTop) <= 6) {
        currentTop = currentTop === null ? top : currentTop;
        bucket.push(sp.textContent);
      } else {
        lines.push(bucket.join(''));
        bucket = [sp.textContent];
        currentTop = top;
      }
    });
    if (bucket.length) lines.push(bucket.join(''));

    h1.innerHTML = '';
    lines.forEach((lineText, idx) => {
      const mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'hero-line-inner';
      inner.style.transitionDelay = `${Math.min(idx * 80, 240)}ms`;
      inner.textContent = lineText.trim();
      mask.appendChild(inner);
      h1.appendChild(mask);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.add('m-enter-done');
      });
    });

    clearTimeout(heroEntranceTimer);
    heroEntranceTimer = setTimeout(() => {
      h1.textContent = fullText;
      h1.removeAttribute('aria-label');
    }, 1050);
  }

  /* ------------------------------------------------------------------------
     3. REAL-TIME THREE.JS WEBGL 3D ARCHITECTURAL CONFIGURATOR
     ------------------------------------------------------------------------ */
  const cfgState = {
    sys: 't3000n', // 't3000n' | 'p4500' | 'fijo70'
    roofPct: 65,
    curtainPct: 40,
    width: 5.4,
    depth: 3.8,
    ral: '7016',
    sun: 'noon',
    camPreset: 'exterior',
    autoOrbit: !prefersReducedMotion()
  };

  const RAL_PALETTE = {
    '7016': { hex: 0x262b33, roughness: 0.42, metalness: 0.35, labelEs: 'RAL 7016 Antracita', labelEn: 'RAL 7016 Anthracite' },
    oxiron: { hex: 0x523c2f, roughness: 0.58, metalness: 0.45, labelEs: 'Oxirón Bronce', labelEn: 'Oxirón Textured Bronze' },
    '9016': { hex: 0xecece6, roughness: 0.34, metalness: 0.18, labelEs: 'RAL 9016 Blanco', labelEn: 'RAL 9016 Pure White' },
    inox: { hex: 0x9aa2ad, roughness: 0.26, metalness: 0.78, labelEs: 'Anodizado Inox', labelEn: 'Natural Anodized Inox' }
  };

  let update3DTelemetryUI = function () {};

  function initWebGLConfigurator() {
    const container = document.getElementById('webglContainer');
    const canvas = document.getElementById('l5Canvas3D');
    const fallback = document.getElementById('webglFallback');

    const sysBtns = document.querySelectorAll('.sys-option');
    const roofSlider = document.getElementById('roofSlider');
    const curtainSlider = document.getElementById('curtainSlider');
    const widthSlider = document.getElementById('widthSlider');
    const depthSlider = document.getElementById('depthSlider');
    const ralBtns = document.querySelectorAll('.ral-btn');
    const sunBtns = document.querySelectorAll('.sun-btn');
    const camBtns = document.querySelectorAll('.cam-chip');
    const orbitToggle = document.getElementById('cfgOrbitToggle');
    const iconPause = document.getElementById('iconPause');
    const iconPlay = document.getElementById('iconPlay');
    const exportBtn = document.getElementById('exportSpecBtn');

    function formatNum(val, decimals = 1) {
      const s = Number(val).toFixed(decimals);
      return currentLang === 'es' ? s.replace('.', ',') : s;
    }

    function getSystemName() {
      const names = {
        t3000n: currentLang === 'es'
          ? 'Techo Móvil T-3000N Panorámico + Cortina E-45'
          : 'T-3000N Motorized Panoramic Roof + E-45 Curtain',
        p4500: currentLang === 'es'
          ? 'Pérgola Bioclimática P-4500 Orientable + Cortina E-20'
          : 'P-4500 Bioclimatic Pergola + E-20 Curtain',
        fijo70: currentLang === 'es'
          ? 'Techo Fijo Laminar 5+5 + V-300 + Plegable S-70 RPT'
          : '5+5 Laminated Skylight + V-300 + S-70 Thermal Bi-Fold'
      };
      return names[cfgState.sys];
    }

    update3DTelemetryUI = function (alsoSyncForm) {
      const area = cfgState.width * cfgState.depth;
      const bays = Math.max(3, Math.round(cfgState.width / 1.15));
      const frontSheets = Math.max(4, Math.round(cfgState.width / 0.72));

      document.getElementById('widthOut').textContent = `${formatNum(cfgState.width, 1)} m`;
      document.getElementById('depthOut').textContent = `${formatNum(cfgState.depth, 1)} m`;
      document.getElementById('curtainOut').textContent = `${cfgState.curtainPct}%`;

      const roofLabel = document.getElementById('roofSliderLabel');
      const roofOut = document.getElementById('roofOut');
      const dict = I18N[currentLang];

      let openReadout = '';
      if (cfgState.sys === 't3000n') {
        roofLabel.textContent = dict.ctrl_roof_t3000n;
        const realOpen = Math.round(cfgState.roofPct * 0.75);
        roofOut.textContent = `${realOpen}%`;
        openReadout = currentLang === 'es' ? `${realOpen}% libre` : `${realOpen}% clear`;
      } else if (cfgState.sys === 'p4500') {
        roofLabel.textContent = dict.ctrl_roof_p4500;
        const deg = Math.round((cfgState.roofPct / 100) * 135);
        roofOut.textContent = `${deg}°`;
        openReadout = currentLang === 'es' ? `${deg}° lamas` : `${deg}° louvers`;
      } else {
        roofLabel.textContent = dict.ctrl_roof_fijo70;
        const deg = Math.round((cfgState.roofPct / 100) * 42);
        roofOut.textContent = `${deg}°`;
        openReadout = currentLang === 'es' ? `V-300 a ${deg}°` : `V-300 at ${deg}°`;
      }

      const sealedBonus = cfgState.curtainPct === 0 && cfgState.roofPct === 0 ? 4 : 0;
      const baseDb = cfgState.sys === 'fijo70' ? 35 : cfgState.sys === 't3000n' ? 32 : 29;
      const db = Math.max(22, Math.round(baseDb + sealedBonus - (cfgState.curtainPct + cfgState.roofPct) * 0.05));

      document.getElementById('telArea').textContent = `${formatNum(area, 1)} m²`;
      document.getElementById('telOpen').textContent = openReadout;
      document.getElementById('telAcoustic').textContent = `${db} dB Rw`;
      document.getElementById('telModules').textContent =
        currentLang === 'es'
          ? `${bays} calles · ${frontSheets} hojas 10 mm`
          : `${bays} bays · ${frontSheets}×10 mm panels`;

      document.getElementById('cfgHudSystem').textContent = getSystemName();

      if (alsoSyncForm) {
        const ralInfo = RAL_PALETTE[cfgState.ral];
        const ralLabel = currentLang === 'es' ? ralInfo.labelEs : ralInfo.labelEn;
        const fSpec = document.getElementById('fSpec');
        if (fSpec) {
          fSpec.value = `${getSystemName()} · ${formatNum(cfgState.width, 1)} × ${formatNum(cfgState.depth, 1)} m (${formatNum(area, 1)} m²) · ${ralLabel}`;
        }
      }
    };

    update3DTelemetryUI(true);

    // Check WebGL & THREE support
    let renderer = null;
    if (window.THREE && canvas) {
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: canvas,
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false
        });
      } catch (err) {
        renderer = null;
      }
    }

    if (!renderer) {
      if (canvas) canvas.hidden = true;
      if (fallback) fallback.hidden = false;
    }

    let rebuildPavilion = function () {};
    let applyLightingPreset = function () {};
    let setCameraTargetPreset = function () {};

    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.ACESFilmicToneMapping !== undefined) {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
      }

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x141a24);
      scene.fog = new THREE.Fog(0x141a24, 15, 34);

      const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 60);

      // Orbit spherical state
      const orbit = {
        theta: 0.66,
        phi: 1.18,
        radius: 9.4,
        targetTheta: 0.66,
        targetPhi: 1.18,
        targetRadius: 9.4,
        lookAt: new THREE.Vector3(0, 1.18, 0.25),
        targetLookAt: new THREE.Vector3(0, 1.18, 0.25),
        dragging: false,
        lastX: 0,
        lastY: 0
      };

      // Lights
      const hemiLight = new THREE.HemisphereLight(0xdbe8ff, 0x3a352d, 0.72);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight(0xfff4e2, 1.45);
      sunLight.position.set(6.5, 9.5, 5.5);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.camera.near = 1;
      sunLight.shadow.camera.far = 28;
      sunLight.shadow.camera.left = -7.5;
      sunLight.shadow.camera.right = 7.5;
      sunLight.shadow.camera.top = 7.5;
      sunLight.shadow.camera.bottom = -7.5;
      sunLight.shadow.bias = -0.0008;
      scene.add(sunLight);

      const warmInteriorLight = new THREE.PointLight(0xffb86b, 0.85, 8.5);
      warmInteriorLight.position.set(0, 2.0, -1.6);
      scene.add(warmInteriorLight);

      const rafterLedLight = new THREE.PointLight(0xffcf96, 0.0, 9.5);
      rafterLedLight.position.set(0, 2.35, 0.4);
      scene.add(rafterLedLight);

      // Shared materials
      const aluMat = new THREE.MeshStandardMaterial({
        color: RAL_PALETTE[cfgState.ral].hex,
        roughness: RAL_PALETTE[cfgState.ral].roughness,
        metalness: RAL_PALETTE[cfgState.ral].metalness
      });

      const glassRoofMat = new THREE.MeshPhysicalMaterial
        ? new THREE.MeshPhysicalMaterial({
            color: 0xcbe4f8,
            transparent: true,
            opacity: 0.36,
            roughness: 0.08,
            metalness: 0.08,
            reflectivity: 0.9
          })
        : new THREE.MeshStandardMaterial({
            color: 0xcbe4f8,
            transparent: true,
            opacity: 0.36,
            roughness: 0.1
          });

      const glassCurtainMat = new THREE.MeshStandardMaterial({
        color: 0xdff0fc,
        transparent: true,
        opacity: 0.3,
        roughness: 0.07,
        metalness: 0.12
      });

      const frostedGlassMat = new THREE.MeshStandardMaterial({
        color: 0xd9e1e8,
        transparent: true,
        opacity: 0.76,
        roughness: 0.48,
        metalness: 0.05
      });

      const glassEdgeMat = new THREE.MeshBasicMaterial({
        color: 0xaed4ee,
        transparent: true,
        opacity: 0.42
      });

      const travertineMat = new THREE.MeshStandardMaterial({
        color: 0xe6e0d4,
        roughness: 0.82,
        metalness: 0.02
      });

      const plinthMat = new THREE.MeshStandardMaterial({
        color: 0xc7c0b2,
        roughness: 0.88
      });

      const groundMat = new THREE.MeshStandardMaterial({
        color: 0x1a212c,
        roughness: 0.96
      });

      const facadeBrickMat = new THREE.MeshStandardMaterial({
        color: 0x8e6b56,
        roughness: 0.86
      });

      const stuccoMat = new THREE.MeshStandardMaterial({
        color: 0xded9cf,
        roughness: 0.8
      });

      const woodTableMat = new THREE.MeshStandardMaterial({
        color: 0x9c7248,
        roughness: 0.62
      });

      const chairMat = new THREE.MeshStandardMaterial({
        color: 0x363b42,
        roughness: 0.7
      });

      const ledStripMat = new THREE.MeshBasicMaterial({
        color: 0x454c56
      });

      // Base ground plane
      const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), groundMat);
      groundPlane.rotation.x = -Math.PI / 2;
      groundPlane.position.y = -0.18;
      groundPlane.receiveShadow = true;
      scene.add(groundPlane);

      const pavilionGroup = new THREE.Group();
      scene.add(pavilionGroup);

      // Animated kinetic actors
      let kineticRoofSlides = [];
      let kineticLouvers = [];
      let kineticHatch = null;
      let kineticCurtains = [];
      let kineticRightCurtains = [];
      let currentRoofLerp = cfgState.roofPct / 100;
      let currentCurtainLerp = cfgState.curtainPct / 100;

      function clearGroup(grp) {
        while (grp.children.length > 0) {
          const child = grp.children[0];
          grp.remove(child);
          if (child.geometry) child.geometry.dispose();
        }
      }

      rebuildPavilion = function () {
        clearGroup(pavilionGroup);
        kineticRoofSlides = [];
        kineticLouvers = [];
        kineticHatch = null;
        kineticCurtains = [];
        kineticRightCurtains = [];

        const W = cfgState.width;
        const D = cfgState.depth;
        const HFront = cfgState.sys === 'p4500' ? 2.48 : 2.32;
        const HBack = cfgState.sys === 'p4500' ? 2.48 : 2.74;
        const zBack = -D / 2;
        const zFront = D / 2;

        // 1. Travertine terrace slab + garden step
        const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 1.1, 0.18, D + 1.1), travertineMat);
        slab.position.set(0, -0.09, 0.12);
        slab.receiveShadow = true;
        pavilionGroup.add(slab);

        const subStep = new THREE.Mesh(new THREE.BoxGeometry(W + 1.7, 0.08, D + 1.7), plinthMat);
        subStep.position.set(0, -0.15, 0.18);
        subStep.receiveShadow = true;
        pavilionGroup.add(subStep);

        // Tile grid lines on terrace for architectural scale
        const gridHelper = new THREE.GridHelper(Math.max(W, D) + 1.0, 10, 0xc8c1b2, 0xd4cec0);
        gridHelper.position.set(0, 0.003, 0.12);
        pavilionGroup.add(gridHelper);

        // 2. Host Madrid residential facade wall at zBack
        const wallW = W + 1.6;
        const leftPier = new THREE.Mesh(new THREE.BoxGeometry((wallW - W * 0.52) / 2, 3.35, 0.34), facadeBrickMat);
        leftPier.position.set(-(W * 0.26 + (wallW - W * 0.52) / 4), 1.675, zBack - 0.17);
        leftPier.castShadow = true;
        leftPier.receiveShadow = true;
        pavilionGroup.add(leftPier);

        const rightPier = leftPier.clone();
        rightPier.position.x = -leftPier.position.x;
        pavilionGroup.add(rightPier);

        const lintel = new THREE.Mesh(new THREE.BoxGeometry(W * 0.54, 1.05, 0.34), facadeBrickMat);
        lintel.position.set(0, 2.825, zBack - 0.17);
        lintel.castShadow = true;
        pavilionGroup.add(lintel);

        const cornice = new THREE.Mesh(new THREE.BoxGeometry(wallW + 0.15, 0.14, 0.46), stuccoMat);
        cornice.position.set(0, 3.38, zBack - 0.15);
        pavilionGroup.add(cornice);

        const indoorBackdrop = new THREE.Mesh(
          new THREE.PlaneGeometry(W * 0.56, 2.35),
          new THREE.MeshStandardMaterial({ color: 0x3e332a, roughness: 0.9 })
        );
        indoorBackdrop.position.set(0, 1.175, zBack - 0.33);
        pavilionGroup.add(indoorBackdrop);

        // 3. Minimalist architectural terrace dining table + chairs (human scale)
        const tableW = Math.min(1.9, W * 0.38);
        const tableTop = new THREE.Mesh(new THREE.BoxGeometry(tableW, 0.05, 0.92), woodTableMat);
        tableTop.position.set(0, 0.74, 0.05);
        tableTop.castShadow = true;
        tableTop.receiveShadow = true;
        pavilionGroup.add(tableTop);

        [
          [-tableW * 0.42, -0.38],
          [tableW * 0.42, -0.38],
          [-tableW * 0.42, 0.38],
          [tableW * 0.42, 0.38]
        ].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.73, 0.05), chairMat);
          leg.position.set(lx, 0.365, 0.05 + lz);
          leg.castShadow = true;
          pavilionGroup.add(leg);
        });

        [-0.55, 0.55].forEach((cx) => {
          [-0.62, 0.62].forEach((cz) => {
            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), chairMat);
            seat.position.set(cx, 0.44, 0.05 + cz);
            seat.castShadow = true;
            pavilionGroup.add(seat);
          });
        });

        // 4. Extruded Aluminum Frame (Columns, Front Gutter Beam, Wall Beam, Rafters)
        const postSize = 0.11;
        const xLeft = -W / 2 + postSize / 2;
        const xRight = W / 2 - postSize / 2;

        [xLeft, xRight].forEach((px) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(postSize, HFront, postSize), aluMat);
          post.position.set(px, HFront / 2, zFront - postSize / 2);
          post.castShadow = true;
          post.receiveShadow = true;
          pavilionGroup.add(post);
        });

        // Front gutter beam
        const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(W, 0.15, 0.14), aluMat);
        frontBeam.position.set(0, HFront + 0.04, zFront - 0.07);
        frontBeam.castShadow = true;
        pavilionGroup.add(frontBeam);

        // Wall ledger beam
        const backBeam = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, 0.12), aluMat);
        backBeam.position.set(0, HBack + 0.03, zBack + 0.06);
        backBeam.castShadow = true;
        pavilionGroup.add(backBeam);

        // Rafters & Roof Bays
        const bays = Math.max(3, Math.round(W / 1.15));
        const bayW = (W - postSize) / bays;
        const slopeDx = D - 0.12;
        const slopeDy = HBack - HFront;
        const rafterLen = Math.hypot(slopeDx, slopeDy);
        const pitchAngle = Math.atan2(slopeDy, slopeDx);

        for (let i = 0; i <= bays; i++) {
          const rx = -W / 2 + postSize / 2 + i * bayW;
          const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.12, rafterLen), aluMat);
          rafter.position.set(rx, (HFront + HBack) / 2 + 0.04, 0);
          rafter.rotation.x = pitchAngle;
          rafter.castShadow = true;
          pavilionGroup.add(rafter);

          if (i > 0 && i < bays) {
            const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.015, rafterLen * 0.86), ledStripMat);
            ledBar.position.set(rx, (HFront + HBack) / 2 - 0.025, 0);
            ledBar.rotation.x = pitchAngle;
            pavilionGroup.add(ledBar);
          }
        }

        // 5. Roof Infill by System (T-3000N Sliding | P-4500 Bioclimatic Louvers | Fijo + V-300)
        if (cfgState.sys === 't3000n') {
          const tierCount = 3;
          const sheetLen = rafterLen / tierCount + 0.05;
          for (let b = 0; b < bays; b++) {
            const bx = -W / 2 + postSize / 2 + (b + 0.5) * bayW;
            for (let t = 0; t < tierCount; t++) {
              // t=0 top fixed near wall, t=1 middle mobile, t=2 front mobile
              const holder = new THREE.Group();
              holder.position.set(bx, (HFront + HBack) / 2 + 0.06 + (2 - t) * 0.018, 0);
              holder.rotation.x = pitchAngle;

              const glassPane = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.08, 0.014, sheetLen),
                glassRoofMat
              );
              glassPane.castShadow = false;
              const baseZ = -rafterLen / 2 + sheetLen / 2 + t * ((rafterLen - sheetLen) / 2);
              glassPane.position.z = baseZ;

              const frameStrip = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.075, 0.026, 0.03),
                aluMat
              );
              frameStrip.position.set(0, 0, baseZ + sheetLen / 2 - 0.015);

              holder.add(glassPane);
              holder.add(frameStrip);
              pavilionGroup.add(holder);

              if (t > 0) {
                const topZ = -rafterLen / 2 + sheetLen / 2 + 0.04;
                kineticRoofSlides.push({
                  pane: glassPane,
                  bar: frameStrip,
                  closedZ: baseZ,
                  openZ: topZ,
                  barOffset: sheetLen / 2 - 0.015
                });
              }
            }
          }
        } else if (cfgState.sys === 'p4500') {
          const louverCount = Math.max(14, Math.round(D * 5.2));
          const spanZ = D - 0.24;
          const stepZ = spanZ / louverCount;
          for (let l = 0; l < louverCount; l++) {
            const lz = zBack + 0.14 + (l + 0.5) * stepZ;
            const blade = new THREE.Mesh(
              new THREE.BoxGeometry(W - postSize * 1.4, 0.024, stepZ * 0.96),
              aluMat
            );
            blade.position.set(0, HFront + 0.05, lz);
            blade.castShadow = true;
            blade.receiveShadow = true;
            pavilionGroup.add(blade);
            kineticLouvers.push(blade);
          }
        } else {
          // Fijo Laminar 5+5 + Center V-300 Motorized Hatch
          const midBay = Math.floor(bays / 2);
          for (let b = 0; b < bays; b++) {
            const bx = -W / 2 + postSize / 2 + (b + 0.5) * bayW;
            const holder = new THREE.Group();
            holder.position.set(bx, (HFront + HBack) / 2 + 0.055, 0);
            holder.rotation.x = pitchAngle;

            if (b === midBay) {
              const segLen = rafterLen / 2;
              const lowerPane = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.08, 0.016, segLen),
                glassRoofMat
              );
              lowerPane.position.z = segLen / 2;
              holder.add(lowerPane);

              const hatchPivot = new THREE.Group();
              hatchPivot.position.set(0, 0.01, -rafterLen / 2 + 0.04);
              const hatchFrame = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.09, 0.03, segLen - 0.04),
                aluMat
              );
              hatchFrame.position.z = (segLen - 0.04) / 2;
              const hatchGlass = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.15, 0.018, segLen - 0.1),
                glassRoofMat
              );
              hatchGlass.position.set(0, 0.01, (segLen - 0.04) / 2);
              hatchPivot.add(hatchFrame);
              hatchPivot.add(hatchGlass);
              holder.add(hatchPivot);
              kineticHatch = hatchPivot;
            } else {
              const fullPane = new THREE.Mesh(
                new THREE.BoxGeometry(bayW - 0.08, 0.016, rafterLen - 0.04),
                glassRoofMat
              );
              holder.add(fullPane);
            }
            pavilionGroup.add(holder);
          }
        }

        // 6. Left Lateral Frosted Privacy Glass Wall (matching San Agustín & Campodón real works!)
        const leftWallH = (HFront + HBack) / 2;
        const frostedSide = new THREE.Mesh(
          new THREE.BoxGeometry(0.02, HFront - 0.04, D - 0.14),
          frostedGlassMat
        );
        frostedSide.position.set(xLeft, (HFront - 0.04) / 2, 0);
        pavilionGroup.add(frostedSide);

        if (HBack > HFront + 0.02) {
          // Trapezoid gable triangle above left frosted panel
          const triShape = new THREE.Shape();
          triShape.moveTo(zBack + 0.06, HFront - 0.02);
          triShape.lineTo(zFront - 0.06, HFront - 0.02);
          triShape.lineTo(zBack + 0.06, HBack - 0.02);
          triShape.closePath();
          const triGeo = new THREE.ShapeGeometry(triShape);
          const leftGable = new THREE.Mesh(triGeo, frostedGlassMat);
          leftGable.rotation.y = Math.PI / 2;
          leftGable.position.x = xLeft;
          pavilionGroup.add(leftGable);

          const rightGable = new THREE.Mesh(triGeo, glassCurtainMat);
          rightGable.rotation.y = Math.PI / 2;
          rightGable.position.x = xRight;
          pavilionGroup.add(rightGable);
        }

        // 7. Recessed Floor Track + Kinetic Frameless Glass Curtains (Front & Right Side)
        const trackFront = new THREE.Mesh(new THREE.BoxGeometry(W - postSize * 2, 0.02, 0.045), aluMat);
        trackFront.position.set(0, 0.01, zFront - postSize / 2);
        pavilionGroup.add(trackFront);

        const frontClearW = W - postSize * 2;
        const nFront = Math.max(4, Math.round(W / 0.72));
        const panelW = frontClearW / nFront;
        const panelH = HFront - 0.06;

        for (let i = 0; i < nFront; i++) {
          const closedX = -frontClearW / 2 + (i + 0.5) * panelW;
          const openX = -frontClearW / 2 + 0.1 + i * 0.032;

          const pGroup = new THREE.Group();
          pGroup.position.set(closedX, panelH / 2 + 0.02, zFront - postSize / 2);

          const sheet = new THREE.Mesh(new THREE.BoxGeometry(panelW - 0.008, panelH, 0.014), glassCurtainMat);
          const rightEdge = new THREE.Mesh(new THREE.BoxGeometry(0.005, panelH, 0.016), glassEdgeMat);
          rightEdge.position.x = (panelW - 0.008) / 2;
          const bottomShoe = new THREE.Mesh(new THREE.BoxGeometry(panelW - 0.01, 0.04, 0.028), aluMat);
          bottomShoe.position.y = -panelH / 2 + 0.02;
          const topShoe = bottomShoe.clone();
          topShoe.position.y = panelH / 2 - 0.02;

          pGroup.add(sheet, rightEdge, bottomShoe, topShoe);
          pavilionGroup.add(pGroup);

          kineticCurtains.push({
            group: pGroup,
            closedX,
            openX,
            idx: i,
            total: nFront
          });
        }

        // Right side kinetic glass curtains
        const sideClearD = D - postSize * 1.5;
        const nSide = Math.max(3, Math.round(D / 0.8));
        const sidePanelW = sideClearD / nSide;

        for (let j = 0; j < nSide; j++) {
          const closedZ = zBack + 0.08 + (j + 0.5) * sidePanelW;
          const openZ = zBack + 0.16 + j * 0.032;

          const sGroup = new THREE.Group();
          sGroup.position.set(xRight, panelH / 2 + 0.02, closedZ);

          const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.014, panelH, sidePanelW - 0.008), glassCurtainMat);
          const edge = new THREE.Mesh(new THREE.BoxGeometry(0.016, panelH, 0.005), glassEdgeMat);
          edge.position.z = (sidePanelW - 0.008) / 2;
          sGroup.add(sheet, edge);
          pavilionGroup.add(sGroup);

          kineticRightCurtains.push({
            group: sGroup,
            closedZ,
            openZ
          });
        }

        applyKineticPositions(currentRoofLerp, currentCurtainLerp);
      };

      function applyKineticPositions(roofT, curtainT) {
        // Roof motion
        if (cfgState.sys === 't3000n') {
          kineticRoofSlides.forEach((item) => {
            const z = item.closedZ + (item.openZ - item.closedZ) * roofT;
            item.pane.position.z = z;
            item.bar.position.z = z + item.barOffset;
          });
        } else if (cfgState.sys === 'p4500') {
          const angle = roofT * ((135 * Math.PI) / 180);
          kineticLouvers.forEach((blade) => {
            blade.rotation.x = -angle;
          });
        } else if (kineticHatch) {
          kineticHatch.rotation.x = -roofT * ((42 * Math.PI) / 180);
        }

        // Front frameless curtains slide + stack 82deg at the corner!
        kineticCurtains.forEach((c) => {
          c.group.position.x = c.closedX + (c.openX - c.closedX) * curtainT;
          const foldThreshold = Math.max(0, (curtainT - 0.35) / 0.65);
          c.group.rotation.y = foldThreshold * (Math.PI * 0.44);
        });

        kineticRightCurtains.forEach((sc) => {
          sc.group.position.z = sc.closedZ + (sc.openZ - sc.closedZ) * curtainT;
          const foldThreshold = Math.max(0, (curtainT - 0.35) / 0.65);
          sc.group.rotation.y = -foldThreshold * (Math.PI * 0.44);
        });
      }

      applyLightingPreset = function () {
        if (cfgState.sun === 'morning') {
          scene.background.setHex(0x161f2c);
          scene.fog.color.setHex(0x161f2c);
          sunLight.position.set(8.5, 5.2, 3.0);
          sunLight.color.setHex(0xffe6c2);
          sunLight.intensity = 1.35;
          hemiLight.intensity = 0.68;
          rafterLedLight.intensity = 0.0;
          ledStripMat.color.setHex(0x454c56);
        } else if (cfgState.sun === 'noon') {
          scene.background.setHex(0x141a24);
          scene.fog.color.setHex(0x141a24);
          sunLight.position.set(3.2, 11.2, 5.5);
          sunLight.color.setHex(0xfff8ed);
          sunLight.intensity = 1.55;
          hemiLight.intensity = 0.78;
          rafterLedLight.intensity = 0.0;
          ledStripMat.color.setHex(0x454c56);
        } else {
          // 20:00 Madrid Sunset + Integrated Rafter LED Strips ON
          scene.background.setHex(0x0d1118);
          scene.fog.color.setHex(0x0d1118);
          sunLight.position.set(-7.5, 2.4, 4.5);
          sunLight.color.setHex(0xff8e53);
          sunLight.intensity = 0.72;
          hemiLight.intensity = 0.36;
          rafterLedLight.intensity = 1.65;
          ledStripMat.color.setHex(0xffe2ad);
        }
      };

      setCameraTargetPreset = function (preset) {
        cfgState.camPreset = preset;
        if (preset === 'exterior') {
          orbit.targetTheta = 0.66;
          orbit.targetPhi = 1.18;
          orbit.targetRadius = 9.4;
          orbit.targetLookAt.set(0, 1.18, 0.2);
        } else if (preset === 'interior') {
          orbit.targetTheta = 0.18;
          orbit.targetPhi = 1.36;
          orbit.targetRadius = 4.3;
          orbit.targetLookAt.set(0, 1.35, -0.4);
        } else if (preset === 'zenith') {
          orbit.targetTheta = 0.02;
          orbit.targetPhi = 0.34;
          orbit.targetRadius = 11.2;
          orbit.targetLookAt.set(0, 0.9, 0.1);
        }
      };

      function resizeRenderer() {
        if (!container) return;
        const w = container.clientWidth || 720;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }

      // Pointer drag & wheel zoom
      container.addEventListener('pointerdown', (e) => {
        orbit.dragging = true;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        try {
          container.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      container.addEventListener('pointermove', (e) => {
        if (!orbit.dragging) return;
        const dx = e.clientX - orbit.lastX;
        const dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.targetTheta -= dx * 0.0065;
        orbit.targetPhi = Math.max(0.24, Math.min(1.46, orbit.targetPhi - dy * 0.0055));
      });

      const stopDrag = (e) => {
        orbit.dragging = false;
        try {
          container.releasePointerCapture(e.pointerId);
        } catch (_) {}
      };
      container.addEventListener('pointerup', stopDrag);
      container.addEventListener('pointercancel', stopDrag);

      container.addEventListener(
        'wheel',
        (e) => {
          if (Math.abs(e.deltaY) > 0) {
            // Only zoom when pointer intentionally scrolls over stage on fine pointer
            if (window.matchMedia('(pointer: fine)').matches) {
              e.preventDefault();
              orbit.targetRadius = Math.max(3.8, Math.min(13.5, orbit.targetRadius + e.deltaY * 0.005));
            }
          }
        },
        { passive: false }
      );

      // Pause offscreen via IntersectionObserver + hidden tab
      let isInViewport = true;
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isInViewport = entry.isIntersecting;
            });
          },
          { threshold: 0.05 }
        );
        io.observe(container);
      }

      resizeRenderer();
      window.addEventListener('resize', resizeRenderer, { passive: true });
      rebuildPavilion();
      applyLightingPreset();

      function syncAluMaterial() {
        const p = RAL_PALETTE[cfgState.ral];
        aluMat.color.setHex(p.hex);
        aluMat.roughness = p.roughness;
        aluMat.metalness = p.metalness;
      }

      // Hook up RAL update inside closure
      ralBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          cfgState.ral = btn.dataset.ral;
          ralBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-checked', String(active));
          });
          syncAluMaterial();
          update3DTelemetryUI(true);
        });
      });

      function animate() {
        requestAnimationFrame(animate);
        if (!isInViewport || document.hidden) return;

        if (cfgState.autoOrbit && !orbit.dragging && !prefersReducedMotion()) {
          orbit.targetTheta += 0.0014;
        }

        orbit.theta += (orbit.targetTheta - orbit.theta) * 0.1;
        orbit.phi += (orbit.targetPhi - orbit.phi) * 0.1;
        orbit.radius += (orbit.targetRadius - orbit.radius) * 0.1;
        orbit.lookAt.lerp(orbit.targetLookAt, 0.1);

        const targetRoof = cfgState.roofPct / 100;
        const targetCurtain = cfgState.curtainPct / 100;
        if (Math.abs(targetRoof - currentRoofLerp) > 0.0005 || Math.abs(targetCurtain - currentCurtainLerp) > 0.0005) {
          currentRoofLerp += (targetRoof - currentRoofLerp) * 0.14;
          currentCurtainLerp += (targetCurtain - currentCurtainLerp) * 0.14;
          applyKineticPositions(currentRoofLerp, currentCurtainLerp);
        }

        camera.position.set(
          orbit.lookAt.x + orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
          orbit.lookAt.y + orbit.radius * Math.cos(orbit.phi),
          orbit.lookAt.z + orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
        );
        camera.lookAt(orbit.lookAt);
        renderer.render(scene, camera);
      }

      // Render one synchronous frame immediately so headless screenshots never see a blank canvas
      camera.position.set(
        orbit.lookAt.x + orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
        orbit.lookAt.y + orbit.radius * Math.cos(orbit.phi),
        orbit.lookAt.z + orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
      );
      camera.lookAt(orbit.lookAt);
      renderer.render(scene, camera);
      animate();
    } else {
      // Non-WebGL RAL fallback still updates telemetry & form
      ralBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          cfgState.ral = btn.dataset.ral;
          ralBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-checked', String(active));
          });
          update3DTelemetryUI(true);
        });
      });
    }

    // Bind UI controls
    sysBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cfgState.sys = btn.dataset.sys;
        sysBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        rebuildPavilion();
        update3DTelemetryUI(true);
      });
    });

    roofSlider.addEventListener('input', () => {
      cfgState.roofPct = Number(roofSlider.value);
      update3DTelemetryUI(true);
    });

    curtainSlider.addEventListener('input', () => {
      cfgState.curtainPct = Number(curtainSlider.value);
      update3DTelemetryUI(true);
    });

    widthSlider.addEventListener('input', () => {
      cfgState.width = Number(widthSlider.value);
      rebuildPavilion();
      update3DTelemetryUI(true);
    });

    depthSlider.addEventListener('input', () => {
      cfgState.depth = Number(depthSlider.value);
      rebuildPavilion();
      update3DTelemetryUI(true);
    });

    sunBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cfgState.sun = btn.dataset.sun;
        sunBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        applyLightingPreset();
      });
    });

    camBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        camBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        setCameraTargetPreset(btn.dataset.cam);
      });
    });

    if (orbitToggle) {
      const updateOrbitBtnIcons = () => {
        orbitToggle.setAttribute('aria-pressed', String(!cfgState.autoOrbit));
        if (iconPause) iconPause.hidden = !cfgState.autoOrbit;
        if (iconPlay) iconPlay.hidden = cfgState.autoOrbit;
      };
      updateOrbitBtnIcons();
      orbitToggle.addEventListener('click', () => {
        cfgState.autoOrbit = !cfgState.autoOrbit;
        updateOrbitBtnIcons();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        update3DTelemetryUI(true);
        const quoteSec = document.getElementById('presupuesto');
        if (quoteSec) {
          quoteSec.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          const fName = document.getElementById('fName');
          if (fName) setTimeout(() => fName.focus({ preventScroll: true }), 450);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. DEALT SCROLL MOMENT: PHOTO-CHAPTERS (4 REAL MADRID PROJECTS)
     ------------------------------------------------------------------------ */
  function initPhotoChapters() {
    const track = document.getElementById('pcTrack');
    const tabs = document.querySelectorAll('.pc-tab');
    if (!track) return;

    function checkScrubEligibility() {
      const eligible = window.innerWidth >= 860 && !prefersReducedMotion();
      track.classList.toggle('is-scrub-ready', eligible);
      return eligible;
    }

    function updateChaptersOnScroll() {
      if (!track.classList.contains('is-scrub-ready')) return;
      const rect = track.getBoundingClientRect();
      const totalScroll = track.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalScroll));
      // 3 transitions across [0..1]
      const p1 = Math.max(0, Math.min(1, progress / 0.333));
      const p2 = Math.max(0, Math.min(1, (progress - 0.333) / 0.333));
      const p3 = Math.max(0, Math.min(1, (progress - 0.666) / 0.334));

      track.style.setProperty('--wipe-1', `${(1 - p1) * 100}%`);
      track.style.setProperty('--wipe-2', `${(1 - p2) * 100}%`);
      track.style.setProperty('--wipe-3', `${(1 - p3) * 100}%`);

      const activeIdx = progress < 0.22 ? 0 : progress < 0.52 ? 1 : progress < 0.82 ? 2 : 3;
      tabs.forEach((tab, idx) => {
        const active = idx === activeIdx;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.pcGoto || 0);
        if (!track.classList.contains('is-scrub-ready')) return;
        const rect = track.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const totalScroll = track.offsetHeight - window.innerHeight;
        const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.36 : idx === 2 ? 0.69 : 0.98;
        window.scrollTo({
          top: trackTop + totalScroll * targetProgress,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    });

    checkScrubEligibility();
    updateChaptersOnScroll();

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateChaptersOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        checkScrubEligibility();
        updateChaptersOnScroll();
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. REAL JOB-SITE BEFORE / AFTER 365-DAY COMPARISON SLIDER
     ------------------------------------------------------------------------ */
  function initBeforeAfterSlider() {
    const slider = document.getElementById('baSlider');
    const presets = document.querySelectorAll('[data-cut-preset]');
    if (!slider) return;

    let cut = 50;
    let dragging = false;

    function setCut(val) {
      cut = Math.max(5, Math.min(95, Math.round(val)));
      slider.style.setProperty('--cut', `${cut}%`);
      slider.setAttribute('aria-valuenow', String(cut));
      presets.forEach((btn) => {
        btn.classList.toggle('is-active', Math.abs(Number(btn.dataset.cutPreset) - cut) <= 4);
      });
    }

    function pointerToCut(clientX) {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setCut(pct);
    }

    slider.addEventListener('pointerdown', (e) => {
      dragging = true;
      pointerToCut(e.clientX);
      try {
        slider.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    slider.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      pointerToCut(e.clientX);
    });

    const endDrag = (e) => {
      dragging = false;
      try {
        slider.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };
    slider.addEventListener('pointerup', endDrag);
    slider.addEventListener('pointercancel', endDrag);

    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCut(cut - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCut(cut + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCut(10);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCut(90);
      }
    });

    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        setCut(Number(btn.dataset.cutPreset));
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE 6-FAMILY SYSTEMS LEDGER
     ------------------------------------------------------------------------ */
  function renderSystemPreview(idx) {
    activeSystemPreviewIndex = idx;
    const item = SYSTEMS_CATALOG[idx] || SYSTEMS_CATALOG[0];
    const img = document.getElementById('sysPreviewImg');
    const app = document.getElementById('sysPreviewApp');
    const spec = document.getElementById('sysPreviewSpec');

    if (img && img.getAttribute('src') !== item.img) {
      img.setAttribute('src', item.img);
    }
    if (app) app.textContent = currentLang === 'es' ? item.appEs : item.appEn;
    if (spec) spec.textContent = currentLang === 'es' ? item.specEs : item.specEn;
  }

  function initSystemsLedger() {
    const rows = document.querySelectorAll('.sys-row');
    const ctaLink = document.getElementById('sysPreviewLink');

    rows.forEach((row) => {
      const activate = () => {
        const idx = Number(row.dataset.sysPreview || 0);
        rows.forEach((r) => {
          const active = r === row;
          r.classList.toggle('is-active', active);
          r.setAttribute('aria-selected', String(active));
        });
        renderSystemPreview(idx);
      };
      row.addEventListener('click', activate);
      row.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          activate();
        }
      });
    });

    if (ctaLink) {
      ctaLink.addEventListener('click', () => {
        const item = SYSTEMS_CATALOG[activeSystemPreviewIndex];
        const fSpec = document.getElementById('fSpec');
        if (fSpec && item) {
          fSpec.value = currentLang === 'es' ? item.series : item.seriesEn;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. MOBILE DRAWER, BRIEFING FORM, LEGAL MODAL & AEPD COOKIE BAR
     ------------------------------------------------------------------------ */
  function initShellAndCompliance() {
    // Mobile nav toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        mobileDrawer.hidden = expanded;
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        });
      });
    }

    // Legal compliance modal
    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalModalTitle');
    const legalBody = document.getElementById('legalModalBody');
    const legalClose = document.getElementById('legalCloseBtn');
    let lastTrigger = null;

    document.querySelectorAll('[data-legal-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.legalOpen;
        const doc = LEGAL_DOCS[currentLang][key];
        if (!doc || !legalModal) return;
        lastTrigger = btn;
        legalTitle.textContent = doc.title;
        legalBody.innerHTML = doc.html;
        legalModal.hidden = false;
        legalClose.focus();
      });
    });

    function closeLegalModal() {
      if (!legalModal || legalModal.hidden) return;
      legalModal.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }

    if (legalClose) legalClose.addEventListener('click', closeLegalModal);
    if (legalModal) {
      legalModal.addEventListener('click', (e) => {
        if (e.target === legalModal) closeLegalModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLegalModal();
    });

    // AEPD 2024 Cookie Bar
    const cookieBar = document.getElementById('cookieBar');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieReject = document.getElementById('cookieReject');
    try {
      if (localStorage.getItem('l5_aepd_cookies')) {
        if (cookieBar) cookieBar.hidden = true;
      }
    } catch (_) {}

    const saveCookieChoice = (choice) => {
      try {
        localStorage.setItem('l5_aepd_cookies', choice);
      } catch (_) {}
      if (cookieBar) cookieBar.hidden = true;
    };
    if (cookieAccept) cookieAccept.addEventListener('click', () => saveCookieChoice('accepted'));
    if (cookieReject) cookieReject.addEventListener('click', () => saveCookieChoice('rejected'));

    // Technical Briefing Form -> mailto:info@l5sl.com
    const form = document.getElementById('l5BriefingForm');
    const formError = document.getElementById('formError');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const dict = I18N[currentLang];
        const name = document.getElementById('fName').value.trim();
        const phone = document.getElementById('fPhone').value.trim();
        const email = document.getElementById('fEmail').value.trim();
        const zone = document.getElementById('fZone').value.trim();
        const space = document.getElementById('fSpace').value;
        const mode = document.getElementById('fMode').value;
        const spec = document.getElementById('fSpec').value.trim();
        const notes = document.getElementById('fNotes').value.trim();
        const rgpd = document.getElementById('fRgpd').checked;

        if (!name || !phone || !email || !zone) {
          formError.textContent = dict.f_err_fields;
          formError.hidden = false;
          formSuccess.hidden = true;
          return;
        }
        if (!rgpd) {
          formError.textContent = dict.f_err_rgpd;
          formError.hidden = false;
          formSuccess.hidden = true;
          return;
        }

        formError.hidden = true;
        formSuccess.hidden = false;

        const subject =
          currentLang === 'es'
            ? `Solicitud de estudio técnico L5 · ${zone} (${name})`
            : `L5 Technical Study Request · ${zone} (${name})`;

        const bodyLines = [
          `Nombre / Estudio: ${name}`,
          `Teléfono: ${phone}`,
          `Email: ${email}`,
          `Zona en Madrid: ${zone}`,
          `Tipología: ${space}`,
          `Modalidad: ${mode}`,
          `Configuración 3D: ${spec}`,
          notes ? `Observaciones: ${notes}` : ''
        ].filter(Boolean);

        const mailtoUrl = `mailto:info@l5sl.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          bodyLines.join('\n')
        )}`;
        window.location.href = mailtoUrl;
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. INSTANT ES | EN LANGUAGE SWITCHER
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] === undefined) return;
      if (key === 'rgpd_layer1' || key === 'cookie_text') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    update3DTelemetryUI(true);
    renderSystemPreview(activeSystemPreviewIndex);
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('lang') === 'en') {
      setLanguage('en');
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    runHeroEntrance();
    initWebGLConfigurator();
    initPhotoChapters();
    initBeforeAfterSlider();
    initSystemsLedger();
    initShellAndCompliance();
    initLanguageSwitcher();
  });
})();
