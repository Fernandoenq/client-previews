(function (global) {
  'use strict';

  function createPhotoCalibrator(canvasEl, onStateChange) {
    const ctx = canvasEl.getContext('2d');

    const pState = {
      hasImage: false,
      isCustomUserPhoto: false,
      customDataUrl: '',
      img: null,
      rulerA: { x: 0.438, y: 0.785 },
      rulerB: { x: 0.562, y: 0.785 },
      refInches: 72,
      showRuler: true,
      signPos: { x: 0.5, y: 0.332 },
      tiltDeg: 0,
      perspectivePct: 100,
      nightSimulation: false,
      logoImg: null,
      draggingTarget: null
    };

    let lastCfg = null;
    let lastEng = null;
    let pendingSnapshot = null;

    function buildProceduralFallbackCanvas() {
      const off = document.createElement('canvas');
      off.width = 1280;
      off.height = 720;
      const octx = off.getContext('2d');
      octx.fillStyle = '#BFD7EA';
      octx.fillRect(0, 0, 1280, 200);
      octx.fillStyle = '#DDD6C8';
      octx.fillRect(110, 100, 1060, 520);
      octx.fillStyle = '#1E293B';
      octx.fillRect(160, 360, 960, 260);
      octx.fillStyle = '#CBD5E1';
      octx.fillRect(0, 620, 1280, 100);
      return off.toDataURL('image/png');
    }

    function applyLoadedSampleImage(sampleImg) {
      pState.img = sampleImg;
      pState.hasImage = true;
      pState.isCustomUserPhoto = false;
      pState.customDataUrl = '';
      pState.rulerA = { x: 0.438, y: 0.785 };
      pState.rulerB = { x: 0.562, y: 0.785 };
      pState.refInches = 72;
      pState.tiltDeg = 0;
      pState.perspectivePct = 100;
      pState.signPos =
        lastEng && lastEng.isMonument ? { x: 0.25, y: 0.74 } : { x: 0.5, y: 0.332 };
      if (pendingSnapshot) {
        applyCalibrationSnapshot(pendingSnapshot);
        pendingSnapshot = null;
      }
      render(lastCfg, lastEng);
      if (onStateChange) onStateChange(pState);
    }

    function loadSampleArchitecturalFacade() {
      const tenant = global.getActiveSignTenant ? global.getActiveSignTenant() : null;
      const photoUrl = (tenant && tenant.defaultSamplePhoto) || 'assets/sample-storefront.jpg';
      const sampleImg = new Image();
      sampleImg.onload = function () {
        applyLoadedSampleImage(sampleImg);
      };
      sampleImg.onerror = function () {
        const fb = new Image();
        fb.onload = function () {
          applyLoadedSampleImage(fb);
        };
        fb.src = buildProceduralFallbackCanvas();
      };
      sampleImg.src = photoUrl;
    }

    function loadUserPhotoFile(file, onNormalizedDataUrl) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        const rawIm = new Image();
        rawIm.onload = function () {
          const maxDim = 1600;
          let tw = rawIm.width;
          let th = rawIm.height;
          if (tw > maxDim || th > maxDim) {
            const ratio = Math.min(maxDim / tw, maxDim / th);
            tw = Math.round(tw * ratio);
            th = Math.round(th * ratio);
          }
          const normCanvas = document.createElement('canvas');
          normCanvas.width = tw;
          normCanvas.height = th;
          normCanvas.getContext('2d').drawImage(rawIm, 0, 0, tw, th);
          const jpegUrl = normCanvas.toDataURL('image/jpeg', 0.85);

          const cleanIm = new Image();
          cleanIm.onload = function () {
            pState.img = cleanIm;
            pState.hasImage = true;
            pState.isCustomUserPhoto = true;
            pState.customDataUrl = jpegUrl;
            pState.signPos = lastEng && lastEng.isMonument ? { x: 0.25, y: 0.74 } : { x: 0.5, y: 0.33 };
            pState.rulerA = { x: 0.42, y: 0.78 };
            pState.rulerB = { x: 0.58, y: 0.78 };
            pState.tiltDeg = 0;
            pState.perspectivePct = 100;
            render(lastCfg, lastEng);
            if (onNormalizedDataUrl) onNormalizedDataUrl(jpegUrl);
            if (onStateChange) onStateChange(pState);
          };
          cleanIm.src = jpegUrl;
        };
        rawIm.src = String(ev.target.result);
      };
      reader.readAsDataURL(file);
    }

    function restoreCustomPhotoDataUrl(dataUrl, snap) {
      if (!dataUrl) return;
      const im = new Image();
      im.onload = function () {
        pState.img = im;
        pState.hasImage = true;
        pState.isCustomUserPhoto = true;
        pState.customDataUrl = dataUrl;
        if (snap) applyCalibrationSnapshot(snap);
        render(lastCfg, lastEng);
      };
      im.src = dataUrl;
    }

    function getCalibrationSnapshot() {
      return {
        ra: [Math.round(pState.rulerA.x * 1000) / 1000, Math.round(pState.rulerA.y * 1000) / 1000],
        rb: [Math.round(pState.rulerB.x * 1000) / 1000, Math.round(pState.rulerB.y * 1000) / 1000],
        ri: pState.refInches,
        sp: [Math.round(pState.signPos.x * 1000) / 1000, Math.round(pState.signPos.y * 1000) / 1000],
        td: pState.tiltDeg || 0,
        pp: pState.perspectivePct || 100
      };
    }

    function applyCalibrationSnapshot(snap) {
      if (!snap) return;
      if (!pState.hasImage) {
        pendingSnapshot = snap;
      }
      if (Array.isArray(snap.ra) && snap.ra.length === 2) {
        pState.rulerA = { x: Number(snap.ra[0]) || 0.438, y: Number(snap.ra[1]) || 0.785 };
      }
      if (Array.isArray(snap.rb) && snap.rb.length === 2) {
        pState.rulerB = { x: Number(snap.rb[0]) || 0.562, y: Number(snap.rb[1]) || 0.785 };
      }
      if (snap.ri) {
        pState.refInches = Math.max(6, Number(snap.ri) || 72);
      }
      if (Array.isArray(snap.sp) && snap.sp.length === 2) {
        pState.signPos = { x: Number(snap.sp[0]) || 0.5, y: Number(snap.sp[1]) || 0.332 };
      }
      if (typeof snap.td === 'number') {
        pState.tiltDeg = Math.max(-35, Math.min(35, snap.td));
      }
      if (typeof snap.pp === 'number') {
        pState.perspectivePct = Math.max(45, Math.min(100, snap.pp));
      }
      render(lastCfg, lastEng);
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
      const pxPerIn = distPx / Math.max(6, Number(pState.refInches) || 72);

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
      ctx.fillStyle = '#0B0F17';
      ctx.fillRect(0, 0, m.cw, m.ch);

      ctx.drawImage(pState.img, m.drawX, m.drawY, m.drawW, m.drawH);

      const isNight = pState.nightSimulation || (lastCfg.lightingView === 'night' && lastEng.isIlluminated);
      if (isNight) {
        ctx.fillStyle = 'rgba(6, 11, 22, 0.64)';
        ctx.fillRect(m.drawX, m.drawY, m.drawW, m.drawH);
      }

      const signW = lastEng.overallWidthIn * m.pxPerIn;
      const signH = lastEng.overallHeightIn * m.pxPerIn;
      const scx = m.drawX + pState.signPos.x * m.drawW;
      const scy = m.drawY + pState.signPos.y * m.drawH;

      const line1Col = lastCfg.faceColor || '#F8FAFC';
      const line2Col =
        lastCfg.line2SameColor !== false ? line1Col : lastCfg.line2Color || '#F8FAFC';
      const logoShape = lastCfg.logoShape || 'rect';

      function drawLogoBox(lx, ly, lw, lh) {
        if (pState.logoImg) {
          ctx.drawImage(pState.logoImg, lx, ly, lw, lh);
          return;
        }
        ctx.save();
        if (logoShape === 'circle') {
          ctx.fillStyle = line1Col;
          ctx.beginPath();
          ctx.ellipse(lx + lw / 2, ly + lh / 2, lw / 2, lh / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (logoShape !== 'cutout') {
          ctx.fillStyle = line1Col;
          ctx.fillRect(lx, ly, lw, lh);
        }
        ctx.fillStyle =
          logoShape === 'cutout'
            ? line1Col
            : line1Col.toUpperCase() === '#F8FAFC'
            ? '#0F172A'
            : '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(lx + lw * 0.22, ly + lh * 0.72);
        ctx.lineTo(lx + lw * 0.5, ly + lh * 0.22);
        ctx.lineTo(lx + lw * 0.78, ly + lh * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Apply Oblique Wall Perspective Shear + Foreshortening Transform around (scx, scy)
      const pScale = Math.max(0.45, Math.min(1, (Number(pState.perspectivePct) || 100) / 100));
      const tiltRad = ((Number(pState.tiltDeg) || 0) * Math.PI) / 180;
      const sx0 = -signW / 2;
      const sy0 = -signH / 2;

      ctx.save();
      ctx.translate(scx, scy);
      ctx.transform(pScale, Math.tan(tiltRad) * pScale, 0, 1, 0, 0);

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
        ctx.fillStyle = lastCfg.wallColor;
        ctx.fillRect(sx0, sy0 + cabH, signW, baseH);
        ctx.fillStyle = lastCfg.backerColor;
        ctx.fillRect(cabX, sy0, cabW, cabH);
        ctx.restore();

        ctx.strokeStyle = lastEng.trimColorHex;
        ctx.lineWidth = 2;
        ctx.strokeRect(cabX, sy0, cabW, cabH);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(sx0, sy0 + cabH, signW, baseH);

        const addrStr = (lastCfg.monAddress || '10720 N. STEMMONS FWY').trim();
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = `700 ${Math.max(8, Math.min(13, baseH * 0.3))}px ui-monospace, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(addrStr, 0, sy0 + cabH + baseH * 0.52, signW * 0.88);
        ctx.restore();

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
        let tCx = 0;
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
          drawLogoBox(-lw / 2, startY, lw, lh);
          tTop = startY + lh + lgap;
        }

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        if (isNight && lastEng.isIlluminated) {
          ctx.shadowColor = line1Col === '#F8FAFC' ? lastEng.kelvinSpec.glowHex : line1Col;
          ctx.shadowBlur = 13;
        }
        ctx.fillStyle = line1Col;
        ctx.font = `${lastEng.fontMeta.weight} ${l1Px}px ${lastEng.fontMeta.family}`;
        ctx.fillText(lastEng.line1Text, tCx, tTop + l1Px * 0.84, maxTW);

        if (lastEng.line2Text) {
          if (isNight && lastEng.isIlluminated) {
            ctx.shadowColor = line2Col === '#F8FAFC' ? lastEng.kelvinSpec.glowHex : line2Col;
            ctx.shadowBlur = 11;
          }
          ctx.fillStyle = line2Col;
          ctx.font = `700 ${l2Px}px ${lastEng.fontMeta.family}`;
          ctx.fillText(lastEng.line2Text, tCx, tTop + l1Px + gapPx + l2Px * 0.84, maxTW);
        }
        ctx.restore();
      } else {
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
          ctx.fillRect(sx0 + 3, -rwh / 2, Math.max(10, signW - 6), rwh);
        }

        const padPx = lastEng.padIn * m.pxPerIn;
        const innerW = Math.max(16, signW - padPx * 2);
        const hScale = Math.min(1, lastEng.horizontalScaleRatio || 1);
        const l1Px = Math.max(8, lastEng.l1H * m.pxPerIn * 0.88 * Math.max(0.65, hScale));
        const l2Px = lastEng.line2Text
          ? Math.max(6.5, lastEng.l2H * m.pxPerIn * 0.88 * Math.max(0.65, hScale))
          : 0;
        const gapPx = lastEng.line2Text ? Math.max(2, lastEng.lineGap * m.pxPerIn) : 0;

        let textCenterX = 0;
        let textTopY = -(l1Px + (lastEng.line2Text ? gapPx + l2Px : 0)) / 2;
        let maxTextW = innerW;

        if (lastCfg.logoMode === 'left') {
          const lw = Math.min(innerW * 0.46, lastEng.logoW * m.pxPerIn);
          const lh = Math.min(Math.max(12, signH - padPx * 2), lastEng.logoH * m.pxPerIn);
          const lgap = lastEng.logoGap * m.pxPerIn;
          const lx = sx0 + padPx;
          const ly = -lh / 2;
          drawLogoBox(lx, ly, lw, lh);
          maxTextW = Math.max(14, innerW - lw - lgap);
          textCenterX = lx + lw + lgap + maxTextW / 2;
        } else if (lastCfg.logoMode === 'above') {
          const lw = Math.min(innerW * 0.7, lastEng.logoW * m.pxPerIn);
          const lh = Math.min(Math.max(10, signH * 0.48), lastEng.logoH * m.pxPerIn);
          const lgap = lastEng.logoGap * m.pxPerIn;
          const ly = sy0 + padPx;
          drawLogoBox(-lw / 2, ly, lw, lh);
          textTopY = ly + lh + lgap;
        }

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        if (isNight && lastEng.isIlluminated) {
          ctx.shadowColor =
            lastCfg.system === 'halo' || line1Col === '#F8FAFC'
              ? lastEng.kelvinSpec.glowHex
              : line1Col;
          ctx.shadowBlur = lastCfg.system === 'halo' ? 20 : 13;
        } else {
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 2;
        }

        ctx.fillStyle = lastCfg.system === 'halo' && isNight ? '#111827' : line1Col;
        ctx.font = `${lastEng.fontMeta.weight} ${l1Px}px ${lastEng.fontMeta.family}`;
        ctx.fillText(lastEng.line1Text, textCenterX, textTopY + l1Px * 0.84, maxTextW);

        if (lastEng.line2Text) {
          if (isNight && lastEng.isIlluminated) {
            ctx.shadowColor =
              lastCfg.system === 'halo' || line2Col === '#F8FAFC'
                ? lastEng.kelvinSpec.glowHex
                : line2Col;
            ctx.shadowBlur = lastCfg.system === 'halo' ? 18 : 11;
          }
          ctx.fillStyle = lastCfg.system === 'halo' && isNight ? '#111827' : line2Col;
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

      // Dashed Sign Envelope inside the same perspective plane
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.88)';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(sx0, sy0, signW, signH);
      ctx.setLineDash([]);
      ctx.restore();

      // Upright Dimension Tag above Sign
      ctx.save();
      const dimTag = `${global.SignSpecCad.formatFtIn(
        lastEng.overallWidthIn,
        true
      )} × ${global.SignSpecCad.formatFtIn(lastEng.overallHeightIn, true)}${
        pState.tiltDeg !== 0 || pState.perspectivePct !== 100
          ? ` (${pState.tiltDeg > 0 ? '+' : ''}${pState.tiltDeg}° · ${pState.perspectivePct}%)`
          : ''
      }`;
      ctx.font = '600 11px ui-monospace, Consolas, monospace';
      const tw = ctx.measureText(dimTag).width + 14;
      const tagTopY = Math.max(8, scy - signH / 2 - 26);
      ctx.fillStyle = '#111111';
      ctx.fillRect(scx - tw / 2, tagTopY, tw, 19);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(dimTag, scx, tagTopY + 13);
      ctx.restore();

      // 2-Point Reference Calibration Ruler (A --- B)
      if (pState.showRuler) {
        ctx.save();
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(m.ax, m.ay);
        ctx.lineTo(m.bx, m.by);
        ctx.stroke();

        [
          { x: m.ax, y: m.ay, lbl: 'A' },
          { x: m.bx, y: m.by, lbl: 'B' }
        ].forEach(function (pt) {
          ctx.fillStyle = '#0057FF';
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

        const rmx = (m.ax + m.bx) / 2;
        const rmy = (m.ay + m.by) / 2;
        const refText = `REF: ${global.SignSpecCad.formatFtIn(pState.refInches)}`;
        ctx.font = '700 11px ui-monospace, Consolas, monospace';
        const rtw = ctx.measureText(refText).width + 14;
        ctx.fillStyle = '#111111';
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
      if (pState.draggingTarget && onStateChange) {
        onStateChange(pState);
      }
      pState.draggingTarget = null;
    });

    function exportPngDataUrl(keepRulerVisible) {
      const prevRuler = pState.showRuler;
      pState.showRuler = Boolean(keepRulerVisible);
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
      restoreCustomPhotoDataUrl,
      getCustomPhotoDataUrl() {
        return pState.isCustomUserPhoto ? pState.customDataUrl : '';
      },
      syncLogoDataUrl,
      setRefInches(inches) {
        pState.refInches = Math.max(6, Number(inches) || 72);
        render(lastCfg, lastEng);
      },
      setPerspective(tiltDeg, perspectivePct) {
        pState.tiltDeg = Math.max(-35, Math.min(35, Number(tiltDeg) || 0));
        pState.perspectivePct = Math.max(45, Math.min(100, Number(perspectivePct) || 100));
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
          pState.signPos = { x: 0.25, y: 0.74 };
        } else {
          pState.signPos = { x: 0.5, y: 0.332 };
        }
        render(lastCfg, lastEng);
      },
      getCalibrationSnapshot,
      applyCalibrationSnapshot,
      exportPngDataUrl,
      render
    };
  }

  global.createSignPhotoCalibrator = createPhotoCalibrator;
})(window);
