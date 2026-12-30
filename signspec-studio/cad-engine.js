/* ==========================================================================
   SignSpec Studio — Precision Imperial 2D CAD, Side Cross-Section & UL 48 /
   NEC 600 Engineering Solver
   Exports clean vector SVG compatible with Illustrator, CorelDRAW, FlexiSIGN & AutoCAD.
   ========================================================================== */

(function (global) {
  'use strict';

  const ACRYLIC_SWATCHES = [
    { code: '7328', name: '7328 White', hex: '#F8FAFC', textOnDay: '#0F172A' },
    { code: '2793', name: '2793 Sign Red', hex: '#C81E2B', textOnDay: '#FFFFFF' },
    { code: '2114', name: '2114 Royal Blue', hex: '#0F4C9C', textOnDay: '#FFFFFF' },
    { code: '2037', name: '2037 Signal Yellow', hex: '#F2B705', textOnDay: '#0F172A' },
    { code: '2108', name: '2108 Kelly Green', hex: '#0D7A43', textOnDay: '#FFFFFF' },
    { code: '2406', name: '2406 Safety Orange', hex: '#E65C00', textOnDay: '#FFFFFF' },
    { code: '2025', name: '2025 Black Day/Night', hex: '#1E2229', textOnDay: '#FFFFFF' }
  ];

  const METAL_FINISHES = [
    { id: 'black', name: 'Satin Anodized Black', hex: '#181B20' },
    { id: 'bronze', name: 'Dark Duranodic Bronze', hex: '#3B2F28' },
    { id: 'white', name: 'Gloss White Coil', hex: '#F1F5F9' },
    { id: 'silver', name: 'Brushed Clear Mill', hex: '#94A3B8' },
    { id: 'match', name: 'Match Face Color', hex: 'MATCH' }
  ];

  const SUBSTRATE_SPECS = {
    brick: {
      label: 'Brick / CMU Masonry',
      anchorNote: '3/8" Masonry Sleeve Anchors + Exterior Silicone Penetration Seal',
      hatchType: 'brick'
    },
    eifs: {
      label: 'EIFS / Synthetic Stucco',
      anchorNote: '1/4"-20 Structural Toggle/Thru-Bolts w/ Rigid Compression Spacers (No Foam Crush)',
      hatchType: 'eifs'
    },
    tiltwall: {
      label: 'Tilt-Wall Precast Concrete',
      anchorNote: '316 SS Concrete Wedge / Heavy-Duty Tapcon Anchors (Min. 2" Embed)',
      hatchType: 'concrete'
    },
    metal: {
      label: 'Corrugated / Ribbed Metal Panel',
      anchorNote: 'Structural Girt Backing + EPDM Weather-Gasket Nutserts/Tek Fasteners',
      hatchType: 'metal'
    },
    wood: {
      label: 'Wood Framing / Hardie Siding',
      anchorNote: 'Stainless Lag / Thru-Bolts into 2x Wood Blocking + Flashing Seal',
      hatchType: 'wood'
    },
    drywall: {
      label: 'Interior Drywall / Lobby Wall',
      anchorNote: 'Snap-Toggle Anchors + 1:1 Paper Drilling Pattern (Interior Dry Rated)',
      hatchType: 'drywall'
    }
  };

  const FONT_CATALOG = {
    sans_bold: {
      label: 'Block Architectural Sans',
      family: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      weight: '800',
      widthFactor: 0.68,
      strokeFactor: 0.175
    },
    condensed: {
      label: 'Highway Condensed Gothic',
      family: "'Arial Narrow', 'Roboto Condensed', Impact, sans-serif",
      weight: '700',
      widthFactor: 0.50,
      strokeFactor: 0.135
    },
    serif: {
      label: 'Trajan / Classic Roman Serif',
      family: "Georgia, 'Times New Roman', serif",
      weight: '700',
      widthFactor: 0.72,
      strokeFactor: 0.145
    },
    slab: {
      label: 'Industrial Slab Bold',
      family: "'Rockwell', 'Courier New', Georgia, serif",
      weight: '800',
      widthFactor: 0.74,
      strokeFactor: 0.165
    }
  };

  const LED_KELVINS = {
    '3000K': { label: '3000K Warm White LED', glowHex: '#FFE1A8' },
    '4000K': { label: '4000K Neutral White LED', glowHex: '#FFF3D6' },
    '5000K': { label: '5000K Pure White LED', glowHex: '#F8FBFF' },
    '6500K': { label: '6500K Daylight White LED', glowHex: '#DCEEFF' },
    RED: { label: 'Red Dedicated 625nm LED', glowHex: '#FF4D5E' }
  };

  const SYSTEM_LABELS = {
    frontlit: 'Front-Lit UL LED Channel Letters',
    halo: 'Reverse Halo-Lit Channel Letters',
    dual: 'Dual Front + Halo Lit Channel Letters',
    pushthru: 'CNC Routed Aluminum Push-Thru Cabinet',
    dimensional: 'Non-Illuminated Dimensional Letters',
    monument: 'Architectural Ground Monument Sign'
  };

  function escXml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatFtIn(totalInches, showFraction) {
    const sign = totalInches < 0 ? '-' : '';
    const abs = Math.abs(Number(totalInches) || 0);
    const ft = Math.floor(abs / 12);
    const rem = abs - ft * 12;
    const wholeIn = Math.floor(rem + 1e-6);
    const frac = Math.round((rem - wholeIn) * 2) / 2; // 0.5" precision
    let inStr = String(wholeIn);
    if (showFraction && frac === 0.5) {
      inStr = wholeIn > 0 ? `${wholeIn}-1/2` : '1/2';
    } else if (!showFraction && frac === 0.5) {
      inStr = `${wholeIn}.5`;
    }
    if (ft === 0) return `${sign}${inStr}"`;
    return `${sign}${ft}'-${inStr}"`;
  }

  function formatInchesOnly(totalInches) {
    const n = Math.round((Number(totalInches) || 0) * 10) / 10;
    return `${n % 1 === 0 ? n.toFixed(0) : n.toFixed(1)}"`;
  }

  function solveSignEngineering(cfg) {
    const isIlluminated = cfg.system !== 'dimensional';
    const isMonument = cfg.system === 'monument';
    const fontMeta = FONT_CATALOG[cfg.fontId] || FONT_CATALOG.sans_bold;
    const trackingMult = cfg.tracking === 'tight' ? 0.91 : cfg.tracking === 'wide' ? 1.14 : 1.0;

    const line1Text = (cfg.uppercaseOnly ? (cfg.line1 || '').toUpperCase() : cfg.line1 || '').trim() || 'YOUR BRAND';
    const line2Text = cfg.line2Enabled
      ? ((cfg.uppercaseOnly ? (cfg.line2 || '').toUpperCase() : cfg.line2 || '').trim() || 'COMMERCIAL SERVICES')
      : '';

    const l1H = Math.max(4, Number(cfg.line1HeightIn) || 24);
    const l2H = cfg.line2Enabled ? Math.max(3, Number(cfg.line2HeightIn) || 10) : 0;
    const lineGap = cfg.line2Enabled ? Math.max(1, Number(cfg.lineGapIn) || 5) : 0;

    const l1AutoW = Math.max(l1H * 1.4, line1Text.length * l1H * fontMeta.widthFactor * trackingMult);
    const l2AutoW = cfg.line2Enabled
      ? Math.max(l2H * 1.4, line2Text.length * l2H * fontMeta.widthFactor * trackingMult)
      : 0;

    const hasLogo = cfg.logoMode !== 'none';
    const logoW = hasLogo ? Math.max(6, Number(cfg.logoWidthIn) || 26) : 0;
    const logoH = hasLogo ? Math.max(6, Number(cfg.logoHeightIn) || 26) : 0;
    const logoGap = hasLogo ? Math.max(2, Number(cfg.logoGapIn) || 8) : 0;

    const textBlockW = Math.max(l1AutoW, l2AutoW);
    const textBlockH = l1H + (cfg.line2Enabled ? lineGap + l2H : 0);

    let autoContentW = textBlockW;
    let autoContentH = textBlockH;

    if (cfg.logoMode === 'left') {
      autoContentW = logoW + logoGap + textBlockW;
      autoContentH = Math.max(logoH, textBlockH);
    } else if (cfg.logoMode === 'above') {
      autoContentW = Math.max(logoW, textBlockW);
      autoContentH = logoH + logoGap + textBlockH;
    }

    // Backer or Cabinet framing padding
    const usesBacker =
      !isMonument &&
      (cfg.mounting === 'backer' || cfg.mounting === 'raceway_backer' || cfg.system === 'pushthru');
    const padIn = usesBacker ? Math.max(2, Number(cfg.backerMarginIn) || 6) : 0;

    let overallWidthIn = autoContentW + padIn * 2;
    let overallHeightIn = autoContentH + padIn * 2;
    let horizontalScaleRatio = 1.0;

    if (isMonument) {
      overallWidthIn = Math.max(36, Number(cfg.monWidthIn) || 96);
      overallHeightIn = Math.max(36, Number(cfg.monTotalHeightIn) || 72);
    } else if (cfg.widthMode === 'locked' && Number(cfg.lockedWidthIn) >= 18) {
      const targetW = Number(cfg.lockedWidthIn);
      const innerTargetW = Math.max(12, targetW - padIn * 2);
      horizontalScaleRatio = innerTargetW / Math.max(1, autoContentW);
      overallWidthIn = targetW;
    }

    const usesRaceway =
      !isMonument &&
      cfg.system !== 'pushthru' &&
      (cfg.mounting === 'raceway' || cfg.mounting === 'raceway_backer');
    const racewayH = usesRaceway ? Number(cfg.racewayHeightIn) || 7 : 0;
    const racewayD = usesRaceway ? Number(cfg.racewayDepthIn) || 5 : 0;

    // Envelope & Fascia Clearances
    const fasciaW = Math.max(48, Number(cfg.fasciaWidthIn) || 420);
    const fasciaH = Math.max(24, Number(cfg.fasciaHeightIn) || 78);
    const affIn = Math.max(0, Number(cfg.affHeightIn) || 168);

    const offsetXIn = isMonument ? 0 : Number(cfg.offsetXIn) || 0;
    const offsetYIn = isMonument ? 0 : Number(cfg.offsetYIn) || 0;

    const leftClearanceIn = (fasciaW - overallWidthIn) / 2 + offsetXIn;
    const rightClearanceIn = (fasciaW - overallWidthIn) / 2 - offsetXIn;
    const topClearanceIn = (fasciaH - overallHeightIn) / 2 - offsetYIn;
    const bottomClearanceIn = (fasciaH - overallHeightIn) / 2 + offsetYIn;

    const signAreaSqFt = (overallWidthIn * overallHeightIn) / 144;
    const fasciaAreaSqFt = (fasciaW * fasciaH) / 144;
    const widthRatioPct = (overallWidthIn / fasciaW) * 100;
    const areaRatioPct = (signAreaSqFt / fasciaAreaSqFt) * 100;

    // Stroke width check for UL LED module fitment
    const effectiveStrokeIn = l1H * fontMeta.strokeFactor * Math.min(1.15, horizontalScaleRatio);
    const minLedStrokeOk = !isIlluminated || cfg.system === 'pushthru' || effectiveStrokeIn >= 1.25;

    // USSC / MUTCD Roadway Legibility
    const speedMph = Number(cfg.speedMph) || 35;
    const optReadFt = Math.round(l1H * 10);
    const maxReadFt = Math.round(l1H * 28);
    const readSeconds = optReadFt / (speedMph * 1.467);
    const recMinLetterIn = speedMph >= 55 ? 30 : speedMph >= 45 ? 22 : speedMph >= 35 ? 16 : 10;

    // UL 48 / NEC 600 Electrical Load Estimator
    let estLedModules = 0;
    let estWatts = 0;
    let class2Drivers60W = 0;
    let primaryAmps = 0;
    const voltage = Number(cfg.primaryVoltage) === 277 ? 277 : 120;

    if (isIlluminated) {
      const charTotal = line1Text.replace(/\s+/g, '').length + line2Text.replace(/\s+/g, '').length;
      const dualMult = cfg.system === 'dual' ? 1.65 : 1.0;
      const facesMult = isMonument && cfg.monFaces === 'double' ? 2.0 : 1.0;
      if (cfg.system === 'pushthru' || isMonument) {
        estLedModules = Math.max(12, Math.round(signAreaSqFt * 3.8 * facesMult));
      } else {
        estLedModules = Math.max(
          8,
          Math.round(charTotal * (l1H / 12) * 3.4 * dualMult + (hasLogo ? (logoH / 12) * 8 : 0))
        );
      }
      estWatts = Math.round(estLedModules * 1.08);
      // NEC continuous load: max 48W per 60W UL Class 2 power supply
      class2Drivers60W = Math.max(1, Math.ceil(estWatts / 48));
      primaryAmps = Math.round(((estWatts * 1.15) / voltage) * 100) / 100;
    }

    // Field Rigging / Crane Access Requirement
    const topElevationFt = isMonument ? overallHeightIn / 12 : (affIn + overallHeightIn) / 12;
    let equipmentSpec = 'Ground Rigging / Step Ladders (2-Tech Crew)';
    if (isMonument) {
      equipmentSpec = 'Crane Boom Truck + Concrete Pier Footing / Anchor Bolts';
    } else if (topElevationFt > 62) {
      equipmentSpec = '85ft+ Hydraulic Sign Crane + Certified Rigging & Lane Closure';
    } else if (topElevationFt > 36 || cfg.obstruction === 'setback_obstruction') {
      equipmentSpec = '65ft Hydraulic Sign Crane (Exceeds Standard Service Bucket Reach)';
    } else if (topElevationFt > 12) {
      equipmentSpec = '42ft–45ft Articulating Service Bucket Truck';
    }

    // Engineering & Code Warnings
    const warnings = [];
    if (!isMonument) {
      if (
        leftClearanceIn < 0 ||
        rightClearanceIn < 0 ||
        topClearanceIn < 0 ||
        bottomClearanceIn < 0
      ) {
        warnings.push({
          level: 'danger',
          text: 'Sign envelope exceeds available fascia dimensions — reduce letter size, unlock width, or re-center.'
        });
      } else if (topClearanceIn < 6 || bottomClearanceIn < 6 || leftClearanceIn < 12 || rightClearanceIn < 12) {
        warnings.push({
          level: 'warn',
          text: `Tight edge clearance (${formatInchesOnly(
            Math.min(topClearanceIn, bottomClearanceIn)
          )} vert / ${formatFtIn(
            Math.min(leftClearanceIn, rightClearanceIn)
          )} horiz). Most landlord criteria require ≥ 6" vertical and ≥ 12" side margins.`
        });
      }
      if (widthRatioPct > 80) {
        warnings.push({
          level: 'warn',
          text: `Sign span occupies ${widthRatioPct.toFixed(
            1
          )}% of storefront width (typical municipal/lease max is 75%–80%).`
        });
      }
    }

    if (
      isIlluminated &&
      !isMonument &&
      cfg.mounting === 'flush' &&
      cfg.rearAccess === 'sealed'
    ) {
      warnings.push({
        level: 'danger',
        text: 'Flush stud-mounted LED signs require rear wall access for remote UL Class 2 power supplies & wiring. Select Raceway or ACM Backer Pan for sealed walls.'
      });
    }

    if (!minLedStrokeOk) {
      warnings.push({
        level: 'warn',
        text: `Estimated letter stroke (~${effectiveStrokeIn.toFixed(
          2
        )}") is narrower than 1.25" UL LED module minimum — consider taller letters, Block Sans font, or Push-Thru Cabinet.`
      });
    }

    if (l1H < recMinLetterIn) {
      warnings.push({
        level: 'info',
        text: `For ${speedMph} mph traffic, USSC legibility guidelines recommend ≥ ${recMinLetterIn}" primary letters (currently ${formatInchesOnly(
          l1H
        )}).`
      });
    }

    const returnColorHex =
      cfg.returnColor === 'MATCH' ? cfg.faceColor : cfg.returnColor || '#181B20';
    const trimColorHex =
      cfg.trimColor === 'MATCH' ? cfg.faceColor : cfg.trimColor || '#181B20';
    const racewayHex = cfg.racewayMatchWall ? cfg.wallColor : cfg.racewayColor || '#334155';

    return {
      isIlluminated,
      isMonument,
      fontMeta,
      line1Text,
      line2Text,
      l1H,
      l2H,
      lineGap,
      l1W: l1AutoW * horizontalScaleRatio,
      l2W: l2AutoW * horizontalScaleRatio,
      hasLogo,
      logoW: logoW * Math.min(1, horizontalScaleRatio),
      logoH,
      logoGap: logoGap * horizontalScaleRatio,
      usesBacker,
      padIn,
      usesRaceway,
      racewayH,
      racewayD,
      overallWidthIn,
      overallHeightIn,
      horizontalScaleRatio,
      fasciaW,
      fasciaH,
      affIn,
      offsetXIn,
      offsetYIn,
      leftClearanceIn,
      rightClearanceIn,
      topClearanceIn,
      bottomClearanceIn,
      signAreaSqFt,
      fasciaAreaSqFt,
      widthRatioPct,
      areaRatioPct,
      effectiveStrokeIn,
      optReadFt,
      maxReadFt,
      readSeconds,
      estLedModules,
      estWatts,
      class2Drivers60W,
      primaryAmps,
      voltage,
      equipmentSpec,
      warnings,
      returnColorHex,
      trimColorHex,
      racewayHex,
      substrateSpec: SUBSTRATE_SPECS[cfg.substrate] || SUBSTRATE_SPECS.brick,
      kelvinSpec: LED_KELVINS[cfg.ledKelvin] || LED_KELVINS['5000K'],
      systemLabel: SYSTEM_LABELS[cfg.system] || SYSTEM_LABELS.frontlit
    };
  }

  function buildDimLineSvg(x1, y1, x2, y2, label, color, offsetLabelY) {
    const isVert = Math.abs(x1 - x2) < 1;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const tick = 4.5;

    if (isVert) {
      return `
        <g class="cad-dim" stroke="${color}" stroke-width="1.1">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />
          <line x1="${x1 - tick}" y1="${y1 + tick}" x2="${x1 + tick}" y2="${y1 - tick}" stroke-width="1.3"/>
          <line x1="${x2 - tick}" y1="${y2 + tick}" x2="${x2 + tick}" y2="${y2 - tick}" stroke-width="1.3"/>
          <rect x="${mx - 28}" y="${my - 8}" width="56" height="16" rx="3" fill="#0F172A" stroke="${color}" stroke-width="0.7"/>
          <text x="${mx}" y="${my + 3.5}" text-anchor="middle" fill="#F8FAFC" stroke="none" font-family="ui-monospace, Consolas, monospace" font-size="9.5" font-weight="600">${escXml(
            label
          )}</text>
        </g>`;
    }

    const ly = my + (offsetLabelY || 0);
    return `
      <g class="cad-dim" stroke="${color}" stroke-width="1.1">
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />
        <line x1="${x1 - tick}" y1="${y1 + tick}" x2="${x1 + tick}" y2="${y1 - tick}" stroke-width="1.3"/>
        <line x1="${x2 - tick}" y1="${y2 + tick}" x2="${x2 + tick}" y2="${y2 - tick}" stroke-width="1.3"/>
        <rect x="${mx - 34}" y="${ly - 8}" width="68" height="16" rx="3" fill="#0F172A" stroke="${color}" stroke-width="0.7"/>
        <text x="${mx}" y="${ly + 3.5}" text-anchor="middle" fill="#F8FAFC" stroke="none" font-family="ui-monospace, Consolas, monospace" font-size="9.5" font-weight="600">${escXml(
          label
        )}</text>
      </g>`;
  }

  /**
   * Renders the Scaled Front Architectural Elevation SVG (View A).
   */
  function renderFrontElevationSvg(cfg, eng, opts) {
    const options = opts || {};
    const w = options.width || 760;
    const h = options.height || 440;
    const pfx = options.idPrefix || 'cad';
    const isNight = cfg.lightingView === 'night' && eng.isIlluminated;

    const canvasBg = isNight ? '#0B0F17' : '#F8FAFC';
    const gridCol = isNight ? '#161E2E' : '#E2E8F0';
    const dimCol = isNight ? '#93C5FD' : '#1E3A8A';
    const clearCol = isNight ? '#6EE7B7' : '#047857';
    const glowHex = eng.kelvinSpec.glowHex;

    const defs = `
      <defs>
        <pattern id="${pfx}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${gridCol}" stroke-width="0.75"/>
        </pattern>
        <filter id="${pfx}-halo-glow" x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="${glowHex}" flood-opacity="0.95"/>
          <feDropShadow dx="0" dy="0" stdDeviation="14" flood-color="${glowHex}" flood-opacity="0.55"/>
        </filter>
        <filter id="${pfx}-face-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="${
            cfg.faceColor === '#F8FAFC' ? glowHex : cfg.faceColor
          }" flood-opacity="0.88"/>
        </filter>
        <filter id="${pfx}-day-depth" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.3" flood-color="#0F172A" flood-opacity="0.38"/>
        </filter>
      </defs>
    `;

    // Monument Ground Elevation Branch
    if (eng.isMonument) {
      const baseHIn = Math.min(eng.overallHeightIn * 0.55, Math.max(12, Number(cfg.monBaseHeightIn) || 24));
      const cabHIn = Math.max(18, eng.overallHeightIn - baseHIn);
      const pxPerIn = Math.min((w - 220) / eng.overallWidthIn, (h - 150) / eng.overallHeightIn);

      const monW = eng.overallWidthIn * pxPerIn;
      const baseH = baseHIn * pxPerIn;
      const cabH = cabHIn * pxPerIn;
      const gradeY = h - 66;
      const mx0 = (w - monW) / 2;
      const baseY = gradeY - baseH;
      const cabY = baseY - cabH;

      const l1Px = Math.min(cabH * 0.46, Math.max(14, eng.l1H * pxPerIn * 0.85));
      const l2Px = eng.line2Text ? Math.min(cabH * 0.22, Math.max(10, eng.l2H * pxPerIn * 0.85)) : 0;

      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
          ${defs}
          <rect width="${w}" height="${h}" fill="${canvasBg}"/>
          <rect width="${w}" height="${h}" fill="url(#${pfx}-grid)"/>

          <!-- Concrete Footing Below Grade -->
          <rect x="${mx0 - 16}" y="${gradeY}" width="${monW + 32}" height="24" fill="${
            isNight ? '#1E293B' : '#CBD5E1'
          }" stroke="#64748B" stroke-dasharray="4 3"/>
          <text x="${w / 2}" y="${gradeY + 16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="#64748B">CONCRETE PIER FOOTING BELOW GRADE</text>
          <line x1="56" y1="${gradeY}" x2="${w - 56}" y2="${gradeY}" stroke="#475569" stroke-width="2.2"/>

          <!-- Masonry Base -->
          <rect x="${mx0}" y="${baseY}" width="${monW}" height="${baseH}" fill="${escXml(
            cfg.wallColor
          )}" stroke="#334155" stroke-width="2"/>
          <text x="${w / 2}" y="${baseY + baseH * 0.6}" text-anchor="middle" font-family="ui-monospace, monospace" font-weight="700" font-size="12" letter-spacing="0.12em" fill="#F8FAFC">${escXml(
            cfg.monAddress || '10720 N. STEMMONS FWY'
          )}</text>

          <!-- Fabricated Aluminum Monument Cabinet -->
          <rect x="${mx0 + 8}" y="${cabY}" width="${monW - 16}" height="${cabH}" rx="2" fill="${escXml(
            cfg.backerColor
          )}" stroke="${escXml(eng.trimColorHex)}" stroke-width="2.4"/>

          <!-- Copy inside Monument -->
          <text x="${w / 2}" y="${
            cabY + (eng.line2Text ? cabH * 0.48 : cabH * 0.6)
          }" text-anchor="middle" font-family="${eng.fontMeta.family}" font-weight="${
            eng.fontMeta.weight
          }" font-size="${l1Px}" fill="${escXml(cfg.faceColor)}" ${
            isNight ? `filter="url(#${pfx}-face-glow)"` : ''
          }>${escXml(eng.line1Text)}</text>
          ${
            eng.line2Text
              ? `<text x="${w / 2}" y="${
                  cabY + cabH * 0.78
                }" text-anchor="middle" font-family="${eng.fontMeta.family}" font-weight="700" font-size="${l2Px}" fill="${escXml(
                  cfg.faceColor
                )}" ${isNight ? `filter="url(#${pfx}-face-glow)"` : ''}>${escXml(eng.line2Text)}</text>`
              : ''
          }

          ${buildDimLineSvg(mx0, cabY - 22, mx0 + monW, cabY - 22, formatFtIn(eng.overallWidthIn), dimCol)}
          ${buildDimLineSvg(mx0 + monW + 34, cabY, mx0 + monW + 34, gradeY, formatFtIn(eng.overallHeightIn), dimCol)}
          ${buildDimLineSvg(mx0 - 34, baseY, mx0 - 34, gradeY, `BASE ${formatFtIn(baseHIn)}`, clearCol)}
        </svg>
      `;
    }

    // Storefront Building Fascia Elevation Branch
    const maxDrawW = w - 160;
    const maxDrawH = 190;
    const pxPerIn = Math.min(maxDrawW / eng.fasciaW, maxDrawH / eng.fasciaH);

    const fasciaPxW = Math.max(240, eng.fasciaW * pxPerIn);
    const fasciaPxH = Math.max(58, eng.fasciaH * pxPerIn);

    const fx0 = (w - fasciaPxW) / 2;
    const fy0 = 88;
    const fx1 = fx0 + fasciaPxW;
    const fy1 = fy0 + fasciaPxH;
    const storefrontBottomY = Math.min(h - 46, fy1 + 148);

    const signPxW = eng.overallWidthIn * pxPerIn;
    const signPxH = eng.overallHeightIn * pxPerIn;

    const signCx = fx0 + fasciaPxW / 2 + eng.offsetXIn * pxPerIn;
    const signCy = fy0 + fasciaPxH / 2 + eng.offsetYIn * pxPerIn;
    const sx0 = signCx - signPxW / 2;
    const sy0 = signCy - signPxH / 2;

    const l1Px = Math.max(11, eng.l1H * pxPerIn * 0.88);
    const l2Px = eng.line2Text ? Math.max(8, eng.l2H * pxPerIn * 0.88) : 0;
    const gapPx = eng.line2Text ? Math.max(3, eng.lineGap * pxPerIn) : 0;

    // Halo vs Front-Lit vs Dual visual styling
    let letterFill = cfg.faceColor;
    let letterFilter = isNight ? '' : `filter="url(#${pfx}-day-depth)"`;
    if (cfg.system === 'halo') {
      letterFill = isNight ? '#111827' : eng.returnColorHex;
      if (isNight) letterFilter = `filter="url(#${pfx}-halo-glow)"`;
    } else if (cfg.system === 'dual') {
      letterFill = cfg.faceColor;
      if (isNight) letterFilter = `filter="url(#${pfx}-halo-glow)"`;
    } else if (isNight) {
      letterFilter = `filter="url(#${pfx}-face-glow)"`;
    }
    const letterOutlineHex =
      cfg.trimColor === 'MATCH' && !isNight ? eng.returnColorHex : eng.trimColorHex;

    // Backer / Cabinet / Raceway SVG layers
    let mountLayer = '';
    if (eng.usesBacker) {
      mountLayer += `<rect x="${sx0}" y="${sy0}" width="${signPxW}" height="${signPxH}" rx="2" fill="${escXml(
        cfg.backerColor
      )}" stroke="${escXml(eng.trimColorHex)}" stroke-width="1.6"/>`;
    }
    if (eng.usesRaceway) {
      const rwPxH = Math.max(5, eng.racewayH * pxPerIn);
      const rwY = eng.line2Text ? sy0 + signPxH * 0.42 : signCy - rwPxH / 2;
      mountLayer += `<rect x="${sx0 + 4}" y="${rwY}" width="${Math.max(
        16,
        signPxW - 8
      )}" height="${rwPxH}" fill="${escXml(
        eng.racewayHex
      )}" stroke="#0F172A" stroke-opacity="0.45" stroke-width="1"/>`;
      if (eng.line2Text) {
        const rwY2 = sy0 + signPxH - rwPxH - 3;
        mountLayer += `<rect x="${sx0 + signPxW * 0.12}" y="${rwY2}" width="${
          signPxW * 0.76
        }" height="${Math.max(4, rwPxH * 0.8)}" fill="${escXml(
          eng.racewayHex
        )}" stroke="#0F172A" stroke-opacity="0.45" stroke-width="0.9"/>`;
      }
    }

    // Logo + Typography Layout inside Sign Envelope
    const padPx = eng.padIn * pxPerIn;
    let contentSvg = '';
    const logoPxW = eng.logoW * pxPerIn;
    const logoPxH = eng.logoH * pxPerIn;
    const logoGapPx = eng.logoGap * pxPerIn;

    let textCenterX = signCx;
    let textTopY = sy0 + padPx;

    if (cfg.logoMode === 'left') {
      const lx = sx0 + padPx;
      const ly = signCy - logoPxH / 2;
      contentSvg += renderLogoElementSvg(cfg, lx, ly, logoPxW, logoPxH, letterFilter);
      textCenterX = lx + logoPxW + logoGapPx + (signPxW - padPx * 2 - logoPxW - logoGapPx) / 2;
      const totalTextH = l1Px + (eng.line2Text ? gapPx + l2Px : 0);
      textTopY = signCy - totalTextH / 2;
    } else if (cfg.logoMode === 'above') {
      const lx = signCx - logoPxW / 2;
      const ly = sy0 + padPx;
      contentSvg += renderLogoElementSvg(cfg, lx, ly, logoPxW, logoPxH, letterFilter);
      textTopY = ly + logoPxH + logoGapPx;
    } else {
      const totalTextH = l1Px + (eng.line2Text ? gapPx + l2Px : 0);
      textTopY = signCy - totalTextH / 2;
    }

    const letterSpacingEm = cfg.tracking === 'tight' ? '-0.02em' : cfg.tracking === 'wide' ? '0.12em' : '0.04em';

    contentSvg += `
      <text
        x="${textCenterX}"
        y="${textTopY + l1Px * 0.84}"
        text-anchor="middle"
        font-family="${eng.fontMeta.family}"
        font-weight="${eng.fontMeta.weight}"
        font-size="${l1Px}"
        letter-spacing="${letterSpacingEm}"
        paint-order="stroke fill"
        stroke-linejoin="round"
        fill="${escXml(letterFill)}"
        stroke="${escXml(letterOutlineHex)}"
        stroke-width="${cfg.system === 'dimensional' ? 0 : 2.1}"
        ${letterFilter}
      >${escXml(eng.line1Text)}</text>
    `;

    if (eng.line2Text) {
      contentSvg += `
        <text
          x="${textCenterX}"
          y="${textTopY + l1Px + gapPx + l2Px * 0.84}"
          text-anchor="middle"
          font-family="${eng.fontMeta.family}"
          font-weight="700"
          font-size="${l2Px}"
          letter-spacing="${letterSpacingEm}"
          paint-order="stroke fill"
          stroke-linejoin="round"
          fill="${escXml(letterFill)}"
          stroke="${escXml(letterOutlineHex)}"
          stroke-width="${cfg.system === 'dimensional' ? 0 : 1.5}"
          ${letterFilter}
        >${escXml(eng.line2Text)}</text>
      `;
    }

    const overflowDanger =
      eng.leftClearanceIn < 0 ||
      eng.rightClearanceIn < 0 ||
      eng.topClearanceIn < 0 ||
      eng.bottomClearanceIn < 0;

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
        ${defs}
        <rect width="${w}" height="${h}" fill="${canvasBg}"/>
        <rect width="${w}" height="${h}" fill="url(#${pfx}-grid)"/>

        <!-- Parapet / Coping Cap -->
        <rect x="${fx0 - 8}" y="${fy0 - 10}" width="${fasciaPxW + 16}" height="10" fill="${
          isNight ? '#1E293B' : '#CBD5E1'
        }" stroke="#475569" stroke-width="1.2"/>

        <!-- Building Sign Band / Fascia Surface -->
        <rect id="cad-fascia-rect" x="${fx0}" y="${fy0}" width="${fasciaPxW}" height="${fasciaPxH}" fill="${escXml(
          cfg.wallColor
        )}" stroke="#334155" stroke-width="1.8"/>

        <!-- Lower Storefront Glazing & Mullions -->
        <rect x="${fx0}" y="${fy1}" width="${fasciaPxW}" height="${
          storefrontBottomY - fy1
        }" fill="${isNight ? '#0F172A' : '#E2E8F0'}" stroke="#475569" stroke-width="1.4"/>
        <rect x="${fx0 + fasciaPxW * 0.08}" y="${fy1 + 16}" width="${fasciaPxW * 0.34}" height="${
          storefrontBottomY - fy1 - 32
        }" fill="${isNight ? '#1E293B' : '#CBD5E1'}" stroke="#64748B" stroke-width="1.1"/>
        <rect x="${fx0 + fasciaPxW * 0.58}" y="${fy1 + 16}" width="${fasciaPxW * 0.34}" height="${
          storefrontBottomY - fy1 - 32
        }" fill="${isNight ? '#1E293B' : '#CBD5E1'}" stroke="#64748B" stroke-width="1.1"/>
        <!-- Double Commercial Entry Doors (6'-0" x 7'-0" Reference) -->
        <rect x="${fx0 + fasciaPxW * 0.44}" y="${storefrontBottomY - 88}" width="${
          fasciaPxW * 0.12
        }" height="88" fill="${isNight ? '#1E293B' : '#94A3B8'}" stroke="#475569" stroke-width="1.3"/>
        <line x1="${fx0 + fasciaPxW * 0.5}" y1="${storefrontBottomY - 88}" x2="${
          fx0 + fasciaPxW * 0.5
        }" y2="${storefrontBottomY}" stroke="#475569" stroke-width="1.2"/>

        <!-- Sidewalk / Finished Grade Line -->
        <line x1="36" y1="${storefrontBottomY}" x2="${w - 36}" y2="${storefrontBottomY}" stroke="#475569" stroke-width="2"/>
        <text x="44" y="${storefrontBottomY + 14}" font-family="ui-monospace, monospace" font-size="9" fill="#64748B">FINISHED GRADE (0'-0" AFF)</text>

        <!-- Draggable Sign Group + Envelope Bounding Box -->
        <g id="cad-draggable-sign" style="cursor:move;" data-sx="${sx0}" data-sy="${sy0}" data-px-per-in="${pxPerIn}">
          ${mountLayer}
          ${contentSvg}
          <rect
            x="${sx0}"
            y="${sy0}"
            width="${signPxW}"
            height="${signPxH}"
            fill="transparent"
            stroke="${overflowDanger ? '#EF4444' : '#38BDF8'}"
            stroke-width="1.1"
            stroke-dasharray="4 3"
          />
        </g>

        <!-- Fascia Overall Width Dimension (Top) -->
        ${buildDimLineSvg(fx0, fy0 - 30, fx1, fy0 - 30, `FASCIA ${formatFtIn(eng.fasciaW)}`, dimCol)}

        <!-- Fascia Sign-Band Height Dimension (Left) -->
        ${buildDimLineSvg(fx0 - 34, fy0, fx0 - 34, fy1, formatFtIn(eng.fasciaH), dimCol)}

        <!-- AFF Install Elevation Dimension (Far Right) -->
        ${buildDimLineSvg(
          fx1 + 42,
          sy0 + signPxH,
          fx1 + 42,
          storefrontBottomY,
          `${formatFtIn(eng.affIn)} AFF`,
          clearCol
        )}

        <!-- Sign Overall Span & Height Callouts -->
        ${buildDimLineSvg(
          sx0,
          Math.min(storefrontBottomY - 18, sy0 + signPxH + 22),
          sx0 + signPxW,
          Math.min(storefrontBottomY - 18, sy0 + signPxH + 22),
          `SIGN ${formatFtIn(eng.overallWidthIn, true)}`,
          clearCol
        )}

        <!-- Edge Clearance Micro-Tags -->
        <text x="${fx1 - 6}" y="${fy0 + 13}" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.8" fill="#E2E8F0">
          CLR TOP ${formatInchesOnly(eng.topClearanceIn)} · BTM ${formatInchesOnly(
            eng.bottomClearanceIn
          )} · L ${formatFtIn(eng.leftClearanceIn)} · R ${formatFtIn(eng.rightClearanceIn)}
        </text>
      </svg>
    `;
  }

  function renderLogoElementSvg(cfg, x, y, w, h, filterAttr) {
    if (cfg.logoDataUrl) {
      return `<image href="${escXml(
        cfg.logoDataUrl
      )}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid contain" ${filterAttr}/>`;
    }
    return `
      <g ${filterAttr}>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${escXml(
          cfg.faceColor
        )}" stroke="${escXml(cfg.trimColor === 'MATCH' ? cfg.faceColor : cfg.trimColor)}" stroke-width="1.3"/>
        <path d="M ${x + w * 0.25} ${y + h * 0.68} L ${x + w * 0.5} ${y + h * 0.26} L ${
          x + w * 0.75
        } ${y + h * 0.68} Z" fill="${
          cfg.faceColor === '#F8FAFC' ? '#0F172A' : '#FFFFFF'
        }" opacity="0.85"/>
      </g>
    `;
  }

  /**
   * Renders the 1:5 UL 48 / NEC Article 600 Side Wall Cross-Section Detail SVG (View B).
   */
  function renderSideSectionSvg(cfg, eng, opts) {
    const options = opts || {};
    const w = options.width || 430;
    const h = options.height || 440;

    const wallX = 250;
    const wallThick = 48;
    const sub = eng.substrateSpec;

    let wallPattern = '';
    if (sub.hatchType === 'eifs') {
      wallPattern = `
        <rect x="${wallX}" y="58" width="16" height="226" fill="#FDE68A" stroke="#92400E" stroke-width="1"/>
        <rect x="${wallX + 16}" y="58" width="32" height="226" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
        <text x="${wallX + 24}" y="295" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#92400E">EIFS + STUDS</text>
      `;
    } else {
      wallPattern = `
        <rect x="${wallX}" y="58" width="${wallThick}" height="226" fill="#CBD5E1" stroke="#334155" stroke-width="1.5"/>
        <path d="M${wallX} 76 l${wallThick} 26 M${wallX} 120 l${wallThick} 26 M${wallX} 164 l${wallThick} 26 M${wallX} 208 l${wallThick} 26 M${wallX} 248 l${wallThick} 26" stroke="#64748B" stroke-width="1"/>
      `;
    }

    const retDepthIn = Math.max(0.5, Number(cfg.returnDepthIn) || 5);
    const pxPerIn = 11.5; // Crisp 1:5 detail scale
    const retPx = Math.min(92, Math.max(12, retDepthIn * pxPerIn));
    const letterTopY = 104;
    const letterH = 144;
    const letterBottomY = letterTopY + letterH;

    const standoffIn =
      cfg.system === 'halo' || cfg.system === 'dual'
        ? Math.max(1.5, Number(cfg.standoffIn) || 1.5)
        : Number(cfg.standoffIn) || 0;
    const standoffPx = standoffIn * pxPerIn;

    const rwPxD = eng.usesRaceway ? Math.max(44, eng.racewayD * pxPerIn) : 0;
    const rwPxH = eng.usesRaceway ? Math.min(116, Math.max(60, eng.racewayH * pxPerIn)) : 0;
    const backerPxD = eng.usesBacker ? 14 : 0;

    const mountFaceX = wallX - backerPxD - rwPxD - standoffPx;
    const letterFrontX = mountFaceX - retPx;

    let mountSvg = '';
    if (eng.usesBacker) {
      mountSvg += `
        <rect x="${wallX - backerPxD}" y="82" width="${backerPxD}" height="188" fill="${escXml(
          cfg.backerColor
        )}" stroke="#0F172A" stroke-width="1.3"/>
      `;
    }
    if (eng.usesRaceway) {
      const rwTop = 138;
      mountSvg += `
        <!-- Aluminum Raceway Box w/ Removable Top Service Lid -->
        <rect x="${wallX - backerPxD - rwPxD}" y="${rwTop}" width="${rwPxD}" height="${rwPxH}" fill="${escXml(
          eng.racewayHex
        )}" stroke="#0F172A" stroke-width="1.6"/>
        <line x1="${wallX - backerPxD - rwPxD - 3}" y1="${rwTop}" x2="${
          wallX - backerPxD
        }" y2="${rwTop}" stroke="#DC2626" stroke-width="2.4"/>
        <!-- Internal UL Class 2 LED Power Supply -->
        <rect x="${wallX - backerPxD - rwPxD + 8}" y="${rwTop + 14}" width="${
          rwPxD - 16
        }" height="28" rx="2" fill="#1E3A8A" stroke="#93C5FD" stroke-width="1"/>
        <text x="${wallX - backerPxD - rwPxD / 2}" y="${
          rwTop + 31
        }" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">UL CLASS 2</text>
      `;
    }
    if (standoffPx > 0) {
      mountSvg += `
        <rect x="${mountFaceX}" y="${letterTopY + 22}" width="${standoffPx}" height="7" fill="#64748B" stroke="#334155"/>
        <rect x="${mountFaceX}" y="${letterBottomY - 29}" width="${standoffPx}" height="7" fill="#64748B" stroke="#334155"/>
      `;
    }

    // Threaded 1/4"-20 Studs into Wall
    mountSvg += `
      <line x1="${mountFaceX}" y1="${letterTopY + 25.5}" x2="${wallX + 34}" y2="${
        letterTopY + 25.5
      }" stroke="#334155" stroke-width="2.2" stroke-dasharray="3 2"/>
      <line x1="${mountFaceX}" y1="${letterBottomY - 25.5}" x2="${wallX + 34}" y2="${
        letterBottomY - 25.5
      }" stroke="#334155" stroke-width="2.2" stroke-dasharray="3 2"/>
    `;

    // Remote Power Supply behind wall if Flush / Direct Mount & Illuminated
    let rearElectricalSvg = '';
    if (eng.isIlluminated && !eng.usesRaceway) {
      rearElectricalSvg = `
        <!-- Thru-Wall UL Conduit Sleeve & Remote Class 2 LED Driver -->
        <line x1="${mountFaceX}" y1="176" x2="${wallX + 78}" y2="176" stroke="#DC2626" stroke-width="2"/>
        <rect x="${wallX + 62}" y="152" width="54" height="46" rx="3" fill="#1E3A8A" stroke="#0F172A" stroke-width="1.3"/>
        <text x="${wallX + 89}" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">REMOTE UL</text>
        <text x="${wallX + 89}" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#BFDBFE">CLASS 2 PSU</text>
      `;
    }

    // NEC 600.6 Disconnect Switch
    const disconnectSvg = eng.isIlluminated
      ? `
        <rect x="${wallX + 62}" y="222" width="48" height="36" rx="2" fill="#FEF2F2" stroke="#991B1B" stroke-width="1.3"/>
        <text x="${wallX + 86}" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" font-weight="700" fill="#991B1B">NEC 600.6</text>
        <text x="${wallX + 86}" y="249" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7" fill="#991B1B">DISCONNECT</text>
      `
      : '';

    // Letter Body + Acrylic Face + Trim Cap + Internal LED Modules + Weep Hole
    const letterSectionSvg =
      cfg.system === 'dimensional'
        ? `
          <rect x="${letterFrontX}" y="${letterTopY}" width="${retPx}" height="${letterH}" fill="${escXml(
            cfg.faceColor
          )}" stroke="#0F172A" stroke-width="1.6"/>
        `
        : `
          <!-- Aluminum Return Body -->
          <rect x="${letterFrontX}" y="${letterTopY}" width="${retPx}" height="${letterH}" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
          <!-- 3/16" Acrylic Face (or Aluminum Halo Face) -->
          <rect x="${letterFrontX - 5}" y="${letterTopY + 2}" width="6" height="${
            letterH - 4
          }" fill="${escXml(cfg.system === 'halo' ? eng.returnColorHex : cfg.faceColor)}" stroke="#0F172A" stroke-width="1.1"/>
          <!-- Trim Cap Lip (Top & Bottom) -->
          <rect x="${letterFrontX - 7}" y="${letterTopY - 2}" width="13" height="6" fill="${escXml(
            eng.trimColorHex
          )}"/>
          <rect x="${letterFrontX - 7}" y="${letterBottomY - 4}" width="13" height="6" fill="${escXml(
            eng.trimColorHex
          )}"/>
          <!-- Internal UL LED Modules -->
          <rect x="${mountFaceX - 11}" y="${letterTopY + 24}" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
          <rect x="${mountFaceX - 11}" y="${letterTopY + 63}" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
          <rect x="${mountFaceX - 11}" y="${letterTopY + 102}" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
          <!-- 1/4" Moisture Weep Hole -->
          <circle cx="${letterFrontX + retPx / 2}" cy="${letterBottomY}" r="3" fill="#0284C7"/>
        `;

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
        <rect width="${w}" height="${h}" fill="#F8FAFC"/>

        <text x="16" y="24" font-family="ui-monospace, Consolas, monospace" font-size="10.5" font-weight="700" fill="#0F172A">
          SECTION DETAIL B-B (1:5) — WALL &amp; UL ASSEMBLY
        </text>
        <text x="16" y="39" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="9.5" fill="#475569">
          ${escXml(eng.systemLabel)} · ${escXml(sub.label)}
        </text>

        <!-- Exterior / Interior Labels -->
        <text x="${wallX - 14}" y="54" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#047857">EXTERIOR</text>
        <text x="${wallX + wallThick + 10}" y="54" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#64748B">INTERIOR / CAVITY</text>

        ${wallPattern}
        ${mountSvg}
        ${rearElectricalSvg}
        ${disconnectSvg}
        ${letterSectionSvg}

        <!-- Return Depth Dimension -->
        ${buildDimLineSvg(
          letterFrontX,
          letterTopY - 22,
          mountFaceX,
          letterTopY - 22,
          `${retDepthIn}" RETURN`,
          '#1E3A8A'
        )}

        ${
          eng.usesRaceway
            ? buildDimLineSvg(
                wallX - backerPxD - rwPxD,
                122,
                wallX - backerPxD,
                122,
                `${eng.racewayD}"x${eng.racewayH}" RW`,
                '#047857'
              )
            : standoffIn > 0
            ? buildDimLineSvg(
                mountFaceX,
                letterTopY - 22,
                wallX,
                letterTopY - 22,
                `${standoffIn}" GAP`,
                '#047857'
              )
            : ''
        }

        <line x1="16" y1="302" x2="${w - 16}" y2="302" stroke="#CBD5E1" stroke-width="1"/>

        <!-- Callout Annotations -->
        <g font-family="ui-monospace, Consolas, monospace" font-size="8.5" fill="#1E293B">
          <text x="16" y="322" font-weight="700">• FACE: ${
            cfg.system === 'dimensional'
              ? `${retDepthIn}" Solid Dimensional`
              : cfg.system === 'halo'
              ? '.063 Aluminum Opaque Face'
              : `3/16" Cast Acrylic + ${cfg.trimCapSize}" Trim Cap`
          }</text>
          <text x="16" y="339">• RETURN: ${
            cfg.system === 'dimensional'
              ? 'Flush/Stud Cut Profile'
              : `${cfg.aluminumGauge} Pre-Finished Aluminum (${retDepthIn}" Deep)`
          }</text>
          <text x="16" y="356">• ANCHOR: ${escXml(
            sub.anchorNote.length > 52 ? sub.anchorNote.slice(0, 50).replace(/\s+\S*$/, '') : sub.anchorNote
          )}</text>
          <text x="16" y="373" fill="#0284C7">• DRAINAGE: 1/4" Weep Holes @ Lowest Points (UL 48 Wet Loc.)</text>
          ${
            eng.isIlluminated
              ? `<text x="16" y="390" fill="#1E3A8A" font-weight="700">• ELEC: ${eng.estWatts}W (${eng.class2Drivers60W}x 60W Class 2 PSU) · ${eng.primaryAmps}A @ ${eng.voltage}V · NEC 600.7 Bonded</text>`
              : `<text x="16" y="390" fill="#475569">• ELEC: Non-Illuminated (No Electrical Permit Circuit Required)</text>`
          }
        </g>
      </svg>
    `;
  }

  /**
   * Builds a standalone, multi-view ANSI B (11"x17") CAD Shop Submittal .SVG file
   * ready to open directly in Adobe Illustrator, CorelDRAW, FlexiSIGN, or AutoCAD!
   */
  function buildCompleteSubmittalSvg(cfg, eng, tenant) {
    const frontInner = renderFrontElevationSvg(cfg, eng, { width: 760, height: 440, idPrefix: 'sub' })
      .replace(/^[\s\S]*?<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');

    const sideInner = renderSideSectionSvg(cfg, eng, { width: 430, height: 440 })
      .replace(/^[\s\S]*?<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');

    const dateStr = new Date().toISOString().slice(0, 10);

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 820" width="1260" height="820">
  <rect width="1260" height="820" fill="#FFFFFF"/>
  <!-- Outer ANSI Drawing Border -->
  <rect x="18" y="18" width="1224" height="784" fill="none" stroke="#0F172A" stroke-width="2.5"/>
  <rect x="24" y="24" width="1212" height="772" fill="none" stroke="#0F172A" stroke-width="0.9"/>

  <!-- View A: Front Scaled Elevation -->
  <g transform="translate(34, 36)">
    <svg viewBox="0 0 760 440" width="760" height="440">${frontInner}</svg>
    <rect width="760" height="440" fill="none" stroke="#94A3B8" stroke-width="1"/>
  </g>

  <!-- View B: 1:5 Side Wall Cross-Section -->
  <g transform="translate(806, 36)">
    <svg viewBox="0 0 430 440" width="420" height="440">${sideInner}</svg>
    <rect width="420" height="440" fill="none" stroke="#94A3B8" stroke-width="1"/>
  </g>

  <!-- Lower Specification Schedule & UL 48 / NEC 600 Code Block -->
  <line x1="24" y1="494" x2="1236" y2="494" stroke="#0F172A" stroke-width="1.8"/>

  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif" font-size="11" fill="#0F172A">
    <text x="38" y="518" font-weight="700" font-size="12">1. SIGN CONSTRUCTION &amp; DIMENSIONAL SCHEDULE</text>
    <text x="38" y="538">• System: ${escXml(eng.systemLabel)}</text>
    <text x="38" y="556">• Primary Copy: "${escXml(eng.line1Text)}" (${formatInchesOnly(eng.l1H)} H · ${escXml(
      eng.fontMeta.label
    )})</text>
    <text x="38" y="574">• Secondary Copy: ${
      eng.line2Text ? `"${escXml(eng.line2Text)}" (${formatInchesOnly(eng.l2H)} H)` : 'None'
    }</text>
    <text x="38" y="592">• Overall Sign Envelope: ${formatFtIn(eng.overallWidthIn, true)} W × ${formatFtIn(
      eng.overallHeightIn,
      true
    )} H (${eng.signAreaSqFt.toFixed(1)} sq. ft.)</text>
    <text x="38" y="610">• Available Sign Band: ${formatFtIn(eng.fasciaW)} W × ${formatFtIn(
      eng.fasciaH
    )} H (${eng.widthRatioPct.toFixed(1)}% Span / ${eng.areaRatioPct.toFixed(1)}% Area)</text>
    <text x="38" y="628">• Install Height (AFF): ${formatFtIn(eng.affIn)} Above Grade · Equipment: ${escXml(
      eng.equipmentSpec
    )}</text>
    <text x="38" y="646">• Mounting &amp; Substrate: ${escXml(cfg.mounting.toUpperCase())} on ${escXml(
      eng.substrateSpec.label
    )}</text>

    <text x="565" y="518" font-weight="700" font-size="12">2. FINISHES, ELECTRICAL &amp; UL 48 / NEC 600 COMPLIANCE</text>
    <text x="565" y="538">• Face / Trim / Return: Face ${escXml(cfg.faceColor)} · Trim ${escXml(
      cfg.trimCapSize
    )}" (${escXml(eng.trimColorHex)}) · Return ${escXml(cfg.returnDepthIn)}" (${escXml(
      eng.returnColorHex
    )})</text>
    <text x="565" y="556">• Illumination: ${
      eng.isIlluminated
        ? `${escXml(eng.kelvinSpec.label)} · ~${eng.estLedModules} Modules (${eng.estWatts}W)`
        : 'Non-Illuminated Dimensional'
    }</text>
    <text x="565" y="574">• Power Supplies: ${
      eng.isIlluminated
        ? `${eng.class2Drivers60W}x 60W UL Class 2 Drivers · ${eng.primaryAmps}A @ ${eng.voltage}V Dedicated 20A Circuit`
        : 'N/A'
    }</text>
    <text x="565" y="592">• NEC Compliance: UL 48 &amp; NEC Art. 600 (600.5 Circuit, 600.6 Disconnect, 600.7 Bonding).</text>
    <text x="565" y="610">• Client / Project Site: ${escXml(
      cfg.clientCompany || 'Prospective Client'
    )} — ${escXml(cfg.installAddress || tenant.defaultSampleAddress)}</text>
    <text x="565" y="628">• Contact: ${escXml(cfg.clientName || 'N/A')} · ${escXml(
      cfg.clientEmail || 'N/A'
    )} · ${escXml(cfg.clientPhone || 'N/A')}</text>
  </g>

  <!-- Official Engineering Title Block (Bottom Right) -->
  <line x1="24" y1="674" x2="1236" y2="674" stroke="#0F172A" stroke-width="1.8"/>
  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif" fill="#0F172A">
    <text x="38" y="704" font-weight="800" font-size="17">${escXml(tenant.shopName.toUpperCase())}</text>
    <text x="38" y="724" font-size="11.5" fill="#334155">${escXml(tenant.address)} · ${escXml(
      tenant.phone
    )} · ${escXml(tenant.estimatorEmail)}</text>
    <text x="38" y="744" font-size="11" font-weight="700" fill="#047857">${escXml(
      tenant.licenseBadge
    )}</text>
    <text x="38" y="764" font-size="10" fill="#64748B">${escXml(tenant.regulatoryNote)}</text>

    <line x1="920" y1="674" x2="920" y2="796" stroke="#0F172A" stroke-width="1.4"/>
    <text x="936" y="702" font-family="ui-monospace, monospace" font-size="11" font-weight="700">SHEET: A-101 PRE-SUBMITTAL</text>
    <text x="936" y="724" font-family="ui-monospace, monospace" font-size="11">DATE: ${dateStr}</text>
    <text x="936" y="746" font-family="ui-monospace, monospace" font-size="11">SCALE: AS NOTED (IMP.)</text>
    <text x="936" y="768" font-family="ui-monospace, monospace" font-size="10.5" fill="#475569">GENERATED VIA SIGNSPEC STUDIO</text>
  </g>
</svg>`;
  }

  global.SignSpecCad = {
    ACRYLIC_SWATCHES,
    METAL_FINISHES,
    SUBSTRATE_SPECS,
    FONT_CATALOG,
    LED_KELVINS,
    SYSTEM_LABELS,
    formatFtIn,
    formatInchesOnly,
    solveSignEngineering,
    renderFrontElevationSvg,
    renderSideSectionSvg,
    buildCompleteSubmittalSvg
  };
})(window);
