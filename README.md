# Ecclesia Digital — frontend de démonstration

Frontend Next.js en français pour une plateforme de gestion de sites paroissiaux. Cette version est entièrement simulée : les données sont déclarées dans `services/demo-data.ts`, les retours d’action sont locaux et aucun backend n’est connecté.

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) pour la page SaaS, [http://localhost:3000/demo](http://localhost:3000/demo) pour la vitrine paroissiale et [http://localhost:3000/admin](http://localhost:3000/admin) pour la console.

## Vues disponibles

- `/` — page de présentation commerciale d’Ecclesia Digital (SaaS).
- `/demo` — exemple de vitrine publique pour une paroisse.
- `/admin` — tableau de bord.
- `/admin/site` — aperçu du site.
- `/admin/content` — annonces et publications.
- `/admin/events` — calendrier et événements.
- `/admin/community` — groupes paroissiaux.
- `/admin/finance` — contributions de démonstration.
- `/admin/messages` — boîte de réception fictive.
- `/admin/media` — médiathèque de démonstration.
- `/admin/settings` — identité et membres de l’équipe.
- `/admin/access` — organisation, invitations et rôles.
- `/admin/schedules` — horaires récurrents et exceptions.
- `/admin/leadership` — responsables, mandats et équipes.
- `/admin/membership` — demandes d’adhésion et cartes.
- `/admin/appointments` — rendez-vous et secrétariat confidentiel.
- `/admin/prayer` — intentions privées et témoignages modérés.
- `/admin/domains` — domaines, vérification et publication.
- `/admin/subscriptions` — offres, échéances et modules.
- `/admin/notifications` — historique d’envoi et préférences.
- `/admin/privacy` — demandes d’accès, export et suppression.
- `/admin/operations` — supervision, sauvegardes et incidents.
- `/admin/quality` — vérifications QA et préparation des livraisons.

## Organisation du frontend

- `models/` — types des entités utilisées dans les vues.
- `services/` — données et actions simulées, sans appels réseau.
- `components/` — navigation, icônes, éléments communs et actions de démonstration.
- `views/` — vitrine et console d’administration.
- `app/` — routes Next.js et styles globaux.

Les images décoratives de la vitrine utilisent des URL Unsplash. Remplacer ces visuels par des images autorisées de la paroisse avant toute publication.
