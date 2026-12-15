(function () {
  'use strict';

  var EMAIL_TO = 'mkt@mpstands.com';

  var I18N = {
    es: {
      htmlLang: 'es-ES',
      ribbonL: 'Prototipo Técnico Privado — Demostración exclusiva elaborada para <strong>M&amp;P Stands (M&amp;P NIN PUNTONET, S.L.)</strong> · No indexado.',
      ribbonR: 'Ingeniería Web &amp; 3D por <a href="https://fernandoenq.github.io/?lang=es" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navPortfolio: 'Proyectos Reales',
      navDivisions: '5 Divisiones Llave en Mano',
      navSedes: 'Barcelona & Madrid',
      navFaq: 'Preguntas',
      headerCta: '<span><span class="hide-xs">Pedir </span>Presupuesto</span>',
      heroH1: 'Arquitectura ferial llave en mano, congresos y platós de TV en <span class="accent">Barcelona, Madrid y Europa.</span>',
      heroLead: 'Diseño 3D, fabricación propia y montaje integral para Fira Barcelona, IFEMA Madrid y certámenes internacionales. Primera firma española del sector reconocida por UN Climate Neutral Now.',
      btnPortfolio: 'Ver Porfolio Internacional',
      btnCall: 'Llamar a Barcelona · 93 426 00 99',
      climateNote: '<strong>Compromiso Climate Neutral Now:</strong> carpintería modular, textiles reciclables y compensación certificada de huella de carbono en ferias.',
      dt1: 'Reputación Verificada',
      dd1: '4,9 / 5,0 · 79 Reseñas en Google',
      dt2: 'Sedes Operativas',
      dd2: 'Barcelona (22@) · Madrid (Illescas)',
      dt3: 'Contacto Directo',
      dd3: 'mkt@mpstands.com · +34 93 426 00 99',
      m_isla: 'Isla + Rigging',
      m_doble: 'Doble Planta VIP',
      m_plato: 'Plató TV / Congreso',
      m_eco: 'Eco Climate-Neutral',
      hudHint: 'Arrastre en 360° para inspeccionar la maqueta 3D',
      lblSqm: 'Superficie del espacio',
      lblVenue: 'Recinto / Feria',
      a_led: 'Videowall LED',
      a_rig: 'Rigging Aéreo',
      a_kiosk: 'Tótem Táctil 55"',
      smKw: 'Potencia Eléctrica Est.',
      smEco: 'Índice Reutilizable',
      sendBrief: 'Enviar Briefing 3D (mkt@mpstands.com)',
      portH2: 'Proyectos ejecutados en los principales recintos de Europa y Oriente Medio.',
      portSub: 'Selección real de stands diseñados, fabricados y montados por el equipo de M&P Stands.',
      p1V: 'IFEMA Madrid · Expodental',
      p1T: 'Ortoplus — Isla con Corona Suspendida LED',
      p1D: 'Arquitectura limpia con rigging perimetral retroiluminado en azul, mostradores curvos de demostración clínica y sala privada.',
      p2V: 'Europa · Movilidad & Automoción',
      p2T: 'Valeo — Pabellón Tecnológico & Vehículo en Exposición',
      p2D: 'Estructura aérea orgánica suspendida con lamas acústicas iluminadas y tarima reforzada para exposición de vehículo real.',
      p3V: 'Barcelona · CosmoBeauty / AMWC',
      p3T: 'INDIBA — Gran Videowall LED de Alta Resolución',
      p3D: 'Integración audiovisual de gran formato sin marcos visibles, vitrinas iluminadas de producto médico-estético y zona de reunión.',
      p4V: 'Alemania · Intermot Colonia',
      p4T: 'HJC Helmets — Rigging Cilíndrico & Escaparate Escultórico',
      p4D: 'Anillo aéreo de gran diámetro, pantalla LED de competición y expositores metálicos a medida para gama internacional.',
      p5V: 'IFEMA Madrid · FITUR',
      p5T: 'Lopesan Hotel Group — Arquitectura Biofílica',
      p5D: 'Pórtico arquitectónico retroiluminado con jardineras naturales integradas y lounge corporativo de hospitalidad.',
      p6V: 'IFEMA Madrid · FIJMA',
      p6T: 'Logical Games — Isla Corporativa de Gran Formato',
      p6D: 'Volumen suspendido de alta visibilidad desde todos los pasillos con distribución eléctrica integrada en tarima técnica.',
      divH2: 'Cinco divisiones técnicas bajo un único interlocutor llave en mano.',
      divSub: 'Desde el concepto espacial y los planos de ingeniería para el recinto hasta el desmontaje y almacenaje.',
      d1T: 'Stands para Ferias Internacionales',
      d1P: 'Diseño a medida, carpintería, electricidad, rigging homologado y gestión completa con Fira Barcelona, IFEMA Madrid, Messe Frankfurt, París y Oriente Medio.',
      d2T: 'Platós de Televisión & Escenografía Broadcast',
      d2P: 'Construcción de platós televisivos, cicloramas LED, mesas de debate e iluminación escénica calibrada para cámaras broadcast y streaming.',
      d3T: 'Congresos, Convenciones & Escenarios',
      d3P: 'Auditorios efímeros, traseras escénicas, zonas de acreditación, hospitality VIP y señalética corporativa de alto impacto.',
      d4T: 'Carpas & Estructuras Efímeras Exteriores',
      d4P: 'Pabellones exteriores, roadshows y arquitecturas temporales resistentes a intemperie para lanzamientos de marca y eventos.',
      d5T: 'Interiorismo Corporativo & Retail',
      d5P: 'Reforma y diseño interior de oficinas, showrooms permanentes y espacios comerciales con la misma precisión constructiva.',
      sedH2: 'Doble base operativa en Barcelona y Madrid con alcance global.',
      sedSub: 'Capacidad logística propia para cubrir simultáneamente el calendario ferial ibérico, europeo e internacional.',
      sb1T: 'Sede Central Barcelona (Distrito 22@ / Sant Martí)',
      sb1P: 'Carrer de Pere IV, 29-35, 1º 6ª · 08018 Barcelona, España — A pocos minutos de Fira Barcelona Montjuïc, Gran Via y CCIB.',
      sb2T: 'Centro Logístico & Producción Madrid',
      sb2P: 'Calle Estaño, nº 19, Polígono San Lorenzo · 45200 Illescas (Madrid / Toledo) — Conexión directa con IFEMA Madrid.',
      f1Q: '¿Gestionan todos los permisos técnicos, rigging y electricidad con el recinto ferial?',
      f1A: 'Sí. Nuestro servicio llave en mano incluye planos técnicos acotados, memorias de cálculo, solicitud de puntos de rigging, cuadros eléctricos y coordinación directa con Fira Barcelona, IFEMA o cualquier recinto europeo.',
      f2Q: '¿En qué consiste vuestro reconocimiento UN Climate Neutral Now?',
      f2A: 'Fuimos la primera empresa española de diseño de stands reconocida por la iniciativa Climate Neutral Now de Naciones Unidas, priorizando materiales reutilizables, iluminación LED eficiente y medición de huella.',
      f3Q: '¿Trabajan fuera de España para marcas nacionales e internacionales?',
      f3A: 'Sí. Ejecutamos proyectos regularmente en Francia (SIAL París, Burdeos), Alemania (Colonia, Frankfurt), Italia, Reino Unido y Oriente Medio (ADIPEC Abu Dabi).',
      ftLegalT: 'Información Societaria (LSSI-CE)',
      ftLegalP: 'M&P NIN PUNTONET, S.L. · CIF B66396904 (VAT Europeo ESB66396904). Domicilio social: C/ Pere IV, 29-35, 1º 6ª, 08018 Barcelona, España.',
      ftSedesT: 'Contacto Comercial Directo',
      ftPrivT: 'Protección de Datos (RGPD)',
      ftPrivP: 'Cumplimiento estricto del Reglamento (UE) 2016/679 (RGPD) y LOPDGDD. Contacto de privacidad: lopd@mpstands.com · Cero cookies publicitarias en este prototipo.'
    },
    ca: {
      htmlLang: 'ca',
      ribbonL: 'Prototip Tècnic Privat — Demostració exclusiva elaborada per a <strong>M&amp;P Stands (Barcelona)</strong> · No indexat.',
      ribbonR: 'Enginyeria Web &amp; 3D per <a href="https://fernandoenq.github.io/?lang=es" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navPortfolio: 'Projectes Reals',
      navDivisions: '5 Divisions Clau en Mà',
      navSedes: 'Barcelona & Madrid',
      navFaq: 'Preguntes',
      headerCta: '<span><span class="hide-xs">Demanar </span>Pressupost</span>',
      heroH1: 'Arquitectura firal clau en mà, congressos i platós de TV a <span class="accent">Barcelona, Madrid i Europa.</span>',
      heroLead: 'Disseny 3D, fabricació pròpia i muntatge integral per a Fira de Barcelona, IFEMA Madrid i fires internacionals. Primera signatura estatal reconeguda per UN Climate Neutral Now.',
      btnPortfolio: 'Veure Porfoli Internacional',
      btnCall: 'Trucar a Barcelona · 93 426 00 99',
      climateNote: '<strong>Compromís Climate Neutral Now:</strong> fusteria modular, tèxtils reciclables i compensació certificada de petjada de carboni.',
      dt1: 'Reputació Verificada',
      dd1: '4,9 / 5,0 · 79 Ressenyes a Google',
      dt2: 'Seus Operatives',
      dd2: 'Barcelona (Poblenou) · Madrid',
      dt3: 'Contacte Directe',
      dd3: 'mkt@mpstands.com · +34 93 426 00 99',
      m_isla: 'Illa + Rigging',
      m_doble: 'Doble Planta VIP',
      m_plato: 'Plató TV / Congrés',
      m_eco: 'Eco Climate-Neutral',
      hudHint: 'Arrossegueu en 360° per inspeccionar la maqueta 3D',
      lblSqm: 'Superfície de l’estand',
      lblVenue: 'Recinte / Fira',
      a_led: 'Videowall LED',
      a_rig: 'Rigging Aeri',
      a_kiosk: 'Tòtem Tàctil 55"',
      smKw: 'Potència Elèctrica Est.',
      smEco: 'Índex Reutilitzable',
      sendBrief: 'Enviar Briefing 3D (mkt@mpstands.com)',
      portH2: 'Projectes executats als principals recintes d’Europa i Orient Mitjà.',
      portSub: 'Selecció real d’estands dissenyats, fabricats i muntats per l’equip de M&P Stands.',
      p1V: 'IFEMA Madrid · Expodental',
      p1T: 'Ortoplus — Illa amb Corona Suspesa LED',
      p1D: 'Arquitectura neta amb rigging perimetral retroil·luminat, taulells corbs de demostració i sala privada.',
      p2V: 'Europa · Mobilitat & Automoció',
      p2T: 'Valeo — Pavelló Tecnològic & Vehicle en Exposició',
      p2D: 'Estructura aèria orgànica suspesa amb lames acústiques il·luminades i tarima reforçada.',
      p3V: 'Barcelona · CosmoBeauty / AMWC',
      p3T: 'INDIBA — Gran Videowall LED d’Alta Resolució',
      p3D: 'Integració audiovisual de gran format, vitrines il·luminades de producte i espai de reunió.',
      p4V: 'Alemanya · Intermot Colònia',
      p4T: 'HJC Helmets — Rigging Cilíndric & Aparador Escultòric',
      p4D: 'Anell aeri de gran diàmetre, pantalla LED i expositors metàl·lics a mida.',
      p5V: 'IFEMA Madrid · FITUR',
      p5T: 'Lopesan Hotel Group — Arquitectura Biofílica',
      p5D: 'Pòrtic arquitectònic retroil·luminat amb jardineres naturals integrades i zona lounge.',
      p6V: 'IFEMA Madrid · FIJMA',
      p6T: 'Logical Games — Illa Corporativa de Gran Format',
      p6D: 'Volum suspès d’alta visibilitat amb distribució elèctrica integrada en tarima tècnica.',
      divH2: 'Cinc divisions tècniques amb un únic interlocutor clau en mà.',
      divSub: 'Des del concepte espacial i els plànols tècnics fins al desmuntatge final.',
      d1T: 'Estands per a Fires Internacionals',
      d1P: 'Disseny a mida, fusteria, electricitat, rigging homologat i gestió integral amb Fira de Barcelona, IFEMA i recintes europeus.',
      d2T: 'Platós de Televisió & Escenografia Broadcast',
      d2P: 'Construcció de platós televisius, ciclorames LED, taules de debat i il·luminació calibrada per a càmeres.',
      d3T: 'Congressos, Convencions & Escenaris',
      d3P: 'Auditoris efímers, escenaris corporatius, zones d’acreditació i senyalètica firal.',
      d4T: 'Carpes & Estructures Efímeres Exteriors',
      d4P: 'Pavellons exteriors i arquitectures temporals per a esdeveniments i presentacions de marca.',
      d5T: 'Interiorisme Corporatiu & Retail',
      d5P: 'Reforma i disseny interior d’oficines, showrooms permanents i espais comercials.',
      sedH2: 'Doble seu operativa a Barcelona i Madrid amb abast internacional.',
      sedSub: 'Capacitat logística pròpia per cobrir simultàniament el calendari firal europeu.',
      sb1T: 'Seu Central Barcelona (Poblenou / Sant Martí)',
      sb1P: 'Carrer de Pere IV, 29-35, 1r 6a · 08018 Barcelona — Connexió directa amb Fira Gran Via, Montjuïc i CCIB.',
      sb2T: 'Centre Logístic & Producció Madrid',
      sb2P: 'Calle Estaño, 19, Polígon San Lorenzo · 45200 Illescas (Madrid) — Connexió directa amb IFEMA Madrid.',
      f1Q: 'Gestioneu tots els permisos tècnics, rigging i electricitat amb el recinte?',
      f1A: 'Sí. El servei clau en mà inclou plànols tècnics, sol·licitud de punts de rigging, quadres elèctrics i coordinació directa amb Fira de Barcelona o IFEMA.',
      f2Q: 'En què consisteix el reconeixement UN Climate Neutral Now?',
      f2A: 'Vam ser la primera empresa estatal del sector reconeguda per Nacions Unides Climate Neutral Now, prioritzant materials reutilitzables i eficiència LED.',
      f3Q: 'Treballeu a fires d’Europa i Orient Mitjà?',
      f3A: 'Sí. Muntem estands regularment a França (SIAL París), Alemanya, Itàlia, Regne Unit i Abu Dhabi (ADIPEC).',
      ftLegalT: 'Informació Societària (LSSI-CE)',
      ftLegalP: 'M&P NIN PUNTONET, S.L. · CIF B66396904 (VAT ESB66396904). C/ Pere IV, 29-35, 1r 6a, 08018 Barcelona.',
      ftSedesT: 'Contacte Comercial Directe',
      ftPrivT: 'Protecció de Dades (RGPD)',
      ftPrivP: 'Compliment del Reglament (UE) 2016/679 (RGPD). Privadesa: lopd@mpstands.com · Zero galetes publicitàries.'
    },
    en: {
      htmlLang: 'en',
      ribbonL: 'Private Technical Concept — Prepared exclusively for <strong>M&amp;P Stands (Barcelona &amp; Madrid)</strong> · Not indexed.',
      ribbonR: 'Web &amp; 3D Engineering by <a href="https://fernandoenq.github.io/?lang=en" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navPortfolio: 'Global Portfolio',
      navDivisions: '5 Turnkey Divisions',
      navSedes: 'Barcelona & Madrid',
      navFaq: 'FAQ',
      headerCta: '<span><span class="hide-xs">Request </span>Proposal</span>',
      heroH1: 'Turnkey exhibition stands, congress stages &amp; TV studios across <span class="accent">Barcelona, Madrid &amp; Europe.</span>',
      heroLead: 'Bespoke 3D architecture, in-house production, and full venue management for Fira Barcelona (MWC, ISE, Alimentaria), IFEMA Madrid, and major European trade shows.',
      btnPortfolio: 'Explore Built Projects',
      btnCall: 'Call Barcelona HQ · +34 93 426 00 99',
      climateNote: '<strong>UN Climate Neutral Now Pioneer:</strong> first Spanish stand builder recognized for low-carbon modular carpentry and certified event sustainability.',
      dt1: 'Verified Google Rating',
      dd1: '4.9 / 5.0 · 79 Exhibitor Reviews',
      dt2: 'Production Hubs',
      dd2: 'Barcelona HQ · Madrid Logistics',
      dt3: 'Direct Desk',
      dd3: 'mkt@mpstands.com · +34 93 426 00 99',
      m_isla: 'Island + Rigging',
      m_doble: 'Double-Deck VIP',
      m_plato: 'TV Studio / Stage',
      m_eco: 'Eco Climate-Neutral',
      hudHint: 'Drag 360° to inspect live 3D booth architecture',
      lblSqm: 'Booth floor area',
      lblVenue: 'Target Venue / Show',
      a_led: 'LED Videowall',
      a_rig: 'Suspended Rigging',
      a_kiosk: '55" Touch Kiosk',
      smKw: 'Est. 380V Power Load',
      smEco: 'Circular Reuse Index',
      sendBrief: 'Send 3D Brief to mkt@mpstands.com',
      portH2: 'Built pavilions delivered across Europe and the Middle East.',
      portSub: 'Real turnkey booths engineered and installed by M&P Stands for international brands.',
      p1V: 'IFEMA Madrid · Expodental',
      p1T: 'Ortoplus — Suspended LED Crown Island',
      p1D: 'Clean clinical showcase with perimeter blue-backlit rigging crown, curved demo counters, and private lounge.',
      p2V: 'Europe · Automotive & Mobility',
      p2T: 'Valeo — Suspended Acoustic Canopy & Vehicle Stage',
      p2D: 'Sculptural overhead rigging ribs with reinforced structural flooring for live vehicle display.',
      p3V: 'Barcelona · CosmoBeauty / AMWC',
      p3T: 'INDIBA — Seamless High-Pitch LED Wall',
      p3D: 'Edge-to-edge LED media architecture paired with illuminated medical device vitrines.',
      p4V: 'Germany · Intermot Cologne',
      p4T: 'HJC Helmets — Cylindrical Rigging & Custom Display',
      p4D: 'High-visibility overhead light drum, racing LED backdrop, and custom steel product rings.',
      p5V: 'IFEMA Madrid · FITUR',
      p5T: 'Lopesan Hotel Group — Biophilic Pavilion',
      p5D: 'Backlit architectural canopy integrated with live greenery and hospitality meeting suites.',
      p6V: 'IFEMA Madrid · FIJMA',
      p6T: 'Logical Games — Large-Span Island Booth',
      p6D: '360° aisle visibility with concealed under-floor 380V power distribution for active gaming hardware.',
      divH2: 'Five specialized divisions under a single turnkey partner.',
      divSub: 'Ideal for international exhibitors flying into Barcelona or Madrid who need zero-friction local execution.',
      d1T: 'Custom Trade-Show Booths & Pavilions',
      d1P: 'End-to-end 3D design, custom carpentry, rigging approvals, AV, and on-site build at Fira Barcelona, IFEMA Madrid, Paris, and Germany.',
      d2T: 'Television Broadcast Sets (Platós de TV)',
      d2P: 'Camera-calibrated broadcast studios, curved LED cycloramas, anchor desks, and acoustic lighting grids.',
      d3T: 'Congresses, Summits & Corporate Stages',
      d3P: 'Keynote stages, registration halls, VIP hospitality lounges, and directional venue branding.',
      d4T: 'Outdoor Pavilions & Temporary Structures',
      d4P: 'Weather-engineered marquees and architectural pop-ups for roadshows and outdoor activations.',
      d5T: 'Corporate Interior Design & Showrooms',
      d5P: 'Permanent brand showrooms, headquarters interiors, and flagship commercial spaces.',
      sedH2: 'Dual operational headquarters in Barcelona and Madrid.',
      sedSub: 'Direct local engineering and logistics right beside Fira Barcelona and IFEMA Madrid.',
      sb1T: 'Barcelona Headquarters (22@ Sant Martí)',
      sb1P: 'Carrer de Pere IV, 29-35, 1º 6ª · 08018 Barcelona, Spain — Minutes from Fira Gran Via (MWC / ISE) and CCIB.',
      sb2T: 'Madrid Production & Logistics Hub',
      sb2P: 'Calle Estaño, 19, Pol. San Lorenzo · 45200 Illescas (Madrid) — Rapid deployment into IFEMA Madrid.',
      f1Q: 'Do you handle all Fira Barcelona and IFEMA technical approvals and rigging filings?',
      f1A: 'Yes. As your local turnkey contractor, we submit all structural drawings, rigging load calculations, electrical orders, and health-and-safety paperwork directly to the venue.',
      f2Q: 'What does your UN Climate Neutral Now recognition mean for our ESG reporting?',
      f2A: 'M&P Stands was the first Spanish stand contractor recognized by UN Climate Neutral Now, helping international exhibitors meet European corporate sustainability targets.',
      f3Q: 'Can you build our booth across multiple European cities?',
      f3A: 'Yes. We design modular and custom concepts that travel across Barcelona, Madrid, Paris, Frankfurt, Cologne, and Abu Dhabi.',
      ftLegalT: 'Corporate Details (Spain LSSI-CE)',
      ftLegalP: 'M&P NIN PUNTONET, S.L. · Tax ID (CIF) B66396904 (EU VAT ESB66396904). Registered office: C/ Pere IV, 29-35, 1º 6ª, 08018 Barcelona, Spain.',
      ftSedesT: 'Direct Commercial Contact',
      ftPrivT: 'GDPR Data Protection',
      ftPrivP: 'Full EU GDPR (2016/679) compliance. Privacy desk: lopd@mpstands.com · Zero ad-tracking cookies.'
    },
    fr: {
      htmlLang: 'fr',
      ribbonL: 'Prototype Technique Privé — Démonstration exclusive pour <strong>M&amp;P Stands (Barcelone &amp; Madrid)</strong> · Non indexé.',
      ribbonR: 'Ingénierie Web &amp; 3D par <a href="https://fernandoenq.github.io/?lang=en" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navPortfolio: 'Réalisations',
      navDivisions: '5 Pôles Clé en Main',
      navSedes: 'Barcelone & Madrid',
      navFaq: 'FAQ',
      headerCta: '<span><span class="hide-xs">Demander </span>Devis</span>',
      heroH1: 'Stands d’exposition clé en main, congrès et plateaux TV à <span class="accent">Barcelone, Madrid et en Europe.</span>',
      heroLead: 'Conception 3D, menuiserie propre et montage intégral pour Fira Barcelona, IFEMA Madrid, SIAL Paris et grands salons européens.',
      btnPortfolio: 'Voir Nos Réalisations',
      btnCall: 'Appeler Barcelone · +34 93 426 00 99',
      climateNote: '<strong>Pionnier UN Climate Neutral Now :</strong> première agence espagnole de stands reconnue pour l’éco-conception modulaire.',
      dt1: 'Avis Vérifiés Google',
      dd1: '4,9 / 5,0 · 79 Avis Clients',
      dt2: 'Centres Opérationnels',
      dd2: 'Barcelone HQ · Madrid Logistique',
      dt3: 'Contact Direct',
      dd3: 'mkt@mpstands.com · +34 93 426 00 99',
      m_isla: 'Îlot + Élingage',
      m_doble: 'Double Étage VIP',
      m_plato: 'Plateau TV / Congrès',
      m_eco: 'Éco Climate-Neutral',
      hudHint: 'Faites glisser à 360° pour inspecter le stand 3D',
      lblSqm: 'Surface au sol',
      lblVenue: 'Parc des Expositions',
      a_led: 'Mur LED',
      a_rig: 'Élingage Suspendu',
      a_kiosk: 'Totem Tactile 55"',
      smKw: 'Puissance 380V Est.',
      smEco: 'Taux Réemployable',
      sendBrief: 'Envoyer le Brief 3D (mkt@mpstands.com)',
      portH2: 'Stands livrés dans les grands parcs d’exposition européens et mondiaux.',
      portSub: 'Sélection réelle de pavillons conçus, fabriqués et montés par M&P Stands.',
      p1V: 'IFEMA Madrid · Expodental',
      p1T: 'Ortoplus — Îlot avec Couronne LED Suspendue',
      p1D: 'Architecture lumineuse avec enseigne haute rétroéclairée, comptoirs courbes et salon privé.',
      p2V: 'Europe · Automobile & Mobilité',
      p2T: 'Valeo — Pavillon Suspendu & Podium Véhicule',
      p2D: 'Canopée acoustique suspendue à lames lumineuses et plancher technique renforcé.',
      p3V: 'Barcelone · CosmoBeauty / AMWC',
      p3T: 'INDIBA — Mur Vidéo LED Haute Définition',
      p3D: 'Intégration audiovisuelle grand format sans bordures et vitrines produits rétroéclairées.',
      p4V: 'Allemagne · Intermot Cologne',
      p4T: 'HJC Helmets — Tambour Suspendu & Présentoirs Acier',
      p4D: 'Signalétique aérienne cylindrique, mur LED racing et mobilier sur mesure.',
      p5V: 'IFEMA Madrid · FITUR',
      p5T: 'Lopesan Hotel Group — Architecture Biophilique',
      p5D: 'Portique architectural rétroéclairé avec végétation naturelle intégrée.',
      p6V: 'IFEMA Madrid · FIJMA',
      p6T: 'Logical Games — Grand Îlot Technologique',
      p6D: 'Enseigne haute 360° et distribution électrique intégrée sous plancher technique.',
      divH2: 'Cinq pôles techniques avec un interlocuteur unique clé en main.',
      divSub: 'De la conception 3D et des dossiers techniques jusqu’au démontage.',
      d1T: 'Stands sur Mesure pour Salons Internationaux',
      d1P: 'Menuiserie, électricité, élingage et coordination complète à Fira Barcelona, IFEMA Madrid, SIAL Paris et Francfort.',
      d2T: 'Plateaux de Télévision & Scénographie Broadcast',
      d2P: 'Studios TV, cycloramas LED, tables de plateau et éclairage calibré broadcast.',
      d3T: 'Congrès, Conventions & Scènes',
      d3P: 'Scènes plénières, espaces d’accréditation, salons VIP et signalétique.',
      d4T: 'Chapiteaux & Structures Éphémères',
      d4P: 'Pavillons extérieurs temporaires pour événements et tournées de marque.',
      d5T: 'Architecture Intérieure & Showrooms',
      d5P: 'Aménagement de bureaux, showrooms permanents et espaces retail.',
      sedH2: 'Double implantation à Barcelone et Madrid.',
      sedSub: 'Logistique interne directe aux portes de Fira Barcelona et d’IFEMA Madrid.',
      sb1T: 'Siège Barcelone (District 22@ / Sant Martí)',
      sb1P: 'Carrer de Pere IV, 29-35, 1º 6ª · 08018 Barcelone — Accès immédiat à Fira Gran Via (MWC / ISE) et CCIB.',
      sb2T: 'Centre de Production & Logistique Madrid',
      sb2P: 'Calle Estaño, 19, Pol. San Lorenzo · 45200 Illescas (Madrid) — Déploiement direct sur IFEMA Madrid.',
      f1Q: 'Gérez-vous les dossiers techniques et l’élingage auprès de Fira Barcelona et IFEMA ?',
      f1A: 'Oui. Nous prenons en charge tous les plans techniques, calculs de charge, commandes électriques et autorisations auprès des organisateurs.',
      f2Q: 'Que garantit votre distinction UN Climate Neutral Now ?',
      f2A: 'Nous sommes le premier standiste espagnol reconnu par l’ONU Climate Neutral Now pour nos structures réutilisables et bas carbone.',
      f3Q: 'Intervenez-vous en France et ailleurs en Europe ?',
      f3A: 'Oui. Nos équipes réalisent régulièrement des stands en France (SIAL Paris, Bordeaux), en Allemagne et au Moyen-Orient.',
      ftLegalT: 'Mentions Légales (LSSI-CE)',
      ftLegalP: 'M&P NIN PUNTONET, S.L. · CIF B66396904 (TVA UE ESB66396904). C/ Pere IV, 29-35, 1º 6ª, 08018 Barcelone.',
      ftSedesT: 'Contact Commercial Direct',
      ftPrivT: 'Protection des Données (RGPD)',
      ftPrivP: 'Conformité RGPD (UE 2016/679). Contact : lopd@mpstands.com · Zéro cookie publicitaire.'
    }
  };

  var state = {
    lang: 'es',
    mode: 'isla',
    sqm: 64,
    venue: 'Fira Barcelona Gran Via (MWC / ISE / Alimentaria)',
    led: true,
    rigging: true,
    kiosk: true
  };

  var engine3d = null;

  function setText(id, v) {
    var el = document.getElementById(id);
    if (el && typeof v === 'string') el.textContent = v;
  }

  function setHtml(id, v) {
    var el = document.getElementById(id);
    if (el && typeof v === 'string') el.innerHTML = v;
  }

  function refreshConfigurator() {
    if (engine3d) {
      engine3d.update({
        mode: state.mode,
        sqm: state.sqm,
        led: state.led,
        rigging: state.rigging,
        kiosk: state.kiosk
      });
    }

    setText('sqm-val', state.sqm + ' m²');

    // Calculate realistic 380V power load (kW) & circularity %
    var baseKw = Math.round(state.sqm * 0.09 * 10) / 10;
    if (state.mode === 'doble') baseKw += 3.5;
    if (state.mode === 'plato') baseKw += 5.0;
    if (state.led) baseKw += 4.2;
    if (state.rigging) baseKw += 2.4;
    if (state.kiosk) baseKw += 0.8;
    var kwStr = baseKw.toFixed(1) + ' kW · 380V';

    var reusePct = state.mode === 'eco' ? 92 : state.mode === 'plato' ? 84 : state.mode === 'doble' ? 78 : 82;

    setText('val-kw', kwStr);
    setText('val-eco', reusePct + '% FSC/Alu');

    var t = I18N[state.lang];
    var modeName = t['m_' + state.mode] || state.mode;
    var extras = [];
    if (state.led) extras.push(t.a_led);
    if (state.rigging) extras.push(t.a_rig);
    if (state.kiosk) extras.push(t.a_kiosk);

    var subject = 'Briefing Stand 3D (' + state.sqm + ' m² — ' + state.venue + ')';
    var lines = [
      'Hola equipo de M&P Stands,',
      '',
      'Solicitamos propuesta técnica llave en mano con la siguiente configuración inicial:',
      '• Tipología: ' + modeName,
      '• Superficie: ' + state.sqm + ' m²',
      '• Recinto / Feria: ' + state.venue,
      '• Equipamiento: ' + (extras.length ? extras.join(', ') : 'Estándar'),
      '• Potencia estimada: ' + kwStr,
      '',
      'Empresa / Marca:',
      'Fechas del evento:'
    ];

    var briefBtn = document.getElementById('send-brief-btn');
    if (briefBtn) {
      briefBtn.setAttribute(
        'href',
        'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'))
      );
    }
  }

  function applyLanguage(lang) {
    state.lang = I18N[lang] ? lang : 'es';
    var t = I18N[state.lang];
    document.documentElement.lang = t.htmlLang;

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    setHtml('ribbon-l', t.ribbonL);
    setHtml('ribbon-r', t.ribbonR);
    setText('nav-portfolio', t.navPortfolio);
    setText('nav-divisions', t.navDivisions);
    setText('nav-sedes', t.navSedes);
    setText('nav-faq', t.navFaq);
    setHtml('header-cta', t.headerCta);

    setHtml('hero-h1', t.heroH1);
    setText('hero-lead', t.heroLead);
    setText('btn-portfolio', t.btnPortfolio);
    setText('btn-call', t.btnCall);
    setHtml('climate-note', t.climateNote);

    setText('dt-1', t.dt1); setText('dd-1', t.dd1);
    setText('dt-2', t.dt2); setText('dd-2', t.dd2);
    setText('dt-3', t.dt3); setText('dd-3', t.dd3);

    setText('m-isla', t.m_isla);
    setText('m-doble', t.m_doble);
    setText('m-plato', t.m_plato);
    setText('m-eco', t.m_eco);
    setText('hud-hint', t.hudHint);
    setText('lbl-sqm', t.lblSqm);
    setText('lbl-venue', t.lblVenue);
    setText('a-led', t.a_led);
    setText('a-rig', t.a_rig);
    setText('a-kiosk', t.a_kiosk);
    setText('sm-kw', t.smKw);
    setText('sm-eco', t.smEco);
    setText('send-brief-btn', t.sendBrief);

    setText('port-h2', t.portH2);
    setText('port-sub', t.portSub);
    setText('p1-v', t.p1V); setText('p1-t', t.p1T); setText('p1-d', t.p1D);
    setText('p2-v', t.p2V); setText('p2-t', t.p2T); setText('p2-d', t.p2D);
    setText('p3-v', t.p3V); setText('p3-t', t.p3T); setText('p3-d', t.p3D);
    setText('p4-v', t.p4V); setText('p4-t', t.p4T); setText('p4-d', t.p4D);
    setText('p5-v', t.p5V); setText('p5-t', t.p5T); setText('p5-d', t.p5D);
    setText('p6-v', t.p6V); setText('p6-t', t.p6T); setText('p6-d', t.p6D);

    setText('div-h2', t.divH2);
    setText('div-sub', t.divSub);
    setText('d1-t', t.d1T); setText('d1-p', t.d1P);
    setText('d2-t', t.d2T); setText('d2-p', t.d2P);
    setText('d3-t', t.d3T); setText('d3-p', t.d3P);
    setText('d4-t', t.d4T); setText('d4-p', t.d4P);
    setText('d5-t', t.d5T); setText('d5-p', t.d5P);

    setText('sed-h2', t.sedH2);
    setText('sed-sub', t.sedSub);
    setText('sb1-t', t.sb1T); setText('sb1-p', t.sb1P);
    setText('sb2-t', t.sb2T); setText('sb2-p', t.sb2P);

    setText('f1-q', t.f1Q); setText('f1-a', t.f1A);
    setText('f2-q', t.f2Q); setText('f2-a', t.f2A);
    setText('f3-q', t.f3Q); setText('f3-a', t.f3A);

    setText('ft-legal-t', t.ftLegalT);
    setText('ft-legal-p', t.ftLegalP);
    setText('ft-sedes-t', t.ftSedesT);
    setText('ft-priv-t', t.ftPrivT);
    setText('ft-priv-p', t.ftPrivP);

    refreshConfigurator();
  }

  window.addEventListener('DOMContentLoaded', function () {
    if (window.mountMPStand3D) {
      engine3d = window.mountMPStand3D(document.getElementById('mp-3d-canvas'));
    }

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        applyLanguage(b.getAttribute('data-lang'));
      });
    });

    document.querySelectorAll('.mode3d-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.mode3d-btn').forEach(function (x) {
          x.classList.remove('active');
          x.setAttribute('aria-pressed', 'false');
        });
        b.classList.add('active');
        b.setAttribute('aria-pressed', 'true');
        state.mode = b.getAttribute('data-mode');
        refreshConfigurator();
      });
    });

    var sqmRange = document.getElementById('sqm-range');
    if (sqmRange) {
      sqmRange.addEventListener('input', function () {
        state.sqm = parseInt(sqmRange.value, 10) || 64;
        refreshConfigurator();
      });
    }

    var venueSel = document.getElementById('venue-select');
    if (venueSel) {
      venueSel.addEventListener('change', function () {
        state.venue = venueSel.value;
        refreshConfigurator();
      });
    }

    document.querySelectorAll('.addon-pill').forEach(function (p) {
      p.addEventListener('click', function () {
        var key = p.getAttribute('data-addon');
        state[key] = !state[key];
        p.classList.toggle('active', state[key]);
        p.setAttribute('aria-pressed', state[key] ? 'true' : 'false');
        refreshConfigurator();
      });
    });

    applyLanguage('es');
  });
})();
