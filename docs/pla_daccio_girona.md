# Pla d'Acció (v3): Planificador d'Experiències i Restaurants a Girona

> [!NOTE]
> Versió consolidada que integra les millores de la revisió crítica del model Pro ([revisio_exhaustiva_pla_girona.md](file:///home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/459f107f-a14f-47cc-bc73-ed358f49b8c9/revisio_exhaustiva_pla_girona.md)). **No es genera cap codi de la web fins a validar aquest pla i les 5 decisions finals.**

---

## 1. Visió del Producte i Principis No Negociables

No estem construint un directori massiu com TripAdvisor, sinó un **planificador curat de jornades i experiències** començant per una zona zero densa a la província de **Girona** (escalable després a la resta de Girona i altres províncies).

* **Menys quantitat, densitat real**: Qualitat verificada per sobre del volum; més val 40–50 llocs impecables en 1–2 comarques que 200 dispersos.
* **Unitat mínima = El Pla modular**: Combinacions realistes (*ruta + àpat + activitat*) on es pot canviar una peça o activar un *Pla B si plou*.
* **Separació d'horitzons**: Les *sortides de dia/cap de setmana* són el flux principal; les *estades i celebracions de grup* (ex: Cap d'Any en masia) es tracten com a **col·lecció estacional separada**, no dins del mateix cercador de rutes.
* **Transparència legal i editorial**: Sense *scraping*, sense fusionar notes de tercers, sense cobrar per pujar al rànquing orgànic i amb fotos pròpies o amb llicència explícita.

---

## 2. Arquitectura de Dades (5 Capes + Frescor Real)

### 2.1. Territori flexible (no només comarques rígides)
Els visitants pensen en paisatges i corredors (*Costa Brava*, *Zona Volcànica*, *Vall de Camprodon*, *a 30 min de Girona*).
* `municipi / comarca / província` es guarden com a metadades d'adreça.
* La cerca s'indexa per **zones experiencials (*many-to-many*)** i **punts d'accés reals (`access_points`)** (pàrquing / inici de ruta ≠ centre del poble).
* **Temps reals per carretera (`travel_matrix`)**: Mai distàncies en línia recta. A Fase 1 es precalcula una taula amb **OSRM / Valhalla / OpenRouteService** (a F2 s'afegeixen isòcrones i trànsit estacional).
* **Durada realista per perfil**: Una ruta de 45 min per a adult es mostra ajustada segons el grup (ex: 75–90 min amb nens petits o avis).

### 2.2. Model en 5 capes
1. **`Entity / Place`** *(persistent)*: restaurant, ruta, activitat/granja, allotjament, servei pràctic.
2. **`RouteGeometry`** *(extensió)*: geometria/GPX propi o verificat, superfície per tram, desnivell, aigua, cobertura mòbil, sol/ombra.
3. **`TemporalOffer / Event`** *(efímer)*: ofertes de Cap d'Any, menús de temporada, tallers puntuals, festes locals (`valid_from`, `valid_to`, `rrule`, `booking_deadline`, `min_pax`/`max_pax`, `price_package`, `availability_status`: `available` | `limited` | `waitlist` | `sold_out` | `tbc`).
4. **`PlanTemplate`** *(recepta curada)*: seqüència d'*slots* (`morning_activity` → `transit` → `lunch` → `afternoon_option`), marges realistes, `rain_backup_graph` i opcions de substitució compatibles.
5. **`SharedPlanSnapshot`** *(compartible)*: foto congelada del pla amb URL no indexable (sense dades personals), apta per offline/impressió i amb avís opcional si algun lloc ha tancat o caducat.

### 2.3. Horaris triples, calendari real i enums precisos (fora booleans enganyosos)
* **Horaris separats**: `venue_hours` (obertura local), `kitchen_hours` + `last_order_offset` (última comanda real) i `service_shifts` (ex: 1r torn 13:00 / 2n torn 15:15).
* **Regles de calendari** *(Fase 2 completa, bàsic a F1)*: festius locals/Festa Major, tancaments de temporada baixa, risc d'incendi **Pla Alfa**, temporada de caça, regulacions d'aparcament/llançadora i gossos lligats.
* **Enums honestos (eviten riscos sanitaris i falses expectatives — Reglament UE 1169/2011)**:
  * `gluten_free`: `dedicated_kitchen_celiac_safe` | `protocols_documented` | `modifiable_dishes_cross_risk` | `none`
  * `halal_options`: `certified_halal` | `halal_supplier_unverified` | `no_pork_options` | `veg_only_fallback` | `cross_contamination_risk`
  * `continuous_kitchen`: `full_hot_menu` | `limited_cold_tapas_only` | `bar_coffee_only`
  * **Accessibilitat / cotxet**: en lloc d'un booleà `stroller_friendly`, guardar `surface_type`, `max_slope`, `steps_count`, `narrowest_width_cm`.
* **Frescor obligatòria en cada atribut crític**: `value`, `source` (`owner_confirmed` | `editor_visited` | `phone_verified` | `official_web` | `user_report`), `verified_at`, `ttl_days` / `expires_at`, `confidence` (`high` | `medium` | `low` | `unknown`).
* **Versionat de taxonomia**: `taxonomy_version`, `deprecated_by`, `aliases` perquè canvis futurs no trenquin enllaços antics.

---

## 3. Motor de Cerca Híbrid (*Retrieval-First*, Zero Al·lucinacions)

Un LLM **mai** recomana ni inventa llocs, horaris, distàncies, preus ni al·lèrgens. Només fa de traductor d'intenció:

1. **Camí guiat (3 tocs) / edició de xips**: Resolució 100% determinista (sense cridar LLM).
2. **Cerca *free text* multilingüe**: Un model LLM lleuger (`temperature=0`, `Structured Output`) transforma la frase en un JSON estricte validat contra la taxonomia tancada, separant:
   * `hard_constraints` (innegociables: celíac, halal, cadira de rodes, sense cotxe, data).
   * `soft_preferences` (brasa, tranquil, llar de foc, ombra).
   * `spatial_anchor` i `temporal_anchor`.
   * `unknown_terms` / `conflicts`.
   * *Fallback* segur a cerca lèxica si l'API falla o supera els 2–3 s.
3. **Filtre determinista sobre BD real**: Aplica restriccions dures + `travel_matrix` + horaris reals.
4. **Compositor modular determinista (*slot solver*)**: Encaixa peces compatibles amb marges realistes per grup i *Pla B*.
5. **Explicació *grounded***: Plantilles deterministes localitzades (latència zero, cost zero, zero al·lucinació).

### Gestió transparent de 0 resultats, ambigüitats i contradiccions
* **Relaxed Matching (mai relaxar restriccions dures en silenci)**: Si no hi ha coincidències exactes, mai es relaxa un `hard_constraint` (celíac, halal, accessibilitat, sense cotxe). Només es relaxen preferències toves (radi +15 min, durada ±15 min, ambient), indicant-ho explícitament amb botons d'1 clic per acceptar o descartar.
* **Desambiguació curta**: Davant peticions àmplies (*«prop de la costa»*, *«Cap d'Any»*), mostrar una sola fila de xips de desambiguació.
* **Detecció de contradiccions**: Avisar honestament davant combinacions inviables (*«masia aïllada per 20 persones sense cotxe»*, *«ruta llarga a les 13:00 a l'agost amb nadó»*).
* **Golden Eval Set**: Bateria de **50–100 consultes reals multilingües** (incloent *code-switching* i al·lèrgies crítiques) abans d'ajustar *prompts*.

---

## 4. Criteri Editorial i Confiança (Substituint el «Conglomerat Scraped»)

Per eliminar riscos legals/ToS de Google Maps, TripAdvisor, Booking i Wikiloc, **s'abandona la nota agregada barrejada de tercers**:
* **Criteri editorial propi**: 5 criteris públics i transparents (autenticitat, consistència, relació qualitat-preu, respecte a dietes/client, valor experiencial).
* **Enllaços directes de verificació externa**: Botons nets per comprovar opinions oficials a Google Maps, web oficial o perfil de la ruta, sense fer *scraping* ni copiar fotos.
* **Frescor visible a la fitxa**: *«Horari de cuina confirmat fa 12 dies»* vs *«Dada antiga: confirma abans d'anar»*.
* **Política de baixa (*Sunsetting*)**: Canvi de propietari, 2 incidències verificades o manca de resposta a la re-verificació activen la pausa/revisió.

---

## 5. Multicultura, Adaptabilitat i Accessibilitat Real

* **i18n de dades des del dia 1**: Claus neutres universals + camps editorials localitzats (`source_locale`, `translation_status`). **No traduir literalment plats típics** (*suquet de peix*, *botifarra amb mongetes*): mantenir el nom original + explicació breu. Idiomes previstos a llarg termini: `CA / ES / EN / FR` + `NL / DE`.
* **Costums locals explicats sense paternalisme**: Què vol dir *«cuina fins a les 15:30»*, sobretaula de diumenge de 2–3 h, *pa amb tomàquet*, propina no obligatòria, aigua de l'aixeta gratuïta (Llei 7/2022) i avisos de falta de cobertura.
* **Generador de missatge de reserva (funcionalitat d'or de baix cost)**: Botó per copiar/enviar un missatge per **WhatsApp o Email en català/castellà** generat automàticament des de l'idioma de l'usuari (*«Bona tarda, som 2 adults i 2 nens (1 trona), una persona celíaca...»*), més etiqueta clara de fricció de reserva (`Online instantània` | `WhatsApp/Email <24h` | `Només telèfon` | `Sense reserva`).
* **Formats i pressupost globals**: Dates no ambigües, toggle `24h / AM-PM`, `km / mi`, i estimació real per grup (*«~110–140 € per a una família de 4»*) en lloc de només `€€`.
* **Accessibilitat real (WCAG 2.2 AA)**: Contrast ≥ 4.5:1 (ús exterior al sol amb una sola mà), àrees tàctils ≥ 44×44 px, llenguatge planer (*«pujada suau, ~8 pisos»*), canviadors inclusius, nivell de soroll/tranquil·litat sensorial.
* **Mode offline lleuger / imprimible (PWA bàsica)**: Els plans compartits per WhatsApp s'han de poder consultar sense cobertura mòbil a zones com la Garrotxa.

---

## 6. Operacions «Dia 2» i Sostenibilitat (Sense Publicitat Invasiva)

* **Micro-clústers densos**: Saturar primer 1–2 comarques contígües abans d'obrir un nou corredor.
* **Manteniment realista**:
  1. **Ping trimestral / pre-temporada per WhatsApp** amb *magic link* de 15 segons als propietaris (*«Segueix igual / Actualitzar»*).
  2. **Botó «Reporta un canvi» sense registre** a cada fitxa.
  3. **Degradació automàtica** de fitxes caducades.
* **Validació *Concierge* pre-desenvolupament (1–2 setmanes opcional)**: Landing mínima + WhatsApp/formulari per atendre 20–30 peticions reals manualment i detectar necessitats i conflictes reals.
* **Models de sostenibilitat nets**:
  1. **B2B2C *Concierge Guide*** per a allotjaments rurals / cases boutique / càmpings (~20–50 €/mes per oferir als hostes una guia multilingüe fiable amb Pla B).
  2. **Afiliació transparent** en tiquets alts (masies, cases de colònies, activitats guiades).
  3. **Servei *Concierge* de pagament** per a grups grans / Cap d'Any (29–79 €).
  4. **Patrocinis institucionals / DMOs** per a desestacionalització i dispersió turística.

---

## 7. Full de Ruta Realista (Fase 1 en 4 Setmanes)

| Fase | Abast | Què inclou |
| :--- | :--- | :--- |
| **Fase 1: MVP Validable (3–4 setmanes)** | **1–2 comarques contígües**, **35–50 entitats verificades**, **12–15 plans modulars**, **2 idiomes reals** (`CA` + `EN` o `FR`, i18n preparat per a N) | BD real (Supabase/Airtable) amb `provenance/TTL` · Matriu de temps real (`OSRM`) · Camí guiat 3 tocs + Parser LLM estricte (*retrieval-first* + *fallback*) · Xips editables + *Relaxed Matching* · *Canvia peça* + *Pla B si plou* · Badge de frescor + *Reporta canvi* · Missatge reserva WhatsApp en català · Vista compartible *offline-light* (WCAG 2.2 AA) · Col·lecció separada d'ofertes de Cap d'Any · Analítica sense cookies |
| **Fase 2: Escala i Precisió** | Tota la província de Girona (150–200+ llocs) + `ES / FR / NL / DE` | PostGIS + isòcrones · Cerca híbrida (`tsvector` + `pgvector` + RRF) · Calendari complet (festius locals, Pla Alfa, caça) · Ping trimestral *magic link* als propietaris |
| **Fase 3: Comunitat i Expansió** | Noves províncies (Barcelona, Tarragona, Lleida) | Selector de províncies · Comptes i favorits · Votació col·laborativa en grup · Panell editorial propi · Integració meteorològica en directe |

> **Fora de la Fase 1 (posposat expressament):** entrada per veu, *scraping*/APIs de Google Places/TripAdvisor/Booking, *routing* en temps real de transport públic i carregadors EV, PostGIS/Vector DB, 4+ idiomes editorials el dia 1, clima en directe, comptes d'usuari i panell admin propi.

### Seqüència setmanal de Fase 1
* **Setmana 1**: Manifest de curació + verificació real de 35–50 llocs en 1–2 comarques + esquema BD (5 capes amb `provenance/TTL`) + `travel_matrix` + 50 consultes *eval set*.
* **Setmana 2**: BD mínima + endpoint parser LLM estructurat (zero al·lucinació + *fallback*) + estructura i18n (2 idiomes).
* **Setmana 3**: UI mòbil (3 tocs + *free text* + xips editables + targeta de pla + *swap* + *Pla B* + WhatsApp share + missatge reserva en català + *offline-light* + *Reporta canvi*).
* **Setmana 4**: Test amb 10 usuaris reals (locals + internacionals en mòbil a l'exterior) + correcció de 0 resultats + llançament controlat amb 3–5 allotjaments rurals socis.

---

## 8. Les 5 Decisions Pendents Abans de Començar

1. **Primer usuari prioritari (*beachhead*)**: *Per defecte proposat:* famílies locals/de Barcelona de cap de setmana, o prefereixes famílies internacionals allotjades a la zona?
2. **Primer cas d'ús estrella**: Sortides de dia/cap de setmana (*ruta + dinar + activitat*), o estades/celebracions de grup (*masies, Cap d'Any*)?
3. **Zona zero (1–2 comarques)**: Ex. *Garrotxa + Pla de l'Estany*, o *Empordà*?
4. **Idiomes de la Fase 1**: `CA + EN` o `CA + FR`?
5. **Model de sostenibilitat i hores setmanals disponibles**: Quantes hores setmanals podràs dedicar al manteniment un cop en marxa?
