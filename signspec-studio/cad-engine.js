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
      family: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
      weight: '900',
      widthFactor: 0.71,
      strokeFactor: 0.175
    },
    condensed: {
      label: 'Highway Condensed Gothic',
      family: "'Arial Narrow', Impact, Arial, sans-serif",
      weight: '700',
      widthFactor: 0.50,
      strokeFactor: 0.135
    },
    serif: {
      label: 'Classic Architectural Serif',
      family: "Georgia, 'Times New Roman', Times, serif",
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

  let _measureCtx = null;
  function getGlyphMeasureCtx() {
    if (_measureCtx) return _measureCtx;
    if (typeof document !== 'undefined' && document.createElement) {
      const c = document.createElement('canvas');
      _measureCtx = c.getContext('2d');
    }
    return _measureCtx;
  }

  const FALLBACK_GLYPH_RATIOS = {
    I: 0.34, J: 0.48, L: 0.58, T: 0.62, F: 0.58, E: 0.62, '1': 0.44, '!': 0.32, '.': 0.28,
    ',': 0.28, ':': 0.3, ';': 0.3, "'": 0.24, '-': 0.38, '/': 0.42, ' ': 0.34,
    M: 0.94, W: 1.02, '@': 1.0, '%': 0.92, '&': 0.84, O: 0.78, Q: 0.78, G: 0.76, D: 0.75
  };

  /**
   * Measures true per-glyph physical text span in inches for a given cap height,
   * distinguishing narrow glyphs ('I', '1') from wide glyphs ('W', 'M').
   */
  function measureTrueTextWidthIn(text, capHeightIn, fontMeta, trackingMult) {
    const str = String(text || '');
    if (!str) return 0;
    const mctx = getGlyphMeasureCtx();
    if (mctx) {
      mctx.font = `${fontMeta.weight} 100px ${fontMeta.family}`;
      // Calibrated cap-height unit divisor (86px) maps screen font advance to real commercial channel-letter proportions
      const advPx = mctx.measureText(str).width;
      const extraTrackPx = Math.max(0, str.length - 1) * 100 * (trackingMult === 1.14 ? 0.1 : trackingMult === 0.91 ? -0.02 : 0.035);
      const totalCapUnits = (advPx + extraTrackPx) / 86;
      return Math.max(capHeightIn * 0.6, totalCapUnits * capHeightIn);
    }
    let units = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i].toUpperCase();
      units += FALLBACK_GLYPH_RATIOS[ch] || fontMeta.widthFactor || 0.68;
    }
    return Math.max(capHeightIn * 0.6, units * capHeightIn * trackingMult);
  }

  /**
   * Estimates preliminary turnkey commercial sign budget range (USD) for qualified buyer filtering.
   */
  function solveBudgetEstimate(cfg, eng, tenant) {
    const pCfg = (tenant && tenant.pricing) || {};
    const spread = Number(pCfg.spreadPct) || 0.12;
    const permitUsd = Number(pCfg.permitAllowanceUsd) || 450;

    let fabUsd = 0;
    const char1 = eng.line1Text.replace(/\s+/g, '').length;
    const char2 = eng.line2Text ? eng.line2Text.replace(/\s+/g, '').length : 0;

    if (eng.isMonument) {
      const faceMult = cfg.monFaces === 'double' ? 1.32 : 1.0;
      fabUsd = 2600 + eng.signAreaSqFt * 115 * faceMult + Number(cfg.monBaseHeightIn || 24) * 38;
    } else if (cfg.system === 'pushthru') {
      fabUsd = 1450 + eng.signAreaSqFt * 96;
    } else if (cfg.system === 'dimensional') {
      const depthMult = Math.max(0.75, Number(cfg.returnDepthIn || 1) * 0.55 + 0.45);
      fabUsd = 420 + (char1 * eng.l1H * 4.8 + char2 * eng.l2H * 4.2) * depthMult;
    } else {
      const sysRate = cfg.system === 'dual' ? 12.8 : cfg.system === 'halo' ? 10.6 : 8.9;
      fabUsd = 680 + char1 * eng.l1H * sysRate + char2 * eng.l2H * (sysRate * 0.86);
    }

    if (eng.hasLogo && !eng.isMonument) {
      const logoSqFt = (eng.logoW * eng.logoH) / 144;
      fabUsd += cfg.system === 'dimensional' ? 240 + logoSqFt * 55 : 480 + logoSqFt * 92;
    }

    let mountUsd = 0;
    if (eng.usesRaceway) {
      mountUsd += (eng.overallWidthIn / 12) * 46;
    }
    if (eng.usesBacker && cfg.system !== 'pushthru') {
      mountUsd += eng.signAreaSqFt * 26;
    }

    const elecUsd = eng.isIlluminated ? eng.class2Drivers60W * 135 + 180 : 0;

    let riggingUsd = 420;
    if (eng.isMonument) {
      riggingUsd = cfg.monFooting === 'pad' ? 1150 : 1850;
    } else if (eng.equipmentSpec.indexOf('85ft') !== -1) {
      riggingUsd = 2400;
    } else if (eng.equipmentSpec.indexOf('65ft') !== -1) {
      riggingUsd = 1650;
    } else if (eng.equipmentSpec.indexOf('42ft') !== -1) {
      riggingUsd = 780;
    }

    const midUsd = fabUsd + mountUsd + elecUsd + riggingUsd + permitUsd;
    const lowUsd = Math.round((midUsd * (1 - spread)) / 50) * 50;
    const highUsd = Math.round((midUsd * (1 + spread)) / 50) * 50;

    return {
      lowUsd,
      highUsd,
      formattedRange: `$${lowUsd.toLocaleString('en-US')} – $${highUsd.toLocaleString('en-US')}`,
      note: 'Preliminary turnkey range (fabrication, UL 48 electrical, standard rigging & permit allowance)'
    };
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

    const l1AutoW = measureTrueTextWidthIn(line1Text, l1H, fontMeta, trackingMult);
    const l2AutoW = cfg.line2Enabled
      ? measureTrueTextWidthIn(line2Text, l2H, fontMeta, trackingMult)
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

    const line1ColorHex = cfg.faceColor || '#F8FAFC';
    const line2ColorHex =
      cfg.line2SameColor !== false ? line1ColorHex : cfg.line2Color || '#F8FAFC';
    const returnColorHex =
      cfg.returnColor === 'MATCH' ? line1ColorHex : cfg.returnColor || '#181B20';
    const trimColorHex =
      cfg.trimColor === 'MATCH' ? line1ColorHex : cfg.trimColor || '#181B20';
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
      l1AutoW,
      l2AutoW,
      l1W: l1AutoW * horizontalScaleRatio,
      l2W: l2AutoW * horizontalScaleRatio,
      line1ColorHex,
      line2ColorHex,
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
    const pillW = Math.max(46, Math.round(String(label || '').length * 6.1 + 14));

    if (isVert) {
      return `
        <g class="cad-dim" stroke="${color}" stroke-width="1.1">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />
          <line x1="${x1 - tick}" y1="${y1 + tick}" x2="${x1 + tick}" y2="${y1 - tick}" stroke-width="1.3"/>
          <line x1="${x2 - tick}" y1="${y2 + tick}" x2="${x2 + tick}" y2="${y2 - tick}" stroke-width="1.3"/>
          <rect x="${mx - pillW / 2}" y="${my - 8}" width="${pillW}" height="16" rx="0" fill="#111111" stroke="${color}" stroke-width="0.9"/>
          <text x="${mx}" y="${my + 3.5}" text-anchor="middle" fill="#FFFFFF" stroke="none" font-family="'JetBrains Mono', ui-monospace, Consolas, monospace" font-size="9.5" font-weight="600">${escXml(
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
        <rect x="${mx - pillW / 2}" y="${ly - 8}" width="${pillW}" height="16" rx="0" fill="#111111" stroke="${color}" stroke-width="0.9"/>
        <text x="${mx}" y="${ly + 3.5}" text-anchor="middle" fill="#FFFFFF" stroke="none" font-family="'JetBrains Mono', ui-monospace, Consolas, monospace" font-size="9.5" font-weight="600">${escXml(
          label
        )}</text>
      </g>`;
  }

  function buildFittedSvgText(params) {
    const text = String(params.text || '');
    if (!text) return '';
    let estW = 0;
    const mctx = getGlyphMeasureCtx();
    if (mctx && params.fontFamily) {
      mctx.font = `${params.fontWeight || '700'} ${params.fontSize}px ${params.fontFamily}`;
      estW = mctx.measureText(text).width * 1.05;
    } else {
      const trackMult =
        params.tracking === 'wide' ? 1.2 : params.tracking === 'tight' ? 0.96 : 1.08;
      estW = text.length * params.fontSize * (params.widthFactor || 0.68) * trackMult;
    }
    const safeMaxW = Math.max(16, params.maxWidth || 9999);
    const clampAttr =
      estW > safeMaxW * 0.97
        ? `textLength="${(safeMaxW * 0.96).toFixed(1)}" lengthAdjust="spacingAndGlyphs"`
        : '';

    return `<text
      x="${params.x}"
      y="${params.y}"
      text-anchor="middle"
      font-family="${params.fontFamily}"
      font-weight="${params.fontWeight}"
      font-size="${params.fontSize}"
      letter-spacing="${params.letterSpacing || '0.03em'}"
      paint-order="stroke fill"
      stroke-linejoin="round"
      fill="${escXml(params.fill)}"
      ${params.strokeW > 0 ? `stroke="${escXml(params.stroke)}" stroke-width="${params.strokeW}"` : ''}
      ${clampAttr}
      ${params.filterAttr || ''}
    >${escXml(text)}</text>`;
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
    const showGrid = options.showGrid !== false;
    const isSubmittal = pfx === 'sub';

    const canvasBg = isNight ? '#0B0F17' : isSubmittal ? '#FFFFFF' : 'transparent';
    const gridCol = isNight ? '#161E2E' : '#E6EBF2';
    const dimCol = isNight ? '#93C5FD' : '#0057FF';
    const clearCol = isNight ? '#6EE7B7' : '#111111';
    const glowHex = eng.kelvinSpec.glowHex;
    const letterSpacingEm =
      cfg.tracking === 'tight' ? '-0.02em' : cfg.tracking === 'wide' ? '0.12em' : '0.04em';

    const defs = `
      <defs>
        <pattern id="${pfx}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${gridCol}" stroke-width="0.8"/>
        </pattern>
        <filter id="${pfx}-halo-glow" x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="${glowHex}" flood-opacity="0.95"/>
          <feDropShadow dx="0" dy="0" stdDeviation="14" flood-color="${glowHex}" flood-opacity="0.55"/>
        </filter>
        <filter id="${pfx}-face-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="${
            eng.line1ColorHex === '#F8FAFC' ? glowHex : eng.line1ColorHex
          }" flood-opacity="0.88"/>
        </filter>
        <filter id="${pfx}-face-glow-l2" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="${
            eng.line2ColorHex === '#F8FAFC' ? glowHex : eng.line2ColorHex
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
      const cabX = mx0 + 6;
      const cabW = Math.max(48, monW - 12);

      // Proportional auto-fit of Logo + Line 1 + Line 2 strictly inside Monument Cabinet
      const padX = Math.max(12, cabW * 0.065);
      const padY = Math.max(10, cabH * 0.13);
      const availW = Math.max(24, cabW - padX * 2);
      const availH = Math.max(18, cabH - padY * 2);

      const trackMult = cfg.tracking === 'wide' ? 1.2 : cfg.tracking === 'tight' ? 0.96 : 1.08;
      const rawL1 = eng.l1H * pxPerIn * 0.85;
      const rawL2 = eng.line2Text ? eng.l2H * pxPerIn * 0.85 : 0;
      const rawGap = eng.line2Text ? Math.max(3, eng.lineGap * pxPerIn * 0.72) : 0;

      const rawL1W = (eng.l1AutoW / Math.max(1, eng.l1H)) * rawL1;
      const rawL2W = eng.line2Text
        ? (eng.l2AutoW / Math.max(1, eng.l2H)) * rawL2
        : 0;
      const rawTextW = Math.max(rawL1W, rawL2W);
      const rawTextH = rawL1 + (eng.line2Text ? rawGap + rawL2 : 0);

      const hasLogo = cfg.logoMode !== 'none';
      const rawLogoW = hasLogo ? (Number(cfg.logoWidthIn) || 24) * pxPerIn * 0.82 : 0;
      const rawLogoH = hasLogo ? (Number(cfg.logoHeightIn) || 24) * pxPerIn * 0.82 : 0;
      const rawLogoGap = hasLogo ? 6 * pxPerIn : 0;

      let groupW = rawTextW;
      let groupH = rawTextH;
      if (cfg.logoMode === 'left') {
        groupW = rawLogoW + rawLogoGap + rawTextW;
        groupH = Math.max(rawLogoH, rawTextH);
      } else if (cfg.logoMode === 'above') {
        groupW = Math.max(rawLogoW, rawTextW);
        groupH = rawLogoH + rawLogoGap + rawTextH;
      }

      const fitScale = Math.min(1, availW / Math.max(1, groupW), availH / Math.max(1, groupH));
      const l1Px = Math.max(8, rawL1 * fitScale);
      const l2Px = eng.line2Text ? Math.max(6.5, rawL2 * fitScale) : 0;
      const gapPx = rawGap * fitScale;
      const mLogoW = rawLogoW * fitScale;
      const mLogoH = rawLogoH * fitScale;
      const mLogoGap = rawLogoGap * fitScale;

      const monFilter = isNight ? `filter="url(#${pfx}-face-glow)"` : '';
      const monOutline = cfg.trimColor === 'MATCH' ? 'none' : eng.trimColorHex;
      const monStrokeW = cfg.trimColor === 'MATCH' ? 0 : 1.1;

      let monInnerSvg = '';
      const cabCenterY = cabY + cabH / 2;
      const totalTextH = l1Px + (eng.line2Text ? gapPx + l2Px : 0);
      let textCx = cabX + cabW / 2;
      let textTopY = cabCenterY - totalTextH / 2;
      let maxTextSpanW = availW;

      if (cfg.logoMode === 'left') {
        const fittedTextW = Math.min(availW - mLogoW - mLogoGap, rawTextW * fitScale);
        const totalRowW = mLogoW + mLogoGap + fittedTextW;
        const startX = cabX + (cabW - totalRowW) / 2;
        const ly = cabCenterY - mLogoH / 2;
        monInnerSvg += renderLogoElementSvg(cfg, startX, ly, mLogoW, mLogoH, monFilter);
        maxTextSpanW = Math.max(20, availW - mLogoW - mLogoGap);
        textCx = startX + mLogoW + mLogoGap + fittedTextW / 2;
      } else if (cfg.logoMode === 'above') {
        const totalColH = mLogoH + mLogoGap + totalTextH;
        const startY = cabCenterY - totalColH / 2;
        const lx = cabX + (cabW - mLogoW) / 2;
        monInnerSvg += renderLogoElementSvg(cfg, lx, startY, mLogoW, mLogoH, monFilter);
        textTopY = startY + mLogoH + mLogoGap;
      }

      monInnerSvg += buildFittedSvgText({
        text: eng.line1Text,
        x: textCx,
        y: textTopY + l1Px * 0.84,
        fontSize: l1Px,
        maxWidth: maxTextSpanW,
        fontFamily: eng.fontMeta.family,
        fontWeight: eng.fontMeta.weight,
        letterSpacing: letterSpacingEm,
        fill: cfg.faceColor,
        stroke: monOutline,
        strokeW: monStrokeW,
        filterAttr: monFilter,
        widthFactor: eng.fontMeta.widthFactor,
        tracking: cfg.tracking
      });

      if (eng.line2Text) {
        const monFilterL2 = isNight ? `filter="url(#${pfx}-face-glow-l2)"` : '';
        monInnerSvg += buildFittedSvgText({
          text: eng.line2Text,
          x: textCx,
          y: textTopY + l1Px + gapPx + l2Px * 0.84,
          fontSize: l2Px,
          maxWidth: maxTextSpanW,
          fontFamily: eng.fontMeta.family,
          fontWeight: '700',
          letterSpacing: letterSpacingEm,
          fill: eng.line2ColorHex,
          stroke: monOutline,
          strokeW: monStrokeW > 0 ? 0.8 : 0,
          filterAttr: monFilterL2,
          widthFactor: eng.fontMeta.widthFactor,
          tracking: cfg.tracking
        });
      }

      const addrStr = (cfg.monAddress || '10720 N. STEMMONS FWY').trim();
      const addrFontPx = Math.min(12.5, Math.max(8, baseH * 0.26));

      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
          ${defs}
          <clipPath id="${pfx}-mon-clip">
            <rect x="${cabX + 3}" y="${cabY + 3}" width="${Math.max(10, cabW - 6)}" height="${Math.max(
              10,
              cabH - 6
            )}" rx="2"/>
          </clipPath>
          <rect width="${w}" height="${h}" fill="${canvasBg}"/>
          ${isNight || (isSubmittal && showGrid) ? `<rect width="${w}" height="${h}" fill="url(#${pfx}-grid)"/>` : ''}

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
          ${buildFittedSvgText({
            text: addrStr,
            x: w / 2,
            y: baseY + baseH * 0.6,
            fontSize: addrFontPx,
            maxWidth: monW * 0.86,
            fontFamily: 'ui-monospace, Consolas, monospace',
            fontWeight: '700',
            letterSpacing: '0.1em',
            fill: '#F8FAFC',
            stroke: '#0F172A',
            strokeW: 1.4,
            widthFactor: 0.64,
            tracking: 'wide'
          })}

          <!-- Fabricated Aluminum Monument Cabinet -->
          <rect x="${cabX}" y="${cabY}" width="${cabW}" height="${cabH}" rx="2" fill="${escXml(
            cfg.backerColor
          )}" stroke="${escXml(eng.trimColorHex)}" stroke-width="2.4"/>

          <!-- Clipped & Auto-Fitted Monument Graphics -->
          <g clip-path="url(#${pfx}-mon-clip)">
            ${monInnerSvg}
          </g>

          ${buildDimLineSvg(mx0, cabY - 22, mx0 + monW, cabY - 22, formatFtIn(eng.overallWidthIn), dimCol)}
          ${buildDimLineSvg(mx0 + monW + 36, cabY, mx0 + monW + 36, gradeY, formatFtIn(eng.overallHeightIn), dimCol)}
          ${buildDimLineSvg(mx0 - 36, baseY, mx0 - 36, gradeY, `BASE ${formatFtIn(baseHIn)}`, clearCol)}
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

    const hScale = Math.min(1, eng.horizontalScaleRatio || 1);
    const l1Px = Math.max(9, eng.l1H * pxPerIn * 0.88 * Math.max(0.65, hScale));
    const l2Px = eng.line2Text ? Math.max(7, eng.l2H * pxPerIn * 0.88 * Math.max(0.65, hScale)) : 0;
    const gapPx = eng.line2Text ? Math.max(2.5, eng.lineGap * pxPerIn) : 0;

    // Halo vs Front-Lit vs Dual visual styling (Independent Line 1 & Line 2 Face Colors)
    let letterFill = eng.line1ColorHex;
    let letter2Fill = eng.line2ColorHex;
    let letterFilter = isNight ? '' : `filter="url(#${pfx}-day-depth)"`;
    let letter2Filter = letterFilter;
    if (cfg.system === 'halo') {
      letterFill = isNight ? '#111827' : eng.line1ColorHex;
      letter2Fill = isNight ? '#111827' : eng.line2ColorHex;
      if (isNight) {
        letterFilter = `filter="url(#${pfx}-halo-glow)"`;
        letter2Filter = letterFilter;
      }
    } else if (cfg.system === 'dual') {
      if (isNight) {
        letterFilter = `filter="url(#${pfx}-halo-glow)"`;
        letter2Filter = letterFilter;
      }
    } else if (isNight) {
      letterFilter = `filter="url(#${pfx}-face-glow)"`;
      letter2Filter = `filter="url(#${pfx}-face-glow-l2)"`;
    }
    const letterOutlineHex =
      cfg.system === 'halo' && isNight
        ? glowHex
        : cfg.trimColor === 'MATCH' && !isNight
        ? eng.returnColorHex
        : eng.trimColorHex;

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

    // Logo + Typography Layout strictly bounded inside Sign Envelope
    const padPx = eng.padIn * pxPerIn;
    const innerSpanW = Math.max(18, signPxW - padPx * 2);
    let contentSvg = '';
    const logoPxW = Math.min(innerSpanW * 0.48, eng.logoW * pxPerIn);
    const logoPxH = Math.min(Math.max(14, signPxH - padPx * 2), eng.logoH * pxPerIn);
    const logoGapPx = eng.logoGap * pxPerIn;

    let textCenterX = signCx;
    let textTopY = sy0 + padPx;
    let availTextW = innerSpanW;

    if (cfg.logoMode === 'left') {
      const lx = sx0 + padPx;
      const ly = signCy - logoPxH / 2;
      contentSvg += renderLogoElementSvg(cfg, lx, ly, logoPxW, logoPxH, letterFilter);
      availTextW = Math.max(16, innerSpanW - logoPxW - logoGapPx);
      textCenterX = lx + logoPxW + logoGapPx + availTextW / 2;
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

    contentSvg += buildFittedSvgText({
      text: eng.line1Text,
      x: textCenterX,
      y: textTopY + l1Px * 0.84,
      fontSize: l1Px,
      maxWidth: availTextW,
      fontFamily: eng.fontMeta.family,
      fontWeight: eng.fontMeta.weight,
      letterSpacing: letterSpacingEm,
      fill: letterFill,
      stroke: letterOutlineHex,
      strokeW: cfg.system === 'dimensional' ? 0 : 2.1,
      filterAttr: letterFilter,
      widthFactor: eng.fontMeta.widthFactor,
      tracking: cfg.tracking
    });

    if (eng.line2Text) {
      contentSvg += buildFittedSvgText({
        text: eng.line2Text,
        x: textCenterX,
        y: textTopY + l1Px + gapPx + l2Px * 0.84,
        fontSize: l2Px,
        maxWidth: availTextW,
        fontFamily: eng.fontMeta.family,
        fontWeight: '700',
        letterSpacing: letterSpacingEm,
        fill: letter2Fill,
        stroke: letterOutlineHex,
        strokeW: cfg.system === 'dimensional' ? 0 : 1.5,
        filterAttr: letter2Filter,
        widthFactor: eng.fontMeta.widthFactor,
        tracking: cfg.tracking
      });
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
        ${isNight || (isSubmittal && showGrid) ? `<rect width="${w}" height="${h}" fill="url(#${pfx}-grid)"/>` : ''}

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
    const shape = cfg.logoShape || 'rect';
    const boxStroke = escXml(cfg.trimColor === 'MATCH' ? cfg.faceColor : cfg.trimColor);
    const triFill = cfg.faceColor === '#F8FAFC' ? '#0F172A' : '#FFFFFF';
    if (shape === 'circle') {
      return `
        <g ${filterAttr}>
          <ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${escXml(
            cfg.faceColor
          )}" stroke="${boxStroke}" stroke-width="1.3"/>
          <path d="M ${x + w * 0.28} ${y + h * 0.68} L ${x + w * 0.5} ${y + h * 0.25} L ${
            x + w * 0.72
          } ${y + h * 0.68} Z" fill="${triFill}" opacity="0.88"/>
        </g>`;
    }
    if (shape === 'cutout') {
      return `
        <g ${filterAttr}>
          <path d="M ${x + w * 0.14} ${y + h * 0.84} L ${x + w * 0.5} ${y + h * 0.14} L ${
            x + w * 0.86
          } ${y + h * 0.84} Z" fill="${escXml(cfg.faceColor)}" stroke="${boxStroke}" stroke-width="1.5"/>
        </g>`;
    }
    return `
      <g ${filterAttr}>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${escXml(
          cfg.faceColor
        )}" stroke="${boxStroke}" stroke-width="1.3"/>
        <path d="M ${x + w * 0.25} ${y + h * 0.68} L ${x + w * 0.5} ${y + h * 0.26} L ${
          x + w * 0.75
        } ${y + h * 0.68} Z" fill="${triFill}" opacity="0.85"/>
      </g>
    `;
  }

  /**
   * Renders the 1:5 UL 48 / NEC Article 600 Side Cross-Section Detail SVG (View B)
   * with dedicated architectural drawings for Ground Monuments, Push-Thru Cabinets,
   * Reverse Halo, Front-Lit, Dual-Lit, and Dimensional letters.
   */
  function renderSideSectionSvg(cfg, eng, opts) {
    const options = opts || {};
    const w = options.width || 430;
    const h = options.height || 440;
    const sub = eng.substrateSpec;
    const sideBg = options.forceWhiteBg ? '#FFFFFF' : 'rgba(255,255,255,0.72)';

    // 1. Dedicated Ground Monument & Concrete Pier Footing Section (1:5)
    if (eng.isMonument) {
      const isDbl = cfg.monFaces === 'double';
      const cabLeft = 158;
      const cabW = 114; // ~16" double-sided monument cabinet depth
      const cabRight = cabLeft + cabW;
      const cabTop = 90;
      const cabH = 98;
      const baseTop = cabTop + cabH;
      const gradeY = 236;
      const pierBottom = 286;
      const postX = 205;
      const postW = 20;

      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
          <rect width="${w}" height="${h}" fill="${sideBg}"/>
          <text x="16" y="24" font-family="ui-monospace, Consolas, monospace" font-size="10.5" font-weight="700" fill="#0F172A">
            SECTION DETAIL B-B (1:5) — MONUMENT &amp; PIER FOOTING
          </text>
          <text x="16" y="39" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="9.5" fill="#475569">
            ${isDbl ? 'Double-Sided' : 'Single-Sided'} .125 Aluminum Monument · Concrete Pier Foundation
          </text>

          <text x="${cabLeft - 10}" y="55" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#047857">FACE A</text>
          <text x="${cabRight + 10}" y="55" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#047857">${
            isDbl ? 'FACE B' : 'REAR PANEL'
          }</text>

          <!-- Below-Grade Concrete Pier Footing -->
          <rect x="128" y="${gradeY}" width="174" height="${
            pierBottom - gradeY
          }" fill="#CBD5E1" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="215" y="${pierBottom - 8}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.8" fill="#334155">36"-42" CONCRETE PIER FOOTING</text>

          <!-- Finished Grade Line -->
          <line x1="34" y1="${gradeY}" x2="${w - 34}" y2="${gradeY}" stroke="#334155" stroke-width="2.2"/>
          <text x="38" y="${gradeY - 6}" font-family="ui-monospace, monospace" font-size="8" fill="#475569">GRADE 0'-0"</text>

          <!-- Masonry / Stone Cladding Base -->
          <rect x="${cabLeft - 10}" y="${baseTop}" width="${cabW + 20}" height="${
            gradeY - baseTop
          }" fill="${escXml(cfg.wallColor)}" stroke="#334155" stroke-width="1.6"/>

          <!-- Fabricated .125 Aluminum Monument Cabinet -->
          <rect x="${cabLeft}" y="${cabTop}" width="${cabW}" height="${cabH}" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
          <!-- Face A Routed Acrylic Panel -->
          <rect x="${cabLeft - 4}" y="${cabTop + 8}" width="6" height="${cabH - 16}" fill="${escXml(
            cfg.faceColor
          )}" stroke="#0F172A" stroke-width="1.1"/>
          ${
            isDbl
              ? `<rect x="${cabRight - 2}" y="${cabTop + 8}" width="6" height="${cabH - 16}" fill="${escXml(
                  cfg.faceColor
                )}" stroke="#0F172A" stroke-width="1.1"/>`
              : ''
          }

          <!-- Center 4"x4"x1/4" HSS Structural Steel Post + Baseplate & J-Bolts -->
          <rect x="${postX}" y="${cabTop + 10}" width="${postW}" height="${
            gradeY - (cabTop + 10)
          }" fill="#64748B" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="${postX - 14}" y="${gradeY - 5}" width="${postW + 28}" height="5" fill="#1E293B"/>
          <path d="M${postX - 8} ${gradeY} v26 q0 7 7 7 M${postX + postW + 8} ${gradeY} v26 q0 7 -7 7" fill="none" stroke="#1E293B" stroke-width="2"/>

          <!-- Internal High-Output LED Light Bars on Center Post -->
          <rect x="${postX - 9}" y="${cabTop + 26}" width="7" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
          <rect x="${postX - 9}" y="${cabTop + 60}" width="7" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
          ${
            isDbl
              ? `<rect x="${postX + postW + 2}" y="${cabTop + 26}" width="7" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
                 <rect x="${postX + postW + 2}" y="${cabTop + 60}" width="7" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>`
              : ''
          }

          <!-- Waterproof UL Class 2 Driver & NEC 600.6 Service Disconnect Callout -->
          <rect x="${cabRight + 24}" y="114" width="66" height="36" rx="3" fill="#1E3A8A" stroke="#0F172A" stroke-width="1.2"/>
          <line x1="${cabRight}" y1="132" x2="${cabRight + 24}" y2="132" stroke="#1E3A8A" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="${cabRight + 57}" y="130" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#FFFFFF">IP67 CLASS 2</text>
          <text x="${cabRight + 57}" y="141" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7" fill="#BFDBFE">INTERNAL PSU</text>

          <rect x="${cabRight + 24}" y="162" width="66" height="34" rx="2" fill="#FEF2F2" stroke="#991B1B" stroke-width="1.2"/>
          <text x="${cabRight + 57}" y="177" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#991B1B">NEC 600.6</text>
          <text x="${cabRight + 57}" y="188" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7" fill="#991B1B">DISCONNECT</text>

          ${buildDimLineSvg(cabLeft, cabTop - 22, cabRight, cabTop - 22, '16" CABINET', '#1E3A8A')}

          <line x1="16" y1="302" x2="${w - 16}" y2="302" stroke="#CBD5E1" stroke-width="1"/>
          <g font-family="ui-monospace, Consolas, monospace" font-size="8.5" fill="#1E293B">
            <text x="16" y="322" font-weight="700">• STRUCTURE: 4"x4"x1/4" HSS Steel Center Post + 3/4" J-Bolts</text>
            <text x="16" y="339">• CABINET: .125 Fab. Aluminum (${
              isDbl ? 'Double-Sided' : 'Single-Sided'
            } 16" Deep)</text>
            <text x="16" y="356">• FOOTING: 36"-42" Poured Concrete Pier Foundation Below Grade</text>
            <text x="16" y="373" fill="#0284C7">• BASE: ${formatFtIn(
              cfg.monBaseHeightIn
            )} Architectural Masonry Cladding w/ Weep Vents</text>
            <text x="16" y="390" fill="#1E3A8A" font-weight="700">• ELEC: ${eng.estWatts}W (${
              eng.class2Drivers60W
            }x 60W IP67 Class 2) · ${eng.primaryAmps}A @ ${eng.voltage}V · NEC 600.6</text>
          </g>
        </svg>
      `;
    }

    // 2 & 3. Wall-Mounted Sign Systems (Push-Thru Cabinet, Front-Lit, Reverse Halo, Dual-Lit, Dimensional)
    const wallX = 256;
    const wallThick = 46;

    let wallPattern = '';
    if (sub.hatchType === 'eifs') {
      wallPattern = `
        <rect x="${wallX}" y="58" width="15" height="226" fill="#FDE68A" stroke="#92400E" stroke-width="1"/>
        <rect x="${wallX + 15}" y="58" width="31" height="226" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
        <text x="${wallX + 23}" y="295" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#92400E">EIFS + STUDS</text>
      `;
    } else {
      wallPattern = `
        <rect x="${wallX}" y="58" width="${wallThick}" height="226" fill="#CBD5E1" stroke="#334155" stroke-width="1.5"/>
        <path d="M${wallX} 76 l${wallThick} 26 M${wallX} 120 l${wallThick} 26 M${wallX} 164 l${wallThick} 26 M${wallX} 208 l${wallThick} 26 M${wallX} 248 l${wallThick} 26" stroke="#64748B" stroke-width="1"/>
      `;
    }

    const retDepthIn = Math.max(0.5, Number(cfg.returnDepthIn) || 5);
    const pxPerIn = 11.2;
    const retPx = Math.min(90, Math.max(12, retDepthIn * pxPerIn));
    const letterTopY = 104;
    const letterH = 142;
    const letterBottomY = letterTopY + letterH;

    const standoffIn =
      cfg.system === 'halo' || cfg.system === 'dual'
        ? Math.max(1.5, Number(cfg.standoffIn) || 1.5)
        : cfg.system === 'pushthru'
        ? 0
        : Number(cfg.standoffIn) || 0;
    const standoffPx = standoffIn * pxPerIn;

    const rwPxD = eng.usesRaceway ? Math.max(44, eng.racewayD * pxPerIn) : 0;
    const rwPxH = eng.usesRaceway ? Math.min(112, Math.max(58, eng.racewayH * pxPerIn)) : 0;
    const backerPxD = eng.usesBacker && cfg.system !== 'pushthru' ? 13 : 0;

    const mountFaceX = wallX - backerPxD - rwPxD - standoffPx;
    const letterFrontX = mountFaceX - retPx;

    let mountSvg = '';
    if (backerPxD > 0) {
      mountSvg += `
        <rect x="${wallX - backerPxD}" y="82" width="${backerPxD}" height="186" fill="${escXml(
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
        <rect x="${wallX - backerPxD - rwPxD + 7}" y="${rwTop + 14}" width="${
          rwPxD - 14
        }" height="28" rx="2" fill="#1E3A8A" stroke="#93C5FD" stroke-width="1"/>
        <text x="${wallX - backerPxD - rwPxD / 2}" y="${
          rwTop + 31
        }" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#FFFFFF">UL CLASS 2</text>
      `;
    }
    if (standoffPx > 0) {
      // Halo light reflection cone behind letter + Aluminum Standoff Spacers
      if (cfg.system === 'halo' || cfg.system === 'dual') {
        mountSvg += `
          <rect x="${mountFaceX}" y="${letterTopY + 6}" width="${standoffPx}" height="${
            letterH - 12
          }" fill="#FDE68A" opacity="0.38"/>
        `;
      }
      mountSvg += `
        <rect x="${mountFaceX}" y="${letterTopY + 22}" width="${standoffPx}" height="7" fill="#64748B" stroke="#334155"/>
        <rect x="${mountFaceX}" y="${letterBottomY - 29}" width="${standoffPx}" height="7" fill="#64748B" stroke="#334155"/>
      `;
    }

    // Threaded 1/4"-20 / 3/8" Studs into Wall
    mountSvg += `
      <line x1="${mountFaceX}" y1="${letterTopY + 25.5}" x2="${wallX + 34}" y2="${
        letterTopY + 25.5
      }" stroke="#334155" stroke-width="2.2" stroke-dasharray="3 2"/>
      <line x1="${mountFaceX}" y1="${letterBottomY - 25.5}" x2="${wallX + 34}" y2="${
        letterBottomY - 25.5
      }" stroke="#334155" stroke-width="2.2" stroke-dasharray="3 2"/>
    `;

    // Remote Power Supply behind wall if Flush / Standoff (Push-Thru houses driver inside cabinet)
    let rearElectricalSvg = '';
    if (eng.isIlluminated && !eng.usesRaceway && cfg.system !== 'pushthru') {
      rearElectricalSvg = `
        <line x1="${mountFaceX}" y1="176" x2="${wallX + 74}" y2="176" stroke="#DC2626" stroke-width="2"/>
        <rect x="${wallX + 58}" y="152" width="54" height="46" rx="3" fill="#1E3A8A" stroke="#0F172A" stroke-width="1.3"/>
        <text x="${wallX + 85}" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#FFFFFF">REMOTE UL</text>
        <text x="${wallX + 85}" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#BFDBFE">CLASS 2 PSU</text>
      `;
    }

    const disconnectSvg = eng.isIlluminated
      ? `
        <rect x="${wallX + 58}" y="220" width="52" height="36" rx="2" fill="#FEF2F2" stroke="#991B1B" stroke-width="1.3"/>
        <text x="${wallX + 84}" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#991B1B">NEC 600.6</text>
        <text x="${wallX + 84}" y="247" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7" fill="#991B1B">DISCONNECT</text>
      `
      : '';

    let letterSectionSvg = '';
    if (cfg.system === 'dimensional') {
      letterSectionSvg = `
        <rect x="${letterFrontX}" y="${letterTopY}" width="${retPx}" height="${letterH}" fill="${escXml(
          cfg.faceColor
        )}" stroke="#0F172A" stroke-width="1.6"/>
      `;
    } else if (cfg.system === 'pushthru') {
      // .125 CNC Routed Aluminum Cabinet w/ 1/2" Protruding Push-Thru Cast Acrylic Letters & Internal Class 2 PSU
      letterSectionSvg = `
        <rect x="${letterFrontX}" y="${letterTopY}" width="${retPx}" height="${letterH}" fill="${escXml(
          cfg.backerColor
        )}" stroke="#0F172A" stroke-width="2"/>
        <rect x="${letterFrontX + 4}" y="${letterTopY + 4}" width="${Math.max(
          8,
          retPx - 8
        )}" height="${letterH - 8}" fill="#E2E8F0"/>
        <!-- Two 1/2" CNC Push-Thru Acrylic Letter Cross-Sections w/ Rear Retainer Flanges -->
        <path d="M${letterFrontX - 11} ${letterTopY + 24} h16 v-6 h6 v36 h-6 v-6 h-16 z" fill="${escXml(
          cfg.faceColor
        )}" stroke="#0F172A" stroke-width="1.2"/>
        <path d="M${letterFrontX - 11} ${letterTopY + 88} h16 v-6 h6 v36 h-6 v-6 h-16 z" fill="${escXml(
          cfg.faceColor
        )}" stroke="#0F172A" stroke-width="1.2"/>
        <!-- Internal UL Class 2 Driver inside Cabinet -->
        <rect x="${letterFrontX + 14}" y="${letterTopY + 10}" width="${Math.min(
          42,
          Math.max(24, retPx - 28)
        )}" height="18" rx="2" fill="#1E3A8A"/>
        <text x="${letterFrontX + 14 + Math.min(42, Math.max(24, retPx - 28)) / 2}" y="${
          letterTopY + 22
        }" text-anchor="middle" font-family="ui-monospace, monospace" font-size="6.8" font-weight="700" fill="#FFFFFF">CLASS 2</text>
        <!-- Rear Cabinet LED Matrix -->
        <rect x="${mountFaceX - 11}" y="${letterTopY + 34}" width="7" height="16" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <rect x="${mountFaceX - 11}" y="${letterTopY + 72}" width="7" height="16" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <rect x="${mountFaceX - 11}" y="${letterTopY + 106}" width="7" height="16" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <circle cx="${letterFrontX + retPx / 2}" cy="${letterBottomY}" r="3" fill="#0284C7"/>
      `;
    } else {
      // Front-Lit, Reverse Halo, or Dual-Lit Channel Letter
      const isHaloOnly = cfg.system === 'halo';
      letterSectionSvg = `
        <rect x="${letterFrontX}" y="${letterTopY}" width="${retPx}" height="${letterH}" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
        <!-- Clear Lexan Back on Halo / Dual -->
        ${
          cfg.system === 'halo' || cfg.system === 'dual'
            ? `<line x1="${mountFaceX}" y1="${letterTopY + 2}" x2="${mountFaceX}" y2="${
                letterBottomY - 2
              }" stroke="#38BDF8" stroke-width="3"/>`
            : ''
        }
        <!-- Front Face (.063 Alum on Halo, 3/16" Cast Acrylic on Front/Dual) -->
        <rect x="${letterFrontX - 5}" y="${letterTopY + 2}" width="6" height="${
          letterH - 4
        }" fill="${escXml(isHaloOnly ? eng.returnColorHex : cfg.faceColor)}" stroke="#0F172A" stroke-width="1.1"/>
        ${
          isHaloOnly
            ? ''
            : `<rect x="${letterFrontX - 7}" y="${letterTopY - 2}" width="13" height="6" fill="${escXml(
                eng.trimColorHex
              )}"/>
               <rect x="${letterFrontX - 7}" y="${letterBottomY - 4}" width="13" height="6" fill="${escXml(
                 eng.trimColorHex
               )}"/>`
        }
        <!-- Internal UL LED Modules -->
        <rect x="${isHaloOnly ? letterFrontX + 6 : mountFaceX - 11}" y="${
          letterTopY + 24
        }" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <rect x="${isHaloOnly ? letterFrontX + 6 : mountFaceX - 11}" y="${
          letterTopY + 62
        }" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <rect x="${isHaloOnly ? letterFrontX + 6 : mountFaceX - 11}" y="${
          letterTopY + 100
        }" width="8" height="18" rx="1.5" fill="#F59E0B" stroke="#78350F"/>
        <circle cx="${letterFrontX + retPx / 2}" cy="${letterBottomY}" r="3" fill="#0284C7"/>
      `;
    }

    const topDimLabel =
      cfg.system === 'dimensional'
        ? `${retDepthIn}" PLATE`
        : cfg.system === 'pushthru'
        ? `${retDepthIn}" CABINET`
        : `${retDepthIn}" RETURN`;

    // Bottom dimension is vertically separated by 186px from Top dimension so labels NEVER collide!
    const bottomAuxDimSvg = eng.usesRaceway
      ? buildDimLineSvg(
          wallX - backerPxD - rwPxD,
          letterBottomY + 22,
          wallX - backerPxD,
          letterBottomY + 22,
          `${eng.racewayD}"x${eng.racewayH}" RW`,
          '#047857'
        )
      : standoffIn > 0
      ? buildDimLineSvg(
          mountFaceX,
          letterBottomY + 22,
          wallX - backerPxD,
          letterBottomY + 22,
          `${standoffIn}" STANDOFF`,
          '#047857'
        )
      : '';

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
        <rect width="${w}" height="${h}" fill="${sideBg}"/>

        <text x="16" y="24" font-family="ui-monospace, Consolas, monospace" font-size="10.5" font-weight="700" fill="#0F172A">
          SECTION DETAIL B-B (1:5) — ${
            cfg.system === 'pushthru' ? 'CNC PUSH-THRU CABINET' : 'WALL &amp; UL ASSEMBLY'
          }
        </text>
        <text x="16" y="39" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="9.5" fill="#475569">
          ${escXml(eng.systemLabel)} · ${escXml(sub.label)}
        </text>

        <text x="${wallX - 12}" y="54" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#047857">EXTERIOR</text>
        <text x="${wallX + wallThick + 10}" y="54" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#64748B">INTERIOR / CAVITY</text>

        ${wallPattern}
        ${mountSvg}
        ${rearElectricalSvg}
        ${disconnectSvg}
        ${letterSectionSvg}

        <!-- Top Return/Cabinet Depth Dimension -->
        ${buildDimLineSvg(
          letterFrontX,
          letterTopY - 22,
          mountFaceX,
          letterTopY - 22,
          topDimLabel,
          '#0057FF'
        )}

        <!-- Bottom Raceway or Halo Standoff Dimension (Zero Collision) -->
        ${bottomAuxDimSvg}

        <line x1="16" y1="302" x2="${w - 16}" y2="302" stroke="#CBD5E1" stroke-width="1"/>

        <!-- Callout Annotations -->
        <g font-family="ui-monospace, Consolas, monospace" font-size="8.5" fill="#1E293B">
          <text x="16" y="322" font-weight="700">• FACE: ${
            cfg.system === 'dimensional'
              ? `${retDepthIn}" Solid Cut Acrylic / Metal Profile`
              : cfg.system === 'halo'
              ? '.063 Aluminum Face + 3/16" Clear Lexan Halo Back'
              : cfg.system === 'pushthru'
              ? '.125 Routed Alum Face + 1/2" Push-Thru Cast Acrylic'
              : `3/16" Cast Acrylic + ${cfg.trimCapSize}" Trim Cap`
          }</text>
          <text x="16" y="339">• BODY: ${
            cfg.system === 'dimensional'
              ? 'Concealed Threaded Studs w/ Silicone Drilling Pattern'
              : cfg.system === 'pushthru'
              ? `.125 Welded Aluminum Cabinet (${retDepthIn}" Deep)`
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
    const frontInner = renderFrontElevationSvg(cfg, eng, {
      width: 760,
      height: 440,
      idPrefix: 'sub',
      showGrid: cfg.showGrid
    })
      .replace(/^[\s\S]*?<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');

    const sideInner = renderSideSectionSvg(cfg, eng, {
      width: 430,
      height: 440,
      forceWhiteBg: true
    })
      .replace(/^[\s\S]*?<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');

    const dateStr = new Date().toISOString().slice(0, 10);

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 820" width="1260" height="820">
  <title>${escXml(tenant.shopName)} — Sheet A-101 Pre-Submittal (${escXml(eng.line1Text)})</title>
  <desc>Pre-Submittal Architectural &amp; Estimating CAD Layout generated by SignSpec Studio. Verify field dimensions and convert fonts to outlines prior to CNC routing.</desc>

  <g id="LAYER_SHEET_BORDER">
    <rect width="1260" height="820" fill="#FFFFFF"/>
    <rect x="18" y="18" width="1224" height="784" fill="none" stroke="#111111" stroke-width="2.5"/>
    <rect x="24" y="24" width="1212" height="772" fill="none" stroke="#111111" stroke-width="0.9"/>
  </g>

  <g id="LAYER_VIEW_A_FRONT_ELEVATION" transform="translate(34, 36)">
    <svg viewBox="0 0 760 440" width="760" height="440">${frontInner}</svg>
    <rect width="760" height="440" fill="none" stroke="#94A3B8" stroke-width="1"/>
  </g>

  <g id="LAYER_VIEW_B_WALL_SECTION_1_5" transform="translate(806, 36)">
    <svg viewBox="0 0 430 440" width="420" height="440">${sideInner}</svg>
    <rect width="420" height="440" fill="none" stroke="#94A3B8" stroke-width="1"/>
  </g>

  <g id="LAYER_SPECIFICATION_SCHEDULE" font-family="Arial, 'Helvetica Neue', sans-serif" font-size="11" fill="#111111">
    <line x1="24" y1="494" x2="1236" y2="494" stroke="#111111" stroke-width="1.8"/>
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
    <text x="38" y="610">• ${
      eng.isMonument
        ? `Masonry Base &amp; Faces: ${formatFtIn(cfg.monBaseHeightIn)} Base · ${
            cfg.monFaces === 'double' ? 'Double-Sided' : 'Single-Sided'
          } Monument`
        : `Available Sign Band: ${formatFtIn(eng.fasciaW)} W × ${formatFtIn(
            eng.fasciaH
          )} H (${eng.widthRatioPct.toFixed(1)}% Span / ${eng.areaRatioPct.toFixed(1)}% Area)`
    }</text>
    <text x="38" y="628">• ${
      eng.isMonument
        ? 'Foundation &amp; Rigging: Grade-Mounted (0\'-0") · Crane Boom + 36"-42" Concrete Pier'
        : `Install Height (AFF): ${formatFtIn(eng.affIn)} Above Grade · ${escXml(
            eng.equipmentSpec.split('(')[0].trim()
          )}`
    }</text>
    <text x="38" y="646">• ${
      eng.isMonument
        ? `Base Address Plaque: "${escXml(cfg.monAddress || '10720 N. STEMMONS FWY')}"`
        : `Mounting &amp; Substrate: ${escXml(cfg.mounting.toUpperCase())} on ${escXml(
            eng.substrateSpec.label
          )}`
    }</text>

    <text x="635" y="518" font-weight="700" font-size="12">2. FINISHES, ELECTRICAL &amp; UL 48 / NEC 600 COMPLIANCE</text>
    <text x="635" y="538">• Face / Trim / Return: L1 ${escXml(eng.line1ColorHex)}${
      eng.line2Text && eng.line2ColorHex !== eng.line1ColorHex
        ? ` · L2 ${escXml(eng.line2ColorHex)}`
        : ''
    } · Trim ${escXml(cfg.trimCapSize)}" (${escXml(eng.trimColorHex)}) · Return ${escXml(
      cfg.returnDepthIn
    )}" (${escXml(eng.returnColorHex)})</text>
    <text x="635" y="556">• Illumination: ${
      eng.isIlluminated
        ? `${escXml(eng.kelvinSpec.label)} · ~${eng.estLedModules} Modules (${eng.estWatts}W)`
        : 'Non-Illuminated Dimensional'
    }</text>
    <text x="635" y="574">• Power Supplies: ${
      eng.isIlluminated
        ? `${eng.class2Drivers60W}x 60W UL Class 2 Drivers · ${eng.primaryAmps}A @ ${eng.voltage}V Dedicated 20A Circuit`
        : 'N/A'
    }</text>
    <text x="635" y="592">• NEC Compliance: UL 48 &amp; NEC Art. 600 (600.5 Circuit, 600.6 Disconnect, 600.7 Bonding).</text>
    <text x="635" y="610">• Client / Project Site: ${escXml(
      cfg.clientCompany || 'Prospective Client'
    )} — ${escXml(cfg.installAddress || tenant.defaultSampleAddress)}</text>
    <text x="635" y="628">• Contact: ${escXml(cfg.clientName || 'N/A')} · ${escXml(
      cfg.clientEmail || 'N/A'
    )} · ${escXml(cfg.clientPhone || 'N/A')}</text>
    ${
      cfg.showBudget !== false
        ? `<text x="635" y="646" font-weight="700" fill="#0057FF">• Preliminary Turnkey Budget Range: ${escXml(
            solveBudgetEstimate(cfg, eng, tenant).formattedRange
          )} (Subject to Site Survey)</text>`
        : ''
    }
  </g>

  <!-- Official Engineering Title Block (Bottom Right) -->
  <g id="LAYER_ANSI_TITLE_BLOCK" font-family="Arial, 'Helvetica Neue', sans-serif" fill="#111111">
    <line x1="24" y1="674" x2="1236" y2="674" stroke="#111111" stroke-width="1.8"/>
    <text x="38" y="702" font-weight="800" font-size="17">${escXml(tenant.shopName.toUpperCase())}</text>
    <text x="38" y="721" font-size="11.5" fill="#334155">${escXml(tenant.address)} · ${escXml(
      tenant.phone
    )} · ${escXml(tenant.estimatorEmail)}</text>
    <text x="38" y="740" font-size="11" font-weight="700" fill="#0057FF">${escXml(
      tenant.licenseBadge
    )}</text>
    <text x="38" y="758" font-size="9.8" fill="#475569">${escXml(tenant.regulatoryNote)}</text>
    <text x="38" y="776" font-family="'Courier New', Consolas, monospace" font-size="9.2" fill="#64748B">NOTE: PRE-SUBMITTAL ARCHITECTURAL CAD LAYOUT — VERIFY FIELD MEASUREMENTS &amp; CONVERT TEXT TO OUTLINES PRIOR TO CNC ROUTING.</text>

    <line x1="920" y1="674" x2="920" y2="796" stroke="#111111" stroke-width="1.4"/>
    <text x="936" y="702" font-family="'Courier New', Consolas, monospace" font-size="11" font-weight="700">SHEET: A-101 PRE-SUBMITTAL</text>
    <text x="936" y="724" font-family="'Courier New', Consolas, monospace" font-size="11">DATE: ${dateStr}</text>
    <text x="936" y="746" font-family="'Courier New', Consolas, monospace" font-size="11">SCALE: AS NOTED (IMP.)</text>
    <text x="936" y="768" font-family="'Courier New', Consolas, monospace" font-size="10.5" fill="#475569">CAD LAYERS: 5 NAMED GROUPS</text>
  </g>
</svg>`;
  }

  /**
   * Builds Sheet 2 (ANSI B 11"x17" Landscape) embedding the Calibrated Storefront Photo Scale Proof
   * so PDF prints and standalone submittal packets include BOTH 2D CAD (A-101) and Photo Proof (A-102).
   */
  function buildPhotoSubmittalSheetSvg(cfg, eng, tenant, photoDataUrl, calSnap) {
    const dateStr = new Date().toISOString().slice(0, 10);
    const refIn = (calSnap && calSnap.ri) || 72;
    const tilt = (calSnap && calSnap.td) || 0;
    const persp = (calSnap && calSnap.pp) || 100;
    const budget = solveBudgetEstimate(cfg, eng, tenant);

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 820" width="1260" height="820">
  <title>${escXml(tenant.shopName)} — Sheet A-102 Storefront Photo Scale Proof</title>
  <g id="LAYER_A102_BORDER">
    <rect width="1260" height="820" fill="#FFFFFF"/>
    <rect x="18" y="18" width="1224" height="784" fill="none" stroke="#111111" stroke-width="2.5"/>
    <rect x="24" y="24" width="1212" height="772" fill="none" stroke="#111111" stroke-width="0.9"/>
  </g>

  <g id="LAYER_A102_PHOTO_PROOF">
    <rect x="38" y="38" width="1184" height="546" fill="#0B0F17" stroke="#111111" stroke-width="1.2"/>
    ${
      photoDataUrl
        ? `<image href="${escXml(photoDataUrl)}" x="38" y="38" width="1184" height="546" preserveAspectRatio="xMidYMid contain"/>`
        : ''
    }
  </g>

  <g id="LAYER_A102_CALIBRATION_NOTES" font-family="Arial, 'Helvetica Neue', sans-serif" font-size="11.5" fill="#111111">
    <line x1="24" y1="600" x2="1236" y2="600" stroke="#111111" stroke-width="1.6"/>
    <text x="38" y="624" font-weight="700" font-size="12">STOREFRONT PHOTO CALIBRATION &amp; SCALE VERIFICATION</text>
    <text x="38" y="644">• 2-Point Known Reference (A–B): ${formatFtIn(refIn)} · Perspective Plane: ${
      tilt > 0 ? '+' : ''
    }${tilt}° Tilt / ${persp}% Foreshortening · Mode: ${
      cfg.lightingView === 'night' ? 'Night UL LED Simulation' : 'Daylight Architectural Proof'
    }</text>
    <text x="38" y="662">• Scaled Sign Envelope: ${formatFtIn(eng.overallWidthIn, true)} W × ${formatFtIn(
      eng.overallHeightIn,
      true
    )} H (${eng.signAreaSqFt.toFixed(1)} sq. ft.) · ${escXml(eng.systemLabel)}${
      cfg.showBudget !== false ? ` · Est. Budget: ${escXml(budget.formattedRange)}` : ''
    }</text>
  </g>

  <g id="LAYER_A102_TITLE_BLOCK" font-family="Arial, 'Helvetica Neue', sans-serif" fill="#111111">
    <line x1="24" y1="678" x2="1236" y2="678" stroke="#111111" stroke-width="1.8"/>
    <text x="38" y="706" font-weight="800" font-size="17">${escXml(tenant.shopName.toUpperCase())}</text>
    <text x="38" y="725" font-size="11.5" fill="#334155">${escXml(tenant.address)} · ${escXml(
      tenant.phone
    )} · ${escXml(tenant.estimatorEmail)}</text>
    <text x="38" y="744" font-size="11" font-weight="700" fill="#0057FF">${escXml(
      tenant.licenseBadge
    )}</text>
    <text x="38" y="764" font-size="10" fill="#475569">CLIENT SITE: ${escXml(
      cfg.clientCompany || eng.line1Text
    )} — ${escXml(cfg.installAddress || tenant.defaultSampleAddress)}</text>

    <line x1="920" y1="678" x2="920" y2="796" stroke="#111111" stroke-width="1.4"/>
    <text x="936" y="704" font-family="'Courier New', Consolas, monospace" font-size="11" font-weight="700">SHEET: A-102 PHOTO PROOF</text>
    <text x="936" y="726" font-family="'Courier New', Consolas, monospace" font-size="11">DATE: ${dateStr}</text>
    <text x="936" y="748" font-family="'Courier New', Consolas, monospace" font-size="11">CALIBRATED TO REF A-B</text>
    <text x="936" y="770" font-family="'Courier New', Consolas, monospace" font-size="10.5" fill="#475569">SHEET 2 OF 2</text>
  </g>
</svg>`;
  }

  /**
   * Bundles Sheet A-101 (Layered Vector CAD) + Sheet A-102 (Embedded Building Photo & Client Logo)
   * into one self-contained HTML Submittal Dossier file (<company>-submittal-dossier.html) so
   * uploaded photos and logos travel cleanly in one file even without a server database.
   */
  function buildStandaloneDossierHtml(cfg, eng, tenant, sheet1Svg, sheet2Svg, liveUrl) {
    const budget = solveBudgetEstimate(cfg, eng, tenant);
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>${escXml(tenant.shopName)} — Sign Submittal Dossier (${escXml(eng.line1Text)})</title>
<style>
  body { margin: 0; padding: 24px; background: #F5F7FA; color: #111; font-family: Arial, sans-serif; }
  .bar { max-width: 1180px; margin: 0 auto 18px; padding: 14px 18px; background: #FFF; border: 1.5px solid #111; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
  .btn { padding: 8px 14px; background: #0057FF; color: #FFF; text-decoration: none; font-weight: 700; font-size: 12px; border: 1px solid #0057FF; cursor: pointer; }
  .sheet { max-width: 1180px; margin: 0 auto 24px; background: #FFF; border: 1.5px solid #111; }
  .sheet svg { width: 100%; height: auto; display: block; }
  @media print { @page { size: 17in 11in; margin: 0.2in; } body { padding: 0; background: #FFF; } .bar { display: none; } .sheet { border: 0; margin: 0; max-width: none; page-break-after: always; } .sheet:last-child { page-break-after: auto; } }
</style>
</head>
<body>
  <div class="bar">
    <div>
      <strong>${escXml(tenant.shopName.toUpperCase())} — COMPLETE SIGN SUBMITTAL DOSSIER (SHEETS A-101 &amp; A-102)</strong>
      <div style="font-size:12px;color:#475569;margin-top:3px;">Client: ${escXml(
        cfg.clientName || 'N/A'
      )} (${escXml(cfg.clientCompany || eng.line1Text)}) · ${escXml(
        cfg.installAddress || 'Site Survey Pending'
      )}${cfg.showBudget !== false ? ` · Est. Range: ${escXml(budget.formattedRange)}` : ''}</div>
    </div>
    <div style="display:flex;gap:8px;">
      <a class="btn" href="${escXml(liveUrl)}" target="_blank" rel="noopener">Re-Open Interactive CAD</a>
      <button class="btn" style="background:#111;border-color:#111;" onclick="window.print()">Print 11"×17" PDF (2 Sheets)</button>
    </div>
  </div>
  <div class="sheet">${sheet1Svg.replace(/^<\?xml[^>]*>\s*/i, '')}</div>
  <div class="sheet">${sheet2Svg.replace(/^<\?xml[^>]*>\s*/i, '')}</div>
</body>
</html>`;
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
    measureTrueTextWidthIn,
    solveBudgetEstimate,
    solveSignEngineering,
    renderFrontElevationSvg,
    renderSideSectionSvg,
    buildCompleteSubmittalSvg,
    buildPhotoSubmittalSheetSvg,
    buildStandaloneDossierHtml
  };
})(window);
