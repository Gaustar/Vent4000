# Changelog

Toutes les versions notables du projet sont documentées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/),
versionnage [SemVer](https://semver.org/lang/fr/) (`MAJOR.MINOR.PATCH`).

## [2.10.2] — 2026-12-15

### Ajouté
- Hors saison, la reprise après une absence est calculée pour le premier jour d'ouverture habituel de la saison suivante (« À la réouverture (samedi 6 mars), … ») : chaque membre voit ce qu'il devra repasser d'après son profil.

## [2.10.1] — 2026-12-12

### Modifié
- Fin de saison habituelle au 12 décembre (au lieu du 15) : le club a fermé le samedi 12/12/2026 et son planning ne couvrait pas le dimanche 13, que l'app proposait donc comme jour ouvert. Une ouverture plus tardive publiée par le club reste affichée (« Ouverture exceptionnelle »).

## [2.10.0] — 2026-11-14

Revue complète par quatre relecteurs (responsable technique, comité, utilisateur, fiabilité).

### Modifié — verdict (plus strict : jamais de feu vert sans preuve)
- Des nuages bas dont aucun modèle ne donne la hauteur ne valident plus « base ≥ 3000 ft ».
- Un seul modèle qui annonce une couche basse non mesurée suffit à passer en orange (avant : une majorité).
- Orage et pluie : sans donnée, plus de « respecté » par défaut.
- Une seule source pour une condition légale : orange.
- METAR automatique « NCD » : plafond inconnu, et non « aucun plafond ».
- L'orange s'appelle « Incertain » (au lieu de « Ça passe juste »).

### Modifié — présentation
- L'app se dit « non officielle » dans son nom, son en-tête et son pied de page ; « sans garantie » dès l'accueil.
- Licence MIT ajoutée ; licences des données affichées pour tous.
- Bloc Club : message replié après le premier paragraphe, plus de seconde heure de début quand le message en donne une.
- Langage courant (« Aucun jour sûr », « À toi de voir »), références réglementaires de l'écran Bienvenue en mode expert.
- La limite de sauts n'est plus montrée à un passager tandem ; « Ciel à Charleroi » explique pourquoi Charleroi.

### Corrigé — fiabilité
- Prévisions lentes ou en erreur : la dernière copie datée s'affiche au lieu d'un écran d'erreur.
- « 1er novembre » lu correctement dans le planning du club (effectif après redéploiement du relais).
- Le nom du cache suit la version de l'app (test), pour qu'aucun téléphone ne reste sur une ancienne version.
- Avion : une interrogation toutes les 30 s (au lieu de 15) tant qu'aucun avion n'est en vue.

## [2.9.1] — 2026-11-14

Tour complet de l'app sur téléphone : lisibilité, aucune règle ni aucun seuil modifié.

### Modifié
- Radar : s'ouvre à 5 km (bouton en premier), et de lui-même quand un avion est en vue.
- Radar : la trace des 20 dernières minutes est gardée entre deux ouvertures de l'app.
- Club : « Ouverture prévue aujourd'hui » au lieu de « Prochain jour » le matin d'un jour d'ouverture.
- Vue Jour : une même raison n'apparaît plus deux fois ; quand aucune source n'est en échec,
  on nomme celle qui fait douter au lieu d'écrire « 0/5 sources en échec ».
- Conseil de déplacement : « pari ouvert » en langage courant.
- Accueil : les barres horaires de tous les jours commencent et finissent à la même heure.

### Corrigé
- Tableau des sources : toutes les colonnes tiennent à l'écran d'un téléphone.
- Légende du tableau, références réglementaires coupées, espaces avant les unités,
  police des listes déroulantes, étiquette d'altitude du radar.
- Le niveau n'est plus affiché dans l'en-tête avant d'avoir été choisi.

## [2.9.0] — 2026-11-13

Revue complète de l'app (relecture + juge indépendant). Toutes les corrections
vont dans le même sens : jamais de feu vert sans preuve.

### Modifié — verdict
- **Nuages épars sous 3000 ft** : les textes disent « base de nuages : minimum
  3000 ft », sans seuil de couverture. Une couche ≥ 5/8 sous 3000 ft reste un
  échec ; des nuages épars (FEW/SCT) sous 3000 ft donnent maintenant « orange ».
- **Observation de Charleroi** : mauvaise, elle tranche seule ; bonne, elle vote
  avec les prévisions au lieu de les effacer. Prévisions en échec et observation
  conforme : orange.
- **Couche basse sans hauteur** : si la majorité des modèles annonce une couche
  basse ≥ 5/8 et qu'aucune source n'en mesure la hauteur, orange.
- **Une seule heure tenable** (fin de journée, éclaircie) : orange « fenêtre
  courte » au lieu de « ça ne saute pas ».

### Corrigé
- METAR sans groupe de nuages lisible (« OVC/// ») : plafond inconnu, et non
  plus « pas de plafond ».
- Orage au voisinage (VCTS) : orange.
- Heure sans aucune source : orange, jamais vert.
- Hors ligne avec des données de la veille : les jours passés sont ignorés et
  l'âge des prévisions s'affiche dans la carte du verdict et la vue Jour.
- Thème nuit : bouton sélectionné illisible (blanc sur bleu clair).
- Liens du pied de page trop petits pour le doigt.

### Ajouté
- « Indication seulement : la décision appartient au club » sous le verdict.
- Politique de sécurité de la page (CSP) : seuls les serveurs de données de
  l'app peuvent être joints.
- Base des nuages des modèles : vérifié qu'elle est comptée depuis le sol.

## [2.8.1] — 2026-11-13

### Modifié
- **Reprise après une absence** : la ligne reste affichée sur l'accueil même
  quand il n'y a rien à repasser, et annonce la prochaine échéance — la date,
  le nombre de jours restants et ce qu'il faudra alors repasser.

## [2.8.0] — 2026-11-13

### Ajouté
- **Reprise après une absence** : avec ton nombre de sauts et la date de ton
  dernier saut (Réglages), l'accueil affiche ce que le club te demande de
  repasser, d'après son tableau « Absence / Expérience ». Les élèves AFF
  indiquent leur niveau (2 à 4, ou 5 à Solo).
- Seule une partie du tableau est reprise (jusqu'à moins de 100 sauts,
  jusqu'à la colonne « 1 an ») : au-delà, l'app renvoie vers le club.

## [2.7.0] — 2026-11-01

### Ajouté
- **Radar sur photo aérienne** : le fond du radar est l'orthophoto la plus
  récente du Géoportail de la Wallonie (SPW, données ouvertes), pour voir
  au-dessus de quel champ ou village passe l'avion. Voile aux couleurs du
  thème et étiquettes détourées pour rester lisibles (jour et nuit).
- **Zoom 20 km / 5 km** autour du terrain (cercles tous les 5 km ou 1 km).
  Un avion (ou « toi ») plus loin que l'échelle reste posé au bord du
  radar, dans sa direction, avec sa distance (« · à 12,2 km »).
- **Repères au sol** à 20 km : Namur, Gembloux, Fleurus, Éghezée
  (centres OpenStreetMap).
- Le service worker garde la photo en cache : pas de re-téléchargement à
  chaque rafraîchissement du radar (10 s), et elle reste visible hors-ligne.
  Elle est demandée en CORS et seule une vraie image est gardée (le serveur
  répond « 200 text/xml » en cas d'erreur).

### Modifié
- Altitude de l'avion sur le radar en mètres (« 2 990 m », jauge
  « 4 000 m ») : « 3,0 km » se confondait avec les cercles de distance.
- Étiquettes près du bord droit placées à gauche du point (plus coupées).
- Trace de l'avion plus épaisse, avec un liseré, lisible sur la photo.

## [2.6.1] — 2026-10-25

### Modifié
- **Heures de saut : du lever au coucher du soleil, dès l'ouverture du club
  à 8h30** (précisé par un membre). L'app comptait à partir de 9h00
  (ancien site : « les séances débutent à 9h00 ») ; l'heure 8h30-9h entre
  désormais dans le calcul, et le lever du soleil repousse le début s'il
  est plus tardif (fin de saison). Question RT n° 5 close.
- Les fenêtres affichent leurs **vraies bornes** (« 8h30 → 17h29 ») au
  lieu d'heures rondes (« 8h → 18h ») ; le calcul reste par heure.

## [2.6.0] — 2026-10-25

Prête à être montrée au club : l'app parle à tout le monde (passager
tandem, élève, famille), le technique passe derrière des menus. Calcul du
verdict inchangé.

### Modifié
- **Langage courant partout** (`js/langage.js`) : « Vent trop fort pour
  ton niveau », « Nuages trop bas », « Prévision lointaine : elle peut
  encore changer », « Vent d'ouest 26 km/h · quelques nuages à 910 m ·
  bonne visibilité », « L'avion du club vole · 3 780 m · en montée »,
  « De 9h à 16h », « dans 6 jours ».
- **Masqué par défaut** (visible en **mode expert**, Réglages ›
  Affichage) : nombre de sources « x/y », METAR brut, altitude en pieds et
  âge du signal de l'avion, explication MLAT, références réglementaires,
  liste des modèles.
- Vue Jour : nouvelle liste **« Heure par heure »** en clair (verdict,
  vent, ce qui coince) ; tableau règle × heure, observation, TAF, détail
  d'une heure, sources, vent en altitude et boussole de piste regroupés
  dans **« Détails techniques »** (ouvert d'office en mode expert).

### Tests
104 tests (+ langage).

## [2.5.2] — 2026-10-25

### Ajouté
- **« Me situer »** sur le radar de l'avion : le membre apparaît sur le
  radar (dans un rayon de 20 km) et l'app indique **où lever les yeux** —
  direction et angle au-dessus de l'horizon (« au NNE, 17° »), distance au
  sol et en ligne droite (`vueDepuis`, `js/avion.js`). Angle approché :
  l'altitude de l'avion est barométrique.
- Vie privée : la position sert uniquement sur le téléphone, n'est ni
  enregistrée ni envoyée, et le suivi s'arrête dès qu'on quitte l'accueil.
  Seul le choix « me situer » est mémorisé (profil, `maPosition`).

### Tests
101 tests.

## [2.5.1] — 2026-10-25

Vérification de la source de l'avion, sur les archives adsb.lol de F-GHGZ
(Mode S 391CD9) du 26/09 au 11/10/2026.

### Constat
- F-GHGZ **n'émet pas sa position** (pas d'ADS-B « out ») : 100 % des
  positions viennent de la **multilatération (MLAT)**. Elle fonctionne
  bien en vol : une position toutes les ~5 s, de 600 à 15 200 ft, jusqu'à
  15 km du terrain, 13 à 18 montées par jour, toutes vues.
- **Invisible près du sol** : perdu sous 200-700 m, retrouvé après le
  décollage vers 550-1 300 m. Au sol entre deux montées : aucun signal.
- Le MLAT ne fournit **jamais de cap** et parfois pas de vitesse.
- adsb.lol et adsb.fi renvoient bien les cibles MLAT en temps réel
  (signal de 1 à 3 s). Délai jusqu'à l'écran : ~5 à 25 s.

### Corrigé
- Le radar dessinait l'avion toujours pointé vers le nord (cap absent) :
  la direction est maintenant **calculée d'après la trace** ; sans trace,
  un point sans direction.

### Ajouté
- **Dernier signal** : quand l'avion disparaît, l'app affiche quand, à
  quelle altitude, en montée ou en descente et où il a été vu pour la
  dernière fois (conservé 2 h sur le téléphone).
- Explication affichée : pas de signal entre deux montées, c'est normal.
- Zone élargie à 20 km (15 km au plus relevés) ; interrogation toutes les
  10 s quand l'avion est en vue.

## [2.5.0] — 2026-10-25

Mise à niveau du design (conception : `docs/DESIGN.md`) et app
personnelle à chaque membre. Règles, seuils et calcul du verdict
inchangés ; la seule personnalisation qui touche le verdict est la marge,
qui ne peut que durcir.

### Ajouté
- **La réponse d'abord** : en tête de l'accueil, le prochain de *mes*
  jours qui saute (sinon le plus jouable et son motif), avec le conseil de
  trajet et la limite appliquée.
- **Bloc « Maintenant »** : état du club, observation de Charleroi et
  **avion du club en direct** (ADS-B via le relais `/avion` : altitude,
  montée/descente, distance, vitesse, âge du signal ; radar SVG avec trace
  et jauge jusqu'à l'altitude de largage). « Pas de signal » n'est jamais
  présenté comme « au sol ».
- **Profil** (`js/profil.js`) : prénom, nombre de sauts (rappelé à côté de
  la limite de sauts du club les jours limites, sans effet sur le verdict),
  **mes jours** (les autres jours restent visibles, en retrait), **marge**
  sous la limite du brevet, thème nuit/jour/auto, **unité du vent**
  (km/h, kt, m/s — affichage seulement). Migration automatique des anciens
  réglages. **Export/import par code** pour changer d'appareil, sans serveur.
- **Écran de bienvenue** au premier lancement (remplace la carte « Quel est
  ton niveau ? »).
- Vue Jour : **« Pourquoi »** (règles en cause et nombre d'heures
  concernées), limite appliquée quand une marge est réglée.
- Réglages en sections repliables, dont **Vie privée**.

### Modifié
- **Contrastes** mesurés et relevés à ≥ 4,5:1 partout, y compris vert,
  ambre et rouge du thème jour (lecture en plein soleil) ; échelle
  typographique à 7 tailles ; cibles tactiles de 44 px.
- Jours d'ouverture en **lignes compactes**.

### Tests
99 tests (+ profil, avion).

## [2.4.0] — 2026-10-25

La décision du club dans l'app. Calcul du verdict et seuils inchangés.

### Ajouté
- **État des activités du club** sur l'écran d'accueil, repris mot pour
  mot de la page météo publique du Paraclub : libellé, message, prochain
  jour avec l'heure du point météo et le start prévu, date de mise à jour
  du club, âge de la lecture (« hors ligne » si c'est une copie).
- **Planning réel** : les jours listés par le club priment sur le
  calendrier habituel. Fermetures (jour habituel absent du planning → retiré et
  signalé), ouvertures exceptionnelles (« Ouverture exceptionnelle »),
  point météo sur la carte du jour, « Confirmé par le club » dans la vue
  Jour. Au-delà du dernier jour listé, calendrier habituel.
- **Relais Cloudflare** (`relais/`) : le site du club n'a ni API ni CORS.
  Page publique seulement (la limite de sauts de l'espace membre n'est
  pas reprise), copie de 2 min, User-Agent « Vent4000-relais ».
- `js/club.js` (pur, partagé relais/app) et 6 tests, dont la page réelle
  relevée le 2026-10-25.

### Corrigé
- **TCU n'est plus appelé « cumulonimbus »** : un cumulus bourgeonnant
  (TCU) reste traité comme un CB pour le verdict (orange, par prudence),
  mais l'app l'affiche « cumulus bourgeonnant (TCU) » / « TCU ». Trouvé
  sur le TAF EBCI du 2026-10-25 (`FEW025TCU`).

### Tests
90 tests.

## [2.3.1] — 2026-10-25

Le Paraclub a refait sa page météo (publique et espace membre). Relue en
entier ; calcul du verdict, seuils et sources inchangés.

### Modifié
- **Lien « Page météo du club »** (ex-« Briefing officiel du club ») : la
  page membres affiche désormais l'état des activités, l'heure du point
  météo, la **limite de sauts** du jour et les vrais jours d'ouverture.
  L'avertissement des journées orange renvoie vers cette limite.
- **Calendrier annoncé comme habituel** : l'app ne connaît pas les
  fermetures exceptionnelles (le club était fermé le 24-25 octobre, jours
  que l'app comptait ouverts). Une note sous la liste le dit.
- README : banderole de 7h10 remplacée par la page météo ; question RT
  ajoutée sur le « start prévu 8h30 » (l'app garde 9h00).

### Vérifié
- Le club affiche lui aussi le METAR et le TAF de Charleroi (EBCI) : le
  décodage de l'app concorde avec le sien sur les messages du jour.
- Pas d'API ni de CORS sur le site du club : aucune lecture automatique
  possible depuis l'app.

## [2.3.0] — 2026-10-13

Recherche dans les textes d'origine sur les questions restées ouvertes
(détail dans le README, « Ce qui reste à faire confirmer par le RT »).
Les seuils et le calcul du verdict sont inchangés ; ce qui change, c'est
ce que l'app affirme à leur sujet.

### Modifié
- **Rafales : un choix de prudence, plus une « règle ».** Aucun texte belge
  ne dit si la limite du brevet porte sur le vent moyen ou sur la rafale
  (GDF-05 §6 : « moyenne » ; RSB FWCP et BVR VVP : « vitesse du vent »).
  L'app continue d'appliquer la limite aux deux, mais ne cite plus le RSB
  comme source de la règle « rafales » : elle l'annonce comme sa prudence.
- **Sources partielles.** Une source qui ne contredit aucune règle mais ne
  fournit pas une donnée légale (base d'une couche basse, visibilité)
  n'est plus présentée comme pleinement favorable : « 3/3 sources, dont 2
  partielles », et « ~ » au lieu de « ✓ » dans le tableau des sources.
- **Carburant au choix** : diesel, essence 95 E10 ou 98 E5 (prix officiels
  Statbel). Sans prix connu pour le carburant choisi, pas de montant.

### Tests
83 tests (+ sources partielles, prix par carburant).

## [2.2.0] — 2026-10-13

Préparation d'une présentation au club : l'app ne suppose plus rien de
celui qui l'ouvre. Règles, données et calcul du verdict inchangés.

### Modifié
- **Trajet propre à chaque membre.** Un trajet de domicile codé en
  dur est remplacé par un réglage facultatif (distance, durée,
  consommation), conservé sur le téléphone. Sans trajet, le conseil de
  déplacement reste, sans coût. Chaque élément n'est chiffré que s'il est
  connu : le prix de repli du carburant (2,50 €/L, valeur fixe) est
  supprimé — sans prix officiel du jour, pas de montant.
- **Premier lancement : choix du niveau.** L'app demande le niveau une
  fois, au lieu d'appliquer « Tandem » en silence. En attendant le choix,
  le palier le plus strict reste appliqué.
- **Polices embarquées** (Barlow, Barlow Condensed, IBM Plex Mono — SIL
  OFL 1.1) : plus aucun appel aux serveurs de Google, typographie correcte
  dès le premier lancement hors-ligne.
- Couleurs du manifeste alignées sur le thème.

### Corrigé
- Vue Jour : une règle qu'aucune source ne renseigne (« Ouverture sous la
  couche » quand la base des nuages est inconnue) s'affichait « respectée ».
  Elle s'affiche « sans donnée ». Le verdict n'est pas concerné : dans ce
  cas la règle du plafond est déjà « non vérifiable » (orange).

### Tests
80 tests (+ trajet absent ou partiel).

## [2.1.1] — 2026-10-13

Fiabilité de l'affichage, sans toucher aux règles, aux données ni au calcul
du verdict.

### Corrigé
- **Données figées dans l'app installée.** La météo n'était chargée qu'au
  démarrage ; dans la TWA, la page reste vivante entre deux ouvertures et
  pouvait montrer le verdict de la veille, avec un bandeau « mis à jour à… »
  qui ne passait jamais en alerte. Les données sont maintenant rechargées
  au retour sur l'app (et toutes les 15 min à l'écran), et l'âge affiché
  est réévalué chaque minute.
- Un rechargement raté laisse les données en place, avec leur heure réelle
  et la cause de l'échec dans le bandeau.
- Après minuit, le jour ouvert reste le bon (retrouvé par sa date).
- **Hors-ligne, les données du cache étaient datées de l'instant présent.**
  L'en-tête HTTP `Date` d'Open-Meteo n'est pas lisible en CORS : l'app
  retombait sur l'heure courante et l'alerte « non rafraîchies » ne se
  déclenchait jamais. Le service worker horodate désormais chaque réponse
  mise en cache.

### Ajouté
- Le bandeau signale « TAF / METAR EBCI indisponible » quand MET Norway ne
  répond pas : le verdict repose alors sur les modèles seuls.

### Tests
78 tests (+ délai de rechargement, heure de réception du cache).

## [2.1.0] — 2026-10-01

Demande : « aucune spéculation ; se baser sur les plus précises des données
disponibles pour la zone, avec les règles du parachutisme selon
l'expérience ». La v2.0 ne la satisfaisait pas : probabilité pondérée par
des poids choisis, plafond estimé, seuils sans texte. Tout cela est retiré.

### Règles — uniquement des textes, cités dans l'app
- Relu au texte : CIR/GDF-05 §6 et RSB FWCP v2.1 §3.4.1, §3.4.2, §3.5,
  §6.4.1 (archivés dans `docs/`). Chaque règle affiche sa référence.
- **Tandem** : 28 km/h (valeur sans source) → 7 m/s, seule ligne du barème
  qui couvre un sauteur sans brevet ; ouverture 5000 ft (RSB §6.4.1).
- **Brevet A** : ouverture 1200 m (valeur FFP) → 3000 ft (RSB §3.5).
- **Plafond** : la marge de 300 m au-dessus de l'ouverture (choix de
  conception) est supprimée ; plancher légal 914 m pour tous. Une couche
  sous l'altitude d'ouverture du tandem ou de l'AFF passe en orange.
- Retirés du verdict (aucun texte) : écart rafale/moyenne, « proche du
  seuil », hausse rapide, vent à l'ouverture et au largage, gradient, CAPE,
  thermiques, froid, givrage, marge de visibilité 5 km.
- Réglage personnel : seulement un vent max plus strict que le règlement ;
  le champ plafond est supprimé.

### Données — les plus précises pour EBNM
- **TAF de Charleroi** (prévision officielle d'aérodrome) et METAR via MET
  Norway (CORS ouvert), avec lecture complète des groupes BECMG, TEMPO,
  PROB30/40 et FM, et conversion heure locale ↔ UTC (changement d'heure
  compris).
- **5 modèles de 1,3 à 2,2 km** (AROME HD, ICON-D2, HARMONIE KNMI et DMI,
  UKMO 2 km). HARMONIE DMI et UKMO **calculent la base des nuages** : c'est
  la seule source de plafond prévu hors TAF. Ailleurs, le plafond est soit
  déduit par définition (couche basse < 5/8 → aucun plafond sous 2 km),
  soit déclaré non vérifiable — jamais estimé.
- Modèles régionaux 7-10 km (ICON-EU, ECMWF IFS, ARPEGE) seulement hors
  portée des modèles 2 km, et signalés.
- Supprimés : ensembles (0,25° et plus), probabilité pondérée, profil de
  nuages dérivé de l'humidité, formule T/Td, estimation de dérive et de
  séparation (taux de chute supposés).

### Décision
- Chaque source est confrontée à chaque règle ; l'app affiche le compte.
  Plus de la moitié en échec → rouge ; une partie → orange ; aucune
  donnée → orange « non vérifiable » ; tout respecté → vert.
- L'observation tranche seule pour l'heure en cours.

### Interface
- Accueil : nombre de sources favorables à la place du pourcentage.
- Vue Jour : bloc TAF, tableau horaire en plages min–max des sources,
  règles avec référence, tableau des sources, vent en altitude en
  information. Bloc spot supprimé.

### Tests
76 tests : règles, combinaison des sources, METAR/TAF (BECMG, TEMPO, PROB,
FM, heure 24, fin de mois), heure locale ↔ UTC, invariants réglementaires.

## [2.0.0] — 2026-10-01

Refonte complète du moteur de décision et de l'interface. Objectif : la
réponse la plus précise possible à « est-ce qu'on pourra sauter ? », en
prenant en compte **tous** les paramètres météo qui comptent, et en disant
**à quel point** la prévision est sûre.

### Ajouté — probabilité de saut (`js/probabilite.js`)

- **7 modèles déterministes** interrogés en une requête : ICON-D2, AROME
  HD et HARMONIE KNMI (2-2,5 km, poids 3), ECMWF IFS, ICON-EU, UKMO et GFS
  (poids 2). Avant : 3 modèles, comparés sur le seul écart de vent.
- **122 scénarios d'ensemble** (ICON-EPS 40, ECMWF-ENS 51, GEFS 31). Chaque
  ensemble pèse autant ; leur poids total croît avec l'échéance (6 → 14),
  parce qu'à J+4 la dispersion compte plus qu'un run unique.
- Chaque modèle ou membre **vote** sur vent moyen, rafales, pluie et couche
  basse. La part pondérée des oui est la probabilité affichée, par heure et
  par jour. Un vote garde visible le scénario minoritaire qu'une moyenne
  écraserait.

### Ajouté — tous les paramètres météo comme facteurs explicites (`js/facteurs.js`)

Nouveaux paramètres lus et évalués : **gradient de vent en finale**
(10 → 180 m), **vent au largage** et séparation entre groupes, **couches
nuageuses sur 9 niveaux** (`js/nuages.js`), **brouillard** et code temps
présent, **bruine/averses**, **potentiel d'éclairs** ICON, **CIN** (une CAPE
forte verrouillée n'est plus un rouge), **indice de soulèvement**,
**thermiques** (couche limite), **froid au largage**, **isotherme 0 °C** et
**givrage avion**. Chaque facteur a sa valeur, son statut et son motif.

### Ajouté — plafond analysé sur le profil vertical (`js/nuages.js`)

- Couverture nuageuse lue sur 1000 → 600 hPa : base de la première couche
  ≥ 60 % interpolée entre niveaux, altitude de **largage possible sous la
  couche**. Une couche compacte n'est plus un rouge automatique : si sa base
  reste au-dessus du minimum du niveau, on saute dessous (orange « largage
  limité »).
- Filtres contre les faux plafonds : niveaux sous 100 m ignorés (brume de
  surface), couche rejetée si la couverture diagnostiquée par le modèle la
  dément.
- La formule T/Td historique ne sert plus que de repli.

### Ajouté — observation réelle : METAR de Charleroi (`js/metar.js`)

- EBCI (22 km, même plateau) via l'Iowa Environmental Mesonet (CORS ouvert).
  Bandeau « Observé » sur l'accueil et la vue Jour, METAR brut consultable.
- Pour l'heure en cours, l'observation **prime** : rafales, plafond,
  visibilité ou orage observés hors seuil → rouge. Un plafond bas prévu mais
  démenti par l'observation est ramené à orange (heure en cours et 2
  suivantes). Constaté le jour même : 97 % de couche basse prévue, FEW035
  observé.
- Chargée à part : l'affichage n'attend jamais le serveur METAR.

### Modifié — combinaison des verdicts (`js/scoring.js`)

- Blocage ferme (plafond, visibilité, orage, observation) → rouge.
- Blocage probabiliste (vent, rafales, pluie du modèle principal) → rouge
  seulement si la probabilité est aussi < 35 %, sinon orange « arbitré ».
- Plafond bas du seul modèle principal, démenti par la majorité des modèles
  → orange arbitré.
- Probabilité < 35 % → rouge ; 35-70 % → orange ; ≥ 70 % sans facteur limite → vert.
- Supprimé : `niveauConfiance` (écart de vent en km/h + pénalité d'échéance),
  remplacé par la netteté du consensus ; le relevé « current » d'Open-Meteo
  (un modèle, pas une mesure), remplacé par le METAR.

### Modifié — interface

- Accueil : cartes jour avec probabilité, verdict, fenêtre, motif et
  **bande horaire** (couleur = verdict, hauteur = probabilité).
- Vue Jour : **tableau horaire** paramètre × heure coloré par statut,
  détail de tous les facteurs, **consensus des modèles** (vote de chacun),
  **profil vertical** avec couverture nuageuse par niveau, spot avec
  séparation entre groupes.
- Réglages : explication de la méthode ; cadre réglementaire mis à jour
  (le texte disait encore le RSB FWCP « non consulté »).

### Tests

128 tests (`npm test`), dont 26 nouveaux dans `js/moteur.test.mjs` (METAR,
nuages, vote, facteurs, arbitrages). Les tests de confiance par écart de
vent sont retirés avec la fonction.

## [1.8.0] — 2026-09-23

### Ajouté — prix du carburant officiel et quotidien (`js/carburant.js`)

Le coût d'un aller-retour était figé à 2,50 €/L dans le code. Le diesel
belge ayant pris plus de 40 % en un an, un chiffre en dur devient faux en
quelques semaines et rend l'arbitrage du déplacement trompeur.

- Source : **API be.STAT de Statbel**, vue « Tarif officiel des produits
  pétroliers », alimentée par la Direction générale de l'Énergie du SPF
  Économie. C'est le prix **maximum légal** (une station peut vendre moins
  cher, jamais plus), mis à jour quotidiennement, sous licence CC BY 4.0.
- Choisie parce qu'elle renvoie `Access-Control-Allow-Origin` reflétant
  l'origine appelante : **utilisable directement depuis la PWA sur GitHub
  Pages, sans proxy ni clé d'API** (vérifié en réseau depuis le navigateur,
  pas seulement en curl).
- Repli en cascade : réseau → dernier prix connu en cache local → valeur de
  `config.js`. Le prix est un bonus, jamais bloquant : il est récupéré en
  parallèle de la météo et un échec ne retarde ni n'interrompt le
  chargement.
- La **provenance du prix** est indiquée au survol du coût (« prix officiel
  du jour » / « dernier prix connu » / « prix de repli ») : un coût affiché
  sans savoir d'où il sort n'aide pas à décider.

### Modifié — la page d'accueil ne tranche plus à ta place

L'écran d'accueil désignait un « meilleur créneau » sur les 7 jours à
venir. Ce choix unique tombait souvent sur un vendredi ou un dimanche,
alors que les sauts se font surtout le samedi : il mettait en avant un jour
qui n'était pas le bon et reléguait les autres.

- Le **bloc hero a été supprimé**. La liste des jours d'ouverture devient
  l'écran principal, tous les jours au même niveau.
- Le **détail** — conseil de déplacement, coût, barrière d'expérience,
  timeline, profil de vent, spot — n'apparaît plus que sur le jour
  sélectionné.

### Réglementation — l'ambiguïté du brevet B est levée

Le RSB FWCP plaçait le brevet B des deux côtés de son barème. Le **Basis
Veiligheidsreglement de la VVP** (homologue flamand, harmonisé avec la FWCP
au sein de la FBP) tranche : « Tot en met B-brevet : maximum 14 knopen /
Vanaf **C-brevet** : maximum 25 knopen ». Et 14 kts = 25,9 km/h ≈ les
7 m/s de la FWCP — même valeur, autre unité.

Le « à partir du brevet B » du RSB est donc très probablement une coquille
pour « brevet C ». **Aucune valeur ne change** (le brevet B était déjà à
25 km/h par prudence), mais le choix est désormais corroboré. La VVP
confirme aussi les 3000 ft et les 3 km : les trois textes concordent.

⚠ Reste non tranché par les deux fédérations : **moyenne ou rafale**. Seul
GDF-05 précise « de moyenne ».

### Tests

- 106 → **114 tests**. Nouveaux : extraction du Diesel B7 dans le format
  Statbel réel, robustesse (réseau HS, HTTP en erreur, JSON invalide,
  produit absent, prix nul), repli du coût sur la valeur de config, et sens
  de variation du coût avec le prix.

## [1.7.0] — 2026-09-23

L'app change de question. Elle répondait à « ça saute ? » ; elle répond
maintenant à **« est-ce que ça vaut le déplacement ? »** — ce qui n'est pas
la même chose quand on habite à ~100 km de la DZ.

### Ajouté — arbitrage du déplacement (`js/deplacement.js`)

- **Coût réel affiché** : un aller-retour de plusieurs centaines de km
  représente quelques heures et des dizaines d'euros de diesel par
  tentative au prix belge de l'époque (record de septembre 2026).
  L'arbitrage devient concret au lieu de rester théorique.
- **Conseil contextuel** — « Ça vaut le déplacement » / « Pari ouvert » /
  « Garde le créneau » / « Trop tôt pour décider » / « N'y va pas » —
  construit sur quatre éléments que l'app calcule déjà : verdict, durée de
  la fenêtre, confiance multi-modèle et échéance.
- **Deux faits du club structurent la logique**, tous deux sourcés dans la
  FAQ de paraclubnamur.be :
  - le club publie sa banderole météo « le matin même (à partir de 7h10 et
    non la veille) » → le vrai point de décision est le matin de jour J.
    **« Partir » n'est donc jamais proposé pour un autre jour
    qu'aujourd'hui** (verrouillé par test) ; au-delà, on planifie ;
  - le club pratique le standby — « nous attendrons que les conditions
    s'améliorent au cours de la journée […] le parachutisme est un sport de
    patience » → un déplacement sur journée moyenne n'est pas binaire, ce
    qui rend une fenêtre **longue** bien plus précieuse qu'une fenêtre
    courte à verdict égal.
- **Périmètre explicite** : les seuils sont sourcés (GDF-05, RSB FWCP),
  l'arbitrage du trajet ne l'est pas et ne le sera jamais — c'est une
  tolérance au risque personnelle. Le module ne prétend pas remplacer le
  verdict du club ; il dit sur quoi se baser avant qu'il ne tombe.

### Performance

- **Mémo du calcul hebdomadaire.** `rendreJour` relançait
  `joursOuvertsScores()` à chaque tap sur une heure — 7 jours × ~14 h de
  scoring complet, profil de vent inclus depuis la v1.6.0 — pour une
  interaction qui ne change rien au résultat. Clé d'invalidation : jeu de
  prévisions, seuils effectifs, date et heure courante.

### Modifié

- `manifest.json` : description alignée sur la vraie question de l'app et
  sur ses sources réglementaires.

## [1.6.0] — 2026-09-23

Le **règlement fédéral belge a été retrouvé** — il existe, il est publié,
et il contredit plusieurs seuils de l'app. Plus : tout ce que l'app
récupérait sans jamais s'en servir entre désormais dans la décision.

### Ajouté — étage fédéral FWCP (remplace la FFP française)

- **RSB FWCP v2.1 (juin 2026)** intégré et archivé dans
  `docs/FWCP_RSB_v2.1_20260518.pdf`. Introuvable via les moteurs de
  recherche ; publié sur fwcp.be → Hub de Formation → Sécurité. §3.1 :
  le règlement est une **obligation** pour les clubs affiliés, dont Namur.

### Corrigé (sécurité : seuils PLUS PERMISSIFS que le règlement belge)

- **Brevet A : 33 → 25 km/h.** Le RSB §3.4.2 fixe 7 m/s (25,2 km/h)
  « jusqu'au brevet B inclus ». L'app autorisait **8 km/h de plus** que la
  limite fédérale réelle. La valeur 33 venait d'une interpolation FFP
  française sans existence en droit belge.
- **Brevet B : 39 → 25 km/h**, même règle (lecture conservatrice de
  l'ambiguïté de la source — voir ci-dessous).
- **Hauteur d'ouverture brevets B et C/D : 850 → 914 m.** Le RSB §3.5
  impose 3000 ft AGL **pour tous** ; les 850 m hérités de la FFP étaient
  **sous le minimum belge**. Répercuté sur les plafonds dérivés.
- **Élève AFF : 22 → 25 km/h** — alignement sur la valeur fédérale
  (assouplissement de 3 km/h ; l'ancienne marge n'était pas documentée).
- **Brevet C/D : 46 km/h inchangé** — mais désormais sourcé deux fois
  (RSB §3.4.2 *et* GDF-05, qui est la même limite de 25 kts).

⚠ **Ambiguïté de la source, non résolue** : le brevet B figure des deux
côtés du barème (« jusqu'au brevet B **inclus** : 7 m/s » / « **à partir
du** brevet B : 25 kts »). Lecture conservatrice retenue. **À faire
trancher par le Responsable Technique du club.**

### Corrigé (créneaux du club, vérifiés sur paraclubnamur.be)

- **Le scoring démarre à 9h00, plus à 8h30.** « Les séances de saut au PCN
  débutent à 9h00 » ; 8h30 est l'heure d'ouverture/inscription. L'app
  proposait des fenêtres 8h-9h pendant lesquelles personne ne saute.
- **Journées continues à partir du changement d'heure de fin octobre** :
  « À partir de fin octobre […] les journées sont continues, de 8h30
  jusqu'au coucher du soleil. » L'app coupait toujours à 14h, ce qui
  fractionne une journée continue et peut faire manquer une fenêtre à
  cheval sur 14h (la règle des 2 h s'applique par créneau).
- Saison, vendredis mai→septembre, ouverture élève à 1500 m et largage à
  4000 m : **confirmés** par le club, sans changement.

### Ajouté — la barrière d'expérience du club

Constat tiré des briefings de l'espace membre `pro.paraclubnamur.be`
(septembre 2026) : le club ne publie **pas de seuil de vent**. Sur une
journée jouable mais limite, il annonce une **barrière d'expérience** —
un nombre de sauts minimum pour être autorisé à décoller. La variable de
décision réelle n'est donc pas le brevet — c'est le carnet de sauts, que
l'app ne connaît pas et ne peut pas prévoir (la barrière dépend du jugement
du responsable de séance au jour le jour).

Conséquence : un verdict **orange** ne veut pas dire « ça passe pour toi »,
mais « ça passe peut-être, pour certains ». Un avertissement explicite
apparaît désormais sur les verdicts orange (vue Semaine et vue Jour), avec
un lien direct vers le briefing. C'est la limite structurelle de l'app,
maintenant dite à l'écran plutôt que supposée connue.

### Corrigé (données collectées puis jetées)

- **La confiance ignorait les rafales.** `wind_gusts_10m` était demandé à
  AROME et ECMWF depuis la v1.1 mais jamais parsé : la comparaison
  multi-modèle ne portait que sur le vent **moyen**, alors que c'est la
  **rafale** qui élimine une heure. L'app pouvait afficher « confiance
  haute » sur un verdict décidé par une variable que les modèles
  n'avaient jamais confrontée. La confiance retient maintenant le pire
  désaccord des deux.
- **La colonne de vent ne pesait rien dans le verdict.** Les vents à
  80/120/180 m et 925/850/700/600 hPa étaient récupérés, affichés et
  intégrés au calcul de dérive, sans jamais influencer le go/no-go : une
  journée calme au sol avec 90 km/h à 4000 m ressortait **verte**. Le vent
  interpolé à la hauteur d'ouverture dégrade désormais en orange au-delà
  de `ventOuvertureOrange` (40 km/h) — seuil de bon sens aérologique, sans
  source fédérale, à confirmer par le RT.
- **Le nowcast ne contredisait jamais la prévision.** Le relevé « maintenant »
  est désormais confronté à la prévision de l'heure en cours ; un écart de
  plus de `ecartNowcastOrange` (10 km/h) dégrade et s'affiche.
- **Direction des modèles de comparaison supprimée** : parsée à chaque
  heure, jamais lue. Elle ne peut pas entrer dans `niveauConfiance`, dont
  l'écart est en km/h — mélanger degrés et km/h n'aurait aucun sens. Elle
  n'est plus ni demandée ni stockée.

### Tests

- 88 → **96 tests**. Nouveaux : barème FWCP à deux paliers, plancher
  d'ouverture 3000 ft, confiance sur les rafales, comptage des modèles,
  vent à l'ouverture, nowcast vs prévision, journée continue de fin
  octobre, dernier dimanche d'octobre sur 4 ans.

## [1.5.0] — 2026-09-23

Intégration du **cadre légal belge**, qui manquait complètement : jusqu'ici
l'app s'appuyait sur la FFP (fédération **française**) faute d'avoir trouvé
la source applicable. Elle existe, elle est belge, elle est contraignante.

### Ajouté — étage légal (CIR/GDF-05)

- **`LEGAL_BE` dans `config.js`** : transcription de la circulaire
  **CIR/GDF-05, Éd. 4 du 03/06/2016** (Direction générale Transport Aérien,
  SPF Mobilité et Transports), §6 — copie archivée dans
  `docs/CIR-GDF-05_ed4_20160603.pdf` :
  > « Les sauts en parachute ne sont autorisés que dans les conditions
  > météorologiques suivantes : a) Visibilité : minimum 3000 m ;
  > b) Base de nuages : minimum 3000 ft AGL ; c) Vitesse du vent :
  > maximum 25 kts de moyenne au sol. »

  Soit **46 km/h**, **914 m AGL**, **3000 m**.
