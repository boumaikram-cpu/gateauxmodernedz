# Dar El Bahdja · دار البهجة — Haute Pâtisserie Traditionnelle Algérienne

Site vitrine & boutique interactive moderne et haut de gamme dédié aux **gâteaux traditionnels algériens**, conçu exclusivement en **HTML5, CSS3 et JavaScript pur (Vanilla ES6+)** sans aucun framework (zéro React, zéro dépendance externe).

## Points forts

- **Photographies réelles haute résolution** : Dziriettes ciselées à la main, Baklawa Royale 14 feuilles, Makrout El Louz nacré, Mkhabez Tilia à la rose, Tcharak Msakar, Tcharek El Ariane, Makrout aux dattes Deglet Nour, Samsa algéroise, Kalb El Louz, Sniwa de cérémonie et Coffrets Prestige.
- **Direction artistique éditoriale & premium** : palette *Ivoire Casbah*, *Émeraude Impérial* et *Or Dinandier*, arches mauresques, typographies *Cormorant Garamond*, *Plus Jakarta Sans* et *Amiri* (arabe), avec **mode Jour / Nuit** persistant.
- **Catalogue interactif** : filtrage par famille (*Joyaux d’Alger*, *Miel & Feuilletés*, *Sucre Glace & Amandes*, *Coffrets & Plateaux*), bascule tarifaire *À la pièce / Écrin 500 g*, et modale de **fiche dégustation** détaillée (origine, ingrédients nobles, accords thé/café, conservation).
- **Compositeur de Coffret Sur-Mesure** : choix du format (12, 24 ou 36 pièces), remplissage interactif alvéole par alvéole, sélection automatique du Chef et message calligraphié offert.
- **Panier & Commande 58 Wilayas** : tiroir panier dynamique avec jauge de livraison offerte, sauvegarde `localStorage`, paiement à la livraison ou CIB / Edahabia, plus formulaire de devis pour mariages, Khotba et réceptions.

## Structure du projet

```text
.
├── index.html          # Structure sémantique HTML5 complète
├── css/
│   └── style.css       # Design system, responsive & mode sombre en CSS3 pur
├── js/
│   └── app.js          # Catalogue, compositeur d'écrin, modale & panier en JS natif
└── assets/
    ├── favicon.svg     # Emblème étoile géométrique algéroise
    └── images/         # Photographies réelles des pâtisseries et du patrimoine
```

## Lancer en local

Ouvrez simplement `index.html` dans votre navigateur ou servez le dossier avec n'importe quel serveur HTTP statique :

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```
