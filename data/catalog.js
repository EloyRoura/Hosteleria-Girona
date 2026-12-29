/**
 * Girona Cura — Model de dades en 5 capes (Fase 1, v3)
 * 1) zones experiencials (many-to-many)
 * 2) travelMatrix (temps reals aproximats per carretera, mai en línia recta)
 * 3) places (Entity / Place + RouteGeometry simplificada + provenance/TTL + enums dietètics)
 * 4) temporalOffers (esdeveniments i estades de temporada separades)
 * 5) planTemplates (receptes modulars amb swaps compatibles i Pla B si plou)
 */
window.GIRONA_CATALOG = {
  taxonomyVersion: "1.0.0",
  today: "2026-12-29",

  zones: [
    {
      id: "zona_volcanica",
      name: { ca: "Zona Volcànica (Garrotxa)", en: "Volcanic Zone (Garrotxa)" },
      comarques: ["Garrotxa"]
    },
    {
      id: "estany_banyoles",
      name: { ca: "Pla de l'Estany (Banyoles)", en: "Lake Banyoles (Pla de l'Estany)" },
      comarques: ["Pla de l'Estany"]
    },
    {
      id: "emporda_interior",
      name: { ca: "Empordà interior (extensió)", en: "Inland Empordà (preview)" },
      comarques: ["Baix Empordà"]
    }
  ],

  groupDurationFactor: {
    all: 1.0,
    baby_0_3: 1.45,
    kids_4_10: 1.55,
    multigen: 1.4,
    couple: 1.0,
    friends: 1.0,
    dog: 1.1
  },

  // Temps reals estimats en cotxe (minuts) entre punts d'accés
  travelMatrix: {
    "r-fageda-brasa": { "w-fageda-plana": 6, "w-croscat-curt": 8, "a-granja-santa-pau": 11, "a-museu-volcans": 14, "r-olivar-sense-porc": 12, "r-can-llar": 15 },
    "r-olivar-sense-porc": { "w-fageda-plana": 10, "w-croscat-curt": 7, "a-granja-santa-pau": 6, "a-museu-volcans": 16, "r-fageda-brasa": 12, "r-can-llar": 19 },
    "r-can-llar": { "w-fageda-plana": 13, "w-croscat-curt": 17, "a-granja-santa-pau": 19, "a-museu-volcans": 8, "r-banyoles-estany": 22 },
    "r-banyoles-estany": { "w-estany-plana": 4, "w-estunes-facil": 11, "a-barca-estany": 3, "a-museu-darder": 5, "r-can-celiac": 8 },
    "r-can-celiac": { "w-estany-plana": 7, "w-estunes-facil": 9, "a-barca-estany": 8, "a-museu-darder": 6, "r-banyoles-estany": 8 },
    "r-emporda-brasa": { "w-emporda-poble": 5, "a-granja-emporda": 12 }
  },

  places: [
    // --- RESTAURANTS ---
    {
      id: "r-fageda-brasa",
      type: "restaurant",
      name: "Masia Els Fogons de la Fageda",
      municipality: "Santa Pau",
      zones: ["zona_volcanica"],
      image: "assets/brasa.jpg",
      tags: ["brasa", "fireplace", "garden", "kids_4_10", "baby_0_3", "multigen", "friends", "dog"],
      specialty: {
        ca: "Carn a la brasa d'alzina i fesols de Santa Pau",
        en: "Oak-wood grilled meats and local Santa Pau beans"
      },
      signatureDish: {
        original: "Botifarra amb mongetes i all i oli",
        explain: {
          ca: "Embotit artesanal a la brasa amb fesols locals de temporada.",
          en: "Artisan grilled pork sausage served with prized local white beans."
        }
      },
      editorialWhy: {
        ca: "Brasa autèntica feta amb llenya d'alzina, era tancada on els nens poden córrer segurs i tracte molt proper sense presses.",
        en: "Authentic oak-fire grill, enclosed stone yard where kids roam safely, and unhurried local hospitality."
      },
      hours: {
        venue: "12:00 – 17:30",
        kitchen: "13:00 – 15:45",
        lastOrder: "15:15",
        shifts: "13:00 / 15:00",
        continuousKitchen: "limited_cold_tapas_only"
      },
      diets: {
        gluten: "protocols_documented",
        halal: "no_pork_options",
        vegetarian: true,
        vegan: false,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: true,
        wheelchair: true,
        carFree: false,
        highchair: true,
        changingTable: "inclusive",
        noiseLevel: "lively_family",
        parkingEasy: true,
        languages: ["ca", "es", "en", "fr"]
      },
      bookingFriction: "whatsapp_email",
      estBudget4Pax: [115, 145],
      culturalNote: {
        ca: "Diumenge el servei és tranquil (2–3 h de sobretaula). El pa amb tomàquet s'inclou al menú de grup.",
        en: "Sunday lunch is leisurely (2–3h including coffee). Bread with tomato (pa amb tomàquet) is included on group menus."
      },
      verification: {
        source: "owner_confirmed",
        verifiedAt: "2026-12-17",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Santa+Pau+Garrotxa+restaurant",
        web: "https://www.turismegarrotxa.com"
      }
    },
    {
      id: "r-olivar-sense-porc",
      type: "restaurant",
      name: "La Taula Volcànica",
      municipality: "Olot",
      zones: ["zona_volcanica"],
      image: "assets/garrotxa.jpg",
      tags: ["brasa", "continuous_kitchen", "kids_4_10", "baby_0_3", "couple", "dog"],
      specialty: {
        ca: "Cuina de proximitat, verdures a la brasa i pollastre ecològic",
        en: "Farm-to-table cooking, charred seasonal vegetables and organic chicken"
      },
      signatureDish: {
        original: "Verduretes a la brasa amb romesco",
        explain: {
          ca: "Verdures locals rostides al foc amb salsa d'avellana i nyora.",
          en: "Wood-roasted local vegetables with Catalan hazelnut and pepper romesco."
        }
      },
      editorialWhy: {
        ca: "Cuina calenta oberta tot el dia (salva famílies que dinen a les 12:00 o a les 16:00), opcions clares sense porc i ambient tranquil.",
        en: "Continuous hot kitchen (ideal for 12:00 or 16:00 eaters), clear no-pork options, and a calm dining room."
      },
      hours: {
        venue: "11:30 – 22:00",
        kitchen: "12:00 – 21:00",
        lastOrder: "20:30",
        shifts: "Flexible",
        continuousKitchen: "full_hot_menu"
      },
      diets: {
        gluten: "modifiable_dishes_cross_risk",
        halal: "no_pork_options",
        vegetarian: true,
        vegan: true,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: true,
        wheelchair: true,
        carFree: true,
        highchair: true,
        changingTable: "inclusive",
        noiseLevel: "calm",
        parkingEasy: true,
        languages: ["ca", "es", "en", "fr"]
      },
      bookingFriction: "online_instant",
      estBudget4Pax: [95, 125],
      culturalNote: {
        ca: "No cal esperar a les 13:30: serveixen plats calents des de les 12:00. Aigua de l'aixeta filtrada gratuïta.",
        en: "No need to wait until 13:30: full hot kitchen runs from 12:00. Free filtered tap water is served."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-10",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Olot+Garrotxa+restaurant",
        web: "https://www.turismegarrotxa.com"
      }
    },
    {
      id: "r-can-llar",
      type: "restaurant",
      name: "Can Llar de Pedra",
      municipality: "Olot",
      zones: ["zona_volcanica"],
      image: "assets/cap_dany.jpg",
      tags: ["fireplace", "brasa", "celiac_safe", "couple", "multigen", "friends"],
      specialty: {
        ca: "Cuina de muntanya sense gluten i llar de foc d'hivern",
        en: "Dedicated gluten-free mountain kitchen and cozy stone fireplace"
      },
      signatureDish: {
        original: "Escudella barrejada sense gluten",
        explain: {
          ca: "Caldo tradicional d'hivern elaborat íntegrament en cuina separada.",
          en: "Traditional winter stew prepared completely in a dedicated gluten-free kitchen."
        }
      },
      editorialWhy: {
        ca: "Una de les poques cuines dedicades 100% sense gluten de la comarca, ideal per a famílies celíaques que volen menjar tranquil·les.",
        en: "One of the rare 100% dedicated gluten-free kitchens in the valley, giving celiac families complete peace of mind."
      },
      hours: {
        venue: "12:30 – 17:00",
        kitchen: "13:00 – 15:30",
        lastOrder: "15:00",
        shifts: "13:15 / 15:00",
        continuousKitchen: "bar_coffee_only"
      },
      diets: {
        gluten: "dedicated_kitchen_celiac_safe",
        halal: "veg_only_fallback",
        vegetarian: true,
        vegan: false,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: true,
        wheelchair: true,
        carFree: true,
        highchair: true,
        changingTable: "inclusive",
        noiseLevel: "calm",
        parkingEasy: true,
        languages: ["ca", "es", "en"]
      },
      bookingFriction: "phone_only",
      estBudget4Pax: [120, 155],
      culturalNote: {
        ca: "Només accepten reserves per telèfon. Usa el botó 'Missatge reserva (CA)' o truca entre 10:30 i 12:30.",
        en: "Phone-only reservations. Best to call between 10:30 and 12:30, or prepare your Catalan request note first."
      },
      verification: {
        source: "phone_verified",
        verifiedAt: "2026-12-05",
        ttlDays: 60,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Olot+restaurant+sense+gluten",
        web: "https://www.turismegarrotxa.com"
      }
    },
    {
      id: "r-banyoles-estany",
      type: "restaurant",
      name: "Terrassa de la Pesquera",
      municipality: "Banyoles",
      zones: ["estany_banyoles"],
      image: "assets/banyoles.jpg",
      tags: ["continuous_kitchen", "garden", "baby_0_3", "kids_4_10", "multigen", "couple", "dog"],
      specialty: {
        ca: "Arrossos de muntanya, plats per compartir i vistes a l'estany",
        en: "Mountain rice dishes, sharing plates and tranquil lake views"
      },
      signatureDish: {
        original: "Arròs melós de bolets de temporada",
        explain: {
          ca: "Arròs cremós amb bolets locals cuinat al moment per compartir.",
          en: "Creamy broth-rich rice cooked with seasonal local mushrooms for sharing."
        }
      },
      editorialWhy: {
        ca: "Situada a 3 minuts caminant del camí pla de l'estany. Ideal per arribar sense cotxe, aparcar cotxets i menjar en horari flexible.",
        en: "Just 3 minutes on foot from the flat lakeside path. Easy with strollers, car-free friendly, and flexible meal times."
      },
      hours: {
        venue: "09:30 – 21:30",
        kitchen: "12:00 – 20:30",
        lastOrder: "20:00",
        shifts: "Flexible",
        continuousKitchen: "full_hot_menu"
      },
      diets: {
        gluten: "protocols_documented",
        halal: "no_pork_options",
        vegetarian: true,
        vegan: true,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: true,
        wheelchair: true,
        carFree: true,
        highchair: true,
        changingTable: "inclusive",
        noiseLevel: "lively_family",
        parkingEasy: true,
        languages: ["ca", "es", "en", "fr"]
      },
      bookingFriction: "online_instant",
      estBudget4Pax: [100, 130],
      culturalNote: {
        ca: "A les taules exteriors pot haver-hi suplement de terrassa (1 €) si no s'agafa menú. Propina opcional.",
        en: "Outdoor lakefront tables may add a small €1 terrace fee for à la carte. Tipping is optional."
      },
      verification: {
        source: "owner_confirmed",
        verifiedAt: "2026-12-20",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Estany+de+Banyoles+restaurant",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "r-can-celiac",
      type: "restaurant",
      name: "El Rebost del Pla",
      municipality: "Porqueres",
      zones: ["estany_banyoles"],
      image: "assets/brasa.jpg",
      tags: ["brasa", "celiac_safe", "fireplace", "kids_4_10", "multigen"],
      specialty: {
        ca: "Brasa casolana amb carta 100% apta per a celíacs",
        en: "Homestyle grill with a 100% celiac-safe menu"
      },
      signatureDish: {
        original: "Xai a la brasa amb patata al caliu",
        explain: {
          ca: "Xai local rostit sobre brases i patata embolicada dins la cendra.",
          en: "Local lamb grilled over embers with ash-roasted whole potato."
        }
      },
      editorialWhy: {
        ca: "Cuina honesta i tracte familiar a 7 minuts de l'estany, amb forn i graella separats per evitar contaminació creuada.",
        en: "Honest cooking 7 minutes from the lake with dedicated grill and oven areas to prevent cross-contact."
      },
      hours: {
        venue: "12:30 – 17:00",
        kitchen: "13:00 – 15:45",
        lastOrder: "15:15",
        shifts: "13:00 / 15:00",
        continuousKitchen: "bar_coffee_only"
      },
      diets: {
        gluten: "dedicated_kitchen_celiac_safe",
        halal: "no_pork_options",
        vegetarian: true,
        vegan: false,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: true,
        wheelchair: true,
        carFree: false,
        highchair: true,
        changingTable: "inclusive",
        noiseLevel: "calm",
        parkingEasy: true,
        languages: ["ca", "es", "en"]
      },
      bookingFriction: "whatsapp_email",
      estBudget4Pax: [110, 138],
      culturalNote: {
        ca: "En caps de setmana convé reservar amb 5–7 dies d'antelació per assegurar taula interior vora la llar de foc.",
        en: "On weekends, book 5–7 days ahead to secure an indoor table near the fireplace."
      },
      verification: {
        source: "phone_verified",
        verifiedAt: "2026-09-12",
        ttlDays: 60, // Intencionadament antiga per mostrar el badge honest de frescor!
        confidence: "low"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Porqueres+Banyoles+restaurant",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "r-emporda-brasa",
      type: "restaurant",
      name: "Pati de Pedra Pals",
      municipality: "Pals",
      zones: ["emporda_interior"],
      image: "assets/emporda.jpg",
      tags: ["brasa", "garden", "couple", "kids_4_10", "friends"],
      specialty: {
        ca: "Brasa empordanesa i arròs de Pals en pati medieval",
        en: "Empordà grill and Pals rice inside a medieval stone courtyard"
      },
      signatureDish: {
        original: "Arròs de Pals a la cassola",
        explain: {
          ca: "Arròs de gra mitjà local cuit lentament en cassola de terrissa.",
          en: "Local medium-grain rice slowly simmered in a traditional clay pot."
        }
      },
      editorialWhy: {
        ca: "Avançament del futur corredor de l'Empordà interior: fora de l'aglomeració de primera línia de costa i amb producte excel·lent.",
        en: "Preview of our next corridor (inland Empordà): away from coastal crowds, deeply rooted in local produce."
      },
      hours: {
        venue: "12:30 – 17:00",
        kitchen: "13:00 – 15:45",
        lastOrder: "15:15",
        shifts: "13:15 / 15:00",
        continuousKitchen: "bar_coffee_only"
      },
      diets: {
        gluten: "protocols_documented",
        halal: "no_pork_options",
        vegetarian: true,
        vegan: false,
        healthyKidsMenu: true
      },
      logistics: {
        strollerUrban: false,
        wheelchair: false,
        carFree: false,
        highchair: true,
        changingTable: "basic",
        noiseLevel: "calm",
        parkingEasy: true,
        languages: ["ca", "es", "en", "fr"]
      },
      bookingFriction: "online_instant",
      estBudget4Pax: [125, 160],
      culturalNote: {
        ca: "El casc antic té carrers empedrats amb esglaons: recomanem portanadons en lloc de cotxet urbà.",
        en: "Old town lanes are cobbled with steps: a baby carrier works much better than an urban stroller."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-14",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Pals+Baix+Emporda+restaurant",
        web: "https://www.visitpals.com"
      }
    },

    // --- RUTES ---
    {
      id: "w-fageda-plana",
      type: "route",
      name: "Camí pla de la Fageda (tram curt)",
      municipality: "Santa Pau",
      zones: ["zona_volcanica"],
      image: "assets/garrotxa.jpg",
      tags: ["kids_4_10", "baby_0_3", "multigen", "couple", "dog"],
      durationAdultMin: 40,
      distanceKm: 2.4,
      elevationM: 25,
      plainDifficulty: {
        ca: "Molt fàcil (gairebé pla, equivalent a 2 pisos en total)",
        en: "Very easy (nearly flat, equal to ~2 flights of stairs)"
      },
      surface: "gravel_packed",
      strollerUrban: false,
      strollerAllTerrain: true,
      wheelchair: false,
      carFree: false,
      shadeLevel: "high",
      cellSignal: "low",
      editorialWhy: {
        ca: "Sender ample entre parets de pedra volcànica i faigs alts. Sempre amb ombra i zero complicació tècnica.",
        en: "Wide forest track bordered by volcanic stone walls and towering beech trees. Fully shaded and effortless."
      },
      culturalNote: {
        ca: "Aparcament de pagament regulat els caps de setmana. Porta aquesta fitxa desada perquè la cobertura mòbil falla dins el bosc.",
        en: "Paid regulated parking on weekends. Save/print this plan before entering—cell signal drops inside the forest."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-18",
        ttlDays: 180,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Fageda+d'en+Jorda+parking",
        web: "https://parcsnaturals.gencat.cat"
      }
    },
    {
      id: "w-croscat-curt",
      type: "route",
      name: "Mirador del Volcà Croscat (volta curta)",
      municipality: "Santa Pau",
      zones: ["zona_volcanica"],
      image: "assets/garrotxa.jpg",
      tags: ["kids_4_10", "couple", "friends", "dog"],
      durationAdultMin: 55,
      distanceKm: 3.6,
      elevationM: 85,
      plainDifficulty: {
        ca: "Fàcil (pujada suau, equivalent a uns 8 pisos)",
        en: "Easy (gentle climb, equal to ~8 flights of stairs)"
      },
      surface: "volcanic_dirt",
      strollerUrban: false,
      strollerAllTerrain: false,
      wheelchair: false,
      carFree: false,
      shadeLevel: "medium",
      cellSignal: "medium",
      editorialWhy: {
        ca: "Els nens flipen amb el tall de terra vermella i negra del volcà. Curt, molt visual i circular.",
        en: "Kids love seeing the exposed red and black volcanic cross-section. Short, vivid and circular."
      },
      culturalNote: {
        ca: "Calçat tancat recomanat per la grava volcànica. Respecteu els cordons de protecció de la gredera.",
        en: "Closed shoes recommended for volcanic grit. Stay behind protective ropes around the crater cut."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-15",
        ttlDays: 180,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Volca+Croscat+Garrotxa",
        web: "https://parcsnaturals.gencat.cat"
      }
    },
    {
      id: "w-estany-plana",
      type: "route",
      name: "Passeig pla de l'Estany i Pesqueres",
      municipality: "Banyoles",
      zones: ["estany_banyoles"],
      image: "assets/banyoles.jpg",
      tags: ["baby_0_3", "kids_4_10", "multigen", "couple", "dog"],
      durationAdultMin: 35,
      distanceKm: 2.2,
      elevationM: 5,
      plainDifficulty: {
        ca: "Totalment pla (apte per a cotxet urbà i cadira de rodes)",
        en: "Completely flat (urban stroller & wheelchair accessible)"
      },
      surface: "paved_compact",
      strollerUrban: true,
      strollerAllTerrain: true,
      wheelchair: true,
      carFree: true,
      shadeLevel: "high",
      cellSignal: "high",
      editorialWhy: {
        ca: "Camí ample vora l'aigua, bancs cada pocs metres, ombra d'arbres i passeres de fusta precioses per fer parades.",
        en: "Wide lakeside path, frequent benches, mature shade trees and historic wooden boathouses."
      },
      culturalNote: {
        ca: "Els gossos han d'anar lligats. Bona alternativa amb vent de tramuntana perquè queda resguardat.",
        en: "Dogs must stay on a leash. A great sheltered walk even on breezy days."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-21",
        ttlDays: 180,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Estany+de+Banyoles+Pesqueres",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "w-estunes-facil",
      type: "route",
      name: "Bosc de les Estunes (coves i esquerdes)",
      municipality: "Porqueres",
      zones: ["estany_banyoles"],
      image: "assets/garrotxa.jpg",
      tags: ["kids_4_10", "couple", "dog"],
      durationAdultMin: 40,
      distanceKm: 2.0,
      elevationM: 40,
      plainDifficulty: {
        ca: "Fàcil (terreny de bosc amb alguna arrel, millor motxilla)",
        en: "Easy (forest floor with occasional roots; carrier preferred)"
      },
      surface: "forest_roots",
      strollerUrban: false,
      strollerAllTerrain: false,
      wheelchair: false,
      carFree: false,
      shadeLevel: "high",
      cellSignal: "medium",
      editorialWhy: {
        ca: "Passadissos de roca calcària que fascinen els nens (llegendes de fades i goges) i mantenen la fresca.",
        en: "Limestone fissures steeped in Catalan fairy legends that spark kids' curiosity."
      },
      culturalNote: {
        ca: "En dies molt humits la pedra pot relliscar: recomanem bota o vamba amb bona sola.",
        en: "Limestone can be slippery after rain: grip-soled shoes recommended."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-08",
        ttlDays: 180,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Bosc+de+les+Estunes+Porqueres",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "w-emporda-poble",
      type: "route",
      name: "Volta suau pels carrers de Pals i mirador",
      municipality: "Pals",
      zones: ["emporda_interior"],
      image: "assets/emporda.jpg",
      tags: ["couple", "kids_4_10", "multigen"],
      durationAdultMin: 35,
      distanceKm: 1.6,
      elevationM: 35,
      plainDifficulty: {
        ca: "Fàcil amb empedrat i esglaons curts",
        en: "Easy with cobblestones and short steps"
      },
      surface: "cobblestone",
      strollerUrban: false,
      strollerAllTerrain: false,
      wheelchair: false,
      carFree: false,
      shadeLevel: "medium",
      cellSignal: "high",
      editorialWhy: {
        ca: "Un dels pobles medievals més fotografiats, millor visitar-lo al matí aviat o a l'hivern per gaudir-lo en pau.",
        en: "Iconic medieval sandstone village, best visited early morning or off-season for calm streets."
      },
      culturalNote: {
        ca: "El pàrquing exterior és gratuït fora de temporada d'estiu.",
        en: "Outer municipal parking is free outside peak summer months."
      },
      verification: {
        source: "editor_visited",
        verifiedAt: "2026-12-12",
        ttlDays: 180,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Pals+mirador+Josep+Pla",
        web: "https://www.visitpals.com"
      }
    },

    // --- ACTIVITATS I PLA B (INTERIOR / PLUJA) ---
    {
      id: "a-granja-santa-pau",
      type: "activity",
      name: "Visita a la Granja La Fageda / Masia animals",
      municipality: "Santa Pau",
      zones: ["zona_volcanica"],
      image: "assets/granja.jpg",
      tags: ["kids_4_10", "baby_0_3", "multigen", "rain_backup"],
      indoorBackup: true,
      durationAdultMin: 60,
      bookingFriction: "online_instant",
      editorialWhy: {
        ca: "Veure ovelles, cabres i vaques de prop amb explicació didàctica per a nens i espai cobert parcial si comença a ploure.",
        en: "Hands-on farm experience with sheep, goats and cows plus covered barn sections if it drizzles."
      },
      culturalNote: {
        ca: "Cal reservar sessió guiada abans d'anar; les places de cap de setmana s'esgoten sovint.",
        en: "Pre-booking your guided slot is required; weekend sessions frequently fill up."
      },
      verification: {
        source: "official_web",
        verifiedAt: "2026-12-19",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=granja+visita+Garrotxa+Santa+Pau",
        web: "https://www.turismegarrotxa.com"
      }
    },
    {
      id: "a-museu-volcans",
      type: "activity",
      name: "Espai Cràter (Museu interactiu dels volcans)",
      municipality: "Olot",
      zones: ["zona_volcanica"],
      image: "assets/cap_dany.jpg",
      tags: ["kids_4_10", "baby_0_3", "multigen", "couple", "rain_backup", "car_free"],
      indoorBackup: true,
      durationAdultMin: 75,
      bookingFriction: "online_instant",
      editorialWhy: {
        ca: "El millor Pla B si plou a la Garrotxa: maquetes interactives, audioguia en anglès/català i totalment accessible per a cotxets.",
        en: "The best rainy-day Plan B in Garrotxa: interactive volcano exhibits, EN/CA audio, and fully stroller accessible."
      },
      culturalNote: {
        ca: "Tanca els dilluns no festius. Aparcament gratuït a pocs minuts caminant.",
        en: "Closed non-holiday Mondays. Free parking a short walk away."
      },
      verification: {
        source: "official_web",
        verifiedAt: "2026-12-22",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Espai+Crater+Olot",
        web: "https://espaicrater.com"
      }
    },
    {
      id: "a-barca-estany",
      type: "activity",
      name: "Barca de rems o vaixell elèctric a l'Estany",
      municipality: "Banyoles",
      zones: ["estany_banyoles"],
      image: "assets/banyoles.jpg",
      tags: ["kids_4_10", "couple", "multigen", "car_free"],
      indoorBackup: false,
      durationAdultMin: 45,
      bookingFriction: "walk_in",
      editorialWhy: {
        ca: "Activitat molt tranquil·la i icònica per als nens després de passejar vora l'aigua.",
        en: "Calm, memorable outing on the emerald lake water right after a shoreline walk."
      },
      culturalNote: {
        ca: "En dies de vent fort o tempesta el servei s'atura per seguretat.",
        en: "Operations pause during strong winds or storms for safety."
      },
      verification: {
        source: "official_web",
        verifiedAt: "2026-12-16",
        ttlDays: 60,
        confidence: "medium"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=barques+Estany+de+Banyoles",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "a-museu-darder",
      type: "activity",
      name: "Museu Darder (espai natural i aigua)",
      municipality: "Banyoles",
      zones: ["estany_banyoles"],
      image: "assets/granja.jpg",
      tags: ["kids_4_10", "baby_0_3", "multigen", "rain_backup", "car_free"],
      indoorBackup: true,
      durationAdultMin: 60,
      bookingFriction: "walk_in",
      editorialWhy: {
        ca: "Pla B cobert molt còmode al centre de Banyoles: explica la geologia de l'estany i té sales adaptades.",
        en: "Easy indoor Plan B in Banyoles explaining the lake's karst geology with accessible galleries."
      },
      culturalNote: {
        ca: "Ideal per combinar amb la Terrassa de la Pesquera si el dia s'espatlla.",
        en: "Pairs effortlessly with Terrassa de la Pesquera if weather turns wet."
      },
      verification: {
        source: "official_web",
        verifiedAt: "2026-12-11",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=Museu+Darder+Banyoles",
        web: "https://www.turismebanyoles.cat"
      }
    },
    {
      id: "a-granja-emporda",
      type: "activity",
      name: "Taller de formatge i animals a Mas Empordà",
      municipality: "Pals",
      zones: ["emporda_interior"],
      image: "assets/granja.jpg",
      tags: ["kids_4_10", "baby_0_3", "rain_backup"],
      indoorBackup: true,
      durationAdultMin: 75,
      bookingFriction: "whatsapp_email",
      editorialWhy: {
        ca: "Visita en petit grup per conèixer el procés del formatge artesanal i donar menjar a les cabres.",
        en: "Small-group artisan cheesemaking visit with gentle goat feeding for children."
      },
      culturalNote: {
        ca: "Només funciona amb cita prèvia; el taller es fa dins l'obrador cobert.",
        en: "By appointment only; cheesemaking takes place indoors under cover."
      },
      verification: {
        source: "owner_confirmed",
        verifiedAt: "2026-12-14",
        ttlDays: 90,
        confidence: "high"
      },
      externalLinks: {
        maps: "https://www.google.com/maps/search/?api=1&query=granja+formatges+Baix+Emporda",
        web: "https://www.visitpals.com"
      }
    }
  ],

  // Capa 3 separada: Ofertes estacionals / Cap d'Any / Masies
  temporalOffers: [
    {
      id: "stay-masia-capdany",
      title: {
        ca: "Cap d'Any familiar a Masia Can Roca (Garrotxa)",
        en: "Family New Year's Eve at Masia Can Roca (Garrotxa)"
      },
      municipality: "Les Preses",
      zone: "zona_volcanica",
      image: "assets/cap_dany.jpg",
      validFrom: "2026-12-30",
      validTo: "2027-01-02",
      bookingDeadline: "2026-12-30",
      minNights: 3,
      minPax: 8,
      maxPax: 18,
      pricePackage: 2150,
      availabilityStatus: "limited",
      highlights: {
        ca: ["Llar de foc central i sala de jocs interior", "Catering opcional sense gluten", "A 10 min de la Fageda i Olot"],
        en: ["Main stone fireplace & indoor playroom", "Optional gluten-free NYE catering", "10 min from La Fageda & Olot"]
      },
      bookingFriction: "whatsapp_email",
      verification: { source: "owner_confirmed", verifiedAt: "2026-12-26", ttlDays: 7 }
    },
    {
      id: "stay-casa-colonies",
      title: {
        ca: "Casa de colònies familiar El Bosc (Pla de l'Estany)",
        en: "Family lodge & camp house El Bosc (Pla de l'Estany)"
      },
      municipality: "Serinyà",
      zone: "estany_banyoles",
      image: "assets/granja.jpg",
      validFrom: "2026-12-31",
      validTo: "2027-01-03",
      bookingDeadline: "2027-01-10",
      minNights: 2,
      minPax: 12,
      maxPax: 26,
      pricePackage: 1680,
      availabilityStatus: "available",
      highlights: {
        ca: ["Granja educativa inclosa el matí del dia 1", "Pensat per a grups de 3–5 famílies", "Cuina industrial equipada i calefacció"],
        en: ["Morning educational farm visit included", "Designed for 3–5 families together", "Full group kitchen & heating"]
      },
      bookingFriction: "whatsapp_email",
      verification: { source: "owner_confirmed", verifiedAt: "2026-12-27", ttlDays: 7 }
    },
    {
      id: "stay-emporda-hivern",
      title: {
        ca: "Escapada de Cap d'Any tranquil·la a Mas Empordà",
        en: "Quiet winter NYE farmhouse stay in inland Empordà"
      },
      municipality: "Fonteta",
      zone: "emporda_interior",
      image: "assets/emporda.jpg",
      validFrom: "2026-12-30",
      validTo: "2027-01-02",
      bookingDeadline: "2026-12-20",
      minNights: 3,
      minPax: 6,
      maxPax: 12,
      pricePackage: 1890,
      availabilityStatus: "waitlist",
      highlights: {
        ca: ["Ambient serè sense festes sorolloses", "Llar de foc i terrassa assolellada", "Ideal per a grups multigeneracionals"],
        en: ["Calm atmosphere without loud parties", "Fireplace and sunny stone courtyard", "Ideal for multigenerational groups"]
      },
      bookingFriction: "phone_only",
      verification: { source: "phone_verified", verifiedAt: "2026-12-24", ttlDays: 7 }
    }
  ],

  // Capa 4: Plans modulars curats (PlanTemplate)
  planTemplates: [
    {
      id: "plan-garrotxa-brasa-fageda",
      zone: "zona_volcanica",
      title: {
        ca: "Dia rodó a la Garrotxa: Fageda, brasa i granja",
        en: "Classic Garrotxa day: Beech forest, grill & farm"
      },
      subtitle: {
        ca: "La combinació estrella per a famílies que volen natura curta, bon foc i animals.",
        en: "Our signature family combo: short shaded walk, oak-fire grill and farm animals."
      },
      slots: {
        morning: "w-fageda-plana",
        lunch: "r-fageda-brasa",
        afternoon: "a-granja-santa-pau"
      },
      rainBackup: {
        morning: "a-museu-volcans",
        afternoon: "a-granja-santa-pau"
      },
      swapOptions: {
        morning: ["w-fageda-plana", "w-croscat-curt"],
        lunch: ["r-fageda-brasa", "r-olivar-sense-porc", "r-can-llar"],
        afternoon: ["a-granja-santa-pau", "a-museu-volcans"]
      },
      scheduleTimes: { morning: "10:30", lunch: "13:15", afternoon: "16:15" }
    },
    {
      id: "plan-banyoles-cotxet",
      zone: "estany_banyoles",
      title: {
        ca: "Estany de Banyoles sense escales ni cotxe",
        en: "Step-free Lake Banyoles (stroller & car-free)"
      },
      subtitle: {
        ca: "Camí 100% pla vora l'aigua, cuina oberta flexible i barca o museu.",
        en: "100% flat lakeside path, continuous hot kitchen and boat or museum."
      },
      slots: {
        morning: "w-estany-plana",
        lunch: "r-banyoles-estany",
        afternoon: "a-barca-estany"
      },
      rainBackup: {
        morning: "a-museu-darder",
        afternoon: "a-museu-darder"
      },
      swapOptions: {
        morning: ["w-estany-plana", "w-estunes-facil"],
        lunch: ["r-banyoles-estany", "r-can-celiac"],
        afternoon: ["a-barca-estany", "a-museu-darder"]
      },
      scheduleTimes: { morning: "10:45", lunch: "12:30", afternoon: "15:30" }
    },
    {
      id: "plan-garrotxa-celiac-foc",
      zone: "zona_volcanica",
      title: {
        ca: "Hivern acollidor: Volcà Croscat i cuina 100% sense gluten",
        en: "Cozy winter: Croscat volcano & dedicated celiac-safe lunch"
      },
      subtitle: {
        ca: "Ruta curta molt visual, dinar tranquil vora la llar de foc i tarda interactiva.",
        en: "Scenic short crater loop, calm fireside lunch and interactive museum."
      },
      slots: {
        morning: "w-croscat-curt",
        lunch: "r-can-llar",
        afternoon: "a-museu-volcans"
      },
      rainBackup: {
        morning: "a-museu-volcans",
        afternoon: "a-granja-santa-pau"
      },
      swapOptions: {
        morning: ["w-croscat-curt", "w-fageda-plana"],
        lunch: ["r-can-llar", "r-olivar-sense-porc", "r-fageda-brasa"],
        afternoon: ["a-museu-volcans", "a-granja-santa-pau"]
      },
      scheduleTimes: { morning: "10:30", lunch: "13:15", afternoon: "16:00" }
    },
    {
      id: "plan-emporda-preview",
      zone: "emporda_interior",
      title: {
        ca: "Avançament Empordà interior: Pals i taller de formatge",
        en: "Inland Empordà preview: Medieval Pals & cheese farm"
      },
      subtitle: {
        ca: "Fora de la temporada de platja: pedra daurada, arròs de Pals i cabres.",
        en: "Beyond beach season: sandstone lanes, Pals clay-pot rice and goat farm."
      },
      slots: {
        morning: "w-emporda-poble",
        lunch: "r-emporda-brasa",
        afternoon: "a-granja-emporda"
      },
      rainBackup: {
        morning: "a-granja-emporda",
        afternoon: "a-granja-emporda"
      },
      swapOptions: {
        morning: ["w-emporda-poble"],
        lunch: ["r-emporda-brasa"],
        afternoon: ["a-granja-emporda"]
      },
      scheduleTimes: { morning: "10:30", lunch: "13:15", afternoon: "16:15" }
    }
  ]
};