- **Hiérarchie à trois étages** explicitée dans l'app (vue Réglages) :
  loi belge → fédération (FWCP pour Namur) → club. La circulaire le dit
  elle-même : « Pour ce qui est des aspects techniques non couverts par la
  présente circulaire, les intéressés se réfèreront aux directives émises
  par les fédérations de parachutistes reconnues par les Communautés. »
  Les seuils par brevet restent donc FFP DT49 **en substitution**, à faire
  confirmer par la FWCP.
- **Motifs de verdict distincts** : « hors limite légale » ne se confond
  plus avec « au-dessus de ton seuil perso ».

### Corrigé (sécurité : réglages pouvant autoriser un saut illégal)

- **Le champ « vent max » montait à 60 km/h**, soit 14 de plus que le
  plafond légal, et **le champ « plafond min » descendait à 300 m**, un
  tiers du plancher légal. Un réglage personnalisé pouvait donc produire
  un feu vert sur un saut interdit. Bornes désormais issues de `LEGAL_BE`,
  dans le HTML *et* dans `seuilsActifs()` — ce second point est nécessaire
  parce qu'un réglage hors limites enregistré par une version antérieure
  est encore dans le `localStorage` des appareils.
- **Garde-fou dans `scoreHeure`** : les limites légales sont testées
  indépendamment des seuils de niveau, pour qu'aucune évolution future des
  seuils ne puisse réintroduire le problème.

