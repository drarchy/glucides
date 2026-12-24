# Feuille de route du Compteur de Glucides

Les priorités vont de P0 à P3. Chaque case correspond à une modification vérifiable séparément. Conserver le fonctionnement hors ligne, la compatibilité des sauvegardes et le démarrage sans compilation.

## P0 — Fiabiliser les calculs et l’affichage des aliments importés

- [ ] **Corriger la sélection d’un aliment** dans `selectAliment`. Calculer le poids en grammes avant de changer d’unité. Ajouter un test qui reproduit le défaut observé. Pour deux madeleines de 30 g à 50 %, sélectionner à nouveau le même aliment doit conserver 2 pièces et 30 g de glucides. Passer ensuite à un aliment vendu au poids doit conserver 60 g de poids.
- [ ] **Éviter les arrondis successifs** dans `togglePc`. Garder la précision du poids en mémoire et dans la sauvegarde. Avec une portion de 30 g, vérifier que 100 g restent 100 g après plusieurs allers-retours entre grammes et pièces, y compris après rechargement. Répéter avec 1 g pour vérifier que la quantité ne tombe pas à zéro.
- [ ] **Afficher les noms comme du texte** dans la recherche et les formulaires. Utiliser `textContent` et la propriété `value` pour les noms saisis ou importés. Importer un aliment nommé `Pain <b>complet</b> & "graines"` et vérifier que son nom reste littéral lors de la recherche, de la sélection et de l’export.

## P1 — Protéger les saisies et le fonctionnement hors ligne

- [ ] **Unifier la validation** à la création, à la modification, dans le repas et à l’import. Accepter les pourcentages finis de 0 à 100 inclus, les quantités positives ou nulles et les poids par portion strictement positifs lorsqu’ils sont renseignés. Refuser les noms personnels vides ou en double et les nombres incomplets comme `20abc`. Signaler les erreurs sans écraser une valeur valide.
- [ ] **Étendre les tests de calcul** aux repas de plusieurs lignes, aux décimales et aux écarts de référence. Pour une référence de 60 g, vérifier les écarts de −18 g, 0 g et +12 g avec des repas de 42 g, 60 g et 72 g. Vérifier que « Nouveau repas » conserve la référence.
- [ ] **Sécuriser la persistance** des trois clés `localStorage`. Tester une clé illisible à la fois et une écriture refusée. L’application doit rester utilisable, prévenir l’utilisateur et préserver les données récupérables. Tester aussi la réimportation du même export sans doublon ni écrasement.
- [ ] **Limiter le nettoyage du cache** dans `sw.js` aux anciennes versions de l’application. Simuler une mise à jour où une base alimentaire manque. La version précédente doit rester utilisable hors ligne et les caches des autres applications doivent rester intacts.

## P2 — Vérifier les changements avant publication

- [ ] **Documenter les consignes communes** dans `AGENTS.md` et les référencer depuis `CLAUDE.md`. Couvrir les unités, les arrondis, les formats de sauvegarde, les sources CIQUAL, les commandes de test et la mise à jour du cache.
- [ ] **Automatiser les tests** dans [GitHub Actions](../.github/workflows/main.yml) pour les demandes de fusion et les envois sur `master`. Vérifier qu’un test en échec bloque le déploiement et qu’une demande de fusion ne déclenche aucun transfert FTP. Exclure les tests et les consignes des fichiers publiés.
- [ ] **Vérifier le transport du déploiement** avec l’hébergeur. Documenter le protocole utilisé et valider un transfert chiffré sur une cible de test.

## P3 — Simplifier la maintenance et accélérer la recherche

- [ ] **Isoler progressivement les fonctions de calcul, de recherche et de stockage** pour les tester sans navigateur. Ajouter tout nouveau fichier nécessaire au cache et vérifier un redémarrage hors ligne.
- [ ] **Optimiser la recherche** en préparant les noms normalisés une seule fois et en dédoublonnant avec un `Set`. Comparer les temps avant et après sur le même appareil. Vérifier les accents, les requêtes à plusieurs mots, les doublons et la limite de huit résultats.
- [ ] **Aligner le [README](../README.md) sur le classement réel**. Les aliments personnels passent en premier. Pour les deux bases intégrées, la pertinence prime et la liste simplifiée départage les résultats de même pertinence. Ajouter un test couvrant ce cas.
