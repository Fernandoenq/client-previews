(function () {
  "use strict";

  var SPECIES = {
    mykonos: {
      name: "Mykonos French White Oak",
      widthSpec: "6″ Wide-Plank",
      sheen: "Bona® Raw Ultra-Matte",
      tones: ["#DFCBB0", "#D5BE9F", "#E4D3BC", "#CBB18F"],
      grain: "#B89B76",
      bevel: "#9D815E"
    },
    savanna: {
      name: "Savanna European Oak",
      widthSpec: "9.5″ Estate Plank",
      sheen: "Bona® Natural Satin",
      tones: ["#CCA071", "#C19362", "#D4AA7D", "#B58554"],
      grain: "#996B3D",
      bevel: "#7E552D"
    },
    symphony: {
      name: "Symphony Rondo French Oak",
      widthSpec: "9.5″ Wide-Plank",
      sheen: "Warm Amber Satin",
      tones: ["#A87343", "#9B6637", "#B47F4E", "#8D5A2E"],
      grain: "#72451F",
      bevel: "#5C3616"
    },
    hickory: {
      name: "Wire-Brushed Hickory",
      widthSpec: "7.5″ Character Plank",
      sheen: "Hand-Brushed Matte",
      tones: ["#7A573B", "#6D4C32", "#876244", "#5F412A"],
      grain: "#4B311D",
      bevel: "#3B2515"
    },
    cherry: {
      name: "Brazilian Cherry Rouge",
      widthSpec: "5″–6″ Select Grade",
      sheen: "Wire-Brushed Satin",
      tones: ["#8A4130", "#7C3727", "#964B39", "#6D2E20"],
      grain: "#552015",
      bevel: "#43170E"
    }
  };

  var PATTERNS = {
    plank: { label: "Wide-Plank", waste: 0.07, wasteTxt: "+7% NWFA Waste" },
    herringbone: { label: "90° Herringbone", waste: 0.12, wasteTxt: "+12% Parquet Waste" },
    chevron: { label: "45° French Chevron", waste: 0.14, wasteTxt: "+14% Miter Waste" },
    stairs: { label: "5″ Floating Box-Tread Staircase", waste: 0.10, wasteTxt: "+10% Millwork Allowance" }
  };

  var state = {
    pattern: "plank",
    species: "mykonos",
    scope: "New Hardwood Installation",
    subfloor: "Concrete Slab (Vapor Barrier)",
    sqft: 1200,
    treads: 16
  };

  function fmtNum(n) {
    return n.toLocaleString("en-US");
  }

  function renderPlankSvg(svg, sp) {
    var out = [];
    var rowH = 52;
    var rows = Math.ceil(390 / rowH);
    var offsets = [0, -140, -70, -210, -35, -165, -95, -190];

    for (var r = 0; r < rows; r++) {
      var y = r * rowH;
      var h = Math.min(rowH, 390 - y);
      var x = offsets[r % offsets.length];
      var idx = 0;
      while (x < 680) {
        var w = 180 + ((r * 53 + idx * 79) % 130);
        var x0 = Math.max(0, x);
        var x1 = Math.min(680, x + w);
        var cw = x1 - x0;
        if (cw > 2) {
          var tone = sp.tones[(r + idx) % sp.tones.length];
          out.push('<rect x="' + x0 + '" y="' + y + '" width="' + cw + '" height="' + h + '" fill="' + tone + '" stroke="' + sp.bevel + '" stroke-width="1.3"/>');
          if (cw > 36 && h >= 28) {
            var gy1 = y + h * 0.34;
            var gy2 = y + h * 0.68;
            out.push('<path d="M ' + (x0 + 10) + ' ' + gy1 + ' Q ' + (x0 + cw * 0.5) + ' ' + (gy1 - 5) + ' ' + (x1 - 10) + ' ' + gy1 + '" fill="none" stroke="' + sp.grain + '" stroke-width="0.9" opacity="0.45"/>');
            out.push('<path d="M ' + (x0 + 14) + ' ' + gy2 + ' Q ' + (x0 + cw * 0.45) + ' ' + (gy2 + 5) + ' ' + (x1 - 14) + ' ' + gy2 + '" fill="none" stroke="' + sp.grain + '" stroke-width="0.8" opacity="0.38"/>');
          }
        }
        x += w;
        idx++;
      }
    }

    // Architectural spec callout pill
    out.push('<rect x="20" y="334" width="318" height="38" rx="6" fill="#1A1714" fill-opacity="0.88" stroke="#D99B5E" stroke-width="1.2"/>');
    out.push('<text x="34" y="357" fill="#F8F4EC" font-size="12.5" font-weight="700">' + sp.widthSpec + ' · Random-Length Stagger · ' + sp.sheen + '</text>');
    svg.innerHTML = out.join("");
  }

  function renderHerringboneSvg(svg, sp) {
    var out = [];
    out.push('<rect x="0" y="0" width="680" height="390" fill="' + sp.tones[1] + '"/>');
    // Draw 90-degree interlocking herringbone parquet blocks rotated 45 deg
    out.push('<g transform="translate(340,195) rotate(-45) translate(-420,-420)">');
    var L = 108;
    var W = 36;
    for (var row = 0; row < 24; row++) {
      for (var col = 0; col < 12; col++) {
        var bx = col * L + (row % 2) * W;
        var by = row * W;
        var tA = sp.tones[(row + col) % sp.tones.length];
        out.push('<rect x="' + bx + '" y="' + by + '" width="' + L + '" height="' + W + '" fill="' + tA + '" stroke="' + sp.bevel + '" stroke-width="1.2"/>');
        out.push('<line x1="' + (bx + 10) + '" y1="' + (by + W * 0.5) + '" x2="' + (bx + L - 10) + '" y2="' + (by + W * 0.5) + '" stroke="' + sp.grain + '" stroke-width="0.8" opacity="0.4"/>');

        var vx = bx + L;
        var vy = by - L + W;
        var tB = sp.tones[(row + col + 2) % sp.tones.length];
        out.push('<rect x="' + vx + '" y="' + vy + '" width="' + W + '" height="' + L + '" fill="' + tB + '" stroke="' + sp.bevel + '" stroke-width="1.2"/>');
        out.push('<line x1="' + (vx + W * 0.5) + '" y1="' + (vy + 10) + '" x2="' + (vx + W * 0.5) + '" y2="' + (vy + L - 10) + '" stroke="' + sp.grain + '" stroke-width="0.8" opacity="0.4"/>');
      }
    }
    out.push('</g>');

    // Perimeter border inlay frame
    out.push('<rect x="16" y="16" width="648" height="358" fill="none" stroke="' + sp.bevel + '" stroke-width="3"/>');
    out.push('<rect x="20" y="334" width="336" height="38" rx="6" fill="#1A1714" fill-opacity="0.9" stroke="#D99B5E" stroke-width="1.2"/>');
    out.push('<text x="34" y="357" fill="#F8F4EC" font-size="12.5" font-weight="700">90° Interlocking Herringbone Parquet · Perimeter Inlay</text>');
    svg.innerHTML = out.join("");
  }

  function renderChevronSvg(svg, sp) {
    var out = [];
    var colW = 114;
    var rowH = 44;
    var drop = 38;
    var cols = Math.ceil(680 / colW) + 1;
    var rows = Math.ceil((390 + drop * 2) / rowH) + 2;

    for (var c = 0; c < cols; c++) {
      var x0 = c * colW;
      var x1 = x0 + colW;
      var isLeft = c % 2 === 0;
      for (var r = -1; r < rows; r++) {
        var y = r * rowH;
        var pts;
        if (isLeft) {
          pts = x0 + "," + (y + drop) + " " + x1 + "," + y + " " + x1 + "," + (y + rowH) + " " + x0 + "," + (y + rowH + drop);
        } else {
          pts = x0 + "," + y + " " + x1 + "," + (y + drop) + " " + x1 + "," + (y + rowH + drop) + " " + x0 + "," + (y + rowH);
        }
        var tone = sp.tones[(Math.abs(r) + c * 2) % sp.tones.length];
        out.push('<polygon points="' + pts + '" fill="' + tone + '" stroke="' + sp.bevel + '" stroke-width="1.25"/>');
      }
      // Crisp miter spine highlight
      out.push('<line x1="' + x1 + '" y1="0" x2="' + x1 + '" y2="390" stroke="' + sp.bevel + '" stroke-width="1.6"/>');
    }

    out.push('<rect x="20" y="334" width="328" height="38" rx="6" fill="#1A1714" fill-opacity="0.9" stroke="#D99B5E" stroke-width="1.2"/>');
    out.push('<text x="34" y="357" fill="#F8F4EC" font-size="12.5" font-weight="700">45° French Mitered Chevron · Precision Spine Alignment</text>');
    svg.innerHTML = out.join("");
  }

  function renderFloatingStairsSvg(svg, sp) {
    var out = [];
    // Architectural interior room & landing backdrop
    out.push('<defs>');
    out.push('<linearGradient id="wallLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6F2EA"/><stop offset="100%" stop-color="#E4DDD0"/></linearGradient>');
    out.push('<linearGradient id="ledGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFB85C" stop-opacity="0.65"/><stop offset="100%" stop-color="#FFB85C" stop-opacity="0"/></linearGradient>');
    out.push('</defs>');

    out.push('<rect x="0" y="0" width="680" height="292" fill="url(#wallLight)"/>');
    // Matching wide-plank wood landing floor at bottom
    for (var p = 0; p < 4; p++) {
      var py = 292 + p * 25;
      out.push('<rect x="0" y="' + py + '" width="680" height="25" fill="' + sp.tones[p % sp.tones.length] + '" stroke="' + sp.bevel + '" stroke-width="1"/>');
    }

    // Concealed steel mono-stringer shadow spine
    out.push('<polygon points="150,292 520,38 548,38 182,292" fill="#2A2622" opacity="0.24"/>');

    // Draw 7 thick 5-inch cantilevered floating box treads ascending
    var count = 7;
    for (var i = count - 1; i >= 0; i--) {
      var bx = 92 + i * 54;
      var by = 248 - i * 33;
      var tw = 228;
      var th = 22; // 5-inch thick box face
      var depthX = 36;
      var depthY = -14;

      var topTone = sp.tones[i % sp.tones.length];
      var frontTone = sp.tones[(i + 1) % sp.tones.length];

      // Warm under-tread LED halo
      out.push('<rect x="' + (bx + 8) + '" y="' + (by + th) + '" width="' + (tw - 14) + '" height="14" fill="url(#ledGlow)"/>');

      // Top tread plane
      var topPts =
        bx + "," + by + " " +
        (bx + depthX) + "," + (by + depthY) + " " +
        (bx + tw + depthX) + "," + (by + depthY) + " " +
        (bx + tw) + "," + by;
      out.push('<polygon points="' + topPts + '" fill="' + topTone + '" stroke="' + sp.bevel + '" stroke-width="1.2"/>');

      // Front 5-inch mitered box nosing face
      out.push('<rect x="' + bx + '" y="' + by + '" width="' + tw + '" height="' + th + '" fill="' + frontTone + '" stroke="' + sp.bevel + '" stroke-width="1.3"/>');

      // Right mitered end-grain return
      var sidePts =
        (bx + tw) + "," + by + " " +
        (bx + tw + depthX) + "," + (by + depthY) + " " +
        (bx + tw + depthX) + "," + (by + depthY + th) + " " +
        (bx + tw) + "," + (by + th);
      out.push('<polygon points="' + sidePts + '" fill="' + sp.bevel + '" stroke="' + sp.bevel + '" stroke-width="1"/>');

      // Matte black structural glass standoff hardware pins
      out.push('<circle cx="' + (bx + tw - 18) + '" cy="' + (by + th * 0.52) + '" r="4.2" fill="#181818"/>');
    }

    // Frameless structural glass balustrade panel + matte black handrail
    out.push('<polygon points="295,264 622,42 622,-10 295,152" fill="#CBE4EE" fill-opacity="0.28" stroke="#7AA5B8" stroke-width="1.5"/>');
    out.push('<line x1="288" y1="154" x2="626" y2="-12" stroke="#1E1C1A" stroke-width="5.5" stroke-linecap="round"/>');

    // Spec badge
    out.push('<rect x="20" y="334" width="398" height="38" rx="6" fill="#1A1714" fill-opacity="0.92" stroke="#D99B5E" stroke-width="1.2"/>');
    out.push('<text x="34" y="357" fill="#F8F4EC" font-size="12.5" font-weight="700">5″ Mitered Box Treads · ' + state.treads + ' Treads · Glass Standoffs &amp; Warm LED</text>');
    svg.innerHTML = out.join("");
  }

  function buildEstimateSummary() {
    var sp = SPECIES[state.species];
    var pat = PATTERNS[state.pattern];
    var grossSqft = Math.ceil(state.sqft * (1 + pat.waste));

    return (
      "Project Scope: " + state.scope + "\n" +
      "Layout / Millwork: " + pat.label + " (" + sp.name + " · " + sp.sheen + ")\n" +
      "Floor Footprint: " + fmtNum(state.sqft) + " net sq. ft. (" + fmtNum(grossSqft) + " gross sq. ft. incl. " + Math.round(pat.waste * 100) + "% NWFA pattern waste)\n" +
      "Custom Staircase: " + (state.treads > 0 ? state.treads + " custom matched treads" : "No stairs included") + "\n" +
      "Subfloor Condition: " + state.subfloor + "\n" +
      "Requested Next Step: In-home moisture evaluation or College Park showroom visit."
    );
  }

  function updateVisualizer() {
    var sp = SPECIES[state.species];
    var pat = PATTERNS[state.pattern];
    var grossSqft = Math.ceil(state.sqft * (1 + pat.waste));

    document.getElementById("sqftVal").textContent = fmtNum(state.sqft) + " sq. ft.";
    document.getElementById("treadsVal").textContent = state.treads + (state.treads === 1 ? " tread" : " treads");
    document.getElementById("visStageTitle").textContent = pat.label + " · " + sp.name;
    document.getElementById("visWasteBadge").textContent = pat.wasteTxt;
    document.getElementById("vmGross").textContent = fmtNum(grossSqft) + " sq. ft.";
    document.getElementById("vmStairs").textContent = state.treads > 0 ? state.treads + " treads + risers" : "Main floor only";

    var prepTxt = "Urethane Vapor Seal";
    if (state.subfloor.indexOf("Plywood") !== -1) prepTxt = "Cleat + Elastomeric Glue";
    else if (state.subfloor.indexOf("Existing") !== -1) prepTxt = "Bona® Exterior Dust Unit";
    else if (state.subfloor.indexOf("Tile") !== -1) prepTxt = "Demo + Self-Leveling";
    document.getElementById("vmPrep").textContent = prepTxt;

    var baseDays = Math.max(2, Math.round(state.sqft / 340) + (state.pattern !== "plank" ? 2 : 0) + (state.treads >= 10 ? 2 : 0));
    document.getElementById("vmDays").textContent = baseDays + " – " + (baseDays + 2) + " days";

    document.getElementById("visNote").textContent =
      "Configured for Central Florida relative humidity: includes in-person slab/subfloor moisture testing before acclimation (" +
      sp.name + ", " + sp.widthSpec + ").";

    var svg = document.getElementById("woodCanvas");
    if (state.pattern === "plank") renderPlankSvg(svg, sp);
    else if (state.pattern === "herringbone") renderHerringboneSvg(svg, sp);
    else if (state.pattern === "chevron") renderChevronSvg(svg, sp);
    else renderFloatingStairsSvg(svg, sp);

    var summary = buildEstimateSummary();
    var subject = "Hardwood & Staircase Estimate Request · " + sp.name + " (" + fmtNum(state.sqft) + " sq. ft.)";
    document.getElementById("directSpecMail").href =
      "mailto:sales@abilityflooring.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summary);

    var notesEl = document.getElementById("cNotes");
    if (notesEl && !notesEl.dataset.edited) {
      notesEl.value = summary;
    }
  }

  function init() {
    // Portfolio filter
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        document.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        document.querySelectorAll("#portfolioGrid .work-card").forEach(function (card) {
          card.hidden = !(f === "all" || card.getAttribute("data-cat") === f);
        });
      });
    });

    // Pattern buttons
    document.querySelectorAll("#patternGroup .pat-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.pattern = btn.getAttribute("data-pattern");
        document.querySelectorAll("#patternGroup .pat-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        if (state.pattern === "stairs" && state.treads === 0) {
          state.treads = 16;
          document.getElementById("treadsRange").value = "16";
        }
        updateVisualizer();
      });
    });

    // Species buttons
    document.querySelectorAll("#speciesGroup .sp-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.species = btn.getAttribute("data-species");
        document.querySelectorAll("#speciesGroup .sp-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        updateVisualizer();
      });
    });

    document.getElementById("scopeSelect").addEventListener("change", function (e) {
      state.scope = e.target.value;
      updateVisualizer();
    });

    document.getElementById("subfloorSelect").addEventListener("change", function (e) {
      state.subfloor = e.target.value;
      updateVisualizer();
    });

    document.getElementById("sqftRange").addEventListener("input", function (e) {
      state.sqft = parseInt(e.target.value, 10);
      updateVisualizer();
    });

    document.getElementById("treadsRange").addEventListener("input", function (e) {
      state.treads = parseInt(e.target.value, 10);
      updateVisualizer();
    });

    var notesEl = document.getElementById("cNotes");
    notesEl.addEventListener("input", function () {
      notesEl.dataset.edited = "1";
    });

    document.getElementById("loadEstBtn").addEventListener("click", function () {
      notesEl.value = buildEstimateSummary();
      notesEl.dataset.edited = "1";
      document.getElementById("consultation").scrollIntoView({ behavior: "smooth" });
      notesEl.focus();
    });

    document.getElementById("consultForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cName").value.trim();
      var city = document.getElementById("cCity").value.trim();
      var email = document.getElementById("cEmail").value.trim();
      var phone = document.getElementById("cPhone").value.trim();
      var notes = document.getElementById("cNotes").value.trim();

      var subject = "In-Home / Showroom Consultation · " + name + " (" + city + ")";
      var body =
        "Homeowner / Builder: " + name + "\n" +
        "Neighborhood / City: " + city + "\n" +
        "Email: " + email + " · Phone: " + phone + "\n\n" +
        notes;

      window.location.href =
        "mailto:sales@abilityflooring.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });

    updateVisualizer();
  }

  init();
})();