### Corrigé (affichage faux)

- **Toutes les flèches de vent étaient à 90° de la réalité** — chips de la
  timeline et profil vertical. Le code appliquait `rotate(direction + 180)`
  au glyphe « ➤ », en oubliant que **U+27A4 pointe vers l'EST** à
  `rotate(0)`, pas vers le nord. Un vent de nord était donc dessiné vers
  l'ouest. La boussole SVG, elle, était juste (ses formes pointent déjà
  vers le haut) : les deux se contredisaient sur le même écran.
  Correction centralisée dans `rotationFleche()` (`direction + 90`).

### Corrigé (cohérence des valeurs)

- **Plafonds par brevet désormais dérivés** de
  `max(plancher légal, hauteur d'ouverture + marge)` au lieu d'être posés à
  la main. ⚠ **Élève AFF passe de 2800 m à 1800 m — un assouplissement.**
  Le 2800 n'avait aucune source et créait un effet de falaise involontaire :
  via `plafondEstime`, dès 40 % de nuages bas le plafond retenu devient
  `122 × (T − Td)`, et franchir 2800 m aurait demandé un écart
  température/point de rosée de ~23 °C, inatteignable en Belgique. **Toute
  heure à ≥ 40 % de couche basse sortait donc rouge pour un élève**, par
  accident de calcul. Tandem et AFF, qui partagent la hauteur d'ouverture
  (1500 m), partagent maintenant le même plafond — l'incohérence
  1500 / 2800 de la v1.4.x disparaît.
