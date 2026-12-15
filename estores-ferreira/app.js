(function () {
  'use strict';

  var EMAIL_TO = 'comercial@estoresferreira.com';

  var I18N = {
    pt: {
      htmlLang: 'pt-PT',
      ribbonL: 'Protótipo Técnico Privado — Demonstração exclusiva elaborada para <strong>Estores Ferreira (Porto)</strong> · Não indexado em motores de pesquisa.',
      ribbonR: 'Engenharia &amp; Design por <a href="https://fernandoenq.github.io/?lang=pt-pt" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navSim: 'Simulador Solar & Térmico',
      navLines: 'Fabrico & Soluções',
      navAssist: 'Assistência ao Domicílio',
      navStore: 'Loja no Porto',
      headerCta: '<span><span class="hide-xs">Pedir </span>Orçamento</span>',
      heroH1: 'Fabrico por medida de estores térmicos, caixilharia e controlo solar no <span class="accent">Grande Porto.</span>',
      heroLead: 'Soluções exteriores e interiores fabricadas à medida para moradias, apartamentos e escritórios — com montagem própria, motorização elétrica e assistência técnica ao domicílio.',
      btnSim: 'Simular Vão & Isolamento',
      btnAssist: 'Marcar Assistência Técnica',
      dt1: 'Loja & Exposição no Porto',
      dd1: 'Rua de Martim Moniz, 502 · 4100-329 Porto',
      dt2: 'Reputação Verificada',
      dd2: '4,4 / 5,0 · 88 Avaliações no Google',
      dt3: 'Fabrico & Acionamento',
      dd3: 'Fita, Manivela, Mola ou Motorização',
      dt4: 'Atendimento Direto',
      dd4: '22 616 49 07 · 91 524 30 45',
      simH2: 'Simule o controlo luminoso, térmico e as medidas do seu vão.',
      simSub: 'Ajuste a abertura das lâminas e as dimensões da janela para visualizar o comportamento solar e enviar o pedido de orçamento direto para a nossa equipa técnica.',
      elevLeft: 'Alçado Técnico Interativo',
      elevSliderLbl: 'Abertura do Estore / Entrada de Luz',
      p0: '0% Blackout',
      p25: '25% Micro-Ventilação',
      p55: '55% Filtro Solar',
      p100: '100% Recolhido',
      c1Title: '1. Linha de produto ou intervenção',
      sys_ext: 'Estore Exterior Térmico',
      sys_int: 'Estore Interior Screen / Rolo',
      sys_caix: 'Caixilharia Rotura Térmica',
      sys_rep: 'Reparação / Motorização',
      c2W: 'Largura do vão',
      c2H: 'Altura do vão',
      c3Title: '3. Sistema de acionamento',
      drv_motor: 'Motor Elétrico / Comando',
      drv_manual: 'Fita / Corrente Manual',
      drv_maint: 'Substituir Motor / Fita',
      tkArea: 'Área Total do Vão',
      tkSolar: 'Proteção Solar Ativa',
      tkDb: 'Conforto Acústico Est.',
      btnMail: 'Enviar Medidas para Orçamento (comercial@estoresferreira.com)',
      btnCall: 'Ligar para a Loja no Porto · 22 616 49 07',
      linesH2: 'Quatro frentes próprias para obras novas, renovações e reparações.',
      linesSub: 'Acompanhamento familiar e especializado desde o levantamento de medidas no local até à afinação final.',
      l1T: 'Estores Exteriores & Persianas Térmicas',
      l1P: 'Estores em alumínio perfilado com isolamento em poliuretano de alta densidade, alumínio extrudido de segurança ou PVC tradicional, adaptados a caixas compactas ou obra nova.',
      l1M: 'Acionamento: Fita · Fio · Manivela · Mola · Motor Elétrico',
      l2T: 'Estores Interiores por Medida',
      l2P: 'Estores de rolo em tela técnica Screen ou Blackout, venezianas em alumínio e madeira, bandas verticais e plissados desenhados à medida para salas, quartos e gabinetes.',
      l2M: 'Acionamento: Corrente · Manivela · Mola · Motorização Silenciosa',
      l3T: 'Caixilharias de Alumínio, PVC & Marquises',
      l3P: 'Fabrico e montagem de janelas oscilo-batentes, sistemas de correr e fecho de marquises, desde séries tradicionais até perfis avançados com rotura de ponte térmica.',
      l3M: 'Acabamentos: Lacado à cor RAL · Acetinado · Anodizado',
      assistT: 'Montagem & Assistência Técnica ao Domicílio',
      assistP: 'Estores encravados, fitas partidas, substituição de motores tubulares ou conversão de estores manuais para elétricos sem obras pesadas — equipa técnica própria ao domicílio no Porto e em todo o país.',
      assistBtn: 'Pedir Assistência · 91 524 30 45',
      storeH2: 'Visite a nossa loja na Rua de Martim Moniz, no Porto.',
      storeSub: 'Amostras reais de lâminas térmicas, telas interiores e perfis de caixilharia para comparar acabamentos presencialmente.',
      stTitle: 'Estores Ferreira — Porto',
      stDesc: 'Localização central próxima à Avenida da Boavista, Aldoar e Foz do Douro, com facilidade de deslocação técnica a todo o Grande Porto.',
      stAddr: '<strong>Morada:</strong> Rua de Martim Moniz, 502 · 4100-329 Porto, Portugal',
      stFix: '<strong>Telefone Fixo:</strong> <a href="tel:+351226164907">22 616 49 07</a> <span class="anacom-note">(chamada para a rede fixa nacional)</span>',
      stMob: '<strong>Telemóvel Técnico:</strong> <a href="tel:+351915243045">91 524 30 45</a> <span class="anacom-note">(chamada para a rede móvel nacional)</span>',
      stMail: '<strong>E-mail:</strong> <a href="mailto:comercial@estoresferreira.com">comercial@estoresferreira.com</a>',
      mapsCta: 'Ver Direções no Google Maps',
      f1Q: 'É possível motorizar os meus estores atuais sem trocar toda a janela?',
      f1A: 'Sim. Na maioria das caixas de estore existentes instalamos um motor tubular silencioso no eixo atual, eliminando a fita antiga e permitindo controlo por interruptor de parede ou comando à distância.',
      f2Q: 'Qual a diferença entre estores de PVC e estores térmicos de alumínio?',
      f2A: 'Os estores térmicos de alumínio possuem interior preenchido a espuma de poliuretano, garantindo maior resistência ao vento marítimo do Porto, superior isolamento térmico inverno/verão e maior durabilidade.',
      f3Q: 'Fazem deslocação ao domicílio para tirar medidas exatas?',
      f3A: 'Sim. Pode enviar medidas aproximadas pelo simulador acima para uma primeira estimativa e, antes do fabrico, a nossa equipa desloca-se ao local para confirmação milimétrica.',
      f4Q: 'Realizam fecho e renovação de marquises antigas?',
      f4A: 'Sim. Projetamos e substituímos marquises antigas por caixilharia moderna em alumínio com rotura térmica ou PVC e vidro duplo, eliminando infiltrações e perdas de calor.',
      ftCol1T: 'Estores Ferreira',
      ftCol1P: 'Fabrico, montagem e assistência técnica ao domicílio de estores exteriores, estores interiores, caixilharias e marquises.',
      ftCol2T: 'Contactos & Loja (Porto)',
      ftCol3T: 'Informação Legal ao Consumidor',
      ftRal: 'Em cumprimento da Lei n.º 144/2015 (RAL), em caso de litígio de consumo no Grande Porto o consumidor pode recorrer ao CICAP — Tribunal Arbitral de Consumo do Porto (www.cicap.pt).'
    },
    en: {
      htmlLang: 'en',
      ribbonL: 'Private Technical Concept — Prepared exclusively for <strong>Estores Ferreira (Porto)</strong> · Not indexed on search engines.',
      ribbonR: 'Engineered by <a href="https://fernandoenq.github.io/?lang=en" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navSim: 'Solar & Thermal Simulator',
      navLines: 'Products & Glazing',
      navAssist: 'Home Repair Service',
      navStore: 'Porto Showroom',
      headerCta: '<span><span class="hide-xs">Request </span>Quote</span>',
      heroH1: 'Custom thermal roller shutters, interior blinds &amp; architectural glazing in <span class="accent">Porto.</span>',
      heroLead: 'Made-to-measure exterior and interior shading systems for villas, apartments, and offices across Greater Porto — including electric motorization and home repair service.',
      btnSim: 'Simulate Window & Shading',
      btnAssist: 'Book Home Repair Service',
      dt1: 'Porto Showroom',
      dd1: 'Rua de Martim Moniz, 502 · 4100-329 Porto',
      dt2: 'Verified Google Rating',
      dd2: '4.4 / 5.0 · 88 Client Reviews',
      dt3: 'Drive Options',
      dd3: 'Strap, Crank, Spring or Motorized',
      dt4: 'Direct Lines (PT)',
      dd4: '+351 22 616 49 07 · +351 91 524 30 45',
      simH2: 'Simulate daylight control, thermal shielding, and window dimensions.',
      simSub: 'Adjust the shutter opening and window measurements below to inspect solar protection and send your quote request directly to our Porto team.',
      elevLeft: 'Interactive Window Elevation',
      elevSliderLbl: 'Blind Opening / Daylight Intake',
      p0: '0% Blackout',
      p25: '25% Micro-Vent',
      p55: '55% Solar Filter',
      p100: '100% Open',
      c1Title: '1. Shading or glazing system',
      sys_ext: 'Exterior Thermal Shutter',
      sys_int: 'Interior Screen / Blackout',
      sys_caix: 'Thermal-Break Windows',
      sys_rep: 'Repair / Motorization',
      c2W: 'Opening width',
      c2H: 'Opening height',
      c3Title: '3. Control & drive mechanism',
      drv_motor: 'Electric Motor / Remote',
      drv_manual: 'Manual Strap / Chain',
      drv_maint: 'Motor / Strap Repair',
      tkArea: 'Total Opening Area',
      tkSolar: 'Active Solar Block',
      tkDb: 'Est. Acoustic Gain',
      btnMail: 'Send Dimensions for Quote (comercial@estoresferreira.com)',
      btnCall: 'Call Porto Showroom · +351 22 616 49 07',
      linesH2: 'Four in-house specialties for renovations, new builds, and repairs.',
      linesSub: 'Experienced family team serving homeowners, architects, and businesses across Porto and Portugal.',
      l1T: 'Exterior Shutters & Thermal Roller Blinds',
      l1P: 'Polyurethane-insulated aluminum thermal slats, extruded security shutters, and classic PVC blinds engineered for Atlantic weather and full blackout.',
      l1M: 'Operation: Strap · Crank · Spring · Tubular Electric Motor',
      l2T: 'Bespoke Interior Roller & Venetian Blinds',
      l2P: 'Custom technical solar Screen rollers, full Blackout fabrics, wood/aluminum venetians, and pleated blinds tailored to every window.',
      l2M: 'Operation: Chain · Crank · Quiet Motorization',
      l3T: 'Thermally Broken Aluminum/PVC Windows & Sunrooms',
      l3P: 'Custom manufacturing of tilt-and-turn casements, sliding doors, and enclosed balcony sunrooms (marquises) in RAL powder-coated finishes.',
      l3M: 'Finishes: Custom RAL Lacquer · Satin · Anodized',
      assistT: 'In-Home Installation & Repair Across Porto',
      assistP: 'Jammed shutters, broken straps, tubular motor replacements, or upgrading manual blinds to remote electric control — fast home visits by our own technicians.',
      assistBtn: 'Book Technician · +351 91 524 30 45',
      storeH2: 'Visit our showroom on Rua de Martim Moniz in Porto.',
      storeSub: 'Inspect thermal slat profiles, screen fabrics, and window frames in person near Boavista and Foz.',
      stTitle: 'Estores Ferreira — Porto',
      stDesc: 'Conveniently located in Porto (4100-329) with on-site measuring and technical assistance across Greater Porto.',
      stAddr: '<strong>Address:</strong> Rua de Martim Moniz, 502 · 4100-329 Porto, Portugal',
      stFix: '<strong>Landline:</strong> <a href="tel:+351226164907">+351 22 616 49 07</a> <span class="anacom-note">(Portuguese national landline rate)</span>',
      stMob: '<strong>Mobile:</strong> <a href="tel:+351915243045">+351 91 524 30 45</a> <span class="anacom-note">(Portuguese national mobile rate)</span>',
      stMail: '<strong>Email:</strong> <a href="mailto:comercial@estoresferreira.com">comercial@estoresferreira.com</a>',
      mapsCta: 'Open Directions in Google Maps',
      f1Q: 'Can you motorize existing manual shutters without replacing the window?',
      f1A: 'Yes. In most existing Porto shutter boxes we retrofit a quiet tubular electric motor directly inside the roller shaft, controlled via wall switch or wireless remote.',
      f2Q: 'What is the advantage of insulated aluminum shutters over PVC?',
      f2A: 'Polyurethane-filled aluminum slats offer superior resistance to coastal Atlantic wind, better winter/summer thermal insulation, and longer service life.',
      f3Q: 'Do you visit apartments and villas in Porto to take final measurements?',
      f3A: 'Yes. Send rough dimensions above for an initial quote, and our technicians confirm exact millimeter measurements on site prior to manufacturing.',
      f4Q: 'Do you renovate old balcony sunrooms (marquises)?',
      f4A: 'Yes. We replace drafty legacy sunrooms with thermally broken aluminum or PVC frames and double glazing for year-round comfort.',
      ftCol1T: 'Estores Ferreira',
      ftCol1P: 'Custom manufacturing, installation, and home repair of exterior thermal shutters, interior blinds, windows, and sunrooms in Porto.',
      ftCol2T: 'Porto Showroom & Contacts',
      ftCol3T: 'Portuguese Consumer Compliance',
      ftRal: 'Under Portuguese Law No. 144/2015 (ADR/RAL), Greater Porto consumers may refer disputes to CICAP — Porto Consumer Arbitration Court (www.cicap.pt).'
    },
    fr: {
      htmlLang: 'fr',
      ribbonL: 'Prototype Technique Privé — Démonstration exclusive pour <strong>Estores Ferreira (Porto)</strong> · Non indexé.',
      ribbonR: 'Ingénierie &amp; Design par <a href="https://fernandoenq.github.io/?lang=en" target="_blank" rel="noopener">Fernando Filho Studio</a>',
      navSim: 'Simulateur Solaire',
      navLines: 'Fabrication & Menuiserie',
      navAssist: 'Dépannage à Domicile',
      navStore: 'Magasin à Porto',
      headerCta: '<span><span class="hide-xs">Demander </span>Devis</span>',
      heroH1: 'Fabrication sur mesure de volets roulants thermiques, stores et menuiseries à <span class="accent">Porto.</span>',
      heroLead: 'Protections solaires extérieures et intérieures fabriquées sur mesure pour appartements, villas et bureaux dans le Grand Porto — motorisation et dépannage à domicile.',
      btnSim: 'Simuler Vos Dimensions',
      btnAssist: 'Dépannage à Domicile',
      dt1: 'Showroom à Porto',
      dd1: 'Rua de Martim Moniz, 502 · 4100-329 Porto',
      dt2: 'Avis Vérifiés Google',
      dd2: '4,4 / 5,0 · 88 Avis Clients',
      dt3: 'Manœuvre',
      dd3: 'Sangle, Manivelle ou Motorisation',
      dt4: 'Contact Direct (PT)',
      dd4: '+351 22 616 49 07 · +351 91 524 30 45',
      simH2: 'Simulez l’occultation solaire, l’isolation et les cotes de vos fenêtres.',
      simSub: 'Réglez l’ouverture du tablier et vos dimensions pour visualiser la protection thermique et envoyer votre demande de devis à notre équipe à Porto.',
      elevLeft: 'Élévation Technique Interactive',
      elevSliderLbl: 'Ouverture du Volet / Apport Lumineux',
      p0: '0% Occultation',
      p25: '25% Ajourage',
      p55: '55% Filtre Solaire',
      p100: '100% Ouvert',
      c1Title: '1. Gamme de produit ou service',
      sys_ext: 'Volet Roulant Thermique',
      sys_int: 'Store Intérieur Screen',
      sys_caix: 'Menuiserie Rupture Thermique',
      sys_rep: 'Dépannage / Motorisation',
      c2W: 'Largeur tableau',
      c2H: 'Hauteur tableau',
      c3Title: '3. Type de commande',
      drv_motor: 'Moteur Électrique / Radio',
      drv_manual: 'Sangle / Chaînette',
      drv_maint: 'Remplacement Moteur/Sangle',
      tkArea: 'Surface du Vitrage',
      tkSolar: 'Bouclier Solaire Actif',
      tkDb: 'Gain Acoustique Est.',
      btnMail: 'Envoyer les Cotes par E-mail (comercial@estoresferreira.com)',
      btnCall: 'Appeler le Magasin · +351 22 616 49 07',
      linesH2: 'Quatre spécialités internes pour rénovation, neuf et réparation.',
      linesSub: 'Entreprise familiale expérimentée accompagnant propriétaires et architectes à Porto.',
      l1T: 'Volets Roulants Extérieurs & Persiennes',
      l1P: 'Tabliers en aluminium profilé isolé mousse polyuréthane, aluminium extrudé haute sécurité ou PVC sur mesure.',
      l1M: 'Commande : Sangle · Manivelle · Ressort · Moteur Tubulaire',
      l2T: 'Stores Intérieurs sur Mesure',
      l2P: 'Stores enrouleurs toile Screen ou Blackout, vénitiens bois/aluminium et bandes verticales adaptés à chaque pièce.',
      l2M: 'Commande : Chaînette · Manivelle · Motorisation Silencieuse',
      l3T: 'Menuiseries Aluminium, PVC & Vérandas (Marquises)',
      l3P: 'Fenêtres oscillo-battantes, baies coulissantes et fermeture de balcons avec rupture de pont thermique et laquage RAL.',
      l3M: 'Finitions : Laqué RAL · Satiné · Anodisé',
      assistT: 'Pose & Dépannage de Volets à Domicile (Porto)',
      assistP: 'Volets bloqués, sangles rompues ou motorisation de volets existants sans gros travaux — intervention rapide à domicile.',
      assistBtn: 'Appeler un Technicien · +351 91 524 30 45',
      storeH2: 'Visitez notre magasin Rua de Martim Moniz à Porto.',
      storeSub: 'Découvrez nos échantillons de lames thermiques, toiles intérieures et profilés aluminium près de Boavista et Foz.',
      stTitle: 'Estores Ferreira — Porto',
      stDesc: 'Prise de cotes sur place et assistance technique dans tout le Grand Porto.',
      stAddr: '<strong>Adresse :</strong> Rua de Martim Moniz, 502 · 4100-329 Porto, Portugal',
      stFix: '<strong>Fixe :</strong> <a href="tel:+351226164907">+351 22 616 49 07</a> <span class="anacom-note">(tarif fixe national PT)</span>',
      stMob: '<strong>Mobile :</strong> <a href="tel:+351915243045">+351 91 524 30 45</a> <span class="anacom-note">(tarif mobile national PT)</span>',
      stMail: '<strong>E-mail :</strong> <a href="mailto:comercial@estoresferreira.com">comercial@estoresferreira.com</a>',
      mapsCta: 'Itinéraire Google Maps',
      f1Q: 'Peut-on motoriser des volets manuels existants sans changer la fenêtre ?',
      f1A: 'Oui. Nous intégrons un moteur tubulaire silencieux directement dans le coffre existant avec commande murale ou télécommande.',
      f2Q: 'Quel avantage offre l’aluminium thermique face au PVC ?',
      f2A: 'Les lames aluminium isolées polyuréthane résistent mieux au vent côtier de Porto et renforcent l’isolation thermique été/hiver.',
      f3Q: 'Vous déplacez-vous à Porto pour la prise de mesures ?',
      f3A: 'Oui. Après une première estimation, nos techniciens vérifient les cotes exactes sur place avant mise en fabrication.',
      f4Q: 'Rénovez-vous les anciennes marquises et balcons fermés ?',
      f4A: 'Oui. Nous remplaçons les anciennes structures par des menuiseries aluminium à rupture thermique ou PVC double vitrage.',
      ftCol1T: 'Estores Ferreira',
      ftCol1P: 'Fabrication sur mesure, pose et dépannage à domicile de volets roulants, stores intérieurs et menuiseries à Porto.',
      ftCol2T: 'Magasin & Contacts (Porto)',
      ftCol3T: 'Informations Légales (Portugal)',
      ftRal: 'Conformément à la Loi n.º 144/2015 (RAL), tout litige de consommation à Porto relève du CICAP (www.cicap.pt).'
    }
  };

  var state = {
    lang: 'pt',
    openPct: 25,
    system: 'ext',
    widthCm: 160,
    heightCm: 210,
    drive: 'motor'
  };

  function setText(id, v) {
    var el = document.getElementById(id);
    if (el && typeof v === 'string') el.textContent = v;
  }

  function setHtml(id, v) {
    var el = document.getElementById(id);
    if (el && typeof v === 'string') el.innerHTML = v;
  }

  function renderBlindSvg() {
    var svg = document.getElementById('blind-svg');
    if (!svg) return;

    // Window inner glass coordinates: x=60..340 (w=280), y=34..214 (h=180)
    var gx = 60, gy = 34, gw = 280, gh = 180;
    var openFrac = state.openPct / 100;
    // Curtain drop height (when openPct=0 -> full 180px; when openPct=100 -> 10px valance)
    var dropH = Math.max(10, Math.round(gh * (1 - openFrac * 0.92)));
    if (state.openPct === 0) dropH = gh;

    var isInterior = state.system === 'int';
    var slatColor = isInterior ? '#D8DCE2' : '#2E353E';
    var slatStroke = isInterior ? '#BFC6CF' : '#1E2329';

    // Sunlight intensity entering room floor
    var lightAlpha = (0.06 + openFrac * 0.52).toFixed(2);

    var slatsSvg = '';
    if (isInterior) {
      // Roller fabric screen sheet with translucent weave
      var screenOpacity = state.openPct === 0 ? 0.96 : 0.84;
      slatsSvg +=
        '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + dropH + '" fill="' + slatColor + '" fill-opacity="' + screenOpacity + '"/>' +
        '<rect x="' + gx + '" y="' + (gy + dropH - 5) + '" width="' + gw + '" height="5" fill="#7D8792"/>';
    } else {
      // Horizontal aluminum thermal slats + micro-ventilation light slots around 15-40%
      var slatH = 12;
      var count = Math.ceil(dropH / slatH);
      var showMicroSlots = state.openPct > 5 && state.openPct <= 45;
      for (var i = 0; i < count; i++) {
        var sy = gy + i * slatH;
        var sh = Math.min(slatH, gy + dropH - sy);
        if (sh <= 0) break;
        slatsSvg +=
          '<rect x="' + gx + '" y="' + sy + '" width="' + gw + '" height="' + sh + '" fill="' + slatColor + '" stroke="' + slatStroke + '" stroke-width="1"/>';
        if (showMicroSlots && sh >= 9 && i < count - 1) {
          for (var k = 0; k < 7; k++) {
            var slotX = gx + 22 + k * 38;
            slatsSvg +=
              '<rect x="' + slotX + '" y="' + (sy + sh - 2.2) + '" width="14" height="1.8" rx="0.8" fill="#F9D98C" fill-opacity="0.9"/>';
          }
        }
      }
      // Heavy extruded bottom bar
      slatsSvg +=
        '<rect x="' + gx + '" y="' + (gy + dropH - 6) + '" width="' + gw + '" height="6" fill="#181C21"/>';
    }

    // Floor light stripes when micro-venting or partially open
    var beamY = 224;
    var beamPoly =
      '<polygon points="60,214 340,214 378,266 22,266" fill="#F6C868" fill-opacity="' + lightAlpha + '"/>';

    // Dimension labels
    var dimLabel = (state.widthCm / 100).toFixed(2) + ' m × ' + (state.heightCm / 100).toFixed(2) + ' m';

    svg.innerHTML =
      '<defs>' +
        '<linearGradient id="portoSky" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#87AFCF"/>' +
          '<stop offset="68%" stop-color="#DFC9A6"/>' +
          '<stop offset="100%" stop-color="#C6A982"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<!-- Interior Wall & Oak Floor -->' +
      '<rect x="0" y="0" width="400" height="220" fill="#20262E"/>' +
      '<rect x="0" y="218" width="400" height="52" fill="#3B3228"/>' +
      beamPoly +
      '<!--Porto Granite Window Frame & Sky -->' +
      '<rect x="48" y="16" width="304" height="204" rx="2" fill="#C9CFD6"/>' +
      '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="url(#portoSky)"/>' +
      '<!-- Distant Atlantic Horizon & Sun -->' +
      '<circle cx="282" cy="82" r="20" fill="#FFF2CC" fill-opacity="0.85"/>' +
      '<rect x="60" y="158" width="280" height="56" fill="#5D768C" fill-opacity="0.55"/>' +
      '<!-- Double-Leaf Thermal-Break Casement Mullion -->' +
      '<rect x="197" y="34" width="6" height="180" fill="#232930"/>' +
      '<rect x="60" y="34" width="280" height="180" fill="none" stroke="#232930" stroke-width="5"/>' +
      '<!-- Animated Shutter / Blind Assembly -->' +
      slatsSvg +
      '<!-- Top Compact Shutter Box (Caixa de Estore) -->' +
      '<rect x="52" y="16" width="296" height="19" fill="#232930" stroke="#39434F" stroke-width="1"/>' +
      '<!-- Live Technical Dimension Tag -->' +
      '<rect x="142" y="234" width="116" height="22" rx="3" fill="#14181D" stroke="#39434F" stroke-width="1"/>' +
      '<text x="200" y="249" text-anchor="middle" fill="#F2F4F7" font-family="DM Sans, sans-serif" font-size="11.5" font-weight="700">' + dimLabel + '</text>';
  }

  function updateSimulation() {
    var areaM2 = ((state.widthCm / 100) * (state.heightCm / 100)).toFixed(2);
    var closedFactor = 1 - state.openPct / 100;

    var baseSolarMax = state.system === 'ext' ? 96 : state.system === 'caix' ? 78 : state.system === 'int' ? 86 : 92;
    var solarBlock = Math.round(12 + closedFactor * (baseSolarMax - 12));

    var baseDb = state.system === 'caix' ? 40 : state.system === 'ext' ? 34 : 26;
    var dbVal = Math.round(baseDb - (state.openPct / 100) * 8);

    setText('open-readout', state.openPct + '%');
    setText('w-val', state.widthCm + ' cm');
    setText('h-val', state.heightCm + ' cm');
    setText('tk-area', areaM2 + ' m²');
    setText('tk-solar', solarBlock + '%');
    setText('tk-db', '+' + dbVal + ' dB');

    document.querySelectorAll('.preset-pill').forEach(function (p) {
      p.classList.toggle('active', parseInt(p.getAttribute('data-open'), 10) === state.openPct);
    });

    renderBlindSvg();

    // Build localized mailto link to comercial@estoresferreira.com
    var sysLabels = I18N[state.lang];
    var chosenSys = sysLabels['sys_' + state.system] || '';
    var chosenDrv = sysLabels['drv_' + state.drive] || '';

    var subject, bodyLines;
    if (state.lang === 'en') {
      subject = 'Quote Request (' + chosenSys + ' - ' + state.widthCm + 'x' + state.heightCm + ' cm)';
      bodyLines = [
        'Hello Estores Ferreira team,',
        '',
        'I would like to request a quote / home visit in Greater Porto:',
        '• Solution: ' + chosenSys,
        '• Window Dimensions: ' + state.widthCm + ' cm × ' + state.heightCm + ' cm (' + areaM2 + ' m²)',
        '• Drive / Service: ' + chosenDrv,
        '',
        'Name & Phone:',
        'Location / Parish in Porto:'
      ];
    } else if (state.lang === 'fr') {
      subject = 'Demande de devis (' + chosenSys + ' - ' + state.widthCm + 'x' + state.heightCm + ' cm)';
      bodyLines = [
        'Bonjour l’équipe Estores Ferreira,',
        '',
        'Je souhaite demander un devis / déplacement à Porto :',
        '• Solution : ' + chosenSys,
        '• Dimensions : ' + state.widthCm + ' cm × ' + state.heightCm + ' cm (' + areaM2 + ' m²)',
        '• Commande : ' + chosenDrv,
        '',
        'Nom et Téléphone :',
        'Adresse à Porto :'
      ];
    } else {
      subject = 'Pedido de Orçamento — ' + chosenSys + ' (' + state.widthCm + 'x' + state.heightCm + ' cm)';
      bodyLines = [
        'Exmos. Senhores (Estores Ferreira),',
        '',
        'Gostaria de solicitar orçamento / confirmação de medidas para o seguinte vão:',
        '• Solução pretendida: ' + chosenSys,
        '• Medidas aproximadas: ' + state.widthCm + ' cm × ' + state.heightCm + ' cm (' + areaM2 + ' m²)',
        '• Acionamento / Serviço: ' + chosenDrv,
        '',
        'Nome e Contacto Telefónico:',
        'Localidade / Concelho:'
      ];
    }

    var mailBtn = document.getElementById('sim-mail-btn');
    if (mailBtn) {
      mailBtn.setAttribute(
        'href',
        'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'))
      );
    }
  }

  function applyLang(lang) {
    state.lang = I18N[lang] ? lang : 'pt';
    var t = I18N[state.lang];
    document.documentElement.lang = t.htmlLang;

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    setHtml('ribbon-l', t.ribbonL);
    setHtml('ribbon-r', t.ribbonR);
    setText('nav-sim', t.navSim);
    setText('nav-lines', t.navLines);
    setText('nav-assist', t.navAssist);
    setText('nav-store', t.navStore);
    setHtml('header-cta', t.headerCta);

    setHtml('hero-h1', t.heroH1);
    setText('hero-lead', t.heroLead);
    setText('btn-sim', t.btnSim);
    setText('btn-assist', t.btnAssist);

    setText('dt-1', t.dt1); setText('dd-1', t.dd1);
    setText('dt-2', t.dt2); setText('dd-2', t.dd2);
    setText('dt-3', t.dt3); setText('dd-3', t.dd3);
    setText('dt-4', t.dt4); setText('dd-4', t.dd4);

    setText('sim-h2', t.simH2);
    setText('sim-sub', t.simSub);
    setText('elev-left', t.elevLeft);
    setText('elev-slider-lbl', t.elevSliderLbl);
    setText('p-0', t.p0);
    setText('p-25', t.p25);
    setText('p-55', t.p55);
    setText('p-100', t.p100);

    setText('c1-title', t.c1Title);
    setText('sys-ext', t.sys_ext);
    setText('sys-int', t.sys_int);
    setText('sys-caix', t.sys_caix);
    setText('sys-rep', t.sys_rep);
    setText('c2-w', t.c2W);
    setText('c2-h', t.c2H);
    setText('c3-title', t.c3Title);
    setText('drv-motor', t.drv_motor);
    setText('drv-manual', t.drv_manual);
    setText('drv-maint', t.drv_maint);

    setText('tk-area-lbl', t.tkArea);
    setText('tk-solar-lbl', t.tkSolar);
    setText('tk-db-lbl', t.tkDb);
    setText('sim-mail-btn', t.btnMail);
    setText('sim-call-btn', t.btnCall);

    setText('lines-h2', t.linesH2);
    setText('lines-sub', t.linesSub);
    setText('l1-t', t.l1T); setText('l1-p', t.l1P); setText('l1-m', t.l1M);
    setText('l2-t', t.l2T); setText('l2-p', t.l2P); setText('l2-m', t.l2M);
    setText('l3-t', t.l3T); setText('l3-p', t.l3P); setText('l3-m', t.l3M);
    setText('assist-t', t.assistT);
    setText('assist-p', t.assistP);
    setText('assist-btn', t.assistBtn);

    setText('store-h2', t.storeH2);
    setText('store-sub', t.storeSub);
    setText('st-title', t.stTitle);
    setText('st-desc', t.stDesc);
    setHtml('st-addr', t.stAddr);
    setHtml('st-fix', t.stFix);
    setHtml('st-mob', t.stMob);
    setHtml('st-mail', t.stMail);
    setText('maps-cta', t.mapsCta);

    setText('f1-q', t.f1Q); setText('f1-a', t.f1A);
    setText('f2-q', t.f2Q); setText('f2-a', t.f2A);
    setText('f3-q', t.f3Q); setText('f3-a', t.f3A);
    setText('f4-q', t.f4Q); setText('f4-a', t.f4A);

    setText('ft-col1-t', t.ftCol1T);
    setText('ft-col1-p', t.ftCol1P);
    setText('ft-col2-t', t.ftCol2T);
    setText('ft-col3-t', t.ftCol3T);
    setText('ft-ral', t.ftRal);

    updateSimulation();
  }

  // Bind controls
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'));
    });
  });

  var openRange = document.getElementById('open-range');
  if (openRange) {
    openRange.addEventListener('input', function () {
      state.openPct = parseInt(openRange.value, 10) || 0;
      updateSimulation();
    });
  }

  document.querySelectorAll('.preset-pill').forEach(function (p) {
    p.addEventListener('click', function () {
      state.openPct = parseInt(p.getAttribute('data-open'), 10) || 0;
      if (openRange) openRange.value = String(state.openPct);
      updateSimulation();
    });
  });

  function bindBtnGroup(groupId, stateKey) {
    var wrap = document.getElementById(groupId);
    if (!wrap) return;
    var btns = wrap.querySelectorAll('.sys-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (x) {
          x.classList.remove('active');
          x.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state[stateKey] = btn.getAttribute('data-val');
        updateSimulation();
      });
    });
  }

  bindBtnGroup('sys-group', 'system');
  bindBtnGroup('drv-group', 'drive');

  var wRange = document.getElementById('w-range');
  var hRange = document.getElementById('h-range');
  if (wRange) {
    wRange.addEventListener('input', function () {
      state.widthCm = parseInt(wRange.value, 10) || 160;
      updateSimulation();
    });
  }
  if (hRange) {
    hRange.addEventListener('input', function () {
      state.heightCm = parseInt(hRange.value, 10) || 210;
      updateSimulation();
    });
  }

  applyLang('pt');
})();
