(function () {
  "use strict";

  const ARCHETYPES = {
    warehouse: {
      label: "Warehouse & Distribution PEMB",
      defaultWidth: 100,
      defaultLength: 200,
      defaultEave: 24,
      doorsLabel: "DOCK & GRADE OVERHEAD BAYS"
    },
    flex: {
      label: "Commercial Flex & Multi-Bay Retail",
      defaultWidth: 70,
      defaultLength: 150,
      defaultEave: 20,
      doorsLabel: "STOREFRONT + REAR SERVICE BAYS"
    },
    office: {
      label: "Corporate Office & Medical Facility",
      defaultWidth: 80,
      defaultLength: 125,
      defaultEave: 20,
      doorsLabel: "ARCHITECTURAL GLAZED ENTRY"
    },
    hangar: {
      label: "Clear-Span Aviation Hangar / Sanctuary",
      defaultWidth: 160,
      defaultLength: 250,
      defaultEave: 30,
      doorsLabel: "WIDE CLEAR-SPAN BI-FOLD / ASSEMBLY SPAN"
    }
  };

  let state = {
    typeKey: "warehouse",
    widthFt: 100,
    lengthFt: 200,
    eaveFt: 24,
    role: "Turn-Key Prime GC (Design-Build, Civil, MEP & Interior)",
    scopes: new Set([
      "Reinforced monolithic concrete slab",
      "FBC wind-rated standing-seam metal roof"
    ]),
    city: "",
    org: ""
  };

  const typeBtns = document.querySelectorAll(".type-btn");
  const widthInput = document.getElementById("span-width");
  const lengthInput = document.getElementById("bldg-length");
  const widthOut = document.getElementById("width-out");
  const lengthOut = document.getElementById("length-out");
  const eaveBtns = document.querySelectorAll(".pill-choice[data-eave]");
  const roleBtns = document.querySelectorAll(".role-choice[data-role]");
  const scopeBtns = document.querySelectorAll(".scope-chip[data-scope]");
  const cityInput = document.getElementById("project-city");
  const orgInput = document.getElementById("org-name");

  const sheetArchetype = document.getElementById("sheet-archetype");
  const sheetFootprint = document.getElementById("sheet-footprint");
  const sheetBays = document.getElementById("sheet-bays");
  const pembSvg = document.getElementById("pemb-svg");
  const outGeometry = document.getElementById("out-geometry");
  const outRole = document.getElementById("out-role");
  const rfpSummary = document.getElementById("rfp-summary");
  const rfpEmailBtn = document.getElementById("rfp-email-btn");

  function drawStructuralSvg(wFt, lFt, eaveFt, arch) {
    const ink = "#15181C";
    const navy = "#16468C";
    const oxide = "#B5441C";
    const muted = "#4A5058";
    const line = "#B9B2A3";

    // Proportional clear-span elevation (top half of SVG: y=18..185)
    const spanPx = 180 + ((wFt - 50) / 150) * 230; // 180..410px
    const eavePx = 48 + ((eaveFt - 16) / 14) * 38;  // 48..86px
    const ridgeRisePx = Math.round((spanPx / 2) * (1.3 / 12)); // ~1:12 pitch visually crisp
    const cx = 290;
    const slabY = 166;
    const leftX = cx - spanPx / 2;
    const rightX = cx + spanPx / 2;
    const eaveY = slabY - eavePx;
    const ridgeY = eaveY - ridgeRisePx;

    const ridgeFt = (eaveFt + (wFt / 2) / 12).toFixed(1);
    const baysCount = Math.round(lFt / 25);

    // Overhead bay doors or clear-span hangar opening
    let openingsSvg = "";
    if (state.typeKey === "hangar") {
      const doorW = spanPx * 0.68;
      const doorH = eavePx * 0.74;
      openingsSvg = `
        <rect x="${(cx - doorW / 2).toFixed(1)}" y="${(slabY - doorH).toFixed(1)}" width="${doorW.toFixed(1)}" height="${doorH.toFixed(1)}" fill="#E5ECF7" stroke="${navy}" stroke-width="1.4" stroke-dasharray="4 2"/>
      `;
    } else {
      const doorCount = wFt >= 130 ? 4 : wFt >= 80 ? 3 : 2;
      const doorW = 26;
      const doorH = Math.min(34, eavePx * 0.62);
      const totalSpanDoors = doorCount * doorW + (doorCount - 1) * 16;
      const startDoorX = cx - totalSpanDoors / 2;
      for (let i = 0; i < doorCount; i++) {
        const dx = startDoorX + i * (doorW + 16);
        openingsSvg += `<rect x="${dx.toFixed(1)}" y="${(slabY - doorH).toFixed(1)}" width="${doorW}" height="${doorH.toFixed(1)}" rx="2" fill="#E5ECF7" stroke="${navy}" stroke-width="1.3"/>`;
      }
    }

    // Bottom half: 25' O.C. Structural Bay Framing Plan strip (y=212..276)
    const planW = Math.min(440, 140 + ((lFt - 50) / 350) * 300);
    const planH = 44;
    const planX = cx - planW / 2;
    const planY = 224;
    const bayStep = planW / baysCount;
    let bayLines = "";
    for (let b = 1; b < baysCount; b++) {
      const bx = planX + b * bayStep;
      bayLines += `<line x1="${bx.toFixed(1)}" y1="${planY}" x2="${bx.toFixed(1)}" y2="${planY + planH}" stroke="${navy}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    }

    pembSvg.innerHTML = `
      <rect x="8" y="8" width="564" height="284" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
      <text x="22" y="28" fill="${ink}" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">RIGID-FRAME CLEAR-SPAN SECTION (COLUMN-FREE INTERIOR)</text>
      <text x="558" y="28" text-anchor="end" fill="${oxide}" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">PEAK ${ridgeFt}' @ 1:12</text>

      <!-- Monolithic concrete slab & footings -->
      <rect x="${(leftX - 18).toFixed(1)}" y="${slabY}" width="${(spanPx + 36).toFixed(1)}" height="10" rx="2" fill="#D4CFC3" stroke="${ink}" stroke-width="1.2"/>
      <rect x="${(leftX - 8).toFixed(1)}" y="${slabY + 10}" width="18" height="10" fill="#B9B2A3" stroke="${ink}" stroke-width="1"/>
      <rect x="${(rightX - 10).toFixed(1)}" y="${slabY + 10}" width="18" height="10" fill="#B9B2A3" stroke="${ink}" stroke-width="1"/>

      <!-- Interior clear volume fill -->
      <polygon points="${leftX.toFixed(1)},${slabY} ${leftX.toFixed(1)},${eaveY.toFixed(1)} ${cx},${ridgeY.toFixed(1)} ${rightX.toFixed(1)},${eaveY.toFixed(1)} ${rightX.toFixed(1)},${slabY}" fill="#F8FAFD"/>

      ${openingsSvg}

      <!-- Tapered PEMB Steel Rigid Frame (Columns + Haunches + Rafters) -->
      <path d="M ${leftX.toFixed(1)} ${slabY} L ${leftX.toFixed(1)} ${eaveY.toFixed(1)} L ${cx} ${ridgeY.toFixed(1)} L ${rightX.toFixed(1)} ${eaveY.toFixed(1)} L ${rightX.toFixed(1)} ${slabY}" fill="none" stroke="${navy}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M ${(leftX + 7).toFixed(1)} ${slabY} L ${(leftX + 11).toFixed(1)} ${(eaveY + 8).toFixed(1)} L ${cx} ${(ridgeY + 7).toFixed(1)} L ${(rightX - 11).toFixed(1)} ${(eaveY + 8).toFixed(1)} L ${(rightX - 7).toFixed(1)} ${slabY}" fill="none" stroke="${oxide}" stroke-width="1.6"/>

      <!-- Eave height callout -->
      <line x1="${(leftX - 24).toFixed(1)}" y1="${eaveY.toFixed(1)}" x2="${(leftX - 24).toFixed(1)}" y2="${slabY}" stroke="${oxide}" stroke-width="1.3"/>
      <line x1="${(leftX - 29).toFixed(1)}" y1="${eaveY.toFixed(1)}" x2="${(leftX - 19).toFixed(1)}" y2="${eaveY.toFixed(1)}" stroke="${oxide}" stroke-width="1.3"/>
      <line x1="${(leftX - 29).toFixed(1)}" y1="${slabY}" x2="${(leftX - 19).toFixed(1)}" y2="${slabY}" stroke="${oxide}" stroke-width="1.3"/>
      <text x="${(leftX - 33).toFixed(1)}" y="${((eaveY + slabY) / 2 + 4).toFixed(1)}" text-anchor="end" fill="${oxide}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">${eaveFt}' EAVE</text>

      <!-- Clear-span width dimension line -->
      <line x1="${leftX.toFixed(1)}" y1="${slabY + 28}" x2="${rightX.toFixed(1)}" y2="${slabY + 28}" stroke="${ink}" stroke-width="1.2"/>
      <text x="${cx}" y="${slabY + 41}" text-anchor="middle" fill="${ink}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">${wFt}' CLEAR-SPAN WIDTH · ${arch.doorsLabel}</text>

      <!-- 25' O.C. Structural Bay Framing Plan -->
      <rect x="${planX.toFixed(1)}" y="${planY}" width="${planW.toFixed(1)}" height="${planH}" rx="3" fill="#F4F2ED" stroke="${navy}" stroke-width="1.6"/>
      ${bayLines}
      <text x="${cx}" y="${planY + 60}" text-anchor="middle" fill="${muted}" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">STRUCTURAL BAY PLAN: ${lFt}' LENGTH (${baysCount} BAYS @ 25' O.C.) · MONOLITHIC CONCRETE SLAB</text>
    `;
  }

  function render() {
    const arch = ARCHETYPES[state.typeKey];
    const grossSf = state.widthFt * state.lengthFt;
    const baysCount = Math.round(state.lengthFt / 25);
    const ridgeFt = (state.eaveFt + (state.widthFt / 2) / 12).toFixed(1);

    typeBtns.forEach((b) => {
      const active = b.dataset.typeKey === state.typeKey;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    eaveBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.eave) === state.eaveFt);
    });

    widthOut.textContent = `${state.widthFt} ft`;
    lengthOut.textContent = `${state.lengthFt} ft`;

    sheetArchetype.textContent = arch.label;
    sheetFootprint.textContent = `${grossSf.toLocaleString("en-US")} Sq. Ft. Gross Footprint`;
    sheetBays.textContent = `${baysCount} Structural Bays @ 25' O.C.`;

    outGeometry.textContent = `${state.widthFt}' W × ${state.lengthFt}' L · ${state.eaveFt}' Eave (${ridgeFt}' Ridge @ 1:12)`;
    outRole.textContent = state.role;

    drawStructuralSvg(state.widthFt, state.lengthFt, state.eaveFt, arch);

    const scopesArr = Array.from(state.scopes);
    const scopesTxt = scopesArr.length ? scopesArr.join(", ") : "Base structural steel package";
    const locTxt = state.city.trim() ? ` · Site: ${state.city.trim()}` : "";
    const orgTxt = state.org.trim() ? ` · Owner/Firm: ${state.org.trim()}` : "";

    rfpSummary.textContent = `Scope Summary: ${grossSf.toLocaleString("en-US")} SF ${arch.label} (${state.widthFt}' × ${state.lengthFt}' × ${state.eaveFt}' eave, ${baysCount} bays) · ${state.role} · ${scopesTxt}${locTxt}${orgTxt}.`;

    const subj = `Commercial Pre-Construction Inquiry — ${grossSf.toLocaleString("en-US")} SF ${arch.label}`;
    const body = [
      "Hello Advance Design & Contractors Estimating Team,",
      "",
      "We configured the following preliminary commercial building scope on your portal:",
      `- Facility Type: ${arch.label}`,
      `- Gross Footprint: ${grossSf.toLocaleString("en-US")} Sq. Ft. (${state.widthFt}' Clear-Span × ${state.lengthFt}' Length · ${baysCount} bays @ 25' O.C.)`,
      `- Eave / Peak Height: ${state.eaveFt}' Eave / ${ridgeFt}' Ridge`,
      `- Contracting Role: ${state.role}`,
      `- Structural & Civil Scope: ${scopesTxt}`,
      state.city.trim() ? `- Project Location: ${state.city.trim()}` : null,
      state.org.trim() ? `- Organization / Contact: ${state.org.trim()}` : null,
      "",
      "Please let us know availability for a pre-construction review."
    ]
      .filter((ln) => ln !== null)
      .join("\n");

    rfpEmailBtn.href = `mailto:admin@adcse.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.typeKey;
      if (!ARCHETYPES[k]) return;
      state.typeKey = k;
      state.widthFt = ARCHETYPES[k].defaultWidth;
      state.lengthFt = ARCHETYPES[k].defaultLength;
      state.eaveFt = ARCHETYPES[k].defaultEave;
      widthInput.value = String(state.widthFt);
      lengthInput.value = String(state.lengthFt);
      render();
    });
  });

  widthInput.addEventListener("input", () => {
    state.widthFt = Number(widthInput.value);
    render();
  });

  lengthInput.addEventListener("input", () => {
    state.lengthFt = Number(lengthInput.value);
    render();
  });

  eaveBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.eaveFt = Number(btn.dataset.eave);
      render();
    });
  });

  roleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.role = btn.dataset.role;
      roleBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  scopeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = btn.dataset.scope;
      if (state.scopes.has(s)) {
        state.scopes.delete(s);
        btn.classList.remove("is-active");
      } else {
        state.scopes.add(s);
        btn.classList.add("is-active");
      }
      render();
    });
  });

  cityInput.addEventListener("input", () => {
    state.city = cityInput.value;
    render();
  });

  orgInput.addEventListener("input", () => {
    state.org = orgInput.value;
    render();
  });

  render();
})();