- **Visibilité** : 3000 m (légal) → rouge ; 3000-5000 m → orange (marge de
  confort club). Avant, le seuil unique de 5000 m sortait **rouge sur des
  conditions pourtant légalement sautables**.
- **Moyenne vs rafale explicitées** : la loi vise la *moyenne* au sol, la
  règle « la limite s'applique à la rafale » est un durcissement de niveau.
  Les deux tests sont maintenant séparés et documentés comme tels.

### Corrigé (moteur de décision)

- **`fenetreSautable` : un créneau d'une seule heure sortait avec le
  verdict de cette heure**, court-circuitant la règle des 2 h consécutives
  appliquée partout ailleurs. Un créneau réduit à une heure verte (fin de
  journée, vendredi tronqué par le coucher du soleil) sortait donc VERT,
  alors que la même heure verte au milieu d'un créneau plus long sortait
  rouge.
- `meilleurVerdict` : commentaire corrigé (il disait « pire des deux », la
  fonction retourne le **meilleur** — elle ne l'a jamais fait).

### Corrigé (accessibilité et robustesse)

- **Verdict horaire lisible sans la couleur** : marqueur de forme
  (● / ▲ / ✕) sur chaque chip. La timeline ne distinguait les verdicts que
  par la teinte — illisible en daltonisme rouge-vert (~8 % des hommes), et
  le `title` ne sert qu'au survol desktop, inutile sur mobile.
- **ARIA de la timeline complété** : `#timeline` portait `role="tablist"`
  avec des boutons nus pour enfants — un lecteur d'écran annonçait une
  liste d'onglets vide. Les chips sont maintenant de vrais `tab`
  (`aria-selected`, `aria-controls`) pointant vers un `tabpanel`.
- `err.message` passe par `textContent` (seul texte non littéral qui
  atteignait `innerHTML`).
- Garde sur `Math.min/max` de tableau vide dans le hero (évite un
  « -Infinity km/h »).

### Ajouté (affichage)

- **Distance de largage affichée** : le bloc Spot ne montrait que le cap à
  remonter (« 242° »), sans la distance — pourtant calculée depuis la
  v1.4.0. Affiche maintenant « 242° · 2.3 km ».

### Supprimé

- `LIENS.waze` : défini mais jamais utilisé (le README annonçait un bouton
  Waze qui n'a jamais existé dans l'interface).

### Tests

- 76 → **88 tests**. Nouvelle couverture : transcription de `LEGAL_BE`,
  invariants « aucun niveau au-dessus de la limite légale », dérivation des
  plafonds, égalité tandem/AFF, motifs légaux vs motifs de niveau,
  moyenne vs rafale, créneau d'une heure.

## [1.4.0] — 2026-09-19

Refonte visuelle « instrument de vol » et passage d'un affichage de
données à un outil de décision : l'app répond maintenant directement à
« quand aller sauter ? » au lieu de présenter des cartes à comparer.

### Corrigé (bug de sécurité : faux verts)

- **Un ciel totalement bouché ressortait VERT pour tous les niveaux**, sans
  aucune raison affichée. Deux causes cumulées : la bande « ciel
  partiellement couvert » était calibrée 30-75 %, donc une couverture à
  100 % passait à travers sans rien déclencher ; et `plafondEstime`
  renvoie 3000 m pour une couche moyenne compacte, ce qui passe le seuil
  de plafond de **tous** les niveaux (le plus strict, Élève AFF, est à
  2800 m). Reproduit puis verrouillé par test.
  Correction : une couche compacte (≥ 85 % sur un étage) est désormais
  éliminatoire, avec un message distinct selon l'étage — la couche moyenne
  d'Open-Meteo (~3-8 km) contient l'altitude de largage, donc « Couche
  compacte à l'altitude de largage » ; en bas, « Ciel bouché (couche
  basse) ». Le test se fait **par étage et non sur la somme** : 45 % bas
  + 40 % moyen est un ciel morcelé (orange), pas un ciel bouché.
  Les nuages **hauts** (cirrus, 8-15 km) restent volontairement non
  bloquants : ils sont au-dessus de l'altitude de largage.

