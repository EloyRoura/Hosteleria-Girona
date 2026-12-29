/**
 * Girona Cura — Arquitectura i18n (Fase 1: CA + EN)
 * Preparada per afegir ES, FR, NL, DE només afegint un bloc de claus.
 */
window.GIRONA_I18N = {
  ca: {
    brand: "Girona Cura",
    tagline: "Plans verificats. Sense soroll.",
    zoneBadge: "Zona zero: Garrotxa · Pla de l'Estany",
    nav: {
      dayPlans: "Sortides de dia",
      stays: "Estades i Cap d'Any",
      catalog: "Tots els llocs",
      saved: "Desats"
    },
    controls: {
      langLabel: "Idioma",
      unitsKm: "km",
      unitsMi: "mi",
      time24: "24h",
      time12: "AM/PM",
      offlineTip: "Mode offline-light"
    },
    hero: {
      eyebrow: "Planificador curat · Fase 1",
      title: "Dissenya el teu dia a Girona, a mida del teu grup.",
      subtitle: "Rutes reals, cuines honestes i activitats verificades. Explica'ns què et ve de gust en text lliure o tria en tres tocs.",
      searchPlaceholder: "Ex: dinar de brasa a la Garrotxa, ruta fàcil de 45 min amb nens i celíac...",
      searchBtn: "Trobar plans",
      examplesLabel: "Prova una cerca:",
      examples: [
        "Carn a la brasa a la Garrotxa i ruta de 45 min amb nens",
        "Passeig amb cotxet urbà vora l'estany i dinar tranquil",
        "Granja amb nens, sense porc i cuina oberta aviat",
        "Pla amb opció celíaca segura i llar de foc"
      ]
    },
    wizard: {
      toggleOpen: "Assistent en 3 tocs",
      toggleClose: "Tanca assistent",
      step1: "1. Amb qui vas?",
      step2: "2. Quina zona / paisatge?",
      step3: "3. Què prioritzes avui?",
      applyBtn: "Veure plans adaptats",
      resetBtn: "Neteja filtres",
      groups: {
        all: "Qualsevol grup",
        baby_0_3: "Nadons (0–3 anys)",
        kids_4_10: "Nens (4–10 anys)",
        multigen: "Multigeneracional (avis + nens)",
        couple: "Parella / Tranquil",
        friends: "Grup / Celebració",
        dog: "Amb gos"
      },
      zones: {
        all: "Tota la zona zero",
        zona_volcanica: "Zona Volcànica (Garrotxa)",
        estany_banyoles: "Pla de l'Estany (Banyoles)",
        emporda_interior: "Empordà interior (extensió)"
      },
      priorities: {
        brasa: "Carn a la brasa",
        stroller_urban: "Apte cotxet urbà",
        continuous_kitchen: "Horari flexible / cuina oberta",
        celiac_safe: "Celíac segur (cuina dedicada)",
        no_pork: "Sense porc",
        halal_certified: "Halal certificat",
        car_free: "Sense cotxe",
        rain_backup: "Amb Pla B si plou"
      }
    },
    chips: {
      understood: "Què he entès:",
      hardLabel: "Innegociable",
      softLabel: "Preferència",
      clearAll: "Esborra-ho tot",
      none: "Mostrant tota la selecció curada de la zona zero."
    },
    relaxed: {
      bannerTitle: "No tenim cap pla amb absolutament tots els criteris exactes.",
      hardSafeNote: "No hem relaxat mai les teves restriccions dures de seguretat/accessibilitat.",
      relaxedPrefix: "Hem flexibilitzat:",
      hardZeroTitle: "Cap resultat compleix les restriccions innegociables",
      hardZeroBody: "Per seguretat (al·lèrgies, halal certificat, accessibilitat o mobilitat sense cotxe), mai mostrem opcions que no les compleixin realment."
    },
    results: {
      plansCount: (n) => `${n} ${n === 1 ? "pla modular verificat" : "plans modulars verificats"}`,
      placesCount: (n) => `${n} ${n === 1 ? "lloc verificat" : "llocs verificats"}`,
      staysCount: (n) => `${n} ${n === 1 ? "oferta estacional" : "ofertes estacionals"}`,
      sortRecommended: "Millor encaix",
      sortDrive: "Menys cotxe",
      sortBudget: "Pressupost més baix"
    },
    planCard: {
      totalDrive: "En cotxe entre punts",
      estBudget: "Pressupost estimat grup (4 pers.)",
      rainToggleOn: "Veient Pla B (pluja)",
      rainToggleOff: "I si plou? (Pla B)",
      swapBtn: "Canvia peça",
      openDetail: "Veure itinerari complet",
      reserveMsgBtn: "Missatge reserva (CA)",
      shareBtn: "Copia resum WhatsApp",
      printBtn: "Imprimeix / Offline",
      groupDurationNote: (adult, group, label) => `${adult} min adult → ~${group} min (${label})`,
      verifiedPrefix: "Verificat fa",
      daysAgo: "dies",
      oldWarning: "Dada antiga: confirma abans d'anar",
      culturalTip: "Nota local",
      bookingFriction: {
        online_instant: "Reserva online instantània",
        whatsapp_email: "WhatsApp / Email (<24h)",
        phone_only: "Només telèfon",
        walk_in: "Sense reserva"
      },
      kitchenHours: "Cuina",
      lastOrder: "Última comanda",
      venueHours: "Local",
      shifts: "Torns",
      editorialTitle: "Per què és a la selecció",
      externalLinks: "Verifica externament",
      reportBtn: "Reporta un canvi"
    },
    staysSection: {
      eyebrow: "Col·lecció estacional separada",
      title: "Estades, masies i Cap d'Any",
      subtitle: "Les celebracions de grup es reserven amb mesos d'antelació. Per això les mostrem separades de les sortides de dia, amb disponibilitat i mínim de nits reals.",
      minNights: "Mínim nits",
      pax: "Capacitat",
      deadline: "Reserva abans del",
      availability: {
        available: "Disponible",
        limited: "Últimes places",
        waitlist: "Llista d'espera",
        sold_out: "Exhaurit",
        tbc: "Per confirmar"
      }
    },
    modals: {
      swapTitle: "Canvia aquesta peça del pla",
      swapSubtitle: "Només mostrem alternatives compatibles i verificades amb temps reals per carretera.",
      selectSwap: "Tria aquesta alternativa",
      reserveTitle: "Missatge de reserva llest en català",
      reserveSubtitle: "Supera la barrera telefònica: adapta el grup, copia el missatge i envia'l per WhatsApp o Email.",
      adults: "Adults",
      kids: "Nens",
      highchair: "Trona",
      dietNote: "Dietes / al·lèrgies",
      copyMsg: "Copia missatge",
      copied: "Copiat al porta-retalls!",
      reportTitle: "Reporta un canvi sense registre",
      reportSubtitle: "Ens ajuda a mantenir la guia viva. La nostra política pausa qualsevol lloc amb 2 incidències verificades.",
      reportReason: "Què ha canviat?",
      reportReasons: [
        "Tancat avui / tancat definitivament",
        "Horari de cuina incorrecte",
        "Protocol d'al·lèrgies o preu diferent",
        "Camí tallat / no apte cotxet",
        "Canvi de propietari"
      ],
      reportNotes: "Detall breu (opcional)",
      reportSubmit: "Enviar avís",
      reportDone: "Gràcies! Hem registrat el teu avís per revisar-lo.",
      close: "Tanca"
    },
    sources: {
      owner_confirmed: "Confirmat pel local",
      editor_visited: "Visitat per l'equip",
      phone_verified: "Verificat per telèfon",
      official_web: "Web oficial",
      user_report: "Avís d'usuari"
    },
    gluten: {
      dedicated_kitchen_celiac_safe: "Cuina dedicada (celíac segur)",
      protocols_documented: "Protocols documentats",
      modifiable_dishes_cross_risk: "Plats adaptables (risc creuat)",
      none: "Sense opció sense gluten"
    },
    halal: {
      certified_halal: "Halal certificat",
      halal_supplier_unverified: "Proveïdor halal (no certificat)",
      no_pork_options: "Opcions sense porc",
      veg_only_fallback: "Només alternativa vegetariana",
      cross_contamination_risk: "Risc de contaminació creuada"
    },
    kitchenType: {
      full_hot_menu: "Cuina calenta ininterrompuda",
      limited_cold_tapas_only: "Només tapes fredes fora d'hores",
      bar_coffee_only: "Només bar / cafè"
    },
    footer: {
      note: "Girona Cura · Prototip Fase 1 (v3). Sense scraping, sense rànquings de pagament, dades verificades amb data de caducitat.",
      cultureTitle: "Guia ràpida de costums locals",
      cultureItems: [
        "Els dinars de diumenge solen durar 2–3 hores (sobretaula).",
        "L'aigua de l'aixeta és gratuïta per llei (Llei 7/2022) excepte avisos rurals.",
        "La propina és opcional i agraïda, mai obligatòria.",
        "En zones com la Fageda hi pot no haver cobertura: usa el mode imprimible/offline."
      ]
    }
  },
  en: {
    brand: "Girona Cura",
    tagline: "Verified plans. Zero noise.",
    zoneBadge: "Launch zone: Garrotxa · Pla de l'Estany",
    nav: {
      dayPlans: "Day plans",
      stays: "Stays & NYE",
      catalog: "All places",
      saved: "Saved"
    },
    controls: {
      langLabel: "Language",
      unitsKm: "km",
      unitsMi: "mi",
      time24: "24h",
      time12: "AM/PM",
      offlineTip: "Offline-light mode"
    },
    hero: {
      eyebrow: "Curated planner · Phase 1",
      title: "Shape your day in Girona around your group.",
      subtitle: "Real road times, honest kitchens, and verified places. Describe what you feel like in plain English or pick in three taps.",
      searchPlaceholder: "e.g. wood-fired grill in Garrotxa, easy 45 min walk with kids and celiac safe...",
      searchBtn: "Find plans",
      examplesLabel: "Try a search:",
      examples: [
        "Wood-fired meat in Garrotxa and 45 min easy walk with kids",
        "Urban stroller walk by the lake and calm lunch",
        "Farm visit with kids, no pork and early lunch",
        "Celiac safe meal with a fireplace"
      ]
    },
    wizard: {
      toggleOpen: "3-tap assistant",
      toggleClose: "Close assistant",
      step1: "1. Who are you going with?",
      step2: "2. Which area / landscape?",
      step3: "3. What matters most today?",
      applyBtn: "Show tailored plans",
      resetBtn: "Reset filters",
      groups: {
        all: "Any group",
        baby_0_3: "Babies / toddlers (0–3)",
        kids_4_10: "Kids (4–10)",
        multigen: "Multigenerational",
        couple: "Couple / Quiet",
        friends: "Group / Celebration",
        dog: "With dog"
      },
      zones: {
        all: "Full launch zone",
        zona_volcanica: "Volcanic Zone (Garrotxa)",
        estany_banyoles: "Lake Banyoles (Pla de l'Estany)",
        emporda_interior: "Inland Empordà (preview)"
      },
      priorities: {
        brasa: "Wood-fired grill",
        stroller_urban: "Urban stroller friendly",
        continuous_kitchen: "Flexible / continuous kitchen",
        celiac_safe: "Celiac safe (dedicated)",
        no_pork: "No pork options",
        halal_certified: "Certified halal",
        car_free: "No car needed",
        rain_backup: "Has rain Plan B"
      }
    },
    chips: {
      understood: "What I understood:",
      hardLabel: "Must-have",
      softLabel: "Preference",
      clearAll: "Clear all",
      none: "Showing the full curated selection for our launch zone."
    },
    relaxed: {
      bannerTitle: "No plan matches every single preference exactly.",
      hardSafeNote: "We never silently relax safety or accessibility hard constraints.",
      relaxedPrefix: "Relaxed:",
      hardZeroTitle: "No verified matches for your hard constraints",
      hardZeroBody: "For safety (allergies, certified halal, accessibility or car-free access), we never show options that do not truly qualify."
    },
    results: {
      plansCount: (n) => `${n} verified modular ${n === 1 ? "plan" : "plans"}`,
      placesCount: (n) => `${n} verified ${n === 1 ? "place" : "places"}`,
      staysCount: (n) => `${n} seasonal ${n === 1 ? "offer" : "offers"}`,
      sortRecommended: "Best match",
      sortDrive: "Least driving",
      sortBudget: "Lowest budget"
    },
    planCard: {
      totalDrive: "Driving between stops",
      estBudget: "Est. group budget (4 people)",
      rainToggleOn: "Showing Plan B (rain)",
      rainToggleOff: "Rainy day? (Plan B)",
      swapBtn: "Swap stop",
      openDetail: "Full itinerary",
      reserveMsgBtn: "Booking message (CA)",
      shareBtn: "Copy WhatsApp summary",
      printBtn: "Print / Offline",
      groupDurationNote: (adult, group, label) => `${adult} min adult → ~${group} min (${label})`,
      verifiedPrefix: "Verified",
      daysAgo: "days ago",
      oldWarning: "Older data: confirm before going",
      culturalTip: "Local note",
      bookingFriction: {
        online_instant: "Instant online booking",
        whatsapp_email: "WhatsApp / Email (<24h)",
        phone_only: "Phone only",
        walk_in: "No booking needed"
      },
      kitchenHours: "Kitchen",
      lastOrder: "Last order",
      venueHours: "Venue",
      shifts: "Seatings",
      editorialTitle: "Why it is in our selection",
      externalLinks: "Verify externally",
      reportBtn: "Report a change"
    },
    staysSection: {
      eyebrow: "Separate seasonal collection",
      title: "Farmhouses, stays & New Year's Eve",
      subtitle: "Group celebrations book months ahead, so we keep them separate from day plans with real availability status and minimum nights.",
      minNights: "Min nights",
      pax: "Capacity",
      deadline: "Book before",
      availability: {
        available: "Available",
        limited: "Last dates",
        waitlist: "Waitlist",
        sold_out: "Sold out",
        tbc: "TBC"
      }
    },
    modals: {
      swapTitle: "Swap this stop in your plan",
      swapSubtitle: "Only compatible, verified alternatives with real road travel times are shown.",
      selectSwap: "Choose alternative",
      reserveTitle: "Ready-to-send booking message in Catalan",
      reserveSubtitle: "Skip the phone barrier: customize your group, copy the message, and send via WhatsApp or Email.",
      adults: "Adults",
      kids: "Children",
      highchair: "Highchair",
      dietNote: "Diets / allergies",
      copyMsg: "Copy message",
      copied: "Copied to clipboard!",
      reportTitle: "Report a change (no account needed)",
      reportSubtitle: "Helps keep the guide trustworthy. Two verified issues pause a listing automatically.",
      reportReason: "What changed?",
      reportReasons: [
        "Closed today / permanently closed",
        "Wrong kitchen hours",
        "Allergy protocol or price changed",
        "Trail closed / not stroller safe",
        "New owner"
      ],
      reportNotes: "Short note (optional)",
      reportSubmit: "Send report",
      reportDone: "Thank you! Your report is queued for review.",
      close: "Close"
    },
    sources: {
      owner_confirmed: "Confirmed by owner",
      editor_visited: "Visited by our team",
      phone_verified: "Phone verified",
      official_web: "Official website",
      user_report: "User report"
    },
    gluten: {
      dedicated_kitchen_celiac_safe: "Dedicated kitchen (celiac safe)",
      protocols_documented: "Documented protocols",
      modifiable_dishes_cross_risk: "Adaptable dishes (cross-contact risk)",
      none: "No gluten-free option"
    },
    halal: {
      certified_halal: "Certified halal",
      halal_supplier_unverified: "Halal supplier (uncertified)",
      no_pork_options: "No-pork options",
      veg_only_fallback: "Vegetarian fallback only",
      cross_contamination_risk: "Cross-contamination risk"
    },
    kitchenType: {
      full_hot_menu: "Continuous hot kitchen",
      limited_cold_tapas_only: "Cold tapas only off-peak",
      bar_coffee_only: "Bar / coffee only"
    },
    footer: {
      note: "Girona Cura · Phase 1 Prototype (v3). No scraping, no paid rankings, verified data with freshness expiry.",
      cultureTitle: "Quick guide to local customs",
      cultureItems: [
        "Sunday lunches often last 2–3 hours (relaxed sobremesa).",
        "Tap water is free by law (Spain Law 7/2022) unless noted in remote rural spots.",
        "Tipping is optional and appreciated, never mandatory.",
        "Cell signal can drop in volcanic forests like La Fageda: use Print / Offline mode."
      ]
    }
  }
};
