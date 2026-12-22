(() => {
  const STONES = {
    moleanos: {
      badge: "Calcário Moleanos",
      base: "#EAE3D2",
      alt: "#DFD7C4",
      cabochon: "#3B4A54",
      border: "#D5CCB8",
      stroke: "#9A917F",
    },
    estremoz_belgian: {
      badge: "Estremoz + Azul da Bélgica",
      base: "#F2ECE1",
      alt: "#EBE3D5",
      cabochon: "#263038",
      border: "#263038",
      stroke: "#8F887D",
    },
    ataija: {
      badge: "Ataíja Coffee / Azul",
      base: "#CFC4B2",
      alt: "#B7BEC2",
      cabochon: "#343D44",
      border: "#9DA4A8",
      stroke: "#7C7569",
    },
    atlantic: {
      badge: "Atlantic Blue / Valverde",
      base: "#6F7F8A",
      alt: "#62727D",
      cabochon: "#EAE3D2",
      border: "#4A5963",
      stroke: "#3E4B54",
    },
    brecha: {
      badge: "Pedra Brecha Marítima",
      base: "#C89B7B",
      alt: "#BA8C6C",
      cabochon: "#4D372B",
      border: "#9D6E50",
      stroke: "#7D553D",
    },
  };

  const PATTERNS = {
    octagons: {
      title: "Octógonos 400×400 mm + Cabochons 166×166 mm (Planta 1:25)",
      waste: 0.10,
    },
    opus: {
      title: "Opus Romano Padrão Alcáçovas — 4 Formatos Moleanos (Planta 1:25)",
      waste: 0.08,
    },
    large: {
      title: "Ladrilho Arquitetónico Grande Formato 750×750 mm (Planta 1:25)",
      waste: 0.10,
    },
    freelen: {
      title: "Comprimentos Livres × 600 mm — Padrão Plurijó / Perlina (Planta 1:25)",
      waste: 0.09,
    },
  };

  const I18N = {
    pt: {
      brandMeta: "MONTELAVAR · PÊRO PINHEIRO · DESDE 1995",
      navStudio: "Estúdio 2D",
      navWorks: "Obras PT · UK · IE",
      navFinishes: "Pedras & Acabamentos",
      navContact: "Caixa de Amostras",
      navCta: "Pedir Orçamento",
      heroTitle: "Calcários portugueses, mármores e cantaria por medida, transformados em Sintra para obras em Portugal e na Europa.",
      heroDesc: "No polo litológico de Montelavar — Pêro Pinheiro desde 1995, transformamos num parque industrial com mais de 1.800 m² desde o bloco e a chapa em bruto até fachadas ventiladas de 60 mm, pavimentos de piscina antiderrapantes e paginações clássicas com caixa de amostras gratuita para gabinetes de arquitetura.",
      heroBtnPrimary: "Simular Paginação 2D (.SVG)",
      heroBtnSecondary: "Solicitar Caixa de Amostras Grátis",
      studioTitleStrong: "Estúdio 2D de Paginação, Espessura e Carga de Exportação.",
      studioTitleMuted: "Simule à escala 1:25 os nossos padrões reais de corte, acabamento antiderrapante, margem técnica e massa total em pedra natural.",
      worksTitleStrong: "Obras executadas em Portugal, Reino Unido e Irlanda.",
      worksTitleMuted: "Fachadas urbanas em Londres, hotelaria costeira no Guincho, moradias no Algarve e Costa de Prata, e cantaria sacra.",
      contactTitleStrong: "Peça cotação técnica ou a sua caixa de amostras gratuita.",
      contactTitleMuted: "Atendimento direto pela direção e departamento de exportação em Montelavar, Sintra.",
      formHeading: "Pedido de Orçamento / Caixa de Amostras",
      fSubmit: "Enviar Pedido à Direção da Plurimármores",
    },
    en: {
      brandMeta: "MONTELAVAR · SINTRA, PORTUGAL · EST. 1995",
      navStudio: "2D Stone Studio",
      navWorks: "Projects PT · UK · IE",
      navFinishes: "Stones & Finishes",
      navContact: "Free Sample Box",
      navCta: "Request Quote",
      heroTitle: "Portuguese limestones, marbles and bespoke architectural stonework crafted in Sintra for Europe and the UK.",
      heroDesc: "Operating a 1,800+ m² stone yard in Montelavar — Pêro Pinheiro since 1995, we process raw quarry blocks into 60 mm London ventilated facades, R10 sandblasted pool terraces, and classic octagon-and-cabochon floors—with free sample boxes shipped to architectural practices.",
      heroBtnPrimary: "Launch 2D Stone Pattern Studio",
      heroBtnSecondary: "Order Free Architect Sample Box",
      studioTitleStrong: "2D Stone Paving, Thickness & Export Crate Studio.",
      studioTitleMuted: "Configure our real Sintra cut patterns, R10 anti-slip finishes, cutting allowance, and ISPM-15 export crate weights at 1:25 scale.",
      worksTitleStrong: "Completed works across Portugal, the United Kingdom and Ireland.",
      worksTitleMuted: "Chelsea London apartment facades, Guincho coastal hospitality, Algarve golf villas, and cathedral stonework.",
      contactTitleStrong: "Request a technical quotation or your complimentary sample box.",
      contactTitleMuted: "Direct support from our managing directors and export department in Montelavar, Sintra.",
      formHeading: "Technical Quote & Free Sample Box Request",
      fSubmit: "Send Specification to Plurimármores",
    },
    fr: {
      brandMeta: "MONTELAVAR · SINTRA, PORTUGAL · DEPUIS 1995",
      navStudio: "Studio Calepinage 2D",
      navWorks: "Réalisations PT · UK · IE",
      navFinishes: "Pierres & Finitions",
      navContact: "Coffret d'Échantillons",
      navCta: "Demander un Devis",
      heroTitle: "Calcaires portugais, marbres et pierre de taille façonnés à Sintra pour l'architecture en Europe.",
      heroDesc: "Implantés à Montelavar — Pêro Pinheiro depuis 1995 sur un parc industriel de plus de 1 800 m², nous transformons blocs et tranches en façades de 60 mm, terrasses de piscine antidérapantes R10 et dallages à cabochons, avec envoi gratuit de coffrets d'échantillons.",
      heroBtnPrimary: "Ouvrir le Studio Calepinage 2D",
      heroBtnSecondary: "Demander un Coffret d'Échantillons Gratuit",
      studioTitleStrong: "Studio 2D de Calepinage, Épaisseur et Colisage Export.",
      studioTitleMuted: "Simulez à l'échelle 1:25 nos calepinages réels, finitions sablées ou bouchardées, calepinage de coupe et masse totale.",
      worksTitleStrong: "Réalisations au Portugal, au Royaume-Uni et en Irlande.",
      worksTitleMuted: "Façades à Londres, hôtellerie à Cascais, villas en Algarve et dallages patrimoniaux.",
      contactTitleStrong: "Demandez un chiffrage technique ou votre coffret d'échantillons gratuit.",
      contactTitleMuted: "Contact direct avec la direction et le service export à Montelavar, Sintra.",
      formHeading: "Demande de Devis / Coffret d'Échantillons",
      fSubmit: "Envoyer à la Direction Plurimármores",
    },
  };

  const state = {
    lang: "pt",
    pattern: "octagons",
    lenM: 8.0,
    widM: 5.0,
    stone: "moleanos",
    finish: "amaciado",
    thickMm: 20,
    border: true,
  };

  const svg = document.getElementById("stoneSvg");
  const lenInput = document.getElementById("lenInput");
  const widInput = document.getElementById("widInput");
  const lenOut = document.getElementById("lenOut");
  const widOut = document.getElementById("widOut");
  const stoneSelect = document.getElementById("stoneSelect");
  const finishSelect = document.getElementById("finishSelect");
  const thickSelect = document.getElementById("thickSelect");
  const borderCheck = document.getElementById("borderCheck");

  const svgTitle = document.getElementById("svgTitle");
  const stoneBadge = document.getElementById("stoneBadge");
  const outNet = document.getElementById("outNet");
  const outGross = document.getElementById("outGross");
  const outWeight = document.getElementById("outWeight");
  const outCrates = document.getElementById("outCrates");

  function fmtNum(n, dec = 1) {
    return n.toFixed(dec).replace(".", ",");
  }

  function renderStudio() {
    lenOut.textContent = `${fmtNum(state.lenM)} m`;
    widOut.textContent = `${fmtNum(state.widM)} m`;

    const st = STONES[state.stone];
    const pat = PATTERNS[state.pattern];
    svgTitle.textContent = pat.title;
    stoneBadge.textContent = st.badge;

    const netArea = state.lenM * state.widM;
    const grossArea = netArea * (1 + pat.waste);
    // Natural limestone/marble density ~2650 kg/m3 -> 2.65 kg per m2 per mm thickness
    const weightKg = Math.round(grossArea * state.thickMm * 2.65);

    let packText = "";
    if (state.pattern === "opus" && state.thickMm === 15) {
      const alcBoxes = Math.max(1, Math.ceil(grossArea / 21.6));
      packText = `${alcBoxes} Cx. Alcáçovas (21,6 m²)`;
    } else {
      const crates = Math.max(1, Math.ceil(weightKg / 950));
      packText = `${crates} Paletes ISPM-15`;
    }

    outNet.textContent = `${fmtNum(netArea)} m²`;
    outGross.textContent = `${fmtNum(grossArea)} m² (+${Math.round(pat.waste * 100)}%)`;
    outWeight.textContent = `${weightKg.toLocaleString("pt-PT")} kg`;
    outCrates.textContent = packText;

    // Draw crisp 2D 1:25 SVG architectural paving sheet
    const W = 680;
    const H = 410;
    const padX = 74;
    const padY = 52;
    const availW = W - padX * 2;
    const availH = H - padY * 2;
    const pxPerM = Math.min(availW / state.lenM, availH / state.widM);

    const drawW = state.lenM * pxPerM;
    const drawH = state.widM * pxPerM;
    const x0 = (W - drawW) / 2;
    const y0 = (H - drawH) / 2 + 6;

    const borderPx = state.border ? Math.max(10, 0.22 * pxPerM) : 0;
    const ix0 = x0 + borderPx;
    const iy0 = y0 + borderPx;
    const iw = Math.max(20, drawW - borderPx * 2);
    const ih = Math.max(20, drawH - borderPx * 2);

    const parts = [];
    parts.push(`
      <defs>
        <clipPath id="innerFloorClip">
          <rect x="${ix0.toFixed(1)}" y="${iy0.toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}"/>
        </clipPath>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" fill="#FAF8F4"/>
    `);

    // Outer slab & optional perimeter border band
    parts.push(`
      <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${drawW.toFixed(1)}" height="${drawH.toFixed(1)}"
        fill="${state.border ? st.border : st.base}" stroke="#161B20" stroke-width="2"/>
      <rect x="${ix0.toFixed(1)}" y="${iy0.toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}"
        fill="${st.base}" stroke="${st.stroke}" stroke-width="1.2"/>
    `);

    parts.push(`<g clip-path="url(#innerFloorClip)">`);

    if (state.pattern === "octagons") {
      // 400mm grid with rotated dark cabochon diamonds at every intersection
      const step = Math.max(24, 0.48 * pxPerM);
      const cabHalf = step * 0.22;
      for (let gx = ix0; gx <= ix0 + iw + step; gx += step) {
        parts.push(`<line x1="${gx.toFixed(1)}" y1="${iy0}" x2="${gx.toFixed(1)}" y2="${iy0 + ih}" stroke="${st.stroke}" stroke-width="1"/>`);
      }
      for (let gy = iy0; gy <= iy0 + ih + step; gy += step) {
        parts.push(`<line x1="${ix0}" y1="${gy.toFixed(1)}" x2="${ix0 + iw}" y2="${gy.toFixed(1)}" stroke="${st.stroke}" stroke-width="1"/>`);
      }
      for (let gx = ix0; gx <= ix0 + iw + step; gx += step) {
        for (let gy = iy0; gy <= iy0 + ih + step; gy += step) {
          parts.push(`
            <polygon points="${gx.toFixed(1)},${(gy - cabHalf).toFixed(1)} ${(gx + cabHalf).toFixed(1)},${gy.toFixed(1)} ${gx.toFixed(1)},${(gy + cabHalf).toFixed(1)} ${(gx - cabHalf).toFixed(1)},${gy.toFixed(1)}"
              fill="${st.cabochon}" stroke="#161B20" stroke-width="0.7"/>
          `);
        }
      }
    } else if (state.pattern === "opus") {
      // Repeating 4-stone Opus Romano Alcáçovas module (600x400, 400x400, 400x200, 200x200)
      const u = Math.max(13, 0.26 * pxPerM); // 200mm base unit scaled for clean visibility
      const modW = 4 * u;
      const modH = 4 * u;
      for (let mx = ix0 - u; mx < ix0 + iw + modW; mx += modW) {
        for (let my = iy0 - u; my < iy0 + ih + modH; my += modH) {
          const rects = [
            [mx, my, 2 * u, 2 * u, st.base],
            [mx + 2 * u, my, 2 * u, 1 * u, st.alt],
            [mx + 2 * u, my + 1 * u, 1 * u, 1 * u, st.base],
            [mx + 3 * u, my + 1 * u, 1 * u, 2 * u, st.alt],
            [mx, my + 2 * u, 3 * u, 2 * u, st.alt],
            [mx + 3 * u, my + 3 * u, 1 * u, 1 * u, st.base],
          ];
          for (const [rx, ry, rw, rh, fill] of rects) {
            parts.push(`<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="${fill}" stroke="${st.stroke}" stroke-width="1"/>`);
          }
        }
      }
    } else if (state.pattern === "large") {
      // 750x750 mm monolithic architectural slabs
      const step = Math.max(36, 0.75 * pxPerM);
      let rowIdx = 0;
      for (let gy = iy0; gy < iy0 + ih + step; gy += step) {
        let colIdx = 0;
        for (let gx = ix0; gx < ix0 + iw + step; gx += step) {
          const fill = (rowIdx + colIdx) % 2 === 0 ? st.base : st.alt;
          parts.push(`<rect x="${gx.toFixed(1)}" y="${gy.toFixed(1)}" width="${step.toFixed(1)}" height="${step.toFixed(1)}" fill="${fill}" stroke="${st.stroke}" stroke-width="1"/>`);
          colIdx++;
        }
        rowIdx++;
      }
    } else {
      // Comprimentos livres x 600 mm (running staggered courses of varying stone lengths)
      const courseH = Math.max(26, 0.60 * pxPerM);
      const lens = [1.15, 0.85, 1.35, 0.95, 1.2];
      let r = 0;
      for (let gy = iy0; gy < iy0 + ih + courseH; gy += courseH) {
        let gx = ix0 - (r % 3) * 0.35 * pxPerM;
        let k = r;
        while (gx < ix0 + iw + 40) {
          const segW = Math.max(30, lens[k % lens.length] * pxPerM);
          const fill = k % 2 === 0 ? st.base : st.alt;
          parts.push(`<rect x="${gx.toFixed(1)}" y="${gy.toFixed(1)}" width="${segW.toFixed(1)}" height="${courseH.toFixed(1)}" fill="${fill}" stroke="${st.stroke}" stroke-width="1"/>`);
          gx += segW;
          k++;
        }
        r++;
      }
    }

    parts.push(`</g>`);

    // Re-stroke inner perimeter cleanly
    if (state.border) {
      parts.push(`<rect x="${ix0.toFixed(1)}" y="${iy0.toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" fill="none" stroke="#161B20" stroke-width="1.3"/>`);
    }

    // Dimension lines (top & left) + Thickness / Finish badge at bottom
    const dimY = y0 - 18;
    parts.push(`
      <line x1="${x0}" y1="${dimY}" x2="${x0 + drawW}" y2="${dimY}" stroke="#161B20" stroke-width="1.3"/>
      <line x1="${x0}" y1="${dimY - 4}" x2="${x0}" y2="${dimY + 4}" stroke="#161B20" stroke-width="1.3"/>
      <line x1="${x0 + drawW}" y1="${dimY - 4}" x2="${x0 + drawW}" y2="${dimY + 4}" stroke="#161B20" stroke-width="1.3"/>
      <rect x="${W / 2 - 58}" y="${dimY - 10}" width="116" height="18" rx="3" fill="#FAF8F4"/>
      <text x="${W / 2}" y="${dimY + 4}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11.5" font-weight="700" fill="#161B20">
        ${fmtNum(state.lenM)} m (${Math.round(state.lenM * 1000)} mm)
      </text>
    `);

    const dimX = x0 - 16;
    parts.push(`
      <line x1="${dimX}" y1="${y0}" x2="${dimX}" y2="${y0 + drawH}" stroke="#161B20" stroke-width="1.3"/>
      <line x1="${dimX - 4}" y1="${y0}" x2="${dimX + 4}" y2="${y0}" stroke="#161B20" stroke-width="1.3"/>
      <line x1="${dimX - 4}" y1="${y0 + drawH}" x2="${dimX + 4}" y2="${y0 + drawH}" stroke="#161B20" stroke-width="1.3"/>
      <text x="${dimX - 7}" y="${y0 + drawH / 2 + 4}" text-anchor="end" font-family="DM Sans, sans-serif" font-size="11.5" font-weight="700" fill="#161B20">
        ${fmtNum(state.widM)} m
      </text>
    `);

    const finTxt = finishSelect.options[finishSelect.selectedIndex].textContent.trim();
    parts.push(`
      <text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10.5" font-weight="700" fill="#25465B">
        Espessura ${state.thickMm} mm · Acabamento ${finTxt} · Plurimármores Sintra
      </text>
    `);

    svg.innerHTML = parts.join("");
  }

  // Bind controls
  document.querySelectorAll(".pat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pat-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-checked", "true");
      state.pattern = btn.dataset.pattern;
      renderStudio();
    });
  });

  lenInput.addEventListener("input", () => {
    state.lenM = Number(lenInput.value);
    renderStudio();
  });
  widInput.addEventListener("input", () => {
    state.widM = Number(widInput.value);
    renderStudio();
  });
  stoneSelect.addEventListener("change", () => {
    state.stone = stoneSelect.value;
    renderStudio();
  });
  finishSelect.addEventListener("change", () => {
    state.finish = finishSelect.value;
    renderStudio();
  });
  thickSelect.addEventListener("change", () => {
    state.thickMm = Number(thickSelect.value);
    renderStudio();
  });
  borderCheck.addEventListener("change", () => {
    state.border = borderCheck.checked;
    renderStudio();
  });

  function buildSpecString() {
    const stoneTxt = stoneSelect.options[stoneSelect.selectedIndex].textContent.trim();
    const finTxt = finishSelect.options[finishSelect.selectedIndex].textContent.trim();
    const borderTxt = state.border ? "c/ cinta perimetral 200 mm" : "sem cinta perimetral";
    return `${PATTERNS[state.pattern].title} — ${fmtNum(state.lenM)} m × ${fmtNum(state.widM)} m (${outNet.textContent} líquidos / ${outGross.textContent} brutos) · ${stoneTxt} · Espessura ${state.thickMm} mm · Acabamento ${finTxt} (${borderTxt}) · Massa estimada ${outWeight.textContent} (${outCrates.textContent}). Solicito cotação e envio de caixa de amostras.`;
  }

  document.getElementById("btnAttachSpec").addEventListener("click", () => {
    const box = document.getElementById("fNotes");
    box.value = buildSpecString();
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    box.focus({ preventScroll: true });
  });

  document.getElementById("btnDownloadSvg").addEventListener("click", () => {
    const raw = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 410" width="1360" height="820">${svg.innerHTML}</svg>`;
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = `plurimarmores-paginacao-${state.pattern}-${state.lenM}x${state.widM}m.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(u);
  });

  // Portfolio filter
  document.querySelectorAll(".flt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".flt-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const cat = btn.dataset.cat;
      document.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = !(cat === "all" || card.dataset.cat === cat);
      });
    });
  });

  // Trilingual switcher (PT | EN | FR)
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      const dict = I18N[lang];
      if (!dict) return;
      state.lang = lang;
      document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
    });
  });

  // Cookie Banner & Privacy Modal
  const cookieBar = document.getElementById("cookieBar");
  try {
    if (localStorage.getItem("pluri_cookie_pref")) {
      cookieBar.hidden = true;
    }
  } catch (_) {}

  document.getElementById("cookieAccept").addEventListener("click", () => {
    cookieBar.hidden = true;
    try { localStorage.setItem("pluri_cookie_pref", "accepted"); } catch (_) {}
  });
  document.getElementById("cookieReject").addEventListener("click", () => {
    cookieBar.hidden = true;
    try { localStorage.setItem("pluri_cookie_pref", "essential"); } catch (_) {}
  });

  const modal = document.getElementById("privacyModal");
  document.getElementById("openPrivacyBtn").addEventListener("click", () => modal.showModal());
  document.getElementById("openPrivacyInline").addEventListener("click", () => modal.showModal());
  document.getElementById("closePrivacyBtn").addEventListener("click", () => modal.close());

  // Quote Form submission -> luispedro@plurimarmores.pt (cc paulo@plurimarmores.pt)
  document.getElementById("pluriForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim();
    const phone = document.getElementById("fPhone").value.trim() || "Não indicado";
    const email = document.getElementById("fEmail").value.trim();
    const reqType = document.getElementById("fType").value;
    const notes = document.getElementById("fNotes").value.trim() || buildSpecString();

    const subject = `${reqType} — ${name}`;
    const body = [
      `Nome / Atelier: ${name}`,
      `Telefone: ${phone}`,
      `E-mail: ${email}`,
      `Tipo de Pedido: ${reqType}`,
      "",
      "Especificação 2D & Notas da Obra:",
      notes,
    ].join("\n");

    const fb = document.getElementById("formFeedback");
    fb.hidden = false;
    fb.textContent = "A abrir o seu cliente de e-mail endereçado à Direção da Plurimármores (luispedro@plurimarmores.pt)...";
    window.location.href = `mailto:luispedro@plurimarmores.pt?cc=paulo@plurimarmores.pt&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  renderStudio();
})();