### Ajouté

- **Meilleur créneau en tête d'écran** : le verdict, le jour, la fenêtre
  horaire précise et les chiffres clés (vent, rafales, plafond, confiance)
  — la réponse avant le détail.
- **Fenêtres horaires explicites** (`fenetreSautable`) : l'information
  était calculée puis jetée (`scoreCreneau` ne renvoyait qu'une couleur).
  On lit maintenant « 14h → 17h » au lieu de « Dimanche 🟢 ».
- **Motif bloquant sur chaque jour**, en vue Semaine : plus besoin
  d'ouvrir un jour pour savoir pourquoi il est rouge.
- **Estimation de dérive / spot** (`js/spot.js`, nouveau) : intègre le
  vent sur toute la colonne (sol → 80/120/180 m → 925/850/700/600 hPa)
  pour estimer la dérive en chute, la dérive sous voile, la dérive totale
  et le cap à remonter depuis la zone de poser. Hauteur d'ouverture prise
  par niveau, elle aussi issue de la FFP DT49 (1200 m progression/brevet A,
  850 m à partir du brevet B). Affichée avec ses hypothèses explicites.
- **Tendance de la prévision** (`js/tendance.js`, nouveau) : « ↗ s'améliore »
  / « ↘ se dégrade » par rapport à un instantané conservé en local, utile
  quand on surveille un week-end depuis le jeudi. La comparaison n'est
  faite que si l'instantané a au moins 4 h, sinon elle ne dit rien.
- **Confiance pondérée par l'échéance** : +2 km/h d'écart fictif par jour
  au-delà de J+1. À J+6, les modèles doivent s'accorder à 2 km/h près pour
  rester en confiance « moyenne ». Choix assumé de ne **pas** plafonner
  tout J+5/J+6 à orange : cela rendrait inutile la fonction première de
  l'app (décider en début de semaine). La dégradation reste progressive.
- Rafales affichées directement sur chaque heure de la timeline.

### Refonte visuelle — « instrument de vol »

- **Thème sombre** (planche de bord) par défaut, variante claire
  automatique en journée pour rester lisible en plein soleil.
- **Vert / ambre / rouge sont désormais réservés aux données.** L'accent
  interactif passe de l'orange au bleu : l'ancien bandeau orange plein
  « Briefing officiel du club » dominait l'écran et se lisait comme une
  alerte alors que ce n'est qu'un lien — exactement le genre de bruit qui
  fait douter d'un code couleur décisionnel.
- Chiffres en IBM Plex Mono tabulaire (les colonnes ne dansent plus quand
  une valeur passe de 9 à 10), titres en Barlow Condensed majuscule.
- Vue Semaine en lignes scannables (pastille · jour · fenêtre · motif ·
  tendance) au lieu de cartes empilées ; vue Jour réorganisée en blocs
  distincts et étiquetés (verdict, heure par heure, cette heure-là, profil,
  vent/piste, spot, détails).
- Boussole enrichie : axe de piste, vent au sol (trait plein) et dérive
  estimée (trait pointillé ambre).
- Le niveau de pratique actif devient une puce cliquable dans l'en-tête.

### Notes

- Tests : 46 → 76 (nouveaux fichiers `spot.test.mjs`, `tendance.test.mjs`).
- Cache du service worker en `vent4000-v8`, avec les deux nouveaux modules
  dans le shell hors-ligne.

## [1.3.0] — 2026-09-19

Validation des seuils de vent par brevet contre une source fédérale
primaire, à la demande explicite de l'utilisateur ("vérifie et valide les
seuils suivant les brevets, comme le font les DZ avant d'imposer une
limite"). Démarche : identifier le document fédéral le plus pertinent
disponible, lire les chiffres exacts, comparer à ce que l'app appliquait
déjà, et documenter chaque écart.

### Source consultée

[FFP (Fédération Française de Parachutisme) — Directive Technique n°49,
modifiée le 15/04/2025](https://www.ffp.asso.fr/wp-content/uploads/2025/04/Directive-Technique-49-modifiee-15-avril-2025.pdf)
(36 pages, "Méthodes d'enseignement, brevets fédéraux"). Choisie parce
qu'elle utilise exactement la même nomenclature de brevets (A/B/C/D) que
celle déjà en place dans l'app, historiquement partagée par le
parachutisme francophone. Le Paraclub de Namur n'apparaît pas comme
membre FFP confirmé (il dépend a priori de la FWCP — Fédération Wallonne
des Clubs de Parachutisme, basée à Spa — dont le règlement technique
propre n'a pas pu être consulté en ligne) : ces chiffres sont donc la
**meilleure référence trouvée, pas une confirmation officielle du club**.

Citations exactes extraites du PDF (`pdftotext`, vérifiées ligne par
ligne, pas de résumé IA intermédiaire pour les chiffres retenus) :
- p.5, module "Aptitudes sous voile", tant que non validé (= pendant toute
  la progression jusqu'au brevet A inclus) : *"Vent au sol inférieur ou
  égal à 7 m/s"* = 25,2 km/h.
- p.6-7, brevet B (module Bv + conditions d'obtention) : *"Limite maximale
  de vent au sol : 11 m/s"* = 39,6 km/h.
- p.15, BPA (Brevet de Parachutiste Autonome, prérequis des brevets C et
  D) : *"Limite maximale de vent au sol : 11 m/s"* — même chiffre.
- Sections brevet C (p.18) et brevet D (p.20) : **aucun chiffre de vent
  n'y est donné** — 11 m/s reste le plafond le plus élevé explicitement
  écrit dans tout le document.
- Aucune mention de plafond nuageux (plafond/nuage/visibilité) chiffrée
  nulle part dans le document, quel que soit le brevet.

### Corrigé

- **Brevet B séparé de C/D et aligné sur le plafond fédéral documenté** :
  `ventMax` 46 → **39 km/h** (11 m/s arrondi à l'entier inférieur — un
  seuil de sécurité ne s'arrondit jamais vers le haut). Avant cette
  correction, un titulaire du seul brevet B pouvait recevoir un verdict
  vert jusqu'à 46 km/h, soit 6,4 km/h au-dessus du plafond que la FFP fixe
  explicitement pour ce niveau (et pour le BPA, prérequis de C/D). Brevet
  C/D conserve 46 km/h : aucun chiffre fédéral ne le couvre au-delà du BPA,
  la valeur reste une estimation DZ à confirmer par le club — mais elle ne
  s'applique plus, à tort, aux détenteurs du seul brevet B.
- `plafondMin` du brevet B aligné sur brevet C/D (1100 m, au lieu du
  1400 m de brevet A) : la FFP documente une hauteur d'ouverture minimale
  qui passe justement à 850 m à l'obtention du brevet B (1200 m avant,
  1000 m avant BPA) — cohérence conservée entre plafond nuageux estimé et
  hauteur d'ouverture réglementaire.

### Confirmé sans changement

- Élève AFF (22 km/h) : déjà sous le plafond fédéral de progression
  (25,2 km/h) — marge de sécurité volontaire, non touchée.
- Tandem (28 km/h) : hors périmètre de cette règle FFP (pas un brevet de
  progression solo, moniteur aux commandes) — seuil DZ/matériel inchangé.
- Brevet A (33 km/h) : aucun chiffre fédéral explicite pour ce palier
  précis (entre la fin de progression à 7 m/s et le brevet B à 11 m/s) —
  interpolation DZ raisonnable, non contredite par la source consultée.
- Plafonds nuageux minimums (hors brevet B) : aucune source chiffrée
  trouvée, valeurs DZ inchangées.

### Ce qui reste à faire confirmer par le club

- Le seuil Brevet C/D (46 km/h) n'est adossé à aucun texte fédéral
  identifié — c'est le point le plus incertain de cette validation.
- Confirmer si le Paraclub de Namur applique effectivement le règlement
  FFP/FWCP ou un barème interne différent.

## [1.2.0] — 2026-09-19

Revue de fiabilité complète du moteur de décision, à la demande de
l'utilisateur : rapprocher le verdict de ce qu'un club/moniteur expérimenté
ferait réellement, en s'appuyant sur les pratiques DZ documentées (limites
de vent USPA/SIM, gestion des rafales, spread de rafales par expérience —
voir sources ci-dessous).

### Corrigé (sécurité / correction de fond)

- **La limite de vent s'applique désormais à la rafale, pas seulement à la
  moyenne.** Pratique DZ standard ("assume the worst case scenario at the
  time of landing") : un vent moyen sous le seuil avec des rafales
  au-dessus passait auparavant en orange au mieux, jamais en rouge
  éliminatoire. `scoreHeure` ajoute une raison rouge dédiée quand
  `rafales10 > ventMax`.
- **`recupereLe` reflétait toujours "maintenant"**, même quand les données
  provenaient du cache hors-ligne du service worker (repli réseau en
  échec). Un verdict vert périmé de plusieurs heures pouvait donc s'afficher
  comme fraîchement calculé. `chargerMeteo()` lit désormais l'en-tête HTTP
  `Date` de la réponse réseau réelle ; l'UI affiche un bandeau d'alerte
  rouge si les données ont plus de 90 min.
- **Comparaison horaire au fuseau de l'appareil, pas Europe/Brussels.** Un
  téléphone mal configuré (ou en déplacement) pouvait comparer l'heure
  courante au mauvais fuseau et masquer/afficher le mauvais créneau.
  `heureCourante()`, `todayIso()` et `appliquerTheme()` utilisent
  maintenant `Intl.DateTimeFormat` ancré sur `Europe/Brussels`.
- **Pas de timeout réseau.** Une requête Open-Meteo qui ne répond jamais
  bloquait l'app indéfiniment sur l'écran de chargement, sans jamais
  basculer sur le cache hors-ligne. Ajout d'un timeout (15 s primaire,
  10 s secondaires) via `AbortController`, avec message d'erreur explicite.
- Validation défensive de la réponse Open-Meteo (`hourly`/`daily`
  manquants ou vides → erreur claire plutôt qu'un plantage silencieux
  plus loin dans le rendu).

### Ajouté

- **Seuil de "spread" rafales/moyenne gradué par niveau de pratique**,
  au lieu d'un seuil unique : élève/tandem 9 km/h (~5 kt), Brevet A
  13 km/h (~7 kt), Brevet B/C/D 18 km/h (~10 kt) — un jumper expérimenté
  tolère un spread plus large qu'un élève (cf. sources).
- **Détection de hausse rapide du vent** d'une heure à l'autre
  (> 8 km/h/h) → dégrade en orange avec la raison "Vent en hausse rapide".
  Reflète la pratique "si les rafales viennent d'apparaître après du calme,
  prolonge la prudence".
- **La confiance multi-modèle influence désormais le verdict**, pas
  seulement l'affichage : si les 3 modèles météo divergent fortement
  (confiance "faible") sur une heure par ailleurs jugée verte, le verdict
  est plafonné à orange avec la raison correspondante. Un verdict vert
  n'est plus jamais donné "à l'aveugle" en cas de désaccord des modèles.
- Suite de tests étendue : 26 → 42 tests. Nouveaux cas sur les rafales
  comme limite, le spread par niveau, la tendance, le plafonnement par
  confiance, et un fichier `meteo.test.mjs` (fetch simulé) couvrant le
  timeout, l'échec des modèles secondaires, l'échec du modèle principal et
  une réponse incomplète.
- CI GitHub Actions (`.github/workflows/test.yml`) : `npm test` sur chaque
  push/PR vers `main`, pour empêcher toute régression silencieuse future.
- `package.json` : champs `version`/`description` alignés sur
  `js/config.js`.

### Clarifié (pas de changement de comportement)

- **Le vent traversier (crosswind) reste volontairement informatif**,
  documenté en commentaire dans `scoring.js`. Recherche à l'appui : un
  parachutiste choisit son axe d'atterrissage via la manche à air, pas via
  l'axe de piste — un atterrissage travers bien négocié n'est pas plus
  dangereux qu'un atterrissage face au vent (cf. sources). Le calculer
  comme seuil personnel du sauteur aurait été une fausse bonne idée ; il
  reste affiché pour la lecture du terrain et l'activité de l'avion
  largueur.

### Notes de version

- Cache du service worker bumpé en `vent4000-v6` pour forcer la mise à
  jour des PWA déjà installées après déploiement.
- Seuils de vent max par niveau (28/22/33/46 km/h) inchangés : ils
  recoupent déjà correctement les références USPA/SIM trouvées
  (élève ≈ 14 mph ≈ 22 km/h).

**Sources consultées pour cette revue** (voir aussi liens en pied de
README) :
- USPA SIM — limites de vent par catégorie/niveau
- Skydivemag, *Winds Limits Part 1: What Every Skydiver Should Know* —
  règle "gust = limite", spread par expérience
- Skydivemag, *Crosswind Landings* / *Landing Priorities* — crosswind non
  déterminant pour la sécurité d'atterrissage
- Réglementation française "pratique du parachutisme" (préfecture) —
  visibilité/couverture nuageuse générales

## [1.1.0] — 2026-08-22

- Confiance sur 3 modèles météo (Open-Meteo/DWD-ICON, Météo-France AROME,
  ECMWF IFS) sur toute la fenêtre à 7 jours.
- Suite de tests Node native (26 tests) sur `scoring.js`/`ouverture.js`.
- Rafraîchissement visuel (échelle d'espacement/rayons unifiée).
- Faits vérifiés contre sources primaires (axe de piste, horaires club).

## [1.0.0] — première version

- Vue Semaine / Vue Jour / Réglages, profil vertical du vent, boussole
  piste, niveaux de pratique, PWA installable avec cache hors-ligne.
