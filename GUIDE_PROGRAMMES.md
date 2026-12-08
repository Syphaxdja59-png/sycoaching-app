# Syphax Academy – gestion des programmes

## Coach
1. Le client crée son compte, puis le coach ouvre Admin.
2. Rechercher son email, puis « Voir / éditer le programme ».
3. Importer un TXT, CSV ou TSV, ou coller un tableau Excel/Numbers dans l'éditeur et le convertir.
4. Relire le résultat, choisir le niveau, puis enregistrer le programme.
5. Pour réutiliser une base, enregistrer une copie anonymisée dans « Mes modèles ». La bibliothèque est locale au navigateur ; exporter/restaurer le JSON pour transférer les modèles.

Exemple CSV UTF-8 :
```csv
Semaine;Séance;Exercice;Séries;Répétitions;Repos;RIR
1;Push;Développé couché;4;6-8;120 s;3
1;Push;Élévations latérales;3;12-15;60 s;3
2;Push;Développé couché;4;6-8;120 s;2
```

Utiliser une ligne d'en-têtes et une ligne par exercice. Toutes les colonnes non vides sont conservées. Exporter une feuille à la fois depuis Excel/Numbers. Pour un PDF, copier le texte ou le convertir en TXT. Les formats PDF, XLSX et Numbers natifs ne sont pas encore pris en charge.

## Vérification avant déploiement
- Exécuter `node --test tests/programImport.test.mjs` puis `npm ci && npm run build`.
- Tester inscription, connexion Google d'un coach existant, import, sauvegarde et affichage avec un compte client de test.
- Contrôler dans Firebase les règles réellement déployées : lecture de son propre document, écriture limitée aux champs de profil, interdiction de modifier son rôle ou son programme, accès coach réservé aux comptes autorisés. La protection des routes React ne remplace pas les règles Firestore. Aucune règle de production n'est modifiée par cette branche.
- Les documents personnels des clients ne doivent jamais être commités dans ce dépôt public. Les modèles locaux doivent être anonymisés.
- Avant d'activer Stripe, harmoniser les prix publics et le backend, configurer les URL de retour, installer la dépendance Stripe et vérifier les webhooks. Les prix existants ne sont pas modifiés dans cette branche.
- Compléter les mentions légales et la politique de confidentialité avant commercialisation.
