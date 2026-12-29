# Girona Cura — Planificador d'Experiències i Restaurants a Girona

Web curada per trobar i combinar **plans reals** (ruta a peu + àpat + activitat) a la província de Girona, pensada per a famílies i grups de diferents cultures i idiomes.

## Documentació del projecte
- [Pla d'acció aprovat (v3)](docs/pla_daccio_girona.md)
- [Revisió crítica exhaustiva (model Pro)](docs/revisio_exhaustiva_pla_girona.md)

## Arquitectura Fase 1 (implementada)
- **Zona zero densa**: Garrotxa + Pla de l'Estany (amb avançament de l'Empordà interior).
- **Model de dades en 5 capes** (`data/catalog.js`): zones experiencials, matriu de temps reals per carretera (`travelMatrix`), llocs amb frescor/TTL i enums dietètics honestos (Reglament UE 1169/2011), ofertes estacionals separades (`Estades i Cap d'Any`) i plantilles modulars (`planTemplates`).
- **Multilingüisme i18n** (`data/i18n.js`): `CA` + `EN` complets, preparat per afegir `ES / FR / NL / DE` només ampliant el diccionari.
- **Cerca *retrieval-first*** (`app.js`):
  - Text lliure multilingüe (entén consultes en CA/EN/ES/FR) que separa `hard_constraints` de `soft_preferences`.
  - Xips editables de *"Què he entès"* i **Relaxed Matching transparent** (mai relaxa restriccions dures en silenci).
  - Assistent guiat en 3 tocs.
- **Plans modulars**:
  - Intercanvi de peces (*Canvia peça*) amb alternatives compatibles.
  - Toggle *I si plou? (Pla B)*.
  - Durada de rutes ajustada segons el perfil del grup.
- **Eines interculturals i de confiança**:
  - Generador de **missatge de reserva en català** per copiar/enviar per WhatsApp o Email.
  - Badge de frescor (`verified_at` / `ttlDays`) i avís honest de dades antigues.
  - Botó **Reporta un canvi** sense registre.
  - Toggles `km / mi` i `24h / AM-PM`, més vista imprimible / *offline-light* (`@media print`).
  - Zero *scraping*: criteri editorial propi i enllaços directes externs de verificació.

## Com executar-ho localment
```bash
python3 -m http.server 8000
```
Després obre `http://localhost:8000`.
