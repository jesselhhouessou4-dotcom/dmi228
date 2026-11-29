# Vioum — touches « livraison rapide », réglages admin et corrections mobile

Ce ZIP ne contient QUE les fichiers modifiés depuis la version Vioum que tu as déjà appliquée.
Copie-les dans ton dépôt en gardant les mêmes chemins (ils remplacent les fichiers existants).

## Migrations à lancer sur ta base (dans cet ordre)
1. `drizzle/migrations/0015_notifications_vioum.sql` : messages de notification courts (« ⚡ En route ! »…).
2. `drizzle/migrations/0016_eta_and_individual_lock.sql` : délai de livraison (30 min par défaut) + verrou des commandes individuelles.
Sans la 0016, le délai affiché reste à 30 et le verrou ne fonctionne pas.

## Ce que ça change
- Touche 1 : le V du logo « file » à l'ouverture de l'accueil (`src/styles.css`, `src/routes/index.tsx`).
- Touche 2 : pastille « ⚡ Livré en ~30 min » (accueil + menu), délai modifiable dans Admin > Horaires.
- Touche 3 : suivi en trajet avec vélo qui avance (`src/routes/suivi.tsx`).
- Touche 4 : bouton Commander avec éclair + flèche (`src/routes/index.tsx`).
- Touche 5 : notifications courtes (migration 0015).
- Verrou : Admin > Horaires > « Verrouiller les commandes individuelles » (seules les commandes groupées passent ; contrôle aussi côté base).
- Mobile : en-tête (logo / panier / déconnexion), cartes de commandes admin, onglets et filtres, espace client.

## Fichiers
- drizzle/migrations/0015_notifications_vioum.sql
- drizzle/migrations/0016_eta_and_individual_lock.sql
- src/components/CustomerNav.tsx
- src/components/DeliveryBadge.tsx
- src/components/Logo.tsx
- src/components/SiteHeader.tsx
- src/integrations/supabase/types.ts
- src/lib/shop-settings.ts
- src/routes/_authenticated/admin.tsx
- src/routes/_authenticated/mon-espace.tsx
- src/routes/commande.tsx
- src/routes/index.tsx
- src/routes/menu.tsx
- src/routes/suivi.tsx
- src/styles.css