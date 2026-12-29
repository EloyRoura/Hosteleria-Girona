# Revisió crítica d'arquitectura de producte, UX i tecnologia — Pla d'acció Girona (v2)

> [!IMPORTANT]
> Informe independent elaborat amb el model **Pro** abans d'iniciar cap desenvolupament. Detecta riscos legals, operatius, de modelat de dades i de *scope creep* i proposa un replantejament realista de la Fase 1.

La **tesi de producte** és potent i diferenciada (*menys quantitat, més curació; el «pla» com a unitat de valor; interculturalitat real*). Ara bé, tal com està plantejat el pla v2 ara mateix, té riscos legals, operatius, de modelat de dades i de *scope creep* molt seriosos que poden fer que el projecte es bloqui abans de validar-se o mori als tres mesos de llançar-lo.

---

## 1. Punts cecs i riscos crítics

### 1.1. Risc legal, de propietat intel·lectual i de ToS en l'agregació de ressenyes (Secció 4 del pla)
El pla proposa calcular una **«nota agregada ponderada»** combinant Google Maps, TripAdvisor, Wikiloc i EscapadaRural/Booking, mostrar ressenyes traduïdes/contextualitzades i connectar-s'hi via API a la Fase 2. **Això és el punt legal més fràgil de tot el document:**
* **Google Maps Platform / Places API (New):** les condicions restringeixen severament l'emmagatzematge permanent de contingut (en general només el `place_id` és emmagatzemable de manera indefinida; coordenades tenen límits temporals curts), exigeixen atribucions concretes, prohibeixen el *scraping*, no permeten alterar o fusionar puntuacions de Google dins una nota pròpia derivada com si substituís Google, i restringeixen passar dades/ressenyes a tercers o models d'IA per crear índexs propis. A més, els camps *Enterprise / Atmosphere* (ressenyes, horaris, puntuacions) incrementen ràpidament el cost per petició. *(Cal verificació legal puntual dels ToS vigents abans d'integrar.)*
* **TripAdvisor Content API:** prohibeix el *scraping*, requereix aprovació comercial/d'afiliació, imposa atribucions estrictes i no autoritza manipular o barrejar les seves notes en una mitjana opaca.
* **Booking.com / EscapadaRural:** no ofereixen APIs obertes de lliure consulta per a directoris editorials; fer-ne *scraping* exposa a bloquejos tècnics i requeriments legals.
* **Wikiloc:** no disposa d'una API pública oberta per ingerir massivament rutes i valoracions, i redistribuir *tracks* GPX o imatges vulnera drets i introdueix **risc de responsabilitat civil** si un *track* queda desactualitzat o travessa finques privades / zones perilloses.
* **Imatges:** el pla no explica d'on sortiran les fotografies. No es poden reutilitzar fotos de Google Maps, TripAdvisor ni xarxes socials sense llicència explícita. Caldrà pressupost/acord per fotos pròpies o cedides pels locals amb llicència escrita.
* **Risc sanitari i de responsabilitat (al·lèrgies i dietes):** etiquetar un lloc com a *«verificat sense gluten»* quan no controles la cuina ni la contaminació encreuada (Reglament UE 1169/2011) és un **risc sanitari i legal alt**. I agrupar **`Halal / Sense porc`** en una sola etiqueta és un error conceptual greu: un client musulmà observant necessita saber si la carn és halal certificada, si només no hi ha porc o si hi ha contaminació encreuada / alcohol en el cuinat.

> **Conclusió:** abandona la «nota agregada barrejada» de plataformes externes. Substitueix-la per **criteris editorials propis** (puntuació transparent teva) + **enllaços directes de verificació externa** (Google Maps, web oficial, perfil oficial).

### 1.2. La realitat operativa d'horaris, reserves i disponibilitat a Girona
* **Google Places només dona l'horari d'obertura del local, no l'horari real de cuina.** Una família francesa que intenta seure a les 12:15 o a les 18:30, o una parella que arriba a les 15:25 a una masia que tanca a les 16:00, es trobarà la cuina tancada igualment.
* **Festius, vacances i tancaments erràtics:** molts restaurants rurals tanquen dilluns/dimarts, fan vacances a l'octubre/novembre o després de la Puríssima, tanquen per la Festa Major del poble, o canvien horaris a l'estiu.
* **Disponibilitat real vs fitxa estàtica (cas crític: Cap d'Any):** una família que busca *«masia per Cap d'Any amb nens»* al novembre no vol un catàleg bonic de 10 masies ja plenes des del juny; necessita saber **disponibilitat real, preu del paquet i mínim de nits** o poder enviar una petició ràpida.
* **Reserves amb antelació:** les bones brases de diumenge a la Garrotxa o l'Empordà s'omplen amb 2-3 setmanes d'antelació; mostrar-les dissabte al vespre com a *«pla per demà»* sense avisar genera frustració immediata.

### 1.3. Risc crític de *scope creep* i «paràlisi per sobre-disseny» a la Fase 1
La Fase 1 del pla v2 inclou simultàniament:
1. 4 idiomes complets (`CA/ES/EN/FR`) amb contingut editorial traduït.
2. Motor de perfils de grup (7 perfils + mobilitat + pressupost + temporada).
3. Cerca *free text* multilingüe + entrada per veu.
4. Assistent guiat de 3 tocs.
5. Xips editables de *«què he entès»*.
6. Compositor de plans modulars (*«Canvia peça»*) + *«Pla B si plou»*.
7. Compartir per WhatsApp + resum de ressenyes multi-font + catàleg curat.

Això no és un MVP: són **quatre productes diferents** (CMS multilingüe, parser NLP, compositor combinatori d'itineraris i guia gastronòmica/excursionista). A més, simular la cerca *free text* només amb paraules clau al navegador farà que falli amb frases reals i et doni conclusions falses sobre la idea de producte.

### 1.4. La trampa de barrejar horitzons de planificació incompatibles
El pla vol resoldre amb la mateixa interfície tres intencions molt diferents:
1. **Sortida de dia espontània / cap de setmana** (dinar + ruta de 45 min, cerca 0-7 dies abans).
2. **Esdeveniment / celebració de grup** (Cap d'Any en masia per a 18 persones, reserva 3-8 mesos abans, fiança, habitacions, lloguer sencer).
3. **Viatge / estada de diversos dies** (turista internacional sense cotxe, connexions, ritme familiar complet).

### 1.5. Biaix estadístic amagat a la promesa «anti-biaix turístic»
Si ponderes massa poc el volum de ressenyes, un lloc nou o mediocre amb 25 ressenyes inflades superarà un clàssic excel·lent de 600 ressenyes reals. Sense suavitzat bayesià, decaïment temporal (canvis de propietari!) i curació humana, la fórmula es pot girar en contra.

---

## 2. Arquitectura de producte i dades

### 2.1. Substitueix la jerarquia administrativa rígida (`Província -> Comarca -> Municipi`)
Els usuaris reals no pensen en comarques administratives (*Costa Brava* travessa 3 comarques; *Les Gavarres* o *Cerdanya* travessen fronteres). Moltes cerques són **corredors o radis temporals** (*«a 30 min de Girona ciutat»*, *«de camí cap a Cadaqués»*).
* Mantén `municipi / comarca / província` com a metadades, però indexa per **Zones experiencials / paisatgístiques** (*many-to-many*) i **punts d'accés reals separats (`access_points`)** (pàrquing/inici de ruta ≠ centre del poble).

### 2.2. Temps i distància reals (mai en línia recta)
A Girona, **12 km en línia recta** poden ser **40-55 minuts** de carretera amb corbes (i malson de marejos per a nens).
* **Fase 1:** taula precalculada de temps reals per carretera (`travel_matrix`) generada un cop amb **OSRM / Valhalla / OpenRouteService**.
* **Fase 2:** isòcrones i multiplicadors estacionals de trànsit.
* **Durada realista de rutes per perfil:** una ruta de 45 min per a un adult equival a **75-95 minuts** amb nens de 4-6 anys, nadó o avis.

### 2.3. Separa «Entitat base» d'«Esdeveniment efímer / Oferta de temporada»
Model recomanat en **5 capes**:
1. **`Entity / Place`** (persistent): restaurant, ruta, activitat/granja, allotjament, servei pràctic.
2. **`RouteGeometry`** (extensió): `LineString`/GPX, superfície per tram, desnivell, punts d'aigua, cobertura mòbil, sol/ombra.
3. **`TemporalOffer / Event`** (efímer): *Menú Cap d'Any 2026*, *Paquet 3 nits masia*, *Taller de diumenge*. Camps: `valid_from`, `valid_to`, `rrule`, `booking_deadline`, `min_pax`/`max_pax`, `price_package`, `availability_status` (`available` | `limited` | `waitlist` | `sold_out` | `tbc`).
4. **`PlanTemplate`** (recepta reutilitzable curada): seqüència d'*slots* + `rain_backup_graph` + restriccions de compatibilitat.
5. **`SharedPlanSnapshot`** (instància compartible per WhatsApp): foto congelada amb token URL no indexable + avís en viu si algun lloc ha tancat o caducat.

### 2.4. Calendari real, horaris triples i restriccions de territori
Separa `venue_hours` (quan obren portes), `kitchen_hours` + `last_order_offset` (última comanda real) i `service_shifts` (1r torn 13:00 / 2n torn 15:15). Afegeix `calendar_rules` amb festius locals, ponts, risc d'incendi **Pla Alfa**, temporada de caça, aparcaments regulats (ex: Fageda/cales) i normes de gossos lligats.

### 2.5. Evita la «trampa dels booleans» + confiança/caducitat + versionat
* **`stroller_friendly`:** canvia per `surface_type`, `max_slope`, `steps_count`, `narrowest_width_cm`.
* **`halal_options`:** enum (`certified_halal` | `halal_supplier_unverified` | `no_pork_options` | `veg_only_fallback` | `cross_contamination_risk`).
* **`gluten_free`:** enum (`dedicated_kitchen_celiac_safe` | `protocols_documented` | `modifiable_dishes_cross_risk` | `none`).
* **`continuous_kitchen`:** enum (`full_hot_menu` | `limited_cold_tapas_only` | `bar_coffee_only`).
* **Frescor obligatòria per atribut crític:** `value`, `source`, `verified_at`, `ttl_days`/`expires_at`, `confidence` visible honestament a la UI.
* **Versionat de taxonomia:** `taxonomy_version`, `deprecated_by`, `aliases`.
* **i18n de dades:** mantén el nom tradicional dels plats (*suquet de peix*, *botifarra amb mongetes*) + explicació breu en l'idioma de l'usuari.

---

## 3. Motor de cerca i intel·ligència híbrida

### 3.1. Arquitectura *Retrieval-First* contra al·lucinacions
Un LLM **mai** ha d'inventar restaurants, rutes, distàncies, preus ni al·lèrgens. Només fa:
1. **Extracció estructurada d'intenció (`Structured Output`, `temperature=0`):** separant `hard_constraints` (seguretat/innegociables), `soft_preferences`, `spatial_anchor`, `temporal_anchor`, `unknown_terms`/`conflicts`.
2. **Expansió semàntica** per consultes d'ambient.
3. **Explicació *grounded*** (millor plantilles deterministes localitzades a l'inici).

### 3.2. Consultes ambigües, contradictòries i *Relaxed Matching*
* **Regla d'or:** no relaxis **mai en silenci** un `hard_constraint` (celíac, halal, cadira de rodes, sense cotxe, data tancada).
* Relaxa primer preferències toves i explica exactament què has flexibilizat amb botons d'1 clic.
* Detecta ambigüitats (*«prop de la costa»*, *«Cap d'Any»*) amb 1 fila de xips de desambiguació.
* Detecta contradiccions (*«masia aïllada per 20 persones sense cotxe»*, *«ruta llarga a les 13:00 a l'agost amb nadó»*).
* Crea un **Golden Eval Set** de **50-100 consultes reals multilingües** abans d'ajustar prompts.

---

## 4. Multicultura, accessibilitat i adaptació real

* **Costums locals explicats sense paternalisme:** sobretaula de 2-3 hores en diumenges, *pa amb tomàquet*, propina no obligatòria, aigua de l'aixeta gratuïta (Llei 7/2022), cobertura mòbil limitada.
* **Funcionalitat d'or de baix cost:** botó que genera un **missatge de reserva llest per copiar/enviar per WhatsApp o Email en català/castellà** traduït automàticament de l'idioma de l'usuari (*«Bona tarda, som 2 adults i 2 nens (1 trona)...»*).
* **Idiomes:** a Costa Brava/rural, **neerlandès (`NL`) i alemany (`DE`)** tenen un pes enorme al costat de `FR`/`EN`. Arquitectura i18n preparada des del dia 1.
* **Accessibilitat real (WCAG 2.2 AA):** contrast ≥ 4.5:1 (ús exterior al sol amb una mà!), àrees tàctils ≥ 44×44 px, llenguatge planer (*«equivalent a 8 pisos»*), canviadors inclusius, nivell de soroll/tranquil·litat sensorial.
* **Mode offline / baixa cobertura:** si la guia avisa que no hi ha cobertura a la Garrotxa, l'enllaç compartit ha de tenir una **vista lleugera cachejable / imprimible (PWA bàsica)**.
* **Formats globals:** dates no ambigües, toggle `24h / AM-PM`, `km / mi`, pressupost real estimat per grup (*«~110–140 € per a una família de 4»*), i etiqueta de fricció de reserva (`Online instantània` | `WhatsApp/Email <24h` | `Només telèfon` | `Sense reserva`).

---

## 5. Estratègia de curació i sostenibilitat («El problema del dia 2»)

* **Manifest de curació públic + política de baixa (*sunsetting*):** canvi de propietari o 2 incidències verificades = pausa/revisió. Mai cobrar per pujar al rànquing orgànic.
* **Micro-clústers densos:** no cobreixis tota Girona dispersa (5 llocs per comarca). Satura primer **1-2 comarques contígües** (ex: Garrotxa + Pla de l'Estany).
* **Cost real de manteniment:** 200 llocs ≈ 80-130 hores/any només verificant dades. Solució: **ping trimestral per WhatsApp amb *magic link* de 15 segons** als propietaris + botó *«Reporta un canvi»* sense registre + degradació automàtica de fitxes caducades.
* **Validació *Concierge* (1-2 setmanes abans de picar codi):** landing + WhatsApp/formulari per atendre 20-30 famílies reals manualment i descobrir què demanen de debò.
* **Sostenibilitat sense anuncis invasius:**
  1. Afiliació transparent en tiquets alts (masies, cases de colònies, activitats).
  2. **B2B2C *Concierge Guide*** per a allotjaments rurals (20-50 €/mes per oferir als hostes una guia multilingüe amb Pla B).
  3. Patrocinis institucionals / DMOs per a desestacionalització.
  4. Servei *Concierge* de pagament per a grups grans / Cap d'Any (29-79 €).

---

## 6. Replantejament concret de la Fase 1 (MVP viable en 3-4 setmanes)

* **Territori:** **1-2 comarques contígües** (ex.: Garrotxa + Pla de l'Estany).
* **Catàleg:** **35-50 entitats verificades** + **12-15 plans modulars testats**.
* **Idiomes Fase 1:** **2 idiomes reals** (`CA` + `EN` o `CA` + `FR`), amb arquitectura i18n preparada per a N idiomes.
* **Mantenir a F1:** UI *mobile-first* sense registre, BD real (Supabase/Airtable), doble entrada (3 tocs + LLM parser estricte real amb *fallback*), xips editables, *Relaxed Matching*, plans modulars amb *Pla B*, badge `verified_at`, *Reporta canvi*, generador de missatge de reserva en català, vista *offline-light*, criteri editorial propi + enllaços externs, analítica sense cookies.
* **Posposar a F2/F3:** entrada per veu, scraping/APIs de ressenyes, routing en temps real de transport públic i carregadors EV, PostGIS/isòcrones dinàmiques, Vector DB, 4+ idiomes editorials el dia 1, clima en directe, votació col·laborativa, comptes d'usuari, panell admin propi, i integrar el flux complet de Cap d'Any dins el motor de *ruta + dinar*.

---

## 7. Taula de propostes prioritzades

| # | Proposta | Àrea | Impacte | Esforç | Fase | Motiu clau |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Eliminar la nota agregada scraped/fusionada** i passar a criteri editorial propi + enllaços externs | Legal / Producte | **Alta** | Baixa | F1 | Evita riscos greus de ToS/IP i reforça la marca curada |
| 2 | **Acotar F1 a 1-2 comarques denses (35-50 llocs) i 2 idiomes** (i18n preparat per a N) | Estratègia / MVP | **Alta** | Baixa | F1 | Evita paràlisi de contingut i dona densitat real |
| 3 | **Missatge de reserva pre-generat en català per WhatsApp/Email** + fricció de reserva | UX / Intercultural | **Alta** | Baixa | F1 | Resol una barrera real enorme per a visitants internacionals |
| 4 | **Camps de frescor (`verified_at`, `source`, `ttl`), enums d'al·lèrgies i «Reporta canvi»** | Dades / Legal | **Alta** | Baixa | F1 | Redueix risc sanitari (UE 1169/2011) i protegeix la confiança |
| 5 | **Parser LLM estricte (*retrieval-first*) + *eval set* de 50 consultes + *Relaxed Matching*** | Cerca / IA | **Alta** | Mitjana | F1 | Fa real el *free text* sense al·lucinacions ni pantalles buides |
| 6 | **Separar `venue_hours` vs `kitchen_hours` vs `last_order` + micro-notes culturals** | Dades / Intercultural | **Alta** | Baixa | F1 | Evita la frustració #1 de visitants estrangers |
| 7 | **Taula precalculada de temps reals per carretera (`travel_matrix`)** | Arquitectura | **Alta** | Baixa | F1 | Evita biaix de línia recta sense pagar Google Distance Matrix |
| 8 | **Vista compartida lleugera/offline (PWA bàsica) + WCAG 2.2 AA** | UX / Accessibilitat | **Alta** | Mitjana | F1 | Clau a zones rurals sense cobertura mòbil |
| 9 | **Separar `Entity` d'`Event/TemporalOffer` i `PlanTemplate`** | Arquitectura | **Alta** | Mitjana | F1-F2 | Permet gestionar Cap d'Any i temporades sense refer la BD |
| 10 | **Validació *Concierge* / 3-5 allotjaments rurals socis (B2B2C)** | Negoci / Validació | **Alta** | Baixa | Pre-F1 / F1 | Valida demanda i testa monetització sense anuncis |
| 11 | **Ping trimestral per WhatsApp (*magic link* 15 s) als propietaris** | Operacions | **Alta** | Mitjana | F2 | Manté horaris/cuines frescos a escala |
| 12 | **PostGIS + isòcrones + calendari (festius, Pla Alfa, caça) + cerca híbrida** | Cerca / Dades | **Mitjana** | Alta | F2 | Escala per sobre dels 150-200 llocs |
| 13 | **Entrada per veu, clima en directe, votació col·laborativa i panell admin propi** | UX / Plataforma | **Baixa** | Alta | F3 | Baix ROI inicial |
| 14 | **Integracions de Google Places / TripAdvisor API per ressenyes** | Dades / Legal | **Baixa** | Alta | Descartar | Alt cost, restriccions de ToS i contradiu la curació pròpia |

---

## 8. Les 5 preguntes estratègiques abans de programar res

1. **Qui és el primer usuari prioritari (*beachhead*)?** Famílies locals/de Barcelona de cap de setmana o famílies internacionals allotjades a la zona?
2. **Quin horitzó de planificació validaràs primer?** Sortides de dia/cap de setmana (*ruta + dinar + activitat*) o estades/celebracions de grup (*masies, Cap d'Any*)?
3. **Quines 1-2 comarques o corredors seran la zona zero de llançament?** (On tinguis coneixement real per verificar 35-50 llocs impeccables).
4. **Quin model de sostenibilitat encaixa millor?** B2B2C *Concierge Guide* per a allotjaments rurals, afiliació en tiquets alts, *Concierge* de pagament per grups, o col·laboració institucional?
5. **Quanta capacitat operativa real tens a partir del «dia 2»?** (Hores setmanals reals per mantenir dades fresques).
