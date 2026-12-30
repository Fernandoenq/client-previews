/* ==========================================================================
   SignSpec Studio — Storefront Photo Scale Calibrator & Night LED Proofing
   100% Client-Side HTML5 Canvas + Pointer Events (Desktop Mouse & Mobile Touch)
   ========================================================================== */

(function (global) {
  'use strict';

  function createPhotoCalibrator(canvasEl, onStateChange) {
    const ctx = canvasEl.getContext('2d');

    const pState = {
      hasImage: false,
      img: null,
      // Normalized 0..1 coordinates for Reference Ruler endpoints A & B
      rulerA: { x: 0.34, y: 0.78 },
      rulerB: { x: 0.46, y: 0.78 },
      refInches: 36, // Default 3'-0" standard commercial entry door width
      showRuler: true,
      // Normalized 0..1 center of the Sign Overlay on the building photo
      signPos: { x: 0.5, y: 0.32 },
      nightSimulation: false,
      logoImg: null,
      draggingTarget: null // 'A' | 'B' | 'SIGN' | null
    };

    let lastCfg = null;
    let lastEng = null;

    function loadSampleArchitecturalFacade() {
      // Crisp procedural brick/limestone commercial storefront photo stand-in (zero CORS issues for PNG export!)
      const off = document.createElement('canvas');
      off.width = 1280;
      off.height = 800;
      const octx = off.getContext('2d');

      // Sky gradient
      const sky = octx.createLinearGradient(0, 0, 0, 220);
      sky.addColorStop(0, '#93C5FD');
      sky.addColorStop(1, '#DBEAFE');
      octx.fillStyle = sky;
      octx.fillRect(0, 0, 1280, 220);

      // Building main masonry/stucco volume
      octx.fillStyle = '#D6D1C7';
      octx.fillRect(110, 110, 1060, 580);

      // Metal parapet cap
      octx.fillStyle = '#334155';
      octx.fillRect(102, 96, 1076, 18);

      // Sign Band Architectural Reveal (EIFS / Smooth Limestone Band)
      octx.fillStyle = '#E7E3DA';
      octx.fillRect(145, 148, 990, 175);
      octx.strokeStyle = '#ACA598';
      octx.lineWidth = 3;
      octx.strokeRect(145, 148, 990, 175);

      // Awning / Structural Steel Canopy Trim Line
      octx.fillStyle = '#1E293B';
      octx.fillRect(138, 342, 1004, 16);

      // Brick pilasters left, middle, right
      octx.fillStyle = '#8C4A3C';
      octx.fillRect(110, 358, 95, 332);
      octx.fillRect(1075, 358, 95, 332);

      // Storefront Aluminum Glazing Left & Right Bays
      octx.fillStyle = '#1E293B';
      octx.fillRect(205, 358, 330, 270);
      octx.fillRect(745, 358, 330, 270);
      octx.fillStyle = '#384B63';
      octx.fillRect(217, 370, 148, 246);
      octx.fillRect(375, 370, 148, 246);
      octx.fillRect(757, 370, 148, 246);
      octx.fillRect(915, 370, 148, 246);

      // Center Commercial Double Glass Entry Door (6'-0" wide = 72", single leaf = 36")
      // Placed x = 565..715 (150 px = 72" -> 1 leaf 565..640 = 75 px = 36"!)
      octx.fillStyle = '#0F172A';
      octx.fillRect(560, 395, 160, 295);
      octx.fillStyle = '#475E7A';
      octx.fillRect(568, 405, 68, 278);
      octx.fillRect(644, 405, 68, 278);
      // Push bars
      octx.fillStyle = '#CBD5E1';
      octx.fillRect(622, 540, 10, 34);
      octx.fillRect(648, 540, 10, 34);

      // Concrete Sidewalk & Parking Curb
      octx.fillStyle = '#CBD5E1';
      octx.fillRect(0, 690, 1280, 52);
      octx.fillStyle = '#475569';
      octx.fillRect(0, 742, 1280, 58);

      const sampleImg = new Image();
      sampleImg.onload = function () {
        pState.img = sampleImg;
        pState.hasImage = true;
        // Pre-align calibration ruler A-B right across the 6'-0" (72") double entry door!
        pState.rulerA = { x: 560 / 1280, y: 650 / 800 };
        pState.rulerB = { x: 720 / 1280, y: 650 / 800 };
        pState.refInches = 72; // 6'-0" commercial double door
        pState.signPos =
          lastEng && lastEng.isMonument ? { x: 0.25, y: 0.71 } : { x: 0.5, y: 236 / 800 };
        render(lastCfg, lastEng);
        if (onStateChange) onStateChange(pState);
      };
      sampleImg.src = off.toDataURL('image/png');
    }

    function loadUserPhotoFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        const im = new Image();
        im.onload = function () {
          pState.img = im;
          pState.hasImage = true;
          pState.signPos = { x: 0.5, y: 0.32 };
          pState.rulerA = { x: 0.38, y: 0.76 };
          pState.rulerB = { x: 0.54, y: 0.76 };
          render(lastCfg, lastEng);
          if (onStateChange) onStateChange(pState);
        };
        im.src = String(ev.target.result);
      };
      reader.readAsDataURL(file);
    }

    function syncLogoDataUrl(dataUrl) {
      if (!dataUrl) {
        pState.logoImg = null;
        render(lastCfg, lastEng);
        return;
      }
      const im = new Image();
      im.onload = function () {
        pState.logoImg = im;
        render(lastCfg, lastEng);
      };
      im.src = dataUrl;
    }

    function computeCanvasMetrics() {
      const cw = canvasEl.width;
      const ch = canvasEl.height;
      if (!pState.img) return { cw, ch, drawX: 0, drawY: 0, drawW: cw, drawH: ch, pxPerIn: 2.2 };

      const ir = pState.img.width / pState.img.height;
      const cr = cw / ch;
      let drawW = cw;
      let drawH = ch;
      if (ir > cr) {
        drawW = cw;
        drawH = cw / ir;
      } else {
        drawH = ch;
        drawW = ch * ir;
      }
      const drawX = (cw - drawW) / 2;
      const drawY = (ch - drawH) / 2;

      const ax = drawX + pState.rulerA.x * drawW;
      const ay = drawY + pState.rulerA.y * drawH;
      const bx = drawX + pState.rulerB.x * drawW;
      const by = drawY + pState.rulerB.y * drawH;
      const distPx = Math.max(12, Math.hypot(bx - ax, by - ay));
      const pxPerIn = distPx / Math.max(6, Number(pState.refInches) || 36);

      return { cw, ch, drawX, drawY, drawW, drawH, ax, ay, bx, by, distPx, pxPerIn };
    }

    function render(cfg, eng) {
      if (cfg) lastCfg = cfg;
      if (eng) lastEng = eng;
      if (!lastCfg || !lastEng) return;

      if (!pState.hasImage) {
        loadSampleArchitecturalFacade();
        return;
      }

      const m = computeCanvasMetrics();
      ctx.clearRect(0, 0, m.cw, m.ch);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, m.cw, m.ch);

      ctx.drawImage(pState.img, m.drawX, m.drawY, m.drawW, m.drawH);

      const isNight = pState.nightSimulation || (lastCfg.lightingView === 'night' && lastEng.isIlluminated);
      if (isNight) {
        ctx.fillStyle = 'rgba(6, 11, 22, 0.64)';
        ctx.fillRect(m.drawX, m.drawY, m.drawW, m.drawH);
      }

      // Draw Scaled Sign Overlay
      const signW = lastEng.overallWidthIn * m.pxPerIn;
      const signH = lastEng.overallHeightIn * m.pxPerIn;
      const scx = m.drawX + pState.signPos.x * m.drawW;
      const scy = m.drawY + pState.signPos.y * m.drawH;
      const sx0 = scx - signW / 2;
      const sy0 = scy - signH / 2;

      function drawLogoBox(lx, ly, lw, lh) {
        if (pState.logoImg) {
          ctx.drawImage(pState.logoImg, lx, ly, lw, lh);
          return;
        }
        ctx.save();
        ctx.fillStyle = lastCfg.faceColor;
        ctx.fillRect(lx, ly, lw, lh);
        ctx.fillStyle = lastCfg.faceColor === '#F8FAFC' ? '#0F172A' : '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(lx + lw * 0.25, ly + lh * 0.7);
        ctx.lineTo(lx + lw * 0.5, ly + lh * 0.26);
        ctx.lineTo(lx + lw * 0.75, ly + lh * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (lastEng.isMonument) {
        const baseHIn = Math.min(
          lastEng.overallHeightIn * 0.55,
          Math.max(12, Number(lastCfg.monBaseHeightIn) || 24)
        );
        const baseH = (baseHIn / lastEng.overallHeightIn) * signH;
        const cabH = Math.max(14, signH - baseH);
        const cabX = sx0 + 3;
        const cabW = Math.max(20, signW - 6);

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;
        // Masonry Base
        ctx.fillStyle = lastCfg.wallColor;
        ctx.fillRect(sx0, sy0 + cabH, signW, baseH);
        // Monument Aluminum Cabinet
        ctx.fillStyle = lastCfg.backerColor;
        ctx.fillRect(cabX, sy0, cabW, cabH);
        ctx.restore();

        ctx.strokeStyle = lastEng.trimColorHex;
        ctx.lineWidth = 2;
        ctx.strokeRect(cabX, sy0, cabW, cabH);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(sx0, sy0 + cabH, signW, baseH);

        // Masonry street address
        const addrStr = (lastCfg.monAddress || '10720 N. STEMMONS FWY').trim();
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = `700 ${Math.max(8, Math.min(13, baseH * 0.3))}px ui-monospace, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(addrStr, scx, sy0 + cabH + baseH * 0.52, signW * 0.88);
        ctx.restore();

        // Auto-fit copy + logo strictly inside Monument Cabinet
        const padX = Math.max(8, cabW * 0.07);
        const padY = Math.max(6, cabH * 0.13);
        const availW = Math.max(16, cabW - padX * 2);
        const availH = Math.max(12, cabH - padY * 2);

        const rawL1 = lastEng.l1H * m.pxPerIn * 0.85;
        const rawL2 = lastEng.line2Text ? lastEng.l2H * m.pxPerIn * 0.85 : 0;
        const rawGap = lastEng.line2Text ? Math.max(2, lastEng.lineGap * m.pxPerIn * 0.7) : 0;

        ctx.font = `${lastEng.fontMeta.weight} ${rawL1}px ${lastEng.fontMeta.family}`;
        const rawW1 = ctx.measureText(lastEng.line1Text).width;
        let rawW2 = 0;
        if (lastEng.line2Text) {
          ctx.font = `700 ${rawL2}px ${lastEng.fontMeta.family}`;
          rawW2 = ctx.measureText(lastEng.line2Text).width;
        }
        const rawTextW = Math.max(rawW1, rawW2);
        const rawTextH = rawL1 + (lastEng.line2Text ? rawGap + rawL2 : 0);

        const hasLogo = lastCfg.logoMode !== 'none';
        const rawLogoW = hasLogo ? (Number(lastCfg.logoWidthIn) || 24) * m.pxPerIn * 0.82 : 0;
        const rawLogoH = hasLogo ? (Number(lastCfg.logoHeightIn) || 24) * m.pxPerIn * 0.82 : 0;
        const rawLogoGap = hasLogo ? 6 * m.pxPerIn : 0;

        const grpW =
          lastCfg.logoMode === 'left'
            ? rawLogoW + rawLogoGap + rawTextW
            : Math.max(rawLogoW, rawTextW);
        const grpH =
          lastCfg.logoMode === 'above'
            ? rawLogoH + rawLogoGap + rawTextH
            : Math.max(rawLogoH, rawTextH);
        const s = Math.min(1, availW / Math.max(1, grpW), availH / Math.max(1, grpH));

        const l1Px = Math.max(7, rawL1 * s);
        const l2Px = lastEng.line2Text ? Math.max(6, rawL2 * s) : 0;
        const gapPx = rawGap * s;
        const lw = rawLogoW * s;
        const lh = rawLogoH * s;
        const lgap = rawLogoGap * s;

        const cabCy = sy0 + cabH / 2;
        const totTH = l1Px + (lastEng.line2Text ? gapPx + l2Px : 0);
        let tCx = scx;
        let tTop = cabCy - totTH / 2;
        let maxTW = availW;

        if (lastCfg.logoMode === 'left') {
          const fitTW = rawTextW * s;
          const rowW = lw + lgap + fitTW;
          const startX = cabX + (cabW - rowW) / 2;
          drawLogoBox(startX, cabCy - lh / 2, lw, lh);
          maxTW = Math.max(14, availW - lw - lgap);
          tCx = startX + lw + lgap + fitTW / 2;
        } else if (lastCfg.logoMode === 'above') {
          const colH = lh + lgap + totTH;
          const startY = cabCy - colH / 2;
          drawLogoBox(scx - lw / 2, startY, lw, lh);
          tTop = startY + lh + lgap;
        }

        ctx.save();
        if (isNight && lastEng.isIlluminated) {
          ctx.shadowColor =
            lastCfg.faceColor === '#F8FAFC' ? lastEng.kelvinSpec.glowHex : lastCfg.faceColor;
          ctx.shadowBlur = 13;
        }
        ctx.fillStyle = lastCfg.faceColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.font = `${lastEng.fontMeta.weight} ${l1Px}px ${lastEng.fontMeta.family}`;
        ctx.fillText(lastEng.line1Text, tCx, tTop + l1Px * 0.84, maxTW);
        if (lastEng.line2Text) {
          ctx.font = `700 ${l2Px}px ${lastEng.fontMeta.family}`;
          ctx.fillText(lastEng.line2Text, tCx, tTop + l1Px + gapPx + l2Px * 0.84, maxTW);
        }
        ctx.restore();
      } else {
        // Wall-Mounted Sign Overlay (Channel, Halo, Push-Thru, Backer, Dimensional)
        if (lastEng.usesBacker) {
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.42)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 4;
          ctx.fillStyle = lastCfg.backerColor;
          ctx.fillRect(sx0, sy0, signW, signH);
          ctx.restore();
          ctx.strokeStyle = lastEng.trimColorHex;
          ctx.lineWidth = 2;
          ctx.strokeRect(sx0, sy0, signW, signH);
        }

        if (lastEng.usesRaceway) {
          const rwh = Math.max(4, lastEng.racewayH * m.pxPerIn);
          ctx.fillStyle = lastEng.racewayHex;
          ctx.fillRect(sx0 + 3, scy - rwh / 2, Math.max(10, signW - 6), rwh);
        }

        const padPx = lastEng.padIn * m.pxPerIn;
        const innerW = Math.max(16, signW - padPx * 2);
        const hScale = Math.min(1, lastEng.horizontalScaleRatio || 1);
        const l1Px = Math.max(8, lastEng.l1H * m.pxPerIn * 0.88 * Math.max(0.65, hScale));
        const l2Px = lastEng.line2Text
          ? Math.max(6.5, lastEng.l2H * m.pxPerIn * 0.88 * Math.max(0.65, hScale))
          : 0;
        const gapPx = lastEng.line2Text ? Math.max(2, lastEng.lineGap * m.pxPerIn) : 0;

        let textCenterX = scx;
        let textTopY = scy - (l1Px + (lastEng.line2Text ? gapPx + l2Px : 0)) / 2;
        let maxTextW = innerW;

        if (lastCfg.logoMode === 'left') {
          const lw = Math.min(innerW * 0.46, lastEng.logoW * m.pxPerIn);
          const lh = Math.min(Math.max(12, signH - padPx * 2), lastEng.logoH * m.pxPerIn);
          const lgap = lastEng.logoGap * m.pxPerIn;
          const lx = sx0 + padPx;
          const ly = scy - lh / 2;
          drawLogoBox(lx, ly, lw, lh);
          maxTextW = Math.max(14, innerW - lw - lgap);
          textCenterX = lx + lw + lgap + maxTextW / 2;
        } else if (lastCfg.logoMode === 'above') {
          const lw = Math.min(innerW * 0.7, lastEng.logoW * m.pxPerIn);
          const lh = Math.min(Math.max(10, signH * 0.48), lastEng.logoH * m.pxPerIn);
          const lgap = lastEng.logoGap * m.pxPerIn;
          const ly = sy0 + padPx;
          drawLogoBox(scx - lw / 2, ly, lw, lh);
          textTopY = ly + lh + lgap;
        }

        ctx.save();
        if (isNight && lastEng.isIlluminated) {
          ctx.shadowColor =
            lastCfg.system === 'halo' || lastCfg.faceColor === '#F8FAFC'
              ? lastEng.kelvinSpec.glowHex
              : lastCfg.faceColor;
          ctx.shadowBlur = lastCfg.system === 'halo' ? 20 : 13;
        } else {
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 2;
        }

        ctx.fillStyle =
          lastCfg.system === 'halo' && isNight ? '#111827' : lastCfg.faceColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.font = `${lastEng.fontMeta.weight} ${l1Px}px ${lastEng.fontMeta.family}`;
        ctx.fillText(lastEng.line1Text, textCenterX, textTopY + l1Px * 0.84, maxTextW);

        if (lastEng.line2Text) {
          ctx.font = `700 ${l2Px}px ${lastEng.fontMeta.family}`;
          ctx.fillText(
            lastEng.line2Text,
            textCenterX,
            textTopY + l1Px + gapPx + l2Px * 0.84,
            maxTextW
          );
        }
        ctx.restore();
      }

      // Subtle Dimension Callout Tag above Sign
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.4;
      ctx.strokeRect(sx0, sy0, signW, signH);
      ctx.setLineDash([]);

      const dimTag = `${global.SignSpecCad.formatFtIn(
        lastEng.overallWidthIn,
        true
      )} × ${global.SignSpecCad.formatFtIn(lastEng.overallHeightIn, true)}`;
      ctx.font = '600 11px ui-monospace, Consolas, monospace';
      const tw = ctx.measureText(dimTag).width + 14;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(scx - tw / 2, Math.max(8, sy0 - 24), tw, 19);
      ctx.fillStyle = '#7DD3FC';
      ctx.textAlign = 'center';
      ctx.fillText(dimTag, scx, Math.max(21, sy0 - 11));
      ctx.restore();

      // Draw 2-Point Reference Calibration Ruler (A --- B)
      if (pState.showRuler) {
        ctx.save();
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(m.ax, m.ay);
        ctx.lineTo(m.bx, m.by);
        ctx.stroke();

        // Endpoints A and B
        [
          { x: m.ax, y: m.ay, lbl: 'A' },
          { x: m.bx, y: m.by, lbl: 'B' }
        ].forEach((pt) => {
          ctx.fillStyle = '#0891B2';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pt.lbl, pt.x, pt.y);
        });

        // Ruler Reference Label
        const rmx = (m.ax + m.bx) / 2;
        const rmy = (m.ay + m.by) / 2;
        const refText = `REF: ${global.SignSpecCad.formatFtIn(pState.refInches)}`;
        ctx.font = '700 11px ui-monospace, Consolas, monospace';
        const rtw = ctx.measureText(refText).width + 14;
        ctx.fillStyle = '#083344';
        ctx.fillRect(rmx - rtw / 2, rmy - 26, rtw, 19);
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 1;
        ctx.strokeRect(rmx - rtw / 2, rmy - 26, rtw, 19);
        ctx.fillStyle = '#A5F3FC';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(refText, rmx, rmy - 16.5);
        ctx.restore();
      }
    }

    function pointerPosToCanvas(ev) {
      const rect = canvasEl.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / rect.width) * canvasEl.width,
        y: ((ev.clientY - rect.top) / rect.height) * canvasEl.height
      };
    }

    canvasEl.addEventListener('pointerdown', function (ev) {
      const pt = pointerPosToCanvas(ev);
      const m = computeCanvasMetrics();

      if (pState.showRuler && Math.hypot(pt.x - m.ax, pt.y - m.ay) <= 18) {
        pState.draggingTarget = 'A';
      } else if (pState.showRuler && Math.hypot(pt.x - m.bx, pt.y - m.by) <= 18) {
        pState.draggingTarget = 'B';
      } else {
        pState.draggingTarget = 'SIGN';
      }
      canvasEl.setPointerCapture(ev.pointerId);
    });

    canvasEl.addEventListener('pointermove', function (ev) {
      if (!pState.draggingTarget) return;
      const pt = pointerPosToCanvas(ev);
      const m = computeCanvasMetrics();
      const nx = Math.max(0.03, Math.min(0.97, (pt.x - m.drawX) / m.drawW));
      const ny = Math.max(0.05, Math.min(0.95, (pt.y - m.drawY) / m.drawH));

      if (pState.draggingTarget === 'A') {
        pState.rulerA = { x: nx, y: ny };
      } else if (pState.draggingTarget === 'B') {
        pState.rulerB = { x: nx, y: ny };
      } else if (pState.draggingTarget === 'SIGN') {
        pState.signPos = { x: nx, y: ny };
      }
      render(lastCfg, lastEng);
    });

    canvasEl.addEventListener('pointerup', function () {
      pState.draggingTarget = null;
    });

    function exportPngDataUrl() {
      const prevRuler = pState.showRuler;
      pState.showRuler = false;
      render(lastCfg, lastEng);
      const url = canvasEl.toDataURL('image/png');
      pState.showRuler = prevRuler;
      render(lastCfg, lastEng);
      return url;
    }

    return {
      state: pState,
      loadSampleArchitecturalFacade,
      loadUserPhotoFile,
      syncLogoDataUrl,
      setRefInches(inches) {
        pState.refInches = Math.max(6, Number(inches) || 36);
        render(lastCfg, lastEng);
      },
      setNightSimulation(flag) {
        pState.nightSimulation = Boolean(flag);
        render(lastCfg, lastEng);
      },
      setShowRuler(flag) {
        pState.showRuler = Boolean(flag);
        render(lastCfg, lastEng);
      },
      setDefaultAnchorForSystem(mode) {
        if (mode === 'monument') {
          pState.signPos = { x: 0.24, y: 0.72 };
        } else {
          pState.signPos = { x: 0.5, y: 236 / 800 };
        }
        render(lastCfg, lastEng);
      },
      exportPngDataUrl,
      render
    };
  }

  global.createSignPhotoCalibrator = createPhotoCalibrator;
})(window);
