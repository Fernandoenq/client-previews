(function () {
  const WOODS = {
    parota: {
      name: "Guanacaste Parota",
      heart: "#5D3A22",
      heartDark: "#3F2413",
      sap: "#D9B382",
      thickness: '2.25" – 2.5"',
      bfFactor: 1.0,
      slabs: [
        { id: "#74", len: 121, wid: 39, th: '2.5"' },
        { id: "#48", len: 117, wid: 52, th: '2.5"' },
        { id: "#37", len: 120, wid: 44, th: '2.5"' },
        { id: "#54", len: 110, wid: 50, th: '2.5"' },
        { id: "#36", len: 96, wid: 44, th: '2.0"' }
      ]
    },
    monkeypod: {
      name: "Tropical Monkeypod",
      heart: "#6B4226",
      heartDark: "#462814",
      sap: "#E2C399",
      thickness: '2.0" – 2.5" (5" avail.)',
      bfFactor: 1.08,
      slabs: [
        { id: "#46", len: 142, wid: 39, th: '2.0"' },
        { id: "#26", len: 135, wid: 40, th: '5.0"' },
        { id: "#60", len: 134, wid: 44, th: '2.5"' },
        { id: "#22", len: 126, wid: 48, th: '2.5"' },
        { id: "#35", len: 121, wid: 45, th: '2.5"' },
        { id: "#3 Burl", len: 114, wid: 37, th: '2.0"' }
      ]
    },
    cedar: {
      name: "Brazilian Cedar",
      heart: "#7D3F26",
      heartDark: "#572815",
      sap: "#DFB08A",
      thickness: '2.25" – 2.5"',
      bfFactor: 1.04,
      slabs: [
        { id: "Brazilian Cedar Stock", len: 108, wid: 44, th: '2.5"' }
      ]
    },
    pachote: {
      name: "Pachote Monumental Hardwood",
      heart: "#6A472D",
      heartDark: "#482E1B",
      sap: "#DEC29C",
      thickness: '2.5"',
      bfFactor: 1.12,
      slabs: [
        { id: "#5", len: 156, wid: 42, th: '2.5"' }
      ]
    }
  };

  const RESINS = {
    teal: { label: "Deep Ocean Teal Epoxy River", fill: "#0E6B73", swirl: "#45B8C2", river: true },
    obsidian: { label: "Obsidian Midnight Epoxy River", fill: "#181A1F", swirl: "#3A404D", river: true },
    clear: { label: "Crystal-Clear Glass Epoxy Channel", fill: "rgba(205, 238, 242, 0.55)", swirl: "#FFFFFF", river: true },
    none: { label: "Pure Solid Live-Edge + Hand-Cut Bowtie Keys", fill: "none", swirl: "none", river: false }
  };

  const STYLES = {
    river: "Bookmatched Epoxy River Table",
    liveedge: "Single-Slab Natural Live-Edge Table",
    conference: "Executive Conference / Banquet Table",
    byos: "Customer-Supplied Slab Fabrication / Refinishing"
  };

  const state = {
    style: "river",
    wood: "parota",
    resin: "teal",
    lenFt: 8.5,
    widIn: 44
  };

  // Real Exotic Wood Depot published linear-foot fabrication rate chart
  function getShopLinearFootRate(widthIn, hasEpoxy) {
    if (widthIn <= 12) return hasEpoxy ? 200 : 150;
    if (widthIn <= 26) return hasEpoxy ? 300 : 250;
    if (widthIn <= 36) return hasEpoxy ? 450 : 350;
    if (widthIn <= 48) return hasEpoxy ? 550 : 450;
    return hasEpoxy ? 650 : 550;
  }

  function setText(id, txt) {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function renderStudio() {
    const wood = WOODS[state.wood];
    const effectiveResinKey = state.style === "liveedge" ? "none" : state.resin;
    const resin = RESINS[effectiveResinKey];
    const lenIn = Math.round(state.lenFt * 12);
    const widIn = state.widIn;
    const hasEpoxy = resin.river;

    // Board feet calculation: (L" * W" * 2.5") / 144
    const bf = Math.round((lenIn * widIn * 2.5) / 144);

    // Comfortable seating calculation (24"-26" per side guest + 2 head chairs if width >= 36")
    const perSide = Math.max(2, Math.floor(lenIn / 25));
    const endSeats = widIn >= 36 ? 2 : 0;
    const minSeats = perSide * 2;
    const maxSeats = perSide * 2 + endSeats;

    // Pricing calculation anchored to Exotic Wood Depot's real published linear-foot rates + showroom table benchmarks ($3,400–$11,000)
    const lfRate = getShopLinearFootRate(widIn, hasEpoxy);
    const laborTotal = Math.round(state.lenFt * lfRate);

    let priceText = "";
    if (state.style === "byos") {
      setText("out-rate-lbl", `Shop Rate ($${lfRate}/lin. ft)`);
      priceText = `$${laborTotal.toLocaleString("en-US")}`;
    } else {
      setText("out-rate-lbl", "Est. Turnkey Range");
      const rawTimberBase = Math.round(bf * 24 * wood.bfFactor) + (state.style === "conference" ? 650 : 350);
      const low = Math.round((laborTotal + rawTimberBase * 0.75) / 100) * 100;
      const high = Math.round((laborTotal + rawTimberBase * 1.18) / 100) * 100;
      priceText = `$${low.toLocaleString("en-US")} – $${high.toLocaleString("en-US")}`;
    }

    setText("val-len", `${state.lenFt} ft (${lenIn}")`);
    setText("val-wid", `${widIn}"`);
    setText("badge-dims", `${lenIn}" × ${widIn}" × 2.5"`);
    setText("out-seats", endSeats ? `${minSeats}–${maxSeats} Guests` : `${minSeats} Guests`);
    setText("out-bf", `${bf} Board Ft`);
    setText("out-thick", wood.thickness);
    setText("out-price", priceText);

    // Find closest real Parramore warehouse slab match
    const matchBox = document.getElementById("out-slab-match");
    if (state.style === "byos") {
      matchBox.innerHTML = `Bring Your Own Slab: Fits our <strong>72" × 18 ft CNC Flattening Bed</strong> · Published shop rate: <strong>$${lfRate}/linear ft</strong> (${hasEpoxy ? "with epoxy pour" : "refinish/fabrication"}).`;
    } else {
      const candidates = wood.slabs.filter((s) => s.len >= lenIn - 6);
      const best = candidates.length ? candidates[0] : wood.slabs[0];
      matchBox.innerHTML = `Closest Parramore Floor Match: <strong>Slab ${best.id} · ${wood.name} (${best.len}" × ${best.wid}" × ${best.th})</strong> — or bookmatched pair cut to ${lenIn}" × ${widIn}".`;
    }

    // Build SVG Top-Down Live-Edge Table & Seating Blueprint (540 x 320)
    const maxW = 368;
    const maxH = 166;
    const scale = Math.min(maxW / lenIn, maxH / widIn);
    const tw = Math.round(lenIn * scale);
    const th = Math.round(widIn * scale);
    const tx = Math.round((540 - tw) / 2);
    const ty = Math.round((312 - th) / 2) + 4;

    let svg = `
      <defs>
        <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${wood.heart}" />
          <stop offset="52%" stop-color="${wood.heartDark}" />
          <stop offset="100%" stop-color="${wood.heart}" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="540" height="320" fill="#130F0C" />
    `;

    // Subtle shop drafting grid
    for (let gx = 24; gx < 540; gx += 24) {
      svg += `<line x1="${gx}" y1="0" x2="${gx}" y2="320" stroke="rgba(250,246,240,0.035)" stroke-width="1" />`;
    }
    for (let gy = 24; gy < 320; gy += 24) {
      svg += `<line x1="0" y1="${gy}" x2="540" y2="${gy}" stroke="rgba(250,246,240,0.035)" stroke-width="1" />`;
    }

    // Proportional Seating Chairs around Top, Bottom, and Optional Heads
    const seatSpan = tw - 36;
    const stepX = perSide > 1 ? seatSpan / (perSide - 1) : 0;
    for (let i = 0; i < perSide; i++) {
      const cx = perSide === 1 ? tx + tw / 2 : tx + 18 + i * stepX;
      // Top chair
      svg += `<rect x="${Math.round(cx - 13)}" y="${ty - 22}" width="26" height="14" rx="5" fill="#261E19" stroke="rgba(250,246,240,0.28)" stroke-width="1.2" />`;
      // Bottom chair
      svg += `<rect x="${Math.round(cx - 13)}" y="${ty + th + 8}" width="26" height="14" rx="5" fill="#261E19" stroke="rgba(250,246,240,0.28)" stroke-width="1.2" />`;
    }
    if (endSeats) {
      // Left head chair
      svg += `<rect x="${tx - 22}" y="${Math.round(ty + th / 2 - 13)}" width="14" height="26" rx="5" fill="#261E19" stroke="rgba(250,246,240,0.28)" stroke-width="1.2" />`;
      // Right head chair
      svg += `<rect x="${tx + tw + 8}" y="${Math.round(ty + th / 2 - 13)}" width="14" height="26" rx="5" fill="#261E19" stroke="rgba(250,246,240,0.28)" stroke-width="1.2" />`;
    }

    // Organic Live-Edge Top & Bottom Contour Paths
    const w1 = Math.round(tw * 0.25);
    const w2 = Math.round(tw * 0.52);
    const w3 = Math.round(tw * 0.78);
    const outerSapPath = `
      M ${tx} ${ty + 4}
      C ${tx + w1} ${ty - 5}, ${tx + w2} ${ty + 7}, ${tx + w3} ${ty - 3}
      S ${tx + tw - 14} ${ty + 4}, ${tx + tw} ${ty + 2}
      L ${tx + tw} ${ty + th - 2}
      C ${tx + w3} ${ty + th + 5}, ${tx + w2} ${ty + th - 6}, ${tx + w1} ${ty + th + 4}
      S ${tx + 16} ${ty + th - 3}, ${tx} ${ty + th - 4}
      Z
    `;
    const innerHeartPath = `
      M ${tx} ${ty + 10}
      C ${tx + w1} ${ty + 2}, ${tx + w2} ${ty + 13}, ${tx + w3} ${ty + 4}
      S ${tx + tw - 14} ${ty + 10}, ${tx + tw} ${ty + 8}
      L ${tx + tw} ${ty + th - 8}
      C ${tx + w3} ${ty + th - 2}, ${tx + w2} ${ty + th - 12}, ${tx + w1} ${ty + th - 3}
      S ${tx + 16} ${ty + th - 9}, ${tx} ${ty + th - 10}
      Z
    `;

    // Blonde Sapwood Live-Edge Border + Rich Heartwood Core
    svg += `<path d="${outerSapPath}" fill="${wood.sap}" stroke="#EED5B0" stroke-width="1" />`;
    svg += `<path d="${innerHeartPath}" fill="url(#woodGrad)" />`;

    // Organic woodgrain lines
    const midY = ty + th / 2;
    for (const off of [-0.3, -0.18, 0.18, 0.3]) {
      const gy = Math.round(midY + th * off);
      svg += `<path d="M ${tx + 6} ${gy} Q ${tx + tw * 0.35} ${gy - 6}, ${tx + tw * 0.68} ${gy + 5} T ${tx + tw - 6} ${gy - 2}" fill="none" stroke="rgba(235,198,150,0.16)" stroke-width="1.2" />`;
    }

    if (hasEpoxy) {
      // Sinuous Central Bookmatched Epoxy River Channel
      const rHalf = Math.max(9, Math.round(th * 0.13));
      const riverPath = `
        M ${tx} ${midY - rHalf}
        C ${tx + w1} ${midY - rHalf - 9}, ${tx + w2} ${midY - rHalf + 11}, ${tx + w3} ${midY - rHalf - 6}
        S ${tx + tw - 16} ${midY - rHalf + 4}, ${tx + tw} ${midY - rHalf}
        L ${tx + tw} ${midY + rHalf}
        C ${tx + w3} ${midY + rHalf - 5}, ${tx + w2} ${midY + rHalf + 12}, ${tx + w1} ${midY + rHalf - 8}
        S ${tx + 16} ${midY + rHalf + 4}, ${tx} ${midY + rHalf}
        Z
      `;
      // Inner sapwood lip bordering the river pour
      svg += `<path d="${riverPath}" fill="${resin.fill}" stroke="${wood.sap}" stroke-width="2.2" />`;
      // Translucent epoxy swirl highlight
      svg += `<path d="M ${tx + 10} ${midY} C ${tx + w1} ${midY - 8}, ${tx + w2} ${midY + 10}, ${tx + tw - 10} ${midY - 3}" fill="none" stroke="${resin.swirl}" stroke-opacity="0.55" stroke-width="2" />`;
    } else {
      // Natural Timber Check Line + 3 Hand-Cut Butterfly Bowtie Keys (just like hero-bowtie-dining.jpg!)
      svg += `<path d="M ${tx + 14} ${midY + 2} Q ${tx + tw * 0.25} ${midY - 3}, ${tx + tw * 0.46} ${midY + 1}" fill="none" stroke="#1D120B" stroke-width="1.6" />`;
      for (const frac of [0.16, 0.28, 0.4]) {
        const kx = Math.round(tx + tw * frac);
        const ky = Math.round(midY);
        svg += `<polygon points="${kx - 6},${ky - 4} ${kx},${ky - 1.4} ${kx},${ky + 1.4} ${kx - 6},${ky + 4}" fill="${wood.sap}" stroke="#2A180D" stroke-width="0.7" />`;
        svg += `<polygon points="${kx + 6},${ky - 4} ${kx},${ky - 1.4} ${kx},${ky + 1.4} ${kx + 6},${ky + 4}" fill="${wood.sap}" stroke="#2A180D" stroke-width="0.7" />`;
      }
    }

    // Conference brushed brass/black grommet pass-throughs
    if (state.style === "conference") {
      for (const gf of [0.32, 0.68]) {
        const gx = Math.round(tx + tw * gf);
        svg += `<rect x="${gx - 12}" y="${Math.round(midY - 5)}" width="24" height="10" rx="2" fill="#181A1F" stroke="#D9B382" stroke-width="1.1" />`;
      }
    }

    // Dimension Lines (Top & Right, clear of chairs)
    const dimTopY = Math.max(18, ty - 34);
    const dimRightX = Math.min(502, tx + tw + (endSeats ? 32 : 18));
    svg += `
      <line x1="${tx}" y1="${dimTopY}" x2="${tx + tw}" y2="${dimTopY}" stroke="#4CC5CC" stroke-width="1.2" />
      <line x1="${tx}" y1="${dimTopY - 4}" x2="${tx}" y2="${dimTopY + 4}" stroke="#4CC5CC" stroke-width="1.2" />
      <line x1="${tx + tw}" y1="${dimTopY - 4}" x2="${tx + tw}" y2="${dimTopY + 4}" stroke="#4CC5CC" stroke-width="1.2" />
      <text x="${tx + tw / 2}" y="${dimTopY - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9AEBF0" font-family="Albert Sans, sans-serif">${state.lenFt} ft (${lenIn}&quot;)</text>

      <line x1="${dimRightX}" y1="${ty}" x2="${dimRightX}" y2="${ty + th}" stroke="#4CC5CC" stroke-width="1.2" />
      <line x1="${dimRightX - 4}" y1="${ty}" x2="${dimRightX + 4}" y2="${ty}" stroke="#4CC5CC" stroke-width="1.2" />
      <line x1="${dimRightX - 4}" y1="${ty + th}" x2="${dimRightX + 4}" y2="${ty + th}" stroke="#4CC5CC" stroke-width="1.2" />
      <text x="${dimRightX + 8}" y="${ty + th / 2 + 4}" font-size="10.5" font-weight="700" fill="#9AEBF0" font-family="Albert Sans, sans-serif">${widIn}&quot;</text>
    `;

    document.getElementById("slab-svg").innerHTML = svg;

    // Update Email & SMS Commission CTAs
    const subject = `Custom Table / Slab Spec: ${state.lenFt}ft x ${widIn}" ${wood.name}`;
    const body =
      `Hi Graham & Marcus,\n\n` +
      `I configured a custom project on the Exotic Wood Depot Table Studio and would love to check slab availability & get a quote:\n\n` +
      `• Project Type: ${STYLES[state.style]}\n` +
      `• Hardwood Species: ${wood.name}\n` +
      `• Pour / Inlay Finish: ${resin.label}\n` +
      `• Target Dimensions: ${state.lenFt} ft (${lenIn}") × ${widIn}" (${bf} board ft · seats ${endSeats ? `${minSeats}-${maxSeats}` : minSeats})\n` +
      `• Studio Benchmark: ${priceText}\n\n` +
      `Can I stop by 316 N. Parramore Ave to view matching slabs, or review options by phone?`;

    const emailBtn = document.getElementById("btn-email-spec");
    if (emailBtn) {
      emailBtn.href = `mailto:exoticwooddepotllc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    const smsBtn = document.getElementById("btn-sms-spec");
    if (smsBtn) {
      const smsTxt = `Hi Graham! I spec'd a ${state.lenFt}ft x ${widIn}" ${wood.name} (${STYLES[state.style]}, ${resin.label}) on your site. Would love to check matching slabs at 316 N. Parramore!`;
      smsBtn.href = `sms:+13219486665?&body=${encodeURIComponent(smsTxt)}`;
    }
  }

  function bindGroup(containerId, attr, stateKey) {
    document.querySelectorAll(`#${containerId} .choice-btn`).forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(`#${containerId} .choice-btn`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state[stateKey] = btn.dataset[attr];
        if (stateKey === "style" && state.style === "liveedge") {
          state.resin = "none";
          document.querySelectorAll("#cfg-resin .choice-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.resin === "none");
          });
        }
        renderStudio();
      });
    });
  }

  bindGroup("cfg-style", "style", "style");
  bindGroup("cfg-wood", "wood", "wood");
  bindGroup("cfg-resin", "resin", "resin");

  const rLen = document.getElementById("range-len");
  const rWid = document.getElementById("range-wid");
  if (rLen) rLen.addEventListener("input", () => { state.lenFt = Number(rLen.value); renderStudio(); });
  if (rWid) rWid.addEventListener("input", () => { state.widIn = Number(rWid.value); renderStudio(); });

  // Filterable Parramore Slab Ledger
  document.querySelectorAll("#slab-filters .fp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#slab-filters .fp-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      document.querySelectorAll("#slab-ledger-list .slab-item").forEach((row) => {
        row.style.display = (f === "all" || row.dataset.species === f) ? "flex" : "none";
      });
    });
  });

  // Direct Inquiry Form -> opens prefilled email to Graham & Marcus
  const form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const phone = document.getElementById("f-phone").value.trim();
      const proj = document.getElementById("f-project").value;
      const notes = document.getElementById("f-notes").value.trim();
      const subj = `Project Inquiry from ${name}: ${proj}`;
      const body = `Hi Graham & Marcus,\n\nName: ${name}\nPhone / City: ${phone}\nProject: ${proj}\n\nDetails:\n${notes || "Looking to discuss slab options and pricing."}`;
      window.location.href = `mailto:exoticwooddepotllc@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    });
  }

  renderStudio();
})();
