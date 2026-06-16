# Mgr Marcel Lefebvre — Archive Historique & FSSPX

Site documentaire, historique et culturel (à but non lucratif) consacré à la vie de
Mgr Marcel Lefebvre et à la mission de la Fraternité Sacerdotale Saint-Pie X.
Documentary / historical / cultural archive — non-commercial.

## Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** (design tokens : graphite, pierre, marfim, rouge cardinalice, vin)
- **Framer Motion** (scroll storytelling, parallax, fade-ins, micro-interactions)
- Polices : Cinzel / Cormorant Garamond / EB Garamond (titres) · Inter (corps)
- **i18n** : `fr` (langue institutionnelle), `en`, `pt` — routage `/[lang]`,
  détection navigateur + écran de sélection, préférence sauvegardée (cookie `NEXT_LOCALE`)
- SSR/SSG complet (SEO), `prefers-reduced-motion`, responsive desktop & mobile

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000  → écran de sélection de langue
npm run build && npm start   # production
```

## Structure

```
src/
  app/
    page.tsx              Écran de sélection de langue (/)
    layout.tsx            Polices + métadonnées racine
    [lang]/
      layout.tsx          Header + Footer + métadonnées localisées
      page.tsx            Composition de toutes les sections
  components/
    Header / Footer / ScrollProgress / Reveal / AnimatedCounter / SectionHeading
    ArchivalImage         Photo réelle si présente, sinon plaque d'archive élégante
    sections/             Hero, Biography, Crisis, Founding, Mission (carte mondiale),
                          Seminaries, Gallery (lightbox), Library (recherche),
                          Quotes (carrousel), Legacy
  i18n/
    config.ts  types.ts  getDictionary.ts
    dictionaries/         fr.ts · en.ts · pt.ts (contenu intégral × 3 langues)
  middleware.ts           Détection de langue + redirection
public/images/            Déposer ici les photographies (voir README de ce dossier)
```

## Photographies

Le projet est livré sans images sous droits. Tant qu'un fichier est absent de
`public/images/`, une plaque d'archive gravée s'affiche automatiquement à sa place.
Voir `public/images/README.md` pour la liste des fichiers attendus.

## Sections

Hero (statistiques animées) · Biographie (frise interactive 1905–1991) ·
La crise de l'Église au XXᵉ siècle · La naissance de la FSSPX · La mission dans le monde
(carte interactive par continent) · Séminaires · Galerie historique (lightbox) ·
Documents & enseignements (bibliothèque avec recherche/filtres) · Citations (carrousel) ·
Héritage (infographies) · Pied de page monumental — *Tradidi quod et accepi*.
