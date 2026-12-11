/* ==========================================================================
   MARA BRASIL — ARCHITECTURAL INTERACTIONS, EN-PRIMARY / PT SWITCHER & USD SHEET
   English default for Florida market + 1-click Portuguese for Brazilian investors.
   ========================================================================== */
(function () {
  "use strict";

  document.body.classList.add("is-ready");

  var lang = "en";
  var thesis = "vacation";
  var payMode = "domestic";

  var REGION_IMAGES = {
    windermere: {
      src: "assets/region-windermere.jpg",
      altEn: "Aerial view of lakefront homes in Windermere, Florida",
      altPt: "Vista aérea de residências à beira dos lagos em Windermere, Flórida"
    },
    wintergarden: {
      src: "assets/region-wintergarden.jpg",
      altEn: "Lakefront park at sunset in Winter Garden and Winter Park",
      altPt: "Parque e espelho d'água ao pôr do sol em Winter Garden e Winter Park"
    },
    orlando: {
      src: "assets/region-orlando.jpg",
      altEn: "Central Orlando skyline and water reflection near Dr. Phillips",
      altPt: "Horizonte central de Orlando e espelho d'água em Dr. Phillips e Lake Eola"
    },
    kissimmee: {
      src: "assets/region-kissimmee.jpg",
      altEn: "Sunset waterfront in Kissimmee, Disney vacation home corridor",
      altPt: "Orla ao entardecer em Kissimmee, corredor de casas de temporada próximo à Disney"
    }
  };

  var COPY = {
    en: {
      skip_link: "Skip to main content",
      nav_regions: "Neighborhoods",
      nav_calc: "Capital & Mortgage",
      nav_mara: "Representation",
      nav_reviews: "Client Letters",
      nav_cta: "Speak with Mara",
      hero_h1: "Homes and real estate across Central Florida.",
      hero_lead:
        "Dedicated buyer and seller representation across Orlando, Windermere, Winter Garden, Kissimmee, and Miami — serving U.S. families and international investors in English and Portuguese.",
      hero_btn_1: "Message Mara on WhatsApp",
      hero_btn_2: "Estimate down payment",
      hf_1_dt: "Licensed brokerage",
      hf_2_dt: "Verified track record",
      hf_2_dd: "5.0 on Google (53 reviews)",
      hf_3_dt: "U.S. & Foreign National loans",
      hf_3_dd: "Conventional & 25%–30% intl. down",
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
        'Acquisition & mortgage worksheet. <span class="muted">Model your required capital across U.S. Conventional, Foreign National, or all-cash closings.</span>',
      calc_lbl_thesis: "Acquisition purpose",
      th_vac: "Vacation Home (Disney Area)",
      th_liv: "Primary / Family Residence",
      th_spec: "Build-to-Sell (Spec Home)",
      calc_lbl_price: "Target property price",
      calc_lbl_mode: "Capital structure",
      md_dom: "U.S. Buyer (~20% down)",
      md_fin: "Foreign National (~28% down)",
      md_cash: "All-Cash Closing",
      sheet_head: "Estimated capital summary",
      row_closing_dt: "Estimated closing costs reserve",
      row_fee_dt: "Buyer representation fee",
      row_fee_dd: "Covered by seller / builder*",
      sheet_note:
        "*In standard Florida new-construction and most MLS transactions, brokerage compensation is paid by the seller or builder. Figures are educational benchmarks subject to formal lender underwriting.",
      sheet_btn: "Review listings in this range with Mara",
      mara_h2:
        'Mara Brasil. <span class="muted">Dedicated fiduciary representation for buyers and sellers in Florida.</span>',
      mara_p1:
        "Licensed in Florida with Realize International Realty LLC, Mara personally advises U.S. families and international investors acquiring, building, and selling homes across Greater Orlando and Miami.",
      mara_p2:
        "An essential rule of Florida real estate: walking into a builder's sales center unrepresented never lowers the purchase price — the on-site agent legally represents the builder alone. Working with Mara gives you side-by-side comparisons across every builder and the entire MLS in English and Portuguese.",
      tb_h1: "Stage",
      tb_h2: "With Mara Brasil (Realtor®)",
      tb_h3: "Unrepresented at sales office",
      tb_r1_c1: "Inventory",
      tb_r1_c2: "Unbiased access to 100% of MLS resales and all builders",
      tb_r1_c3: "Limited to a single builder's remaining lots",
      tb_r2_c1: "Negotiation",
      tb_r2_c2: "Active negotiation of closing-cost credits and upgrades",
      tb_r2_c3: "Same published sheet price without buyer advocacy",
      tb_r3_c1: "Financing & Tax",
      tb_r3_c2: "Vetted U.S. & Foreign National lenders, CPAs (LLC) & Title",
      tb_r3_c3: "Fragmented tax/FIRPTA planning and underwriting",
      tb_r4_c1: "Walkthrough",
      tb_r4_c2: "In-person & live video inspections plus property management",
      tb_r4_c3: "Closing without independent walkthrough oversight",
      rev_h2:
        'A unanimous 5.0 rating across 53 Google reviews. <span class="muted">Verified letters from clients Mara has represented in Orlando.</span>',
      rev_1_q:
        "“Excellent experience with Mara Brasil! An extremely professional, competent, and attentive Realtor with deep knowledge of the Orlando real estate market. Always available, responsive, and committed to finding the best solutions for her clients.”",
      rev_1_src: "Google Review · 5.0 ★",
      rev_2_q:
        "“Mara was essential throughout our entire journey to find the ideal home. Beyond finding the right house, she supported us at every step—answering questions, guiding documentation, and handling all paperwork with organization and transparency.”",
      rev_2_src: "Google Review · 5.0 ★",
      rev_3_q:
        "“She is very easy to talk to, very knowledgeable. I was happy to work with her.”",
      rev_3_author: "Sonar",
      rev_3_src: "Google Review · 5.0 ★",
      contact_h2:
        'Begin your search with Mara. <span class="muted">Select your criteria below to open a direct WhatsApp conversation or send an email brief.</span>',
      desk_lbl_goal: "Primary objective",
      dg_1: "Buy a Home in Orlando",
      dg_2: "Disney-Area Vacation Home",
      dg_3: "Build-to-Sell Investment",
      dg_4: "Sell My Property",
      desk_lbl_area: "Preferred neighborhoods (multi-select)",
      desk_lbl_budget: "Target price bracket",
      desk_lbl_name: "Your name (optional)",
      name_ph: "e.g. Michael Carter",
      btn_wa: "Continue on WhatsApp (+1 321‑987‑3085)",
      btn_mail: "Send brief via email",
      footer_about:
        "Licensed Florida real estate representation for residential acquisitions, Vacation Homes, Build-to-Sell projects, and property sales in Greater Orlando and Miami.",
      footer_col_areas: "Service areas",
      footer_col_direct: "Direct contact",
      footer_disclaimer:
        "Financial illustrations are provided for informational purposes only and do not constitute a formal loan commitment.",
      mob_btn: "Contact"
    },
    pt: {
      skip_link: "Ir para o conteúdo",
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
        'Folha de planejamento em dólar. <span class="muted">Simule a entrada para residentes nos EUA, brasileiros (Foreign National Loan) ou aquisição à vista.</span>',
      calc_lbl_thesis: "Finalidade da compra",
      th_vac: "Casa de Temporada (Disney)",
      th_liv: "Moradia Familiar",
      th_spec: "Construir para Vender",
      calc_lbl_price: "Valor do imóvel",
      calc_lbl_mode: "Estrutura de capital",
      md_dom: "Residente EUA (~20% entrada)",
      md_fin: "Brasileiro / Exterior (~28%)",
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
      rev_1_q:
        "“Excelente experiência com a Mara Brasil! Uma corretora extremamente profissional, competente e atenciosa, com grande conhecimento do mercado imobiliário de Orlando. Sempre disponível, ágil e comprometida em encontrar as melhores soluções para seus clientes.”",
      rev_1_src: "Google · 5,0 ★",
      rev_2_q:
        "“A Mara foi essencial em toda a nossa jornada para encontrar o imóvel ideal. Além de nos ajudar a encontrar a casa certa, nos deu todo o suporte necessário durante cada etapa, esclarecendo dúvidas, orientando sobre a documentação e conduzindo toda a burocracia com organização e transparência.”",
      rev_2_src: "Google · 5,0 ★",
      rev_3_q:
        "“Foi excelente. Nos ajudou em todas as papeladas burocráticas. Responde todas as mensagens. São eficientes, rápidas, ajudam em tudo o que você precisa.”",
      rev_3_author: "Vinnicius Ramos",
      rev_3_src: "Google · 5,0 ★",
      contact_h2:
        'Inicie sua busca com a Mara. <span class="muted">Marque o perfil desejado para abrir a conversa direta no WhatsApp oficial ou enviar por e-mail.</span>',
      desk_lbl_goal: "Objetivo principal",
      dg_1: "Moradia em Orlando",
      dg_2: "Casa de Temporada (Disney)",
      dg_3: "Construir para Vender",
      dg_4: "Vender Meu Imóvel",
      desk_lbl_area: "Regiões de interesse (pode marcar mais de uma)",
      desk_lbl_budget: "Faixa de valor do imóvel",
      desk_lbl_name: "Seu nome (opcional)",
      name_ph: "Ex.: André Medeiros",
      btn_wa: "Conversar no WhatsApp (+1 321‑987‑3085)",
      btn_mail: "Enviar resumo por e-mail",
      footer_about:
        "Assessoria imobiliária licenciada na Flórida para compra, venda, imóveis de temporada e construção residencial na Grande Orlando e em Miami.",
      footer_col_areas: "Áreas de atuação",
      footer_col_direct: "Contato direto",
      footer_disclaimer:
        "Simulações financeiras têm caráter meramente informativo e não configuram proposta formal de financiamento.",
      mob_btn: "Conversar"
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
          stageImg.setAttribute("alt", lang === "en" ? media.altEn : media.altPt);
          stageImg.classList.remove("is-swapping");
        }, 140);
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. USD Acquisition & Mortgage Worksheet (Domestic 20% / Foreign 28% / Cash)
     ------------------------------------------------------------------------ */
  var slider = document.getElementById("usd-slider");

  function fmtUSD(v) {
    var prefix = lang === "en" ? "$" : "US$ ";
    return prefix + Math.round(v).toLocaleString("en-US");
  }

  function updateWorksheet() {
    if (!slider) return;
    var price = parseInt(slider.value, 10) || 650000;
    document.getElementById("usd-display").textContent = fmtUSD(price);

    var isCash = payMode === "cash";
    var baseDown = payMode === "domestic" ? 0.20 : 0.28;
    var downRate = thesis === "spec" ? 0.35 : baseDown;
    var entry = isCash ? price : price * downRate;
    var loan = isCash ? 0 : price - entry;
    var closing = price * (isCash ? 0.02 : 0.035);

    var entryDt = document.getElementById("row-entry-dt");
    var loanDt = document.getElementById("row-loan-dt");
    var yieldDt = document.getElementById("row-yield-dt");
    var yieldDd = document.getElementById("row-yield-dd");

    if (lang === "en") {
      entryDt.textContent = isCash
        ? "All-cash purchase capital (100%)"
        : "Estimated down payment (" + Math.round(downRate * 100) + "%)";
      loanDt.textContent = isCash
        ? "Mortgage balance"
        : "Financed U.S. principal (up to 30 yrs)";
    } else {
      entryDt.textContent = isCash
        ? "Capital para compra à vista (100%)"
        : "Entrada estimada (" + Math.round(downRate * 100) + "%)";
      loanDt.textContent = isCash
        ? "Dívida hipotecária"
        : "Principal financiado (até 30 anos)";
    }

    document.getElementById("row-entry-dd").textContent = fmtUSD(entry);
    document.getElementById("row-loan-dd").textContent = isCash
      ? lang === "en"
        ? "$0 (debt-free)"
        : "US$ 0 (sem financiamento)"
      : fmtUSD(loan);
    document.getElementById("row-closing-dd").textContent = "~" + fmtUSD(closing);

    if (thesis === "vacation") {
      yieldDt.textContent =
        lang === "en"
          ? "Benchmark gross annual short-term revenue"
          : "Receita bruta anual de referência (Short-Term)";
      var low = Math.round((price * 0.088) / 1000);
      var high = Math.round((price * 0.114) / 1000);
      yieldDd.textContent =
        (lang === "en" ? "$" : "US$ ") + low + "k – " + (lang === "en" ? "$" : "") + high + "k" + (lang === "en" ? " / yr" : " / ano");
    } else if (thesis === "living") {
      yieldDt.textContent =
        lang === "en" ? "Primary residence profile" : "Foco patrimonial da família";
      yieldDd.textContent =
        lang === "en" ? "A-rated School Districts · USD Equity" : "Distritos escolares Nota A · Dólar";
    } else {
      yieldDt.textContent =
        lang === "en" ? "Typical build-to-sell cycle" : "Ciclo médio de construção e venda";
      yieldDd.textContent =
        lang === "en" ? "12 to 18 months in Florida" : "12 a 18 meses na Flórida";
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
      payMode = btn.getAttribute("data-mode") || "domestic";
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

    var goalAttr = lang === "en" ? "data-val-en" : "data-val-pt";
    var goal = goalEl
      ? goalEl.getAttribute(goalAttr) || goalEl.textContent
      : lang === "en"
      ? "Florida Real Estate"
      : "Imóvel na Flórida";
    var budget = budgetEl ? budgetEl.getAttribute("data-val") : "$500k – $850k";
    var areas = [];
    areaEls.forEach(function (a) {
      areas.push(a.getAttribute("data-val"));
    });
    var areaText = areas.length ? areas.join(", ") : "Orlando";
    var visitor = nameEl && nameEl.value.trim() ? nameEl.value.trim() : "";

    var draft;
    var subject;
    if (lang === "en") {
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
    } else {
      subject = "Consultoria Imobiliária na Flórida — " + goal;
      draft =
        "Olá, Mara!" +
        (visitor ? " Meu nome é " + visitor + "." : "") +
        " Vi seu site e gostaria de conversar sobre imóvel na Flórida:\n\n" +
        "Objetivo: " +
        goal +
        "\nRegiões: " +
        areaText +
        "\nFaixa de valor: " +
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
     5. EN / PT Language Toggle (EN Primary Default)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (!next || !COPY[next]) return;
      lang = next;
      document.documentElement.setAttribute("lang", lang === "en" ? "en" : "pt-BR");

      document.querySelectorAll(".lang-toggle__btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });

      // Automatically switch mortgage default mode when toggling EN <-> PT if user hasn't picked cash
      if (payMode !== "cash") {
        payMode = lang === "en" ? "domestic" : "foreign";
        document.querySelectorAll("#calc-mode .seg-btn").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-mode") === payMode);
        });
      }

      var dict = COPY[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-html");
        if (dict[k]) el.innerHTML = dict[k];
      });

      var rev3Author = document.getElementById("rev-3-author");
      if (rev3Author && dict.rev_3_author) rev3Author.textContent = dict.rev_3_author;
      if (visitorInput && dict.name_ph) visitorInput.setAttribute("placeholder", dict.name_ph);

      updateWorksheet();
      updateConsultationDraft();
    });
  });

  /* ------------------------------------------------------------------------
     6. Mobile Direct Contact Bar Visibility
     ------------------------------------------------------------------------ */
  var phoneBar = document.getElementById("phone-bar");
  var heroActions = document.getElementById("hero-actions");
  var closingSec = document.getElementById("contact");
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
