/**
 * Girona Cura — Aplicació Fase 1 (v3)
 * Motor retrieval-first, xips editables, Relaxed Matching transparent,
 * plans modulars amb matriu de temps reals, Pla B i eines interculturals.
 */
(function () {
  const CATALOG = window.GIRONA_CATALOG;
  const I18N = window.GIRONA_I18N;

  const state = {
    lang: "ca",
    units: "km",
    timeFmt: "24h",
    tab: "dayPlans", // dayPlans | stays | catalog | saved
    sort: "recommended",
    query: "",
    wizardOpen: false,
    parsed: {
      group: "all",
      zone: "all",
      maxWalkMin: null,
      hard: [], // ["celiac_safe", "halal_certified", "stroller_urban", "car_free"]
      soft: []  // ["brasa", "continuous_kitchen", "no_pork", "fireplace", "farm", "rain_backup"]
    },
    rainActive: {},       // planId -> boolean
    customSlots: {},      // planId -> { morning?, lunch?, afternoon? }
    savedPlans: loadSaved(),
    activeSwap: null,     // { planId, slotKey }
    activeReserve: null,  // placeId
    activeReport: null    // placeId
  };

  function loadSaved() {
    try {
      return JSON.parse(localStorage.getItem("girona_cura_saved") || "[]");
    } catch {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem("girona_cura_saved", JSON.stringify(state.savedPlans));
    } catch {}
  }

  function t() {
    return I18N[state.lang];
  }

  function placeById(id) {
    return CATALOG.places.find((p) => p.id === id);
  }

  function zoneName(zoneId) {
    const z = CATALOG.zones.find((item) => item.id === zoneId);
    return z ? z.name[state.lang] : zoneId;
  }

  function formatDist(km) {
    if (state.units === "mi") {
      return `${(km * 0.621371).toFixed(1)} mi`;
    }
    return `${km.toFixed(1)} km`;
  }

  function formatTime(hhmm) {
    if (state.timeFmt === "24h" || !hhmm || !hhmm.includes(":")) return hhmm;
    const [hStr, mStr] = hhmm.split(":");
    let h = parseInt(hStr, 10);
    const suffix = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${mStr} ${suffix}`;
  }

  function daysSince(dateStr) {
    const now = new Date(CATALOG.today + "T12:00:00Z");
    const then = new Date(dateStr + "T12:00:00Z");
    return Math.max(0, Math.round((now - then) / 86400000));
  }

  function getDriveMin(idA, idB) {
    if (!idA || !idB || idA === idB) return 0;
    const m = CATALOG.travelMatrix;
    if (m[idA] && typeof m[idA][idB] === "number") return m[idA][idB];
    if (m[idB] && typeof m[idB][idA] === "number") return m[idB][idA];
    return 14;
  }

  function getGroupWalkMin(routePlace) {
    const factor = CATALOG.groupDurationFactor[state.parsed.group] || 1;
    return Math.round(routePlace.durationAdultMin * factor);
  }

  function resolvePlanSlots(plan) {
    const custom = state.customSlots[plan.id] || {};
    const rain = !!state.rainActive[plan.id];
    const base = {
      morning: custom.morning || plan.slots.morning,
      lunch: custom.lunch || plan.slots.lunch,
      afternoon: custom.afternoon || plan.slots.afternoon
    };
    if (rain && plan.rainBackup) {
      if (plan.rainBackup.morning) base.morning = plan.rainBackup.morning;
      if (plan.rainBackup.afternoon) base.afternoon = plan.rainBackup.afternoon;
    }
    return base;
  }

  function totalPlanDrive(slots) {
    return getDriveMin(slots.morning, slots.lunch) + getDriveMin(slots.lunch, slots.afternoon);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Parser retrieval-first multilingüe (CA / EN / ES / FR)
  // Separa estrictament hard_constraints de soft_preferences
  function parseFreeText(raw) {
    const q = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const parsed = {
      group: "all",
      zone: "all",
      maxWalkMin: null,
      hard: [],
      soft: []
    };

    // Zones
    if (/garrotxa|olot|santa pau|fageda|croscat|volcan/.test(q)) parsed.zone = "zona_volcanica";
    else if (/banyoles|estany|porqueres|estunes|lake/.test(q)) parsed.zone = "estany_banyoles";
    else if (/emporda|pals|costa brava/.test(q)) parsed.zone = "emporda_interior";

    // Group profile
    if (/nado|bebe|baby|toddler|0-3|cotxet|stroller|carriola/.test(q)) parsed.group = "baby_0_3";
    else if (/nens|nen|nenes|familia|family|kids|child|enfants|ninos/.test(q)) parsed.group = "kids_4_10";
    else if (/avis|multigen|grandparent|abuelos|grands/.test(q)) parsed.group = "multigen";
    else if (/parella|couple|romantic|tranquil|quiet/.test(q)) parsed.group = "couple";
    else if (/gos|gossos|dog|pet|perro|chien/.test(q)) parsed.group = "dog";
    else if (/amics|grup|celebracio|group|cap d'any|nye/.test(q)) parsed.group = "friends";

    // Max walk duration
    const minMatch = q.match(/(\d{2,3})\s*(min|minuts|minutes|m\b)/);
    if (minMatch) parsed.maxWalkMin = parseInt(minMatch[1], 10);

    // HARD constraints (mai relaxats en silenci!)
    if (/celiac|sense gluten|sin gluten|gluten.?free|gluten/.test(q)) parsed.hard.push("celiac_safe");
    if (/halal/.test(q) && !/sense porc|no pork|sin cerdo/.test(q)) parsed.hard.push("halal_certified");
    if (/cotxet urba|urban stroller|cadira de rodes|wheelchair|pla total|sense escales|step.?free/.test(q)) {
      parsed.hard.push("stroller_urban");
    }
    if (/sense cotxe|no car|car.?free|sin coche|transport public|sans voiture/.test(q)) {
      parsed.hard.push("car_free");
    }

    // SOFT preferences
    if (/brasa|carn|grill|wood.?fired|meat|bbq|grillade|parrilla/.test(q)) parsed.soft.push("brasa");
    if (/sense porc|no pork|sin cerdo|sans porc/.test(q)) parsed.soft.push("no_pork");
    if (/flexible|ininterrompuda|continuous|early lunch|aviat|12:00|12h/.test(q)) parsed.soft.push("continuous_kitchen");
    if (/llar de foc|foc|fireplace|cheminee|chimenea|hivern|winter/.test(q)) parsed.soft.push("fireplace");
    if (/granja|animals|farm|ferme|cabres|ovelles/.test(q)) parsed.soft.push("farm");
    if (/pluja|plou|rain|indoor|cobert|pla b/.test(q)) parsed.soft.push("rain_backup");

    return parsed;
  }

  function chipLabel(code) {
    const tr = t();
    if (tr.wizard.priorities[code]) return tr.wizard.priorities[code];
    const extras = {
      ca: { fireplace: "Llar de foc", farm: "Granja / animals" },
      en: { fireplace: "Fireplace", farm: "Farm / animals" }
    };
    return (extras[state.lang] && extras[state.lang][code]) || code;
  }

  function checkHardConstraints(plan, slots) {
    const lunch = placeById(slots.lunch);
    const morning = placeById(slots.morning);
    const afternoon = placeById(slots.afternoon);

    for (const h of state.parsed.hard) {
      if (h === "celiac_safe") {
        if (!lunch || lunch.diets.gluten !== "dedicated_kitchen_celiac_safe") return false;
      }
      if (h === "halal_certified") {
        if (!lunch || lunch.diets.halal !== "certified_halal") return false;
      }
      if (h === "stroller_urban") {
        if (!morning || morning.strollerUrban === false) return false;
        if (lunch && lunch.logistics.strollerUrban === false) return false;
      }
      if (h === "car_free") {
        if (morning && morning.carFree === false) return false;
        if (lunch && lunch.logistics.carFree === false) return false;
        if (afternoon && afternoon.tags && !afternoon.tags.includes("car_free")) return false;
      }
    }
    return true;
  }

  function checkSoftPreferences(plan, slots) {
    const lunch = placeById(slots.lunch);
    const morning = placeById(slots.morning);
    const afternoon = placeById(slots.afternoon);
    const allTags = [
      ...(lunch ? lunch.tags : []),
      ...(morning ? morning.tags : []),
      ...(afternoon ? afternoon.tags : [])
    ];
    const missed = [];

    if (state.parsed.zone !== "all" && plan.zone !== state.parsed.zone) {
      missed.push(zoneName(state.parsed.zone));
    }
    if (state.parsed.maxWalkMin && morning && morning.type === "route") {
      if (morning.durationAdultMin > state.parsed.maxWalkMin) {
        missed.push(`≤ ${state.parsed.maxWalkMin} min`);
      }
    }
    for (const s of state.parsed.soft) {
      if (s === "brasa" && !allTags.includes("brasa")) missed.push(chipLabel(s));
      if (s === "fireplace" && !allTags.includes("fireplace")) missed.push(chipLabel(s));
      if (s === "continuous_kitchen" && (!lunch || lunch.hours.continuousKitchen !== "full_hot_menu")) {
        missed.push(chipLabel(s));
      }
      if (s === "no_pork" && (!lunch || lunch.diets.halal !== "no_pork_options")) {
        missed.push(chipLabel(s));
      }
      if (s === "farm" && !/granja|farm|animals|formatge/i.test(afternoon ? afternoon.name : "")) {
        missed.push(chipLabel(s));
      }
      if (s === "rain_backup" && !plan.rainBackup) missed.push(chipLabel(s));
    }

    return missed;
  }

  function matchPlans() {
    const allPlans = CATALOG.planTemplates.map((plan) => {
      const slots = resolvePlanSlots(plan);
      const passesHard = checkHardConstraints(plan, slots);
      const missedSoft = checkSoftPreferences(plan, slots);
      const drive = totalPlanDrive(slots);
      const lunch = placeById(slots.lunch);
      const budgetAvg = lunch ? (lunch.estBudget4Pax[0] + lunch.estBudget4Pax[1]) / 2 : 120;
      return { plan, slots, passesHard, missedSoft, drive, budgetAvg };
    });

    const hardEligible = allPlans.filter((x) => x.passesHard);
    if (hardEligible.length === 0) {
      return { items: [], mode: "hard_zero", relaxedLabels: [] };
    }

    const exact = hardEligible.filter((x) => x.missedSoft.length === 0);
    let chosen = exact;
    let mode = "exact";
    let relaxedLabels = [];

    if (exact.length === 0) {
      mode = "relaxed";
      hardEligible.sort((a, b) => a.missedSoft.length - b.missedSoft.length || a.drive - b.drive);
      chosen = hardEligible;
      relaxedLabels = [...new Set(chosen[0].missedSoft)];
    }

    // Sort
    if (state.sort === "drive") chosen.sort((a, b) => a.drive - b.drive);
    else if (state.sort === "budget") chosen.sort((a, b) => a.budgetAvg - b.budgetAvg);
    else chosen.sort((a, b) => a.missedSoft.length - b.missedSoft.length || a.drive - b.drive);

    if (state.tab === "saved") {
      chosen = allPlans.filter((x) => state.savedPlans.includes(x.plan.id));
      mode = "exact";
    }

    return { items: chosen, mode, relaxedLabels };
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function renderHeader() {
    const tr = t();
    document.getElementById("brand-zone").textContent = tr.zoneBadge;
    document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      const tab = btn.dataset.navTab;
      const label = tab === "saved" && state.savedPlans.length
        ? `${tr.nav[tab]} (${state.savedPlans.length})`
        : tr.nav[tab];
      btn.textContent = label;
      btn.classList.toggle("active", state.tab === tab);
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    document.querySelectorAll("[data-unit]").forEach((b) => b.classList.toggle("active", b.dataset.unit === state.units));
    document.querySelectorAll("[data-tfmt]").forEach((b) => b.classList.toggle("active", b.dataset.tfmt === state.timeFmt));
  }

  function renderHeroAndWizard() {
    const tr = t();
    const hero = document.getElementById("hero-section");
    const isStays = state.tab === "stays";
    hero.hidden = isStays;
    if (isStays) return;

    document.getElementById("hero-eyebrow").textContent = tr.hero.eyebrow;
    document.getElementById("hero-title").textContent = tr.hero.title;
    document.getElementById("hero-subtitle").textContent = tr.hero.subtitle;
    const input = document.getElementById("search-input");
    input.placeholder = tr.hero.searchPlaceholder;
    document.getElementById("search-btn").textContent = tr.hero.searchBtn;
    document.getElementById("wizard-toggle-btn").textContent = state.wizardOpen ? tr.wizard.toggleClose : tr.wizard.toggleOpen;

    // Examples
    const exWrap = document.getElementById("examples-row");
    exWrap.innerHTML = `<span class="examples-label">${esc(tr.hero.examplesLabel)}</span>` +
      tr.hero.examples.map((ex) => `<button type="button" class="example-btn" data-example="${esc(ex)}">${esc(ex)}</button>`).join("");

    // Wizard
    const wiz = document.getElementById("wizard-panel");
    wiz.hidden = !state.wizardOpen;
    if (state.wizardOpen) {
      wiz.innerHTML = `
        <div class="wizard-grid">
          <div class="wizard-step">
            <h3>${esc(tr.wizard.step1)}</h3>
            <div class="chip-group">
              ${Object.entries(tr.wizard.groups).map(([k, label]) =>
                `<button type="button" class="filter-chip ${state.parsed.group === k ? "selected" : ""}" data-wiz-group="${k}">${esc(label)}</button>`
              ).join("")}
            </div>
          </div>
          <div class="wizard-step">
            <h3>${esc(tr.wizard.step2)}</h3>
            <div class="chip-group">
              ${Object.entries(tr.wizard.zones).map(([k, label]) =>
                `<button type="button" class="filter-chip ${state.parsed.zone === k ? "selected" : ""}" data-wiz-zone="${k}">${esc(label)}</button>`
              ).join("")}
            </div>
          </div>
          <div class="wizard-step">
            <h3>${esc(tr.wizard.step3)}</h3>
            <div class="chip-group">
              ${Object.entries(tr.wizard.priorities).map(([k, label]) => {
                const isSelected = state.parsed.hard.includes(k) || state.parsed.soft.includes(k);
                return `<button type="button" class="filter-chip ${isSelected ? "selected" : ""}" data-wiz-prio="${k}">${esc(label)}</button>`;
              }).join("")}
            </div>
          </div>
        </div>
        <div class="wizard-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="wiz-reset">${esc(tr.wizard.resetBtn)}</button>
          <button type="button" class="btn btn-primary btn-sm" id="wiz-apply">${esc(tr.wizard.applyBtn)}</button>
        </div>
      `;
    }

    // Active chips
    const chipsBar = document.getElementById("chips-bar");
    const chips = [];
    if (state.parsed.group !== "all") {
      chips.push({ kind: "soft", key: "group", label: tr.wizard.groups[state.parsed.group] });
    }
    if (state.parsed.zone !== "all") {
      chips.push({ kind: "soft", key: "zone", label: zoneName(state.parsed.zone) });
    }
    if (state.parsed.maxWalkMin) {
      chips.push({ kind: "soft", key: "maxWalkMin", label: `≤ ${state.parsed.maxWalkMin} min` });
    }
    state.parsed.hard.forEach((h) => chips.push({ kind: "hard", key: `hard:${h}`, label: `${tr.chips.hardLabel}: ${chipLabel(h)}` }));
    state.parsed.soft.forEach((s) => chips.push({ kind: "soft", key: `soft:${s}`, label: chipLabel(s) }));

    if (chips.length === 0) {
      chipsBar.innerHTML = `<span class="chips-label">${esc(tr.chips.none)}</span>`;
    } else {
      chipsBar.innerHTML = `<span class="chips-label">${esc(tr.chips.understood)}</span>` +
        chips.map((c) => `<span class="active-chip ${c.kind}">${esc(c.label)} <button type="button" aria-label="Remove" data-remove-chip="${esc(c.key)}">×</button></span>`).join("") +
        `<button type="button" class="link-muted" id="clear-all-chips">${esc(tr.chips.clearAll)}</button>`;
    }
  }

  function renderFreshnessBadge(ver) {
    const tr = t();
    const age = daysSince(ver.verifiedAt);
    const isStale = age > ver.ttlDays || ver.confidence === "low";
    const cls = isStale ? "badge-warn" : "badge-ok";
    const text = isStale
      ? `${tr.planCard.oldWarning} (${age} ${tr.planCard.daysAgo})`
      : `${tr.sources[ver.source]} · ${tr.planCard.verifiedPrefix} ${age} ${tr.planCard.daysAgo}`;
    return `<span class="badge ${cls}">${esc(text)}</span>`;
  }

  function renderSlotBox(plan, slotKey, placeId, timeStr) {
    const tr = t();
    const place = placeById(placeId);
    if (!place) return "";
    const canSwap = (plan.swapOptions[slotKey] || []).length > 1;
    const isRain = !!state.rainActive[plan.id];
    const typeLabel = place.type === "route"
      ? (state.lang === "ca" ? "Ruta a peu" : "Walk")
      : place.type === "restaurant"
      ? (state.lang === "ca" ? "Dinar" : "Lunch")
      : (state.lang === "ca" ? (isRain ? "Pla B cobert" : "Activitat") : (isRain ? "Indoor Plan B" : "Activity"));

    let metaHtml = "";
    let badgesHtml = renderFreshnessBadge(place.verification);

    if (place.type === "route") {
      const groupMin = getGroupWalkMin(place);
      const durText = groupMin !== place.durationAdultMin && state.parsed.group !== "all"
        ? tr.planCard.groupDurationNote(place.durationAdultMin, groupMin, tr.wizard.groups[state.parsed.group])
        : `${place.durationAdultMin} min · ${formatDist(place.distanceKm)}`;
      metaHtml = `<div class="slot-meta"><strong>${esc(durText)}</strong> · ${esc(place.plainDifficulty[state.lang])}</div>`;
      if (place.strollerUrban) badgesHtml += `<span class="badge badge-ok">${esc(tr.wizard.priorities.stroller_urban)}</span>`;
      if (place.cellSignal === "low") badgesHtml += `<span class="badge badge-warn">${state.lang === "ca" ? "Cobertura baixa" : "Low cell signal"}</span>`;
    } else if (place.type === "restaurant") {
      metaHtml = `
        <div class="slot-meta"><strong>${esc(place.specialty[state.lang])}</strong></div>
        <div class="slot-meta">${esc(tr.planCard.kitchenHours)}: <strong>${esc(place.hours.kitchen)}</strong> · ${esc(tr.planCard.lastOrder)}: ${esc(formatTime(place.hours.lastOrder))}</div>
        <div class="slot-meta">${esc(place.signatureDish.original)} — ${esc(place.signatureDish.explain[state.lang])}</div>
      `;
      if (place.diets.gluten === "dedicated_kitchen_celiac_safe") {
        badgesHtml += `<span class="badge badge-ok">${esc(tr.gluten.dedicated_kitchen_celiac_safe)}</span>`;
      } else {
        badgesHtml += `<span class="badge">${esc(tr.gluten[place.diets.gluten])}</span>`;
      }
      badgesHtml += `<span class="badge">${esc(tr.halal[place.diets.halal])}</span>`;
      if (place.hours.continuousKitchen === "full_hot_menu") {
        badgesHtml += `<span class="badge badge-ok">${esc(tr.kitchenType.full_hot_menu)}</span>`;
      }
      badgesHtml += `<span class="badge">${esc(tr.planCard.bookingFriction[place.bookingFriction])}</span>`;
    } else {
      metaHtml = `<div class="slot-meta">${esc(place.editorialWhy[state.lang])}</div>`;
      if (place.indoorBackup) {
        badgesHtml += `<span class="badge badge-ok">${state.lang === "ca" ? "Apte si plou" : "Rain safe"}</span>`;
      }
      badgesHtml += `<span class="badge">${esc(tr.planCard.bookingFriction[place.bookingFriction])}</span>`;
    }

    return `
      <div class="slot-box">
        <div class="slot-top">
          <span class="slot-time">${esc(formatTime(timeStr))}</span>
          <span class="slot-type">${esc(typeLabel)}</span>
        </div>
        <h3>${esc(place.name)}</h3>
        <div class="slot-meta">${esc(place.municipality)}</div>
        ${metaHtml}
        <div class="slot-badges">${badgesHtml}</div>
        <div class="slot-note"><strong>${esc(tr.planCard.culturalTip)}:</strong> ${esc(place.culturalNote[state.lang])}</div>
        <div class="slot-footer">
          <div>
            ${canSwap ? `<button type="button" class="link-muted" data-swap="${esc(plan.id)}:${slotKey}">${esc(tr.planCard.swapBtn)}</button>` : ""}
            ${place.type === "restaurant" ? ` <button type="button" class="link-muted" data-reserve="${esc(place.id)}">${esc(tr.planCard.reserveMsgBtn)}</button>` : ""}
          </div>
          <div>
            <a class="link-muted" href="${esc(place.externalLinks.maps)}" target="_blank" rel="noopener noreferrer">Maps ↗</a>
            · <button type="button" class="link-muted" data-report="${esc(place.id)}">${esc(tr.planCard.reportBtn)}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDayPlans(container) {
    const tr = t();
    const { items, mode, relaxedLabels } = matchPlans();

    let banner = "";
    if (mode === "hard_zero") {
      banner = `<div class="notice-banner danger"><strong>${esc(tr.relaxed.hardZeroTitle)}</strong>${esc(tr.relaxed.hardZeroBody)}</div>`;
    } else if (mode === "relaxed") {
      banner = `<div class="notice-banner"><strong>${esc(tr.relaxed.bannerTitle)}</strong>${esc(tr.relaxed.hardSafeNote)} ${esc(tr.relaxed.relaxedPrefix)} <em>${esc(relaxedLabels.join(", "))}</em></div>`;
    }

    const bar = `
      <div class="results-bar">
        <div class="results-count">${esc(tr.results.plansCount(items.length))}</div>
        <select class="sort-select" id="sort-select" aria-label="Sort">
          <option value="recommended" ${state.sort === "recommended" ? "selected" : ""}>${esc(tr.results.sortRecommended)}</option>
          <option value="drive" ${state.sort === "drive" ? "selected" : ""}>${esc(tr.results.sortDrive)}</option>
          <option value="budget" ${state.sort === "budget" ? "selected" : ""}>${esc(tr.results.sortBudget)}</option>
        </select>
      </div>
    `;

    const cards = items.map(({ plan, slots, drive }) => {
      const lunch = placeById(slots.lunch);
      const isRain = !!state.rainActive[plan.id];
      const isSaved = state.savedPlans.includes(plan.id);
      const heroImg = (lunch && lunch.image) || "assets/garrotxa.jpg";
      return `
        <article class="plan-card" id="${esc(plan.id)}">
          <div class="plan-hero">
            <div class="plan-media">
              <img src="${esc(heroImg)}" alt="${esc(plan.title[state.lang])}" loading="lazy">
              <span class="plan-zone-pill">${esc(zoneName(plan.zone))}</span>
            </div>
            <div class="plan-head">
              <div>
                <div class="plan-title-row">
                  <h2>${esc(plan.title[state.lang])}</h2>
                  <button type="button" class="save-btn ${isSaved ? "saved" : ""}" data-save-plan="${esc(plan.id)}" aria-label="Save plan">${isSaved ? "♥" : "♡"}</button>
                </div>
                <p class="plan-subtitle">${esc(plan.subtitle[state.lang])}</p>
              </div>
              <div class="plan-metrics">
                <div class="metric-item">${esc(tr.planCard.totalDrive)}: <strong>${drive} min</strong></div>
                <div class="metric-item">${esc(tr.planCard.estBudget)}: <strong>~${lunch.estBudget4Pax[0]}–${lunch.estBudget4Pax[1]} €</strong></div>
              </div>
              <div class="plan-toolbar">
                <button type="button" class="btn btn-secondary btn-sm btn-rain ${isRain ? "active" : ""}" data-rain-toggle="${esc(plan.id)}">
                  ${isRain ? "☔ " + esc(tr.planCard.rainToggleOn) : esc(tr.planCard.rainToggleOff)}
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-share-plan="${esc(plan.id)}">${esc(tr.planCard.shareBtn)}</button>
                <button type="button" class="btn btn-secondary btn-sm" data-print="1">${esc(tr.planCard.printBtn)}</button>
              </div>
            </div>
          </div>
          <div class="itinerary-slots">
            ${renderSlotBox(plan, "morning", slots.morning, plan.scheduleTimes.morning)}
            ${renderSlotBox(plan, "lunch", slots.lunch, plan.scheduleTimes.lunch)}
            ${renderSlotBox(plan, "afternoon", slots.afternoon, plan.scheduleTimes.afternoon)}
          </div>
        </article>
      `;
    }).join("");

    container.innerHTML = banner + bar + `<div class="plans-list">${cards}</div>`;
  }

  function renderStays(container) {
    const tr = t();
    const cards = CATALOG.temporalOffers.map((o) => {
      const avLabel = tr.staysSection.availability[o.availabilityStatus];
      const avCls = o.availabilityStatus === "available" ? "badge-ok"
        : o.availabilityStatus === "limited" ? "badge-warn"
        : "badge-danger";
      return `
        <article class="item-card">
          <img src="${esc(o.image)}" alt="${esc(o.title[state.lang])}" loading="lazy">
          <div class="item-body">
            <div class="slot-badges">
              <span class="badge ${avCls}">${esc(avLabel)}</span>
              <span class="badge">${esc(zoneName(o.zone))}</span>
            </div>
            <h3>${esc(o.title[state.lang])}</h3>
            <div class="slot-meta">${esc(o.municipality)} · ${esc(o.validFrom)} → ${esc(o.validTo)}</div>
            <div class="price-tag">~${o.pricePackage} € <span class="slot-meta">(${o.minNights} ${state.lang === "ca" ? "nits" : "nights"} · ${o.minPax}–${o.maxPax} pax)</span></div>
            <ul class="footer-list">
              ${o.highlights[state.lang].map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
            <div class="slot-footer">
              <span class="badge">${esc(tr.planCard.bookingFriction[o.bookingFriction])}</span>
              <button type="button" class="btn btn-primary btn-sm" data-reserve-stay="${esc(o.id)}">${esc(tr.planCard.reserveMsgBtn)}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    container.innerHTML = `
      <section style="padding-top:26px">
        <p class="hero-eyebrow">${esc(tr.staysSection.eyebrow)}</p>
        <h1 style="font-family:var(--font-display);font-size:clamp(1.8rem,3.5vw,2.5rem);margin:0 0 8px;">${esc(tr.staysSection.title)}</h1>
        <p class="hero-subtitle">${esc(tr.staysSection.subtitle)}</p>
        <div class="cards-grid">${cards}</div>
      </section>
    `;
  }

  function renderCatalog(container) {
    const tr = t();
    const filtered = CATALOG.places.filter((p) => state.parsed.zone === "all" || p.zones.includes(state.parsed.zone));
    const cards = filtered.map((p) => `
      <article class="item-card">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
        <div class="item-body">
          <div class="slot-badges">
            <span class="badge">${esc(p.type)}</span>
            <span class="badge">${esc(p.municipality)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <p class="slot-meta" style="margin:0">${esc(p.editorialWhy[state.lang])}</p>
          <div class="slot-badges">${renderFreshnessBadge(p.verification)}</div>
          <div class="slot-footer">
            <a class="link-muted" href="${esc(p.externalLinks.maps)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
            <button type="button" class="link-muted" data-report="${esc(p.id)}">${esc(tr.planCard.reportBtn)}</button>
          </div>
        </div>
      </article>
    `).join("");
    container.innerHTML = `
      <div class="results-bar"><div class="results-count">${esc(tr.results.placesCount(filtered.length))}</div></div>
      <div class="cards-grid">${cards}</div>
    `;
  }

  function renderFooter() {
    const tr = t();
    document.getElementById("footer-note").textContent = tr.footer.note;
    document.getElementById("footer-culture-title").textContent = tr.footer.cultureTitle;
    document.getElementById("footer-culture-list").innerHTML = tr.footer.cultureItems.map((i) => `<li>${esc(i)}</li>`).join("");
  }

  function render() {
    renderHeader();
    renderHeroAndWizard();
    const main = document.getElementById("main-content");
    if (state.tab === "stays") renderStays(main);
    else if (state.tab === "catalog") renderCatalog(main);
    else renderDayPlans(main);
    renderFooter();
  }

  // --- MODALS ---
  function openSwapModal(planId, slotKey) {
    const tr = t();
    const plan = CATALOG.planTemplates.find((p) => p.id === planId);
    if (!plan) return;
    const currentSlots = resolvePlanSlots(plan);
    const options = (plan.swapOptions[slotKey] || []).filter((id) => id !== currentSlots[slotKey]);
    state.activeSwap = { planId, slotKey };

    document.getElementById("modal-body").innerHTML = `
      <h3>${esc(tr.modals.swapTitle)}</h3>
      <p class="modal-subtitle">${esc(tr.modals.swapSubtitle)}</p>
      ${options.map((id) => {
        const p = placeById(id);
        const drive = slotKey === "lunch"
          ? getDriveMin(currentSlots.morning, id) + getDriveMin(id, currentSlots.afternoon)
          : getDriveMin(id, currentSlots.lunch);
        return `
          <div class="swap-option">
            <div>
              <strong>${esc(p.name)}</strong>
              <div class="slot-meta">${esc(p.municipality)} · ${drive} min ${state.lang === "ca" ? "en cotxe" : "drive"}</div>
              <div class="slot-meta">${esc(p.editorialWhy[state.lang])}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-confirm-swap="${esc(id)}">${esc(tr.modals.selectSwap)}</button>
          </div>
        `;
      }).join("")}
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-close-modal="1">${esc(tr.modals.close)}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").hidden = false;
  }

  function buildCatalanReserveMsg(targetName, adults, kids, highchair, diet) {
    const parts = [`Bona tarda, voldríem consultar disponibilitat per a ${targetName}.`];
    parts.push(`Som ${adults} adult${adults == 1 ? "" : "s"}${kids > 0 ? ` i ${kids} nen${kids == 1 ? "" : "s"}` : ""}${highchair ? " (necessitaríem trona)" : ""}.`);
    if (diet && diet.trim()) parts.push(`Important sobre dietes/al·lèrgies: ${diet.trim()}.`);
    parts.push("Moltes gràcies!");
    return parts.join(" ");
  }

  function openReserveModal(name, defaultDiet) {
    const tr = t();
    document.getElementById("modal-body").innerHTML = `
      <h3>${esc(tr.modals.reserveTitle)}</h3>
      <p class="modal-subtitle">${esc(tr.modals.reserveSubtitle)}</p>
      <div class="form-grid">
        <div class="field"><label for="res-adults">${esc(tr.modals.adults)}</label><input id="res-adults" type="number" min="1" max="30" value="2"></div>
        <div class="field"><label for="res-kids">${esc(tr.modals.kids)}</label><input id="res-kids" type="number" min="0" max="20" value="2"></div>
      </div>
      <div class="field">
        <label><input id="res-hc" type="checkbox" checked> ${esc(tr.modals.highchair)}</label>
      </div>
      <div class="field">
        <label for="res-diet">${esc(tr.modals.dietNote)}</label>
        <input id="res-diet" type="text" value="${esc(defaultDiet || "")}" placeholder="ex: 1 persona celíaca, sense porc">
      </div>
      <div class="preview-box" id="res-preview"></div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-close-modal="1">${esc(tr.modals.close)}</button>
        <button type="button" class="btn btn-primary btn-sm" id="res-copy-btn">${esc(tr.modals.copyMsg)}</button>
      </div>
    `;
    const updatePreview = () => {
      const a = document.getElementById("res-adults").value || 2;
      const k = document.getElementById("res-kids").value || 0;
      const hc = document.getElementById("res-hc").checked;
      const d = document.getElementById("res-diet").value;
      document.getElementById("res-preview").textContent = buildCatalanReserveMsg(name, a, k, hc, d);
    };
    ["res-adults", "res-kids", "res-hc", "res-diet"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updatePreview);
    });
    updatePreview();
    document.getElementById("res-copy-btn").addEventListener("click", async () => {
      const txt = document.getElementById("res-preview").textContent;
      try { await navigator.clipboard.writeText(txt); } catch {}
      toast(tr.modals.copied);
    });
    document.getElementById("modal-backdrop").hidden = false;
  }

  function openReportModal(placeId) {
    const tr = t();
    const p = placeById(placeId);
    document.getElementById("modal-body").innerHTML = `
      <h3>${esc(tr.modals.reportTitle)}</h3>
      <p class="modal-subtitle"><strong>${esc(p ? p.name : placeId)}</strong> — ${esc(tr.modals.reportSubtitle)}</p>
      <div class="field">
        <label for="rep-reason">${esc(tr.modals.reportReason)}</label>
        <select id="rep-reason">
          ${tr.modals.reportReasons.map((r) => `<option>${esc(r)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="rep-notes">${esc(tr.modals.reportNotes)}</label>
        <textarea id="rep-notes" rows="3"></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-close-modal="1">${esc(tr.modals.close)}</button>
        <button type="button" class="btn btn-primary btn-sm" id="rep-submit">${esc(tr.modals.reportSubmit)}</button>
      </div>
    `;
    document.getElementById("rep-submit").addEventListener("click", () => {
      document.getElementById("modal-backdrop").hidden = true;
      toast(tr.modals.reportDone);
    });
    document.getElementById("modal-backdrop").hidden = false;
  }

  // --- EVENTS ---
  document.addEventListener("click", async (e) => {
    const target = e.target.closest("button");
    if (!target) {
      if (e.target.id === "modal-backdrop") e.target.hidden = true;
      return;
    }

    if (target.dataset.navTab) {
      state.tab = target.dataset.navTab;
      render();
      return;
    }
    if (target.dataset.lang) {
      state.lang = target.dataset.lang;
      document.documentElement.lang = state.lang;
      render();
      return;
    }
    if (target.dataset.unit) {
      state.units = target.dataset.unit;
      render();
      return;
    }
    if (target.dataset.tfmt) {
      state.timeFmt = target.dataset.tfmt;
      render();
      return;
    }
    if (target.id === "search-btn") {
      const val = document.getElementById("search-input").value.trim();
      state.query = val;
      if (val) state.parsed = parseFreeText(val);
      render();
      return;
    }
    if (target.dataset.example) {
      const val = target.dataset.example;
      document.getElementById("search-input").value = val;
      state.query = val;
      state.parsed = parseFreeText(val);
      render();
      return;
    }
    if (target.id === "wizard-toggle-btn") {
      state.wizardOpen = !state.wizardOpen;
      renderHeroAndWizard();
      return;
    }
    if (target.dataset.wizGroup) {
      state.parsed.group = target.dataset.wizGroup;
      render();
      return;
    }
    if (target.dataset.wizZone) {
      state.parsed.zone = target.dataset.wizZone;
      render();
      return;
    }
    if (target.dataset.wizPrio) {
      const k = target.dataset.wizPrio;
      const isHard = ["celiac_safe", "halal_certified", "stroller_urban", "car_free"].includes(k);
      const list = isHard ? state.parsed.hard : state.parsed.soft;
      const idx = list.indexOf(k);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(k);
      render();
      return;
    }
    if (target.id === "wiz-reset" || target.id === "clear-all-chips") {
      state.parsed = { group: "all", zone: "all", maxWalkMin: null, hard: [], soft: [] };
      document.getElementById("search-input").value = "";
      render();
      return;
    }
    if (target.id === "wiz-apply") {
      state.wizardOpen = false;
      render();
      return;
    }
    if (target.dataset.removeChip) {
      const key = target.dataset.removeChip;
      if (key === "group") state.parsed.group = "all";
      else if (key === "zone") state.parsed.zone = "all";
      else if (key === "maxWalkMin") state.parsed.maxWalkMin = null;
      else if (key.startsWith("hard:")) state.parsed.hard = state.parsed.hard.filter((x) => x !== key.slice(5));
      else if (key.startsWith("soft:")) state.parsed.soft = state.parsed.soft.filter((x) => x !== key.slice(5));
      render();
      return;
    }
    if (target.dataset.rainToggle) {
      const id = target.dataset.rainToggle;
      state.rainActive[id] = !state.rainActive[id];
      render();
      return;
    }
    if (target.dataset.savePlan) {
      const id = target.dataset.savePlan;
      const idx = state.savedPlans.indexOf(id);
      if (idx >= 0) state.savedPlans.splice(idx, 1);
      else state.savedPlans.push(id);
      persistSaved();
      render();
      return;
    }
    if (target.dataset.swap) {
      const [planId, slotKey] = target.dataset.swap.split(":");
      openSwapModal(planId, slotKey);
      return;
    }
    if (target.dataset.confirmSwap && state.activeSwap) {
      const { planId, slotKey } = state.activeSwap;
      state.customSlots[planId] = state.customSlots[planId] || {};
      state.customSlots[planId][slotKey] = target.dataset.confirmSwap;
      document.getElementById("modal-backdrop").hidden = true;
      render();
      return;
    }
    if (target.dataset.reserve) {
      const p = placeById(target.dataset.reserve);
      const defaultDiet = state.parsed.hard.includes("celiac_safe") ? "1 persona celíaca (cuina dedicada)" : "";
      openReserveModal(p ? p.name : "Restaurant", defaultDiet);
      return;
    }
    if (target.dataset.reserveStay) {
      const o = CATALOG.temporalOffers.find((x) => x.id === target.dataset.reserveStay);
      openReserveModal(o ? o.title.ca : "Masia", "");
      return;
    }
    if (target.dataset.report) {
      openReportModal(target.dataset.report);
      return;
    }
    if (target.dataset.sharePlan) {
      const plan = CATALOG.planTemplates.find((p) => p.id === target.dataset.sharePlan);
      const slots = resolvePlanSlots(plan);
      const summary = `${plan.title[state.lang]}\n` +
        `• ${formatTime(plan.scheduleTimes.morning)} — ${placeById(slots.morning).name}\n` +
        `• ${formatTime(plan.scheduleTimes.lunch)} — ${placeById(slots.lunch).name}\n` +
        `• ${formatTime(plan.scheduleTimes.afternoon)} — ${placeById(slots.afternoon).name}\n` +
        `(${totalPlanDrive(slots)} min ${state.lang === "ca" ? "en cotxe total" : "total drive"})`;
      try { await navigator.clipboard.writeText(summary); } catch {}
      toast(t().modals.copied);
      return;
    }
    if (target.dataset.print) {
      window.print();
      return;
    }
    if (target.dataset.closeModal) {
      document.getElementById("modal-backdrop").hidden = true;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "sort-select") {
      state.sort = e.target.value;
      render();
    }
  });

  document.getElementById("search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      state.query = e.target.value.trim();
      if (state.query) state.parsed = parseFreeText(state.query);
      render();
    }
  });

  render();
})();
