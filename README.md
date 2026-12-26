# INSIDERS — Dans les coulisses de la Silicon Valley (Miroir Brésil et France en bonus!)

Site web éditorial multi-fichiers dédié à la série documentaire **INSIDERS** (*Silicon Carne* — Carlos Diaz & Chloé Roumengas, 6 épisodes), fact-checkée et mise en **miroir sur le Brésil** depuis Brasília par **Pierre Guillou** (avec le **Miroir France** en bonus).

## Architecture

```
site-github/
├── index.html                  # Page principale HTML5 sémantique (6 onglets)
├── .nojekyll                   # Publication statique directe sur GitHub Pages
├── README.md
└── assets/
    ├── css/
    │   └── styles.css          # Design system éditorial (#d70100) + styles Miroir Brésil
    ├── js/
    │   ├── data.js             # Données structurées (6 épisodes, Fact-Checking, Annuaire, Glossaire, Miroir Brésil)
    │   └── app.js              # Logique interactive (onglets, Chart.js, filtres, Spotlight, miroir par épisode)
    └── images/
        ├── insiders-hero-v2.jpg # Visuel hero officiel
        └── favicon.svg          # Icône vectorielle #d70100
```

## Nouveautés (24/12/2026)
- **Onglet « Miroir Brésil »** : usages IA 2025–2026 (ChatGPT, Claude, Grok, Meta Muse…), comparatif d'investissements (Brésil / Europe / États-Unis), géographie multipolaire, annuaire de startups IA brésiliennes recoupé sur 4 classements officiels 2026 (CB Insights AI 100, Ranking 100 Open Startups IA, Mapa IA Brasil, IA no Brasil), universités de pointe (dont le double rôle académique et incubateur de startups du CEIA-UFG / Prof. Anderson Soares), coworkings/VC/YC et comparatif législatif (PL 2338 vs EU AI Act vs États-Unis).
- **Miroir Brésil intégré épisode par épisode** dans l'onglet *Épisodes & Vidéos* (sélecteur *Vue complète / Silicon Valley / Miroir Brésil*, badges de statut et liens sourcés).
