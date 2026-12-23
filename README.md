# Révisions DSCG · UE1 et UE4

Application de révision IPESUP pour le DSCG, nouveau programme (session 2027) :

- **UE1 Gestion juridique, fiscale et sociale** : cours des huit sous-parties (parties 1 à 3), exercices corrigés, QCM et quiz « Au programme ? ».
- **UE4 Comptabilité et audit** : cours des blocs 1 à 3, exercices corrigés, cas chiffrés à données variables, QCM et quiz « Au programme ? ».

Le sélecteur UE1 / UE4 de l’en-tête change d’UE ; la progression est enregistrée séparément pour chacune dans le navigateur. Les liens `#ue1` et `#ue4` ouvrent directement l’UE correspondante.

Ouvrir `index.html` dans un navigateur, ou via GitHub Pages.

## Cas chiffrés à données variables (UE4)

L’onglet « Cas chiffrés » propose 18 cas : 8 sur les restructurations (bloc 1), 10 sur les comptes de groupe (bloc 2). Chaque ouverture tire un nouveau jeu de données ; l’énoncé et le corrigé (calculs, écritures, bilans) sont recalculés par le code à partir de ce jeu, jamais saisis.

- Un jeu est identifié par son numéro, repris dans l’adresse : `#cas-partage-48213` rouvre exactement le même énoncé, ce qui permet de le donner à un groupe. `#cas-partage` tire un jeu au hasard.
- Les cas suivent le même verrou que le chapitre de cours auquel ils sont rattachés.
- Identifiants : `parite`, `soulte`, `fiscal`, `apport-reel`, `boni`, `mali-technique`, `actions-propres`, `apa`, `perimetre`, `derogatoires`, `credit-bail`, `stocks-internes`, `cession-interne`, `ecart-acquisition`, `partage`, `mise-en-equivalence`, `conversion`, `resultat-par-action`.

Banc d’essai : `node tests/cas-banque.test.js` tire 2 000 jeux par cas, vérifie que chaque écriture et chaque bilan sont équilibrés, puis recalcule les exemples chiffrés du cours avec le code de la banque.

## Autres pages

- **Objectif Culture Générale** : application de révision (100 fiches, 1 200 QCM thématiques, 12 tests blancs chronométrés), dans `culture-generale/` : https://dscg-one.vercel.app/culture-generale/ (Vercel) ou https://antoinelamyipesup.github.io/dscg/culture-generale/ (GitHub Pages). La page invite à poser son icône sur l'écran d'accueil du téléphone.
- **Objectif 600, l'appli** : application de révisions du TAGE MAGE® tirée du livre « Objectif 600 au TAGE MAGE® » (539 questions corrigées, sous-tests chronométrés, mode concours, tirs au but, échauffements, fiches), dans `objectif-600/` : https://antoinelamyipesup.github.io/dscg/objectif-600/ (GitHub Pages). Hébergée ici pour l'instant ; elle est aussi dans le dépôt `tagemage`.
- **Foot Max +** a déménagé dans son propre dépôt, `footmaxplus` : https://antoinelamyipesup.github.io/footmaxplus/
