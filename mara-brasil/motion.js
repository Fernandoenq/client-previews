/* ==========================================================================
   MARA BRASIL — ARCHITECTURAL INTERACTIONS, PT/EN SWITCHER & USD WORKSHEET
   Zero scroll-jacking, CSS interruptible transitions, blur-bridged photo swap,
   Foreign National Mortgage calculator, direct WhatsApp & Email dispatch.
   ========================================================================== */
(function () {
  "use strict";

  document.body.classList.add("is-ready");

  var lang = "pt";
  var thesis = "vacation";
  var payMode = "financed";

  var REGION_IMAGES = {
    windermere: {
      src: "assets/region-windermere.jpg",
      alt: "Vista aérea de residências à beira dos lagos em Windermere, Flórida"
    },
    wintergarden: {
      src: "assets/region-wintergarden.jpg",
      alt: "Parque e espelho d'água ao pôr do sol em Winter Garden e Winter Park"
    },
    orlando: {
      src: "assets/region-orlando.jpg",
      alt: "Horizonte central de Orlando e espelho d'água em Dr. Phillips e Lake Eola"
    },
    kissimmee: {
      src: "assets/region-kissimmee.jpg",
      alt: "Orla ao entardecer em Kissimmee, corredor de casas de temporada próximo à Disney"
    }
  };

  var COPY = {
    pt: {
      nav_regions: "Regiões",
      nav_calc: "Entrada & Financiamento",
      nav_mara: "Representação",
      nav_reviews: "Clientes",
      nav_cta: "Conversar com a Mara",
      hero_h1: "Casas e patrimônio em dólar na Flórida.",
      hero_lead:
        "Assessoria bilíngue de ponta a ponta em Orlando, Windermere, Winter Garden, Kissimmee e Miami — da aprovação do financiamento americano para brasileiros até a entrega das chaves.",
      hero_btn_1: "Agendar conversa no WhatsApp",
      hero_btn_2: "Calcular entrada em dólar",
      hf_1_dt: "Corretora licenciada",
      hf_2_dt: "Reputação verificada",
      hf_2_dd: "5,0 no Google (53 avaliações)",
      hf_3_dt: "Financiamento nos EUA",
      hf_3_dd: "Entrada de 25% a 30% · até 30 anos",
      hf_4_dt: "Atendimento direto",
      reg_h2:
        'Quatro endereços para comprar bem na Grande Orlando. <span class="muted">Cada bairro atende a uma regra específica de escola, locação de temporada ou valorização.</span>',
      reg_1_tag: "Lagos & Alto Padrão",
      reg_1_desc:
        "Endereço residencial mais tradicional de alto padrão em Orlando, cercado pelos lagos navegáveis da Butler Chain of Lakes, campos de golfe e condomínios fechados com controle rigoroso.",
      reg_1_s1: "<strong>Perfil:</strong> Moradia familiar e preservação patrimonial",
      reg_1_s2: "<strong>Escolas:</strong> Distrito Orange County Nota A",
      reg_2_tag: "Famílias & Lançamentos",
      reg_2_desc:
        "Horizon West (Winter Garden) concentra os lançamentos mais procurados por famílias brasileiras e americanas, enquanto Winter Park oferece ruas arborizadas históricas, museus e altíssima liquidez.",
      reg_2_s1: "<strong>Perfil:</strong> Casas novas de construtora e revenda rápida",
      reg_2_s2: "<strong>Destaque:</strong> Centro histórico gastronômico e parques",
      reg_3_tag: "Eixo Médico & Central",
      reg_3_desc:
        "Dr. Phillips fica ao lado da famosa Restaurant Row e da Universal; Lake Nona reúne o polo médico e tecnológico (Medical City, USTA) a poucos minutos do Aeroporto Internacional de Orlando (MCO).",
      reg_3_s1: "<strong>Perfil:</strong> Moradia executiva e aluguel residencial anual",
      reg_3_s2: "<strong>Acesso:</strong> 15 a 20 minutos do Aeroporto MCO",
      reg_4_tag: "Temporada Disney (AirBnB)",
      reg_4_desc:
        "Condomínios-resort com parque aquático privativo, segurança 24h e zoneamento municipal oficial para aluguel de curta temporada (Short-Term Rental) a minutos dos parques da Disney.",
      reg_4_s1: "<strong>Perfil:</strong> Vacation Homes com receita recorrente em dólar",
      reg_4_s2: "<strong>Regra:</strong> Zoneamento legal para AirBnB e Booking",
      calc_h2:
        'Folha de planejamento em dólar. <span class="muted">Simule a entrada como comprador estrangeiro (Foreign National Loan) ou aquisição à vista.</span>',
      calc_lbl_thesis: "Finalidade da compra",
      th_vac: "Casa de Temporada (Disney)",
      th_liv: "Moradia Familiar",
      th_spec: "Construir para Vender",
      calc_lbl_price: "Valor do imóvel",
      calc_lbl_mode: "Estrutura de capital",
      md_fin: "Financiamento EUA (~28% entrada)",
      md_cash: "Aquisição à Vista (Cash)",
      sheet_head: "Resumo estimado de aquisição",
      row_closing_dt: "Reserva média de escritura (Closing Costs)",
      row_fee_dt: "Honorários da Mara na compra",
      row_fee_dd: "Pagos pelo vendedor / construtora*",
      sheet_note:
        "*Nos Estados Unidos, a remuneração padrão na compra de imóveis de construtoras e na ampla maioria das ofertas do MLS é custeada pelo vendedor. Valores financeiros são referências educativas sujeitas à aprovação de crédito individual.",
      sheet_btn: "Analisar imóveis nesta faixa com a Mara",
      mara_h2:
        'Mara Brasil. <span class="muted">Representação exclusiva dos interesses do comprador na Flórida.</span>',
      mara_p1:
        "Corretora licenciada no estado da Flórida pela Realize International Realty LLC, Mara conduz pessoalmente famílias e investidores do Brasil e dos Estados Unidos na compra, construção e venda de imóveis em Orlando e Miami.",
      mara_p2:
        "Um ponto que poucos compradores sabem antes de viajar: entrar sozinho no plantão de uma construtora americana não gera desconto no preço da casa — o corretor do plantão representa juridicamente apenas a construtora. Com a Mara ao seu lado, você compara todas as construtoras e o inventário completo do MLS com assessoria em português e inglês.",
      tb_h1: "Etapa",
      tb_h2: "Com Mara Brasil (Realtor®)",
      tb_h3: "Direto no plantão / sozinho",
      tb_r1_c1: "Inventário",
      tb_r1_c2: "Acesso imparcial a 100% do MLS e todas as construtoras",
      tb_r1_c3: "Restrito aos lotes de uma única construtora",
      tb_r2_c1: "Negociação",
      tb_r2_c2: "Busca ativa de créditos de escritura (closing costs) e upgrades",
      tb_r2_c3: "Mesmo preço de tabela, sem defesa do comprador",
      tb_r3_c1: "Estrutura EUA",
      tb_r3_c2: "Ponte com bancos Foreign National, contadores (LLC) e Title Company",
      tb_r3_c3: "Risco tributário (FIRPTA / sucessão) e burocracia solta",
      tb_r4_c1: "Entrega & Gestão",
      tb_r4_c2: "Vistoria por vídeo ao vivo e indicação de gestão de temporada",
      tb_r4_c3: "Recebimento à distância sem conferência independente",
      rev_h2:
        'Nota 5,0 unânime em 53 avaliações no Google. <span class="muted">Relatos verificados de clientes atendidos pela Mara em Orlando.</span>',
      contact_h2:
        'Inicie sua busca com a Mara. <span class="muted">Marque o perfil desejado para abrir a conversa direta no WhatsApp oficial ou enviar por e-mail.</span>',
      desk_lbl_goal: "Objetivo principal",
      desk_lbl_area: "Regiões de interesse (pode marcar mais de uma)",
      desk_lbl_budget: "Faixa de valor do imóvel",
      desk_lbl_name: "Seu nome (opcional)",
      btn_wa: "Conversar no WhatsApp (+1 321‑987‑3085)",
      btn_mail: "Enviar resumo por e-mail",
      footer_about:
        "Assessoria imobiliária licenciada na Flórida para compra, venda, imóveis de temporada e construção residencial na Grande Orlando e em Miami.",
      footer_col_areas: "Áreas de atuação",
      footer_col_direct: "Contato direto",
      footer_disclaimer:
        "Simulações financeiras têm caráter meramente informativo e não configuram proposta formal de financiamento.",
      mob_btn: "Conversar"
    },
    en: {
      nav_regions: "Neighborhoods",
      nav_calc: "Capital & Mortgage",
      nav_mara: "Representation",
      nav_reviews: "Client Letters",
      nav_cta: "Speak with Mara",
      hero_h1: "Homes and dollar real estate across Central Florida.",
      hero_lead:
        "Bilingual buyer and seller representation across Orlando, Windermere, Winter Garden, Kissimmee, and Miami — from U.S. mortgage pre-approval to Title Company closing.",
      hero_btn_1: "Message Mara on WhatsApp",
      hero_btn_2: "Estimate down payment",
      hf_1_dt: "Licensed brokerage",
      hf_2_dt: "Verified track record",
      hf_2_dd: "5.0 on Google (53 reviews)",
      hf_3_dt: "U.S. financing",
      hf_3_dd: "25%–30% down · up to 30-year term",
      hf_4_dt: "Direct advisory",
      reg_h2:
        'Four prime corridors across Greater Orlando. <span class="muted">Each enclave answers a distinct brief for schools, short-term rental zoning, or long-term equity.</span>',
      reg_1_tag: "Lakefront & Golf Estates",
      reg_1_desc:
        "Greater Orlando's premier residential enclave, framed by the navigable Butler Chain of Lakes, championship golf courses, and private gated communities.",
      reg_1_s1: "<strong>Focus:</strong> Primary residences & long-term wealth preservation",
      reg_1_s2: "<strong>Schools:</strong> A-rated Orange County public & private schools",
      reg_2_tag: "Master-Planned & Historic",
      reg_2_desc:
        "Horizon West in Winter Garden leads Central Florida in new-construction family communities, while Winter Park offers brick-lined historic avenues and enduring resale demand.",
      reg_2_s1: "<strong>Focus:</strong> New-build homes & high-liquidity family living",
      reg_2_s2: "<strong>Lifestyle:</strong> Walkable dining villages, trails & lakes",
      reg_3_tag: "Medical City & Central",
      reg_3_desc:
        "Dr. Phillips borders famed Restaurant Row, while Lake Nona anchors Orlando's Medical City and sports technology hub just 15 minutes from Orlando International Airport (MCO).",
      reg_3_s1: "<strong>Focus:</strong> Executive relocation & annual residential leases",
      reg_3_s2: "<strong>Access:</strong> 15–20 minutes from MCO Airport",
      reg_4_tag: "Disney Short-Term Rentals",
      reg_4_desc:
        "Gated resort communities with private waterparks and municipal short-term rental zoning (AirBnB / VRBO) minutes from Walt Disney World.",
      reg_4_s1: "<strong>Focus:</strong> Turnkey Vacation Homes with USD hospitality revenue",
      reg_4_s2: "<strong>Zoning:</strong> Approved for nightly vacation rentals",
      calc_h2:
        'Acquisition & mortgage worksheet. <span class="muted">Model your required capital using a U.S. Foreign National mortgage or an all-cash closing.</span>',
      calc_lbl_thesis: "Acquisition purpose",
      th_vac: "Vacation Home (Disney Area)",
      th_liv: "Primary / Family Residence",
      th_spec: "Build-to-Sell (Spec Home)",
      calc_lbl_price: "Target property price",
      calc_lbl_mode: "Capital structure",
      md_fin: "U.S. Mortgage (~28% down)",
      md_cash: "All-Cash Closing",
      sheet_head: "Estimated capital summary",
      row_closing_dt: "Estimated closing costs reserve",
      row_fee_dt: "Buyer representation fee",
      row_fee_dd: "Covered by seller / builder*",
      sheet_note:
        "*In standard Florida new-construction and most MLS transactions, brokerage compensation is paid by the seller or builder. Figures are educational benchmarks subject to formal lender underwriting.",
      sheet_btn: "Review listings in this range with Mara",
      mara_h2:
        'Mara Brasil. <span class="muted">Dedicated fiduciary representation for the buyer in Florida.</span>',
      mara_p1:
        "Licensed in Florida with Realize International Realty LLC, Mara personally advises U.S. and international families acquiring, building, and selling homes across Greater Orlando and Miami.",
      mara_p2:
        "An essential rule of Florida real estate: walking into a builder's sales office unrepresented never lowers the purchase price — the on-site agent legally represents the builder alone. Working with Mara gives you side-by-side comparisons across every builder and the entire MLS in English and Portuguese.",
      tb_h1: "Stage",
      tb_h2: "With Mara Brasil (Realtor®)",
      tb_h3: "Unrepresented at sales office",
      tb_r1_c1: "Inventory",
      tb_r1_c2: "Unbiased access to 100% of MLS resales and all builders",
      tb_r1_c3: "Limited to a single builder's remaining lots",
      tb_r2_c1: "Negotiation",
      tb_r2_c2: "Active negotiation of closing-cost credits and upgrades",
      tb_r2_c3: "Same published sheet price without buyer advocacy",
      tb_r3_c1: "Cross-Border",
      tb_r3_c2: "Vetted Foreign National & domestic lenders, CPAs (LLC) & Title",
      tb_r3_c3: "Fragmented tax/FIRPTA planning and underwriting",
      tb_r4_c1: "Walkthrough",
      tb_r4_c2: "Live video inspections & vetted property management partners",
      tb_r4_c3: "Remote closing without independent walkthrough oversight",
      rev_h2:
        'A unanimous 5.0 rating across 53 Google reviews. <span class="muted">Verified letters from families and investors Mara has represented in Orlando.</span>',
      contact_h2:
        'Begin your search with Mara. <span class="muted">Select your criteria below to open a direct WhatsApp conversation or send an email brief.</span>',
      desk_lbl_goal: "Primary objective",
      desk_lbl_area: "Preferred neighborhoods (multi-select)",
      desk_lbl_budget: "Target price bracket",
      desk_lbl_name: "Your name (optional)",
      btn_wa: "Continue on WhatsApp (+1 321‑987‑3085)",
      btn_mail: "Send brief via email",
      footer_about:
        "Licensed Florida real estate representation for residential acquisitions, Vacation Homes, Build-to-Sell projects, and property sales in Orlando and Miami.",
      footer_col_areas: "Service areas",
      footer_col_direct: "Direct contact",
      footer_disclaimer:
        "Financial illustrations are provided for informational purposes only and do not constitute a formal loan commitment.",
      mob_btn: "Contact"
    }
  };

  /* ------------------------------------------------------------------------
     1. Header Scroll State
     ------------------------------------------------------------------------ */
  var nav = document.getElementById("site-nav");
  function syncNav() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 56);
  }
  window.addEventListener("scroll", syncNav, { passive: true });
  syncNav();

  /* ------------------------------------------------------------------------
     2. Interactive Neighborhood Ledger + Blur-Bridged Photo Swap
     ------------------------------------------------------------------------ */
  var stageImg = document.getElementById("region-stage-img");
  document.querySelectorAll("#region-ledger .ledger-row").forEach(function (row) {
    var btn = row.querySelector(".ledger-trigger");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var key = row.getAttribute("data-region");
      document.querySelectorAll("#region-ledger .ledger-row").forEach(function (r) {
        var active = r === row;
        r.classList.toggle("is-active", active);
        var b = r.querySelector(".ledger-trigger");
        if (b) b.setAttribute("aria-expanded", active ? "true" : "false");
      });

      var media = REGION_IMAGES[key];
      if (stageImg && media && stageImg.getAttribute("src") !== media.src) {
        stageImg.classList.add("is-swapping");
        setTimeout(function () {
          stageImg.setAttribute("src", media.src);
          stageImg.setAttribute("alt", media.alt);
          stageImg.classList.remove("is-swapping");
        }, 140);
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. USD Acquisition & Foreign National Mortgage Worksheet
     ------------------------------------------------------------------------ */
  var slider = document.getElementById("usd-slider");

  function fmtUSD(v) {
    return "US$ " + Math.round(v).toLocaleString("en-US");
  }

  function updateWorksheet() {
    if (!slider) return;
    var price = parseInt(slider.value, 10) || 650000;
    document.getElementById("usd-display").textContent = fmtUSD(price);

    var isFin = payMode === "financed";
    var downRate = thesis === "spec" ? 0.35 : 0.28;
    var entry = isFin ? price * downRate : price;
    var loan = isFin ? price - entry : 0;
    var closing = price * (isFin ? 0.035 : 0.02);

    var entryDt = document.getElementById("row-entry-dt");
    var loanDt = document.getElementById("row-loan-dt");
    var yieldDt = document.getElementById("row-yield-dt");
    var yieldDd = document.getElementById("row-yield-dd");

    if (lang === "pt") {
      entryDt.textContent = isFin
        ? "Entrada estimada (" + Math.round(downRate * 100) + "%)"
        : "Capital para compra à vista (100%)";
      loanDt.textContent = isFin
        ? "Principal financiado (até 30 anos)"
        : "Dívida hipotecária";
    } else {
      entryDt.textContent = isFin
        ? "Estimated down payment (" + Math.round(downRate * 100) + "%)"
        : "All-cash purchase capital (100%)";
      loanDt.textContent = isFin
        ? "Financed U.S. principal (up to 30 yrs)"
        : "Mortgage balance";
    }

    document.getElementById("row-entry-dd").textContent = fmtUSD(entry);
    document.getElementById("row-loan-dd").textContent = isFin
      ? fmtUSD(loan)
      : lang === "pt"
      ? "US$ 0 (sem financiamento)"
      : "US$ 0 (debt-free)";
    document.getElementById("row-closing-dd").textContent = "~" + fmtUSD(closing);

    if (thesis === "vacation") {
      yieldDt.textContent =
        lang === "pt"
          ? "Receita bruta anual de referência (Short-Term)"
          : "Benchmark gross annual short-term revenue";
      var low = Math.round((price * 0.088) / 1000);
      var high = Math.round((price * 0.114) / 1000);
      yieldDd.textContent =
        "US$ " + low + "k – " + high + "k" + (lang === "pt" ? " / ano" : " / yr");
    } else if (thesis === "living") {
      yieldDt.textContent =
        lang === "pt" ? "Foco patrimonial da família" : "Primary residence profile";
      yieldDd.textContent =
        lang === "pt" ? "Distritos escolares Nota A · Dólar" : "A-rated School Districts · USD Equity";
    } else {
      yieldDt.textContent =
        lang === "pt" ? "Ciclo médio de construção e venda" : "Typical build-to-sell cycle";
      yieldDd.textContent =
        lang === "pt" ? "12 a 18 meses na Flórida" : "12 to 18 months in Florida";
    }
  }

  if (slider) {
    slider.addEventListener("input", updateWorksheet);
  }

  document.querySelectorAll("#calc-thesis .seg-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      thesis = btn.getAttribute("data-thesis") || "vacation";
      document.querySelectorAll("#calc-thesis .seg-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      updateWorksheet();
    });
  });

  document.querySelectorAll("#calc-mode .seg-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      payMode = btn.getAttribute("data-mode") || "financed";
      document.querySelectorAll("#calc-mode .seg-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      updateWorksheet();
    });
  });

  var applySheetBtn = document.getElementById("apply-sheet-btn");
  if (applySheetBtn) {
    applySheetBtn.addEventListener("click", function () {
      var price = slider ? parseInt(slider.value, 10) : 650000;
      var idx = price <= 500000 ? 0 : price <= 850000 ? 1 : price <= 1500000 ? 2 : 3;
      document.querySelectorAll("#desk-budget .desk-opt").forEach(function (b, i) {
        b.classList.toggle("is-selected", i === idx);
      });
      updateConsultationDraft();
    });
  }

  /* ------------------------------------------------------------------------
     4. Closing Consultation Desk -> Direct WhatsApp & Email Dispatch
     ------------------------------------------------------------------------ */
  function updateConsultationDraft() {
    var goalEl = document.querySelector("#desk-goal .desk-opt.is-selected");
    var budgetEl = document.querySelector("#desk-budget .desk-opt.is-selected");
    var areaEls = document.querySelectorAll("#desk-areas .desk-opt.is-selected");
    var nameEl = document.getElementById("visitor-name");

    var goal = goalEl ? goalEl.getAttribute("data-val") : "Imóvel na Flórida";
    var budget = budgetEl ? budgetEl.getAttribute("data-val") : "US$ 500k a US$ 850k";
    var areas = [];
    areaEls.forEach(function (a) {
      areas.push(a.getAttribute("data-val"));
    });
    var areaText = areas.length ? areas.join(", ") : "Orlando";
    var visitor = nameEl && nameEl.value.trim() ? nameEl.value.trim() : "";

    var draft;
    var subject;
    if (lang === "pt") {
      subject = "Consultoria Imobiliária na Flórida — " + goal;
      draft =
        "Olá, Mara!" +
        (visitor ? " Meu nome é " + visitor + "." : "") +
        " Vi seu site e gostaria de conversar sobre compra de imóvel na Flórida:\n\n" +
        "Objetivo: " +
        goal +
        "\nRegiões: " +
        areaText +
        "\nFaixa de valor: " +
        budget;
    } else {
      subject = "Florida Real Estate Inquiry — " + goal;
      draft =
        "Hello Mara," +
        (visitor ? " my name is " + visitor + "." : "") +
        " I visited your website and would like to schedule a consultation:\n\n" +
        "Objective: " +
        goal +
        "\nPreferred areas: " +
        areaText +
        "\nTarget range: " +
        budget;
    }

    var draftNode = document.getElementById("live-draft");
    var waBtn = document.getElementById("wa-dispatch");
    var mailBtn = document.getElementById("mail-dispatch");

    if (draftNode) draftNode.textContent = draft;
    if (waBtn) {
      waBtn.setAttribute(
        "href",
        "https://wa.me/13219873085?text=" + encodeURIComponent(draft)
      );
    }
    if (mailBtn) {
      mailBtn.setAttribute(
        "href",
        "mailto:mara@marabrasilimoveis.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(draft)
      );
    }
  }

  function bindSingleOptions(id) {
    var box = document.getElementById(id);
    if (!box) return;
    box.querySelectorAll(".desk-opt").forEach(function (opt) {
      opt.addEventListener("click", function () {
        box.querySelectorAll(".desk-opt").forEach(function (o) {
          o.classList.toggle("is-selected", o === opt);
        });
        updateConsultationDraft();
      });
    });
  }
  bindSingleOptions("desk-goal");
  bindSingleOptions("desk-budget");

  var areasBox = document.getElementById("desk-areas");
  if (areasBox) {
    areasBox.querySelectorAll(".desk-opt").forEach(function (opt) {
      opt.addEventListener("click", function () {
        opt.classList.toggle("is-selected");
        if (!areasBox.querySelector(".desk-opt.is-selected")) {
          opt.classList.add("is-selected");
        }
        updateConsultationDraft();
      });
    });
  }

  var visitorInput = document.getElementById("visitor-name");
  if (visitorInput) {
    visitorInput.addEventListener("input", updateConsultationDraft);
  }

  /* ------------------------------------------------------------------------
     5. PT / EN Language Toggle
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (!next || !COPY[next]) return;
      lang = next;
      document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

      document.querySelectorAll(".lang-toggle__btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });

      var dict = COPY[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-html");
        if (dict[k]) el.innerHTML = dict[k];
      });

      updateWorksheet();
      updateConsultationDraft();
    });
  });

  /* ------------------------------------------------------------------------
     6. Mobile Direct Contact Bar Visibility
     ------------------------------------------------------------------------ */
  var phoneBar = document.getElementById("phone-bar");
  var heroActions = document.getElementById("hero-actions");
  var closingSec = document.getElementById("contato");
  if (phoneBar && "IntersectionObserver" in window) {
    var heroOn = true;
    var closingOn = false;
    var syncPhoneBar = function () {
      phoneBar.classList.toggle("is-hidden", heroOn || closingOn);
    };
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.target === heroActions) heroOn = entry.isIntersecting;
          if (entry.target === closingSec) closingOn = entry.isIntersecting;
        });
        syncPhoneBar();
      },
      { threshold: 0.1 }
    );
    if (heroActions) io.observe(heroActions);
    if (closingSec) io.observe(closingSec);
  }

  updateWorksheet();
  updateConsultationDraft();
})();
