/* ==========================================================================
   MARA BRASIL — MOTION, BILINGUAL PT/EN ENGINE, USD SIMULATOR & LIVE WHATSAPP
   Single smooth-scroll engine (Lenis + GSAP ScrollTrigger), word-mask reveal,
   interactive Central Florida neighborhood & mortgage console, smart mobile bar.
   ========================================================================== */
(function () {
  "use strict";

  var currentLang = "pt";
  var currentThesis = "vacation";
  var currentRegion = "windermere";
  var currentPaymode = "financed";
  var currentComp = "mara";

  /* ------------------------------------------------------------------------
     1. Bilingual Dictionary (PT-BR & Native US Real Estate EN)
     ------------------------------------------------------------------------ */
  var I18N = {
    pt: {
      ribbon_pill: "Prévia Exclusiva",
      ribbon_text: "Novo portal bilíngue de alta velocidade (&lt;1s) desenhado sob medida para <strong>Mara Brasil</strong>.",
      nav_console: "Bairros & Simulador USD",
      nav_pillars: "Estratégias",
      nav_comp: "Diferencial",
      nav_about: "Sobre Mara",
      nav_reviews: "Avaliações 5.0★",
      nav_cta: "Agendar Consultoria",
      hero_badge_broker: "REALIZE INTERNATIONAL REALTY LLC",
      hero_title: "Seu imóvel e <em>patrimônio em dólar</em> no coração da Flórida.",
      hero_lead: "Assessoria imobiliária bilíngue (Português & Inglês) de ponta a ponta em Orlando, Windermere, Winter Garden, Kissimmee e Miami — da aprovação do financiamento americano à entrega das chaves.",
      hero_cta_primary: "Montar Meu Plano em Dólar",
      hero_cta_secondary: "Simular Entrada & Bairros",
      metric_1: "Nota máxima unânime em 53 avaliações verificadas no Google",
      metric_2: "Entrada em financiamento nos EUA para brasileiros (30 anos)",
      metric_3: "Condução jurídica, contábil, MLS e vistoria sem barreira de idioma",
      hero_card_status: "● Atendimento Direto em Orlando & Online",
      console_kicker: "Console Interativo de Patrimônio",
      console_title: "Explore os bairros nobres de Orlando e <em>simule sua entrada em dólar.</em>",
      console_desc: "Alterne entre as teses de compra (Vacation Home perto da Disney, Moradia em distritos escolares A+ ou Construir para Vender) e ajuste o valor do imóvel para visualizar o capital inicial estimado.",
      tab_vacation: "Vacation Home (Renda AirBnB / Disney)",
      tab_living: "Moradia Familiar & Escolas A+",
      tab_spec: "Construir para Vender (Spec Home)",
      console_live: "MLS Central Florida · Parâmetros Reais",
      sim_price_lbl: "Valor Estimado do Imóvel (USD)",
      sim_mode_fin: "Financiamento p/ Estrangeiro",
      sim_mode_fin_sub: "Entrada ~28% · Prazo até 30 anos",
      sim_mode_cash: "Aquisição à Vista (Cash)",
      sim_mode_cash_sub: "Fechamento ágil & poder de barganha",
      sim_closing_lbl: "Custos Médios de Fechamento",
      sim_disclaimer: "*Simulação educativa de referência para compradores internacionais (Foreign National Loans). Taxas e aprovação dependem da análise individual junto aos mortgage lenders parceiros na Flórida.",
      sim_cta: "Enviar Esta Simulação para Mara Brasil →",
      pillars_kicker: "Portfólio de Atuação na Flórida",
      pillars_title: "Quatro frentes seguras para <em>dolarizar seu patrimônio.</em>",
      p1_title: "Casas de Temporada & Renda em Dólar",
      p1_desc: "Imóveis mobiliados em resorts com zoneamento oficial de Short-Term Rental próximos aos parques da Disney em Kissimmee, Davenport e Orlando, unindo lazer da família e receita recorrente em dólar.",
      p1_meta: "✓ Zoneamento AirBnB / Booking validado",
      p2_title: "Moradia & Mudança para a Flórida",
      p2_desc: "Curadoria de Single-Family Homes e Townhomes em Windermere, Winter Garden, Dr. Phillips, Lake Nona e Winter Park, mapeando distritos escolares A+, segurança e qualidade de vida.",
      p2_meta: "✓ New Construction & Revenda MLS",
      p3_title: "Construir para Vender nos EUA",
      p3_desc: "Estruturação completa para investidores que desejam adquirir terrenos selecionados, construir projetos residenciais de alta liquidez na Flórida e capturar margem de desenvolvimento em dólar.",
      p3_meta: "✓ Análise de lote, custo/sqft e saída",
      p4_title: "Venda Estratégica do Seu Imóvel",
      p4_desc: "Avaliação comparativa real (CMA), posicionamento visual no MLS americano, exposição para compradores locais e internacionais e condução segura do closing e FIRPTA para estrangeiros.",
      p4_meta: "✓ Distribuição oficial MLS & Realize Realty",
      comp_kicker: "Segurança Cross-Border",
      comp_title: "Por que investir com <em>assessoria dedicada ao comprador?</em>",
      comp_btn_mara: "Com Mara Brasil (Realtor®)",
      comp_btn_alone: "Sem Assessoria Especializada",
      c1_lbl: "Custo de Representação na Compra",
      c2_lbl: "Financiamento & Remessa Cambial",
      c3_lbl: "Acesso a Inventário & Negociação",
      c4_lbl: "Vistoria & Pós-Chave",
      about_kicker: "Quem Conduz Sua Jornada",
      about_title: "Mara Brasil — <em>Atenção pessoal, rigor técnico e transparência.</em>",
      about_p1: "Corretora de imóveis licenciada no estado da Flórida associada à Realize International Realty LLC, Mara Brasil construiu reputação nota 5.0 máxima no Google atendendo famílias e investidores do Brasil e dos Estados Unidos em Orlando e Miami.",
      about_p2: "Fluente em Português e Inglês, atua pessoalmente em cada etapa: definição estratégica do bairro, análise de rentabilidade, pré-aprovação de crédito internacional, condução documental junto à Title Company e entrega organizada do imóvel.",
      reviews_title: "O que dizem os clientes que <em>já compraram com a Mara.</em>",
      brief_kicker: "Atendimento Direto no WhatsApp Oficial",
      brief_title: "Monte seu perfil em 15 segundos e <em>fale direto com a Mara.</em>",
      brief_desc: "Selecione abaixo seu objetivo, faixa de investimento e região de interesse. A mensagem é estruturada ao vivo para agilizar sua curadoria personalizada no MLS.",
      chip_goal_lbl: "1. Seu Objetivo na Flórida",
      chip_region_lbl: "2. Regiões de Preferência (Multi-seleção)",
      chip_budget_lbl: "3. Faixa de Investimento Total",
      chip_name_lbl: "4. Seu Nome (Opcional)",
      wa_online: "● WhatsApp Oficial Verificado (+1 321)",
      wa_send_cta: "Iniciar Conversa no WhatsApp (+1 321‑987‑3085)",
      footer_bio: "Consultoria imobiliária bilíngue especializada em compra, venda, Vacation Homes e construção patrimonial em Orlando, Windermere, Winter Garden, Kissimmee e Miami, Flórida.",
      footer_areas: "Regiões Atendidas (FL)",
      footer_contact: "Contato Direto",
      footer_compliance: "Todas as informações financeiras são estimativas educativas e não constituem oferta formal de crédito.",
      mob_cta: "WhatsApp"
    },
    en: {
      ribbon_pill: "Exclusive Preview",
      ribbon_text: "High-velocity (&lt;1s) bilingual luxury portal custom-engineered for <strong>Mara Brasil</strong>.",
      nav_console: "Neighborhoods & USD Calculator",
      nav_pillars: "Advisory",
      nav_comp: "Why Mara",
      nav_about: "About Mara",
      nav_reviews: "5.0★ Reviews",
      nav_cta: "Book Consultation",
      hero_badge_broker: "REALIZE INTERNATIONAL REALTY LLC",
      hero_title: "Luxury homes &amp; <em>dollar wealth</em> in Central Florida.",
      hero_lead: "End-to-end bilingual real estate advisory (English & Portuguese) across Orlando, Windermere, Winter Garden, Kissimmee, and Miami — from U.S. mortgage pre-approval to closing table.",
      hero_cta_primary: "Build My Florida Portfolio",
      hero_cta_secondary: "Explore Areas & Calculator",
      metric_1: "Unanimous 5.0-star rating across 53 verified Google Reviews",
      metric_2: "Down payment options on 30-yr U.S. Foreign National mortgages",
      metric_3: "Seamless MLS, Title Company, legal & CPA coordination in EN/PT",
      hero_card_status: "● Direct Advisory in Orlando & Virtual Tours",
      console_kicker: "Interactive Florida Property Console",
      console_title: "Explore prime Orlando neighborhoods &amp; <em>estimate your capital.</em>",
      console_desc: "Switch between investment theses (Disney-corridor Vacation Homes, A+ School District Relocation, or Build-to-Sell Spec Homes) and adjust property value in real time.",
      tab_vacation: "Vacation Home (Short-Term Rental)",
      tab_living: "Primary Residence & A+ Schools",
      tab_spec: "Build-to-Sell (Spec Home Equity)",
      console_live: "MLS Central Florida · Live Benchmarks",
      sim_price_lbl: "Target Property Value (USD)",
      sim_mode_fin: "U.S. Mortgage / Foreign National",
      sim_mode_fin_sub: "~28% Down · Up to 30-Year Term",
      sim_mode_cash: "All-Cash Acquisition",
      sim_mode_cash_sub: "Fast closing & stronger negotiation leverage",
      sim_closing_lbl: "Estimated Closing Costs",
      sim_disclaimer: "*Educational estimates for domestic and Foreign National financing. Final rates and LTV depend on lender underwriting in Florida.",
      sim_cta: "Send This Scenario to Mara Brasil →",
      pillars_kicker: "Florida Real Estate Advisory",
      pillars_title: "Four proven strategies to <em>acquire &amp; grow in Florida.</em>",
      p1_title: "Disney-Area Vacation Homes",
      p1_desc: "Turnkey resort residences zoned for short-term rentals in Kissimmee, Davenport, and Orlando — combining family vacations with year-round USD hospitality income.",
      p1_meta: "✓ Verified Short-Term Rental Zoning",
      p2_title: "Relocation & Family Estates",
      p2_desc: "Curated Single-Family Homes and Townhomes in Windermere, Winter Garden, Dr. Phillips, Lake Nona, and Winter Park near top-rated Orange & Osceola schools.",
      p2_meta: "✓ New Construction & MLS Resale",
      p3_title: "Build-to-Sell Spec Homes",
      p3_desc: "Full-cycle guidance for investors acquiring prime Florida lots, developing high-demand residential builds, and capturing dollar construction equity upon resale.",
      p3_meta: "✓ Lot sourcing, cost/sqft & exit CMA",
      p4_title: "Strategic Home Selling",
      p4_desc: "Data-backed Comparative Market Analysis (CMA), MLS syndication, domestic & international buyer reach, and smooth Title/FIRPTA closing execution.",
      p4_meta: "✓ Full MLS & Realize Realty Exposure",
      comp_kicker: "Buyer Representation Advantage",
      comp_title: "Why work with a <em>dedicated Florida Realtor®?</em>",
      comp_btn_mara: "With Mara Brasil (Realtor®)",
      comp_btn_alone: "Going Direct / Unrepresented",
      c1_lbl: "Buyer Representation Fee",
      c2_lbl: "Lending, LLC & Tax Network",
      c3_lbl: "Inventory & Builder Incentives",
      c4_lbl: "Inspection & Closing Oversight",
      about_kicker: "Your Licensed Advisor",
      about_title: "Mara Brasil — <em>Personal dedication, market depth &amp; clarity.</em>",
      about_p1: "A licensed Florida Real Estate professional with Realize International Realty LLC, Mara Brasil holds a spotless 5.0-star Google rating serving U.S. and Brazilian families and investors across Orlando and Miami.",
      about_p2: "Fluent in English and Portuguese, Mara personally oversees neighborhood selection, yield analysis, mortgage lender matching, builder walkthroughs, and Title Company closing.",
      reviews_title: "Verified feedback from <em>families &amp; investors.</em>",
      brief_kicker: "Direct Verified WhatsApp Concierge",
      brief_title: "Configure your brief in 15 seconds &amp; <em>chat directly with Mara.</em>",
      brief_desc: "Pick your objective, preferred neighborhoods, and budget bracket. Your message updates live so Mara can prepare tailored MLS listings.",
      chip_goal_lbl: "1. Your Florida Goal",
      chip_region_lbl: "2. Preferred Areas (Multi-select)",
      chip_budget_lbl: "3. Target Investment Range",
      chip_name_lbl: "4. Your Name (Optional)",
      wa_online: "● Official Verified WhatsApp (+1 321)",
      wa_send_cta: "Start WhatsApp Chat (+1 321‑987‑3085)",
      footer_bio: "Bilingual real estate advisory specializing in residential purchases, Vacation Homes, Build-to-Sell investments, and home sales across Orlando, Windermere, Winter Garden, Kissimmee, and Miami.",
      footer_areas: "Service Areas (FL)",
      footer_contact: "Direct Contact",
      footer_compliance: "All financial figures are educational estimates and do not constitute a formal lending commitment.",
      mob_cta: "WhatsApp"
    }
  };

  /* ------------------------------------------------------------------------
     2. Regional Data & Comparator Data
     ------------------------------------------------------------------------ */
  var REGIONS = {
    windermere: {
      img: "assets/region-windermere.jpg",
      badge: "Butler Chain of Lakes · Luxury Estates",
      pt: {
        title: "Windermere — Mansões & Condomínios de Alto Padrão",
        desc: "Endereço mais prestigiado da Grande Orlando, cercado pela cadeia de lagos Butler Chain of Lakes, campos de golfe, condomínios fechados e escolas nota A+.",
        tags: ["Single-Family & Lakefront", "Escolas Nota A+", "Alta Valorização Patrimonial"]
      },
      en: {
        title: "Windermere — Lakefront & Gated Luxury Estates",
        desc: "Greater Orlando's premier luxury enclave surrounded by the Butler Chain of Lakes, championship golf communities, gated privacy, and A-rated schools.",
        tags: ["Lakefront & Golf Estates", "A+ School District", "Prime Long-Term Equity"]
      }
    },
    wintergarden: {
      img: "assets/region-wintergarden.jpg",
      badge: "Horizon West & Winter Park · Lifestyle",
      pt: {
        title: "Winter Garden & Winter Park — Qualidade de Vida Familiar",
        desc: "O polo que mais cresce entre famílias brasileiras e americanas (Horizon West), combinando lançamentos de grandes construtoras, charme gastronômico e excelente liquidez.",
        tags: ["New Construction (Horizon West)", " Perfil Familiar & Escolas A+", " Forte Demanda de Revenda"]
      },
      en: {
        title: "Winter Garden & Winter Park — Master-Planned Living",
        desc: "Fast-growing Horizon West master-planned communities paired with historic Winter Park charm, top schools, walkable dining, and strong resale demand.",
        tags: ["Horizon West New Builds", "Top Family Communities", "High Resale Liquidity"]
      }
    },
    orlando: {
      img: "assets/region-orlando.jpg",
      badge: "Dr. Phillips, Lake Nona & Orlando",
      pt: {
        title: "Dr. Phillips & Lake Nona — Eixo Médico, Tech & Gastronomia",
        desc: "Localização central estratégica ao lado da famosa Restaurant Row em Dr. Phillips e do polo de inovação e saúde de Lake Nona, a minutos do aeroporto MCO.",
        tags: ["Restaurant Row & Medical City", "15–20 min do Aeroporto MCO", "Moradia & Locação Anual"]
      },
      en: {
        title: "Dr. Phillips & Lake Nona — Innovation & Dining Hub",
        desc: "Central convenience near Dr. Phillips' famed Restaurant Row and Lake Nona's Medical City & sports innovation hub, minutes from Orlando International (MCO).",
        tags: ["Medical City & Tech Hub", "Near MCO Airport", "Long-Term Executive Rentals"]
      }
    },
    kissimmee: {
      img: "assets/region-kissimmee.jpg",
      badge: "Disney Corridor · Short-Term Rental Resorts",
      pt: {
        title: "Kissimmee & Celebration — Capital Mundial das Vacation Homes",
        desc: "Condomínios-resort completos com parque aquático, clubhouse e zoneamento legal para locação de curta temporada (AirBnB/VRBO) a poucos minutos da Disney.",
        tags: ["Zoneamento AirBnB Oficial", "Fluxo Turístico o Ano Todo", "Receita Bruta em Dólar"]
      },
      en: {
        title: "Kissimmee & Celebration — Disney Vacation Home Corridor",
        desc: "Amenity-rich gated resort communities legally zoned for short-term vacation rentals (AirBnB/VRBO) just minutes from Walt Disney World.",
        tags: ["Short-Term Rental Zoned", "Year-Round Tourism Demand", "Turnkey USD Cashflow"]
      }
    }
  };

  var COMP_DATA = {
    mara: {
      pt: [
        ["US$ 0 p/ Comprador*", "Nos EUA, a comissão padrão na compra de construtoras e grande parte do MLS é remunerada pelo vendedor/builder, garantindo defesa exclusiva dos seus interesses."],
        ["Rede Pré-Homologada", "Conexão direta com mortgage brokers que aprovam brasileiros com renda no Brasil, contadores CPA (abertura de LLC/sucessão) e câmbio registrado."],
        ["100% do MLS + Builders", "Comparação imparcial entre todas as construtoras de Orlando (incentivos de closing costs e upgrades) sem ficar preso ao estoque de um único plantão."],
        ["Acompanhamento Real", "Inspeção por vídeo ao vivo caso você esteja no Brasil, conferência de Title Company e indicação de administradoras de temporada e property management."]
      ],
      en: [
        ["$0 Buyer Fee*", "In most Florida new-construction and MLS transactions, brokerage compensation is covered by the seller or builder while Mara represents your side."],
        ["Vetted Lending & CPA", "Direct introductions to Florida Foreign National & domestic mortgage lenders, cross-border CPAs (LLC structuring), and licensed Title Companies."],
        ["Full MLS + All Builders", "Unbiased side-by-side comparison of closing-cost credits and builder incentives across every community instead of a single sales office."],
        ["Walkthrough to Post-Close", "Live video inspections for remote buyers, closing statement review, and vetted short-term rental or property management partners."]
      ]
    },
    alone: {
      pt: [
        ["Mesmo Preço de Tabela", "Ir direto ao plantão da construtora nos EUA NÃO reduz o preço do imóvel — e o vendedor do plantão representa juridicamente apenas a construtora."],
        ["Burocracia Fragmentada", "Risco de escolher estrutura societária errada (exposição ao imposto sucessório americano FIRPTA/Estate Tax) ou travar na comprovação internacional."],
        ["Visão Limitada", "Sem acesso aos históricos reais de venda do MLS nem aos incentivos ocultos de fechamento que construtoras concedem na mesa de negociação."],
        ["Risco Operacional", "Comprar imóvel de temporada em condomínio cujo HOA proíbe AirBnB, ou assumir entrega de obra à distância sem conferência técnica independente."]
      ],
      en: [
        ["Same Builder List Price", "Walking into a builder's sales center unrepresented does not discount the home price — and the on-site rep legally represents the builder alone."],
        ["Cross-Border Blind Spots", "Higher risk of suboptimal ownership structure (FIRPTA / U.S. estate tax exposure) or delays with international mortgage underwriting."],
        ["Partial Market View", "No access to private MLS sold comps or off-sheet closing-cost incentives available across competing Orlando communities."],
        ["Zoning & Remote Risks", "Risk of buying in an HOA that restricts short-term rentals or closing remotely without independent walkthrough oversight."]
      ]
    }
  };

  /* ------------------------------------------------------------------------
     3. Word-Mask Split & Smooth Scroll (Lenis + GSAP ScrollTrigger)
     ------------------------------------------------------------------------ */
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyWordMasks(el) {
    if (!el || reducedMotion) return;
    // Preserve aria-label for screen readers
    if (!el.getAttribute("aria-label")) {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    }
  }

  document.querySelectorAll("[data-word-reveal]").forEach(applyWordMasks);

  if (!reducedMotion && typeof window.Lenis !== "undefined") {
    var lenis = new window.Lenis({
      duration: 1.08,
      smoothWheel: true
    });

    if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (t) {
        lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  if (!reducedMotion && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    var gsap = window.gsap;
    gsap.utils.toArray(".pillar-card, .review-card, .metric-card").forEach(function (card, idx) {
      gsap.from(card, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        delay: (idx % 4) * 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Simulator & Region Explorer Logic
     ------------------------------------------------------------------------ */
  function fmtUSD(n) {
    return "US$ " + Math.round(n).toLocaleString("en-US");
  }

  function renderRegion() {
    var data = REGIONS[currentRegion];
    if (!data) return;
    var loc = data[currentLang];
    var img = document.getElementById("region-img");
    var badge = document.getElementById("region-badge");
    var title = document.getElementById("region-title");
    var desc = document.getElementById("region-desc");
    var tagsWrap = document.getElementById("region-tags");

    if (img && img.getAttribute("src") !== data.img) {
      img.style.opacity = "0.4";
      setTimeout(function () {
        img.setAttribute("src", data.img);
        img.style.opacity = "1";
      }, 120);
    }
    if (badge) badge.textContent = data.badge;
    if (title) title.textContent = loc.title;
    if (desc) desc.textContent = loc.desc;
    if (tagsWrap) {
      tagsWrap.innerHTML = loc.tags
        .map(function (t) {
          return "<span>" + t.trim() + "</span>";
        })
        .join("");
    }
  }

  function renderSimulator() {
    var slider = document.getElementById("price-slider");
    if (!slider) return;
    var price = parseInt(slider.value, 10) || 650000;
    document.getElementById("sim-price-val").textContent = fmtUSD(price);

    var isFin = currentPaymode === "financed";
    var downPct = currentThesis === "spec" ? 0.35 : 0.28;
    var entry = isFin ? price * downPct : price;
    var loan = isFin ? price - entry : 0;
    var closing = price * (isFin ? 0.035 : 0.02);

    var lblEntry = document.getElementById("sim-lbl-entry");
    var lblLoan = document.getElementById("sim-lbl-loan");
    var lblUpside = document.getElementById("sim-lbl-upside");
    var valUpside = document.getElementById("sim-val-upside");

    if (currentLang === "pt") {
      lblEntry.textContent = isFin
        ? "Entrada Estimada (" + Math.round(downPct * 100) + "%)"
        : "Capital de Aquisição (100%)";
      lblLoan.textContent = isFin ? "Saldo Financiado nos EUA" : "Financiamento Bancário";
    } else {
      lblEntry.textContent = isFin
        ? "Estimated Down Payment (" + Math.round(downPct * 100) + "%)"
        : "Cash Purchase Capital (100%)";
      lblLoan.textContent = isFin ? "Financed U.S. Principal" : "Mortgage Debt";
    }

    document.getElementById("sim-val-entry").textContent = fmtUSD(entry);
    document.getElementById("sim-val-loan").textContent = isFin
      ? fmtUSD(loan)
      : currentLang === "pt"
      ? "US$ 0 (Livre de Juros)"
      : "US$ 0 (Debt-Free)";
    document.getElementById("sim-val-closing").textContent = "~" + fmtUSD(closing);

    if (currentThesis === "vacation") {
      lblUpside.textContent =
        currentLang === "pt" ? "Receita Bruta Estimada (Short-Term)" : "Est. Gross Annual Short-Term Rev.";
      var lowK = Math.round((price * 0.088) / 1000);
      var highK = Math.round((price * 0.114) / 1000);
      valUpside.textContent = "US$ " + lowK + "k – " + highK + "k/" + (currentLang === "pt" ? "ano" : "yr");
    } else if (currentThesis === "living") {
      lblUpside.textContent =
        currentLang === "pt" ? "Perfil de Patrimônio Familiar" : "Family Equity Profile";
      valUpside.textContent =
        currentLang === "pt" ? "Escolas A+ & Dólar" : "A+ Schools & USD Equity";
    } else {
      lblUpside.textContent =
        currentLang === "pt" ? "Ciclo Médio Build-to-Sell" : "Typical Build-to-Sell Cycle";
      valUpside.textContent =
        currentLang === "pt" ? "12 a 18 meses (USD)" : "12–18 Months (USD)";
    }
  }

  function renderComparator() {
    var box = document.getElementById("comp-box");
    if (!box) return;
    box.classList.toggle("is-pain", currentComp === "alone");
    var rows = COMP_DATA[currentComp][currentLang];
    for (var i = 0; i < 4; i++) {
      var vEl = document.getElementById("c" + (i + 1) + "-val");
      var dEl = document.getElementById("c" + (i + 1) + "-desc");
      if (vEl) vEl.textContent = rows[i][0];
      if (dEl) dEl.textContent = rows[i][1];
    }
  }

  /* ------------------------------------------------------------------------
     5. Live WhatsApp Briefing Configurator (wa.me/13219873085)
     ------------------------------------------------------------------------ */
  function updateWhatsAppBubble() {
    var goalBtn = document.querySelector("#chips-goal .chip.is-selected");
    var budgetBtn = document.querySelector("#chips-budget .chip.is-selected");
    var regionBtns = document.querySelectorAll("#chips-region .chip.is-selected");
    var nameInput = document.getElementById("client-name");

    var goal = goalBtn ? goalBtn.getAttribute("data-val") : "Imóvel na Flórida";
    var budget = budgetBtn ? budgetBtn.getAttribute("data-val") : "US$ 500k a US$ 850k";
    var regions = [];
    regionBtns.forEach(function (b) {
      regions.push(b.getAttribute("data-val"));
    });
    var regionStr = regions.length ? regions.join(", ") : "Orlando / Flórida";
    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "";

    var msg;
    if (currentLang === "pt") {
      msg =
        "Olá, Mara!" +
        (name ? " Aqui é " + name + "." : "") +
        " Vim pelo seu portal e gostaria de conversar sobre imóveis na Flórida:\n\n" +
        "• Objetivo: " +
        goal +
        "\n• Regiões: " +
        regionStr +
        "\n• Faixa: " +
        budget +
        "\n\nPodemos agendar uma conversa rápida?";
    } else {
      msg =
        "Hi Mara!" +
        (name ? " My name is " + name + "." : "") +
        " I visited your Florida Real Estate portal and would love to connect:\n\n" +
        "• Goal: " +
        goal +
        "\n• Areas: " +
        regionStr +
        "\n• Budget: " +
        budget +
        "\n\nCould we schedule a brief consultation?";
    }

    var liveText = document.getElementById("wa-live-text");
    var sendBtn = document.getElementById("wa-send-btn");
    if (liveText) liveText.textContent = msg;
    if (sendBtn) {
      sendBtn.setAttribute(
        "href",
        "https://wa.me/13219873085?text=" + encodeURIComponent(msg)
      );
    }
  }

  /* ------------------------------------------------------------------------
     6. Event Bindings
     ------------------------------------------------------------------------ */
  // Dismissible preview ribbon
  var closeRibbon = document.getElementById("close-ribbon");
  if (closeRibbon) {
    closeRibbon.addEventListener("click", function () {
      var rib = document.getElementById("preview-ribbon");
      if (rib) rib.style.display = "none";
    });
  }

  // Language switcher (PT / EN)
  document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      if (!lang || !I18N[lang]) return;
      currentLang = lang;
      document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

      document.querySelectorAll(".lang-switch__btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });

      var dict = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerHTML = dict[key];
      });
      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-html");
        if (dict[key]) el.innerHTML = dict[key];
      });

      renderRegion();
      renderSimulator();
      renderComparator();
      updateWhatsAppBubble();
    });
  });

  // Console thesis tabs
  document.querySelectorAll(".console-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      currentThesis = tab.getAttribute("data-thesis") || "vacation";
      document.querySelectorAll(".console-tab").forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      // Auto-focus typical matching region for better UX
      if (currentThesis === "vacation") currentRegion = "kissimmee";
      if (currentThesis === "living") currentRegion = "windermere";
      if (currentThesis === "spec") currentRegion = "wintergarden";
      document.querySelectorAll(".region-pill").forEach(function (p) {
        p.classList.toggle("is-active", p.getAttribute("data-region") === currentRegion);
      });
      renderRegion();
      renderSimulator();
    });
  });

  // Region pills
  document.querySelectorAll(".region-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      currentRegion = pill.getAttribute("data-region") || "windermere";
      document.querySelectorAll(".region-pill").forEach(function (p) {
        p.classList.toggle("is-active", p === pill);
      });
      renderRegion();
    });
  });

  // Simulator slider & payment mode
  var priceSlider = document.getElementById("price-slider");
  if (priceSlider) {
    priceSlider.addEventListener("input", renderSimulator);
  }
  document.querySelectorAll(".sim-mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentPaymode = btn.getAttribute("data-paymode") || "financed";
      document.querySelectorAll(".sim-mode-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderSimulator();
    });
  });

  // Apply simulator state into briefing
  var simApply = document.getElementById("sim-apply-btn");
  if (simApply) {
    simApply.addEventListener("click", function () {
      var price = priceSlider ? parseInt(priceSlider.value, 10) : 650000;
      var targetBudgetIdx = price <= 500000 ? 0 : price <= 850000 ? 1 : price <= 1500000 ? 2 : 3;
      var budgetChips = document.querySelectorAll("#chips-budget .chip");
      budgetChips.forEach(function (c, i) {
        c.classList.toggle("is-selected", i === targetBudgetIdx);
      });
      updateWhatsAppBubble();
    });
  }

  // Comparator toggle
  document.querySelectorAll(".comp-switch__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentComp = btn.getAttribute("data-comp") || "mara";
      document.querySelectorAll(".comp-switch__btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderComparator();
    });
  });

  // Briefing chips (single-select for goal & budget, multi-select for region)
  function bindSingleChips(containerId) {
    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        wrap.querySelectorAll(".chip").forEach(function (c) {
          c.classList.toggle("is-selected", c === chip);
        });
        updateWhatsAppBubble();
      });
    });
  }
  bindSingleChips("chips-goal");
  bindSingleChips("chips-budget");

  var regionChipsWrap = document.getElementById("chips-region");
  if (regionChipsWrap) {
    regionChipsWrap.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        chip.classList.toggle("is-selected");
        if (!regionChipsWrap.querySelector(".chip.is-selected")) {
          chip.classList.add("is-selected");
        }
        updateWhatsAppBubble();
      });
    });
  }

  var clientNameInput = document.getElementById("client-name");
  if (clientNameInput) {
    clientNameInput.addEventListener("input", updateWhatsAppBubble);
  }

  /* ------------------------------------------------------------------------
     7. Smart Mobile Sticky Bar (hides when Hero CTA or Briefing is visible)
     ------------------------------------------------------------------------ */
  var mobileBar = document.getElementById("mobile-bar");
  var heroCtaGroup = document.getElementById("hero-cta-group");
  var briefingSec = document.getElementById("briefing");
  if (mobileBar && "IntersectionObserver" in window) {
    var heroVis = true;
    var briefVis = false;
    var syncBar = function () {
      mobileBar.classList.toggle("is-hidden", heroVis || briefVis);
    };
    var barObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.target === heroCtaGroup) heroVis = e.isIntersecting;
          if (e.target === briefingSec) briefVis = e.isIntersecting;
        });
        syncBar();
      },
      { threshold: 0.12 }
    );
    if (heroCtaGroup) barObserver.observe(heroCtaGroup);
    if (briefingSec) barObserver.observe(briefingSec);
  }

  // Initial render
  renderRegion();
  renderSimulator();
  renderComparator();
  updateWhatsAppBubble();
})();
