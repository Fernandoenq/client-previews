(function () {
  "use strict";

  const VENUES = {
    "ponte-estaiada": {
      name: "Espaço LWM Ponte Estaiada",
      zone: "Marginal Pinheiros · Frente à Ponte Estaiada",
      capLabel: "Até 90 lugares",
      maxGuests: 90,
      defaultGuests: 70,
      layout: "Auditório panorâmico (90 lug.) + área de coffee break + sala VIP",
      tech: "Projetor, 2 microfones sem fio, cortinas automatizadas por voz (Alexa)",
      logistics: "Frente à Ponte Estaiada · sala de espera, reunião e terraço",
      nextUpgrade: "Garden Gallery nos Jardins (até 150 convidados)"
    },
    "vista-verde": {
      name: "Auditório Vista Verde",
      zone: "Parque Villa-Lobos · Av. Queiroz Filho, 1560",
      capLabel: "Até 50 lugares",
      maxGuests: 50,
      defaultGuests: 40,
      layout: "50 poltronas estofadas c/ mesa de apoio + salas de staff e buffet",
      tech: "Projetor, sonorização, mesa diretora, flipchart, Wi-Fi e climatização",
      logistics: "Frente à Roda-Gigante Villa-Lobos · doca própria na Av. José César de Oliveira, 71",
      nextUpgrade: "Espaço LWM Ponte Estaiada (90 lug.) ou Garden Gallery (150 lug.)"
    },
    "garden-gallery": {
      name: "Espaço Garden Gallery",
      zone: "Jardins · Travessa da Rua Oscar Freire",
      capLabel: "Até 150 convidados",
      maxGuests: 150,
      defaultGuests: 120,
      layout: "3 ambientes integrados: salão c/ palco, lounge bar e jardim c/ toldo retrátil",
      tech: "Palco para palestra, DJ ou banda, som completo e ar-condicionado",
      logistics: "Quadrilátero Oscar Freire · cozinha industrial equipada (forno, fogão e freezers)",
      nextUpgrade: "operação externa com cenografia própria MAG para +150 pessoas"
    },
    "estudio-mag": {
      name: "Estúdio MAG Multicâmera",
      zone: "Parque Villa-Lobos · Vista Verde Offices",
      capLabel: "Elenco até 12 · Equipe técnica",
      maxGuests: 16,
      defaultGuests: 6,
      layout: "Sala acústica tratada + aquário técnico de corte + lounge de espera",
      tech: "Switcher multicâmera ao vivo, luz aérea box truss RGB da marca e áudio multipista",
      logistics: "Roteirização, lower thirds e edição interna no próprio complexo Vista Verde",
      nextUpgrade: "Auditório Vista Verde no mesmo complexo (até 50 convidados)"
    }
  };

  let state = {
    venueKey: "ponte-estaiada",
    guests: 70,
    period: "Diária integral (8h)",
    addons: new Set(["Captação & transmissão audiovisual"]),
    company: "",
    targetDate: ""
  };

  const venueTabs = document.querySelectorAll(".venue-tab");
  const pickButtons = document.querySelectorAll("[data-pick-venue]");
  const guestRange = document.getElementById("guest-range");
  const guestOutput = document.getElementById("guest-output");
  const capacityNotice = document.getElementById("capacity-notice");
  const periodBtns = document.querySelectorAll(".chip-btn[data-period]");
  const addonBtns = document.querySelectorAll(".addon-btn[data-addon]");
  const companyInput = document.getElementById("client-company");
  const dateInput = document.getElementById("target-date");

  const bpZone = document.getElementById("bp-zone");
  const bpTitle = document.getElementById("bp-title");
  const bpCap = document.getElementById("bp-cap");
  const specLayout = document.getElementById("spec-layout");
  const specTech = document.getElementById("spec-tech");
  const specLogistics = document.getElementById("spec-logistics");
  const venueSvg = document.getElementById("venue-svg");
  const briefPreview = document.getElementById("brief-preview-text");
  const waLink = document.getElementById("whatsapp-dispatch");
  const mailLink = document.getElementById("email-dispatch");

  function renderVenueSvg(key, guests) {
    const navy = "#0D1829";
    const cobalt = "#1353A4";
    const soft = "#DCE7F7";
    const line = "#B4C3D8";
    const muted = "#3F516B";

    if (key === "estudio-mag") {
      const mics = Math.min(Math.max(guests, 2), 6);
      let seatsSvg = "";
      for (let i = 0; i < mics; i++) {
        const angle = (Math.PI * 2 * i) / mics - Math.PI / 2;
        const cx = 235 + Math.cos(angle) * 64;
        const cy = 140 + Math.sin(angle) * 48;
        seatsSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="${cobalt}" />`;
      }
      venueSvg.innerHTML = `
        <rect x="12" y="12" width="536" height="246" rx="8" fill="#FFFFFF" stroke="${line}" stroke-width="1.5"/>
        <rect x="26" y="26" width="388" height="218" rx="6" fill="#F3F6FA" stroke="${cobalt}" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="40" y="48" fill="${navy}" font-family="Karla, sans-serif" font-size="12" font-weight="700">SALA ACÚSTICA · GRID BOX TRUSS RGB</text>
        <rect x="165" y="114" width="140" height="52" rx="10" fill="${soft}" stroke="${cobalt}" stroke-width="1.5"/>
        <text x="235" y="144" text-anchor="middle" fill="${navy}" font-family="Karla, sans-serif" font-size="11" font-weight="700">MESA VIDEOCAST</text>
        ${seatsSvg}
        <rect x="44" y="112" width="46" height="56" rx="4" fill="${navy}"/>
        <text x="67" y="143" text-anchor="middle" fill="#FFFFFF" font-family="Karla, sans-serif" font-size="10" font-weight="700">TV 4K</text>
        <circle cx="372" cy="78" r="13" fill="${navy}"/><text x="372" y="82" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">C1</text>
        <circle cx="384" cy="140" r="13" fill="${navy}"/><text x="384" y="144" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">C2</text>
        <circle cx="372" cy="202" r="13" fill="${navy}"/><text x="372" y="206" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">C3</text>
        <rect x="428" y="26" width="106" height="218" rx="6" fill="${soft}" stroke="${cobalt}" stroke-width="1.5"/>
        <text x="481" y="118" text-anchor="middle" fill="${navy}" font-family="Karla, sans-serif" font-size="11" font-weight="700">AQUÁRIO</text>
        <text x="481" y="135" text-anchor="middle" fill="${muted}" font-family="Karla, sans-serif" font-size="10" font-weight="600">SWITCHER &amp;</text>
        <text x="481" y="150" text-anchor="middle" fill="${muted}" font-family="Karla, sans-serif" font-size="10" font-weight="600">ROTEIRO AO VIVO</text>
      `;
      return;
    }

    if (key === "garden-gallery") {
      const tables = Math.min(12, Math.max(3, Math.ceil(guests / 12)));
      let tblSvg = "";
      for (let i = 0; i < tables; i++) {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const cx = 68 + col * 66;
        const cy = 96 + row * 52;
        tblSvg += `<circle cx="${cx}" cy="${cy}" r="16" fill="${soft}" stroke="${cobalt}" stroke-width="1.4"/>`;
      }
      venueSvg.innerHTML = `
        <rect x="12" y="12" width="536" height="246" rx="8" fill="#FFFFFF" stroke="${line}" stroke-width="1.5"/>
        <rect x="26" y="26" width="318" height="218" rx="6" fill="#F3F6FA" stroke="${line}" stroke-width="1.4"/>
        <text x="40" y="47" fill="${navy}" font-family="Karla, sans-serif" font-size="12" font-weight="700">SALÃO PRINCIPAL &amp; PÁTIO TOLDO RETRÁTIL</text>
        <rect x="288" y="68" width="42" height="140" rx="5" fill="${navy}"/>
        <text x="309" y="142" text-anchor="middle" fill="#FFFFFF" font-family="Karla, sans-serif" font-size="10" font-weight="700" transform="rotate(-90 309 142)">PALCO / BANDA / DJ</text>
        ${tblSvg}
        <rect x="358" y="26" width="176" height="102" rx="6" fill="${soft}" stroke="${cobalt}" stroke-width="1.4"/>
        <text x="446" y="74" text-anchor="middle" fill="${navy}" font-family="Karla, sans-serif" font-size="11" font-weight="700">LOUNGE BAR</text>
        <text x="446" y="92" text-anchor="middle" fill="${muted}" font-family="Karla, sans-serif" font-size="10" font-weight="600">Oscar Freire · Jardins</text>
        <rect x="358" y="140" width="176" height="104" rx="6" fill="#F3F6FA" stroke="${line}" stroke-width="1.4"/>
        <text x="446" y="188" text-anchor="middle" fill="${navy}" font-family="Karla, sans-serif" font-size="11" font-weight="700">COZINHA INDUSTRIAL</text>
        <text x="446" y="205" text-anchor="middle" fill="${muted}" font-family="Karla, sans-serif" font-size="10" font-weight="600">Forno, fogão &amp; refrigeração</text>
      `;
      return;
    }

    // Auditorium layouts: ponte-estaiada (up to 90) or vista-verde (up to 50)
    const maxSeats = key === "vista-verde" ? 50 : 90;
    const cols = key === "vista-verde" ? 10 : 12;
    const rows = key === "vista-verde" ? 5 : 8;
    const activeSeats = Math.min(guests, maxSeats);
    let chairs = "";
    let count = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (count >= maxSeats) break;
        const x = 104 + c * (key === "vista-verde" ? 26 : 22);
        const y = 70 + r * (key === "vista-verde" ? 31 : 21);
        const filled = count < activeSeats;
        chairs += `<rect x="${x}" y="${y}" width="15" height="13" rx="3" fill="${filled ? cobalt : "#E3EAF4"}" />`;
        count++;
      }
    }
    const rightLabel1 = key === "vista-verde" ? "SALAS APOIO" : "COFFEE BREAK";
    const rightLabel2 = key === "vista-verde" ? "STAFF &amp; BUFFET" : "&amp; SALA REUNIÃO";
    const windowTag = key === "vista-verde" ? "JARDIM · PARQUE VILLA-LOBOS" : "CAIXILHARIA PANORÂMICA · PONTE ESTAIADA";

    venueSvg.innerHTML = `
      <rect x="12" y="12" width="536" height="246" rx="8" fill="#FFFFFF" stroke="${line}" stroke-width="1.5"/>
      <rect x="92" y="22" width="292" height="22" rx="4" fill="${soft}" stroke="${cobalt}" stroke-width="1"/>
      <text x="238" y="37" text-anchor="middle" fill="${cobalt}" font-family="Karla, sans-serif" font-size="10" font-weight="700">${windowTag}</text>
      <rect x="26" y="64" width="52" height="168" rx="6" fill="${navy}"/>
      <text x="52" y="152" text-anchor="middle" fill="#FFFFFF" font-family="Karla, sans-serif" font-size="11" font-weight="700" transform="rotate(-90 52 152)">TELA &amp; PLENÁRIA</text>
      ${chairs}
      <rect x="398" y="64" width="136" height="168" rx="6" fill="#F3F6FA" stroke="${line}" stroke-width="1.4"/>
      <text x="466" y="142" text-anchor="middle" fill="${navy}" font-family="Karla, sans-serif" font-size="11" font-weight="700">${rightLabel1}</text>
      <text x="466" y="159" text-anchor="middle" fill="${muted}" font-family="Karla, sans-serif" font-size="10" font-weight="600">${rightLabel2}</text>
    `;
  }

  function updateUI() {
    const v = VENUES[state.venueKey];

    venueTabs.forEach((btn) => {
      const active = btn.dataset.venue === state.venueKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const unit = state.venueKey === "estudio-mag" ? "participantes" : "pessoas";
    guestOutput.textContent = `${state.guests} ${unit}`;

    if (state.guests <= v.maxGuests) {
      capacityNotice.classList.remove("is-warn");
      capacityNotice.textContent = `Ocupação dentro da capacidade nativa de ${v.name} (${v.capLabel.toLowerCase()}).`;
    } else {
      capacityNotice.classList.add("is-warn");
      capacityNotice.textContent = `Acima da lotação deste espaço (${v.maxGuests}). Recomendado migrar para ${v.nextUpgrade}.`;
    }

    bpZone.textContent = v.zone;
    bpTitle.textContent = v.name;
    bpCap.textContent = v.capLabel;
    specLayout.textContent = v.layout;
    specTech.textContent = v.tech;
    specLogistics.textContent = v.logistics;

    renderVenueSvg(state.venueKey, state.guests);

    const addonsList = Array.from(state.addons);
    const addonsText = addonsList.length ? addonsList.join(", ") : "Somente locação da estrutura física";
    const companyPart = state.company.trim() ? ` · Marca: ${state.company.trim()}` : "";
    const datePart = state.targetDate.trim() ? ` · Janela: ${state.targetDate.trim()}` : "";

    briefPreview.textContent = `Resumo: ${v.name} · ${state.guests} ${unit} · ${state.period} · Escopo: ${addonsText}${companyPart}${datePart}.`;

    const waMsg = [
      `Olá, equipe Grupo MAG Comunicação! Configurei um briefing pelo site:`,
      `• Espaço/Ativo: ${v.name}`,
      `• Público estimado: ${state.guests} ${unit}`,
      `• Regime: ${state.period}`,
      `• Frentes acopladas: ${addonsText}`,
      state.company.trim() ? `• Empresa/Marca: ${state.company.trim()}` : null,
      state.targetDate.trim() ? `• Período previsto: ${state.targetDate.trim()}` : null,
      `Podemos verificar disponibilidade e proposta?`
    ]
      .filter(Boolean)
      .join("\n");

    waLink.href = `https://wa.me/5511934901190?text=${encodeURIComponent(waMsg)}`;

    const mailSubj = `Consulta de disponibilidade — ${v.name} (${state.guests} ${unit})`;
    mailLink.href = `mailto:falecom@magcomunicacao.com.br?subject=${encodeURIComponent(mailSubj)}&body=${encodeURIComponent(waMsg)}`;
  }

  function selectVenue(key, adjustGuests) {
    if (!VENUES[key]) return;
    state.venueKey = key;
    if (adjustGuests) {
      state.guests = VENUES[key].defaultGuests;
      guestRange.value = String(state.guests);
    }
    updateUI();
  }

  venueTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectVenue(btn.dataset.venue, true);
    });
  });

  pickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.pickVenue;
      selectVenue(targetKey, true);
      const section = document.getElementById("reserva");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  guestRange.addEventListener("input", () => {
    state.guests = Number(guestRange.value);
    updateUI();
  });

  periodBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.period = btn.dataset.period;
      periodBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateUI();
    });
  });

  addonBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.addon;
      if (state.addons.has(val)) {
        state.addons.delete(val);
        btn.classList.remove("is-active");
      } else {
        state.addons.add(val);
        btn.classList.add("is-active");
      }
      updateUI();
    });
  });

  companyInput.addEventListener("input", () => {
    state.company = companyInput.value;
    updateUI();
  });

  dateInput.addEventListener("input", () => {
    state.targetDate = dateInput.value;
    updateUI();
  });

  updateUI();
})();
