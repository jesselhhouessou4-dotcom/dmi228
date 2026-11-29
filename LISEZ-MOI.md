# Correctif de sécurité — numéros de commande

À faire :
1. Copie `src/routes/suivi.tsx` dans ton dépôt (remplace le fichier existant).
2. Lance la migration `drizzle/migrations/0017_unguessable_order_numbers.sql` sur ta base, APRÈS les migrations 0015 et 0016.

Effets :
- Les nouvelles commandes ont un numéro aléatoire, préfixe DMI- conservé : ex. DMI-7K3Q9M2X.
- Une commande passée sans compte n'est consultable / annulable que si son numéro est aléatoire.
- Les anciens numéros (DMI-1058…) ne sont plus accessibles par n'importe qui : seulement par leur propriétaire (compte client) et par l'admin.
- Un client sans compte qui a une commande ANCIENNE encore en cours au moment de la migration ne pourra plus la suivre : lance la migration quand il n'y a pas de livraison en attente.

Test conseillé après la migration : passe une commande de test, vérifie que le numéro est de la forme DMI-XXXXXXXX, qu'on la retrouve dans « Suivre ma commande », et qu'un ancien numéro tapé sans être connecté répond « Aucune commande trouvée ».
