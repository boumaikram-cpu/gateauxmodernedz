/**
 * DAR EL BAHDJA — Haute Pâtisserie Traditionnelle Algérienne
 * Application interactive Vanilla JavaScript (ES6+, Zéro Framework)
 */

(function () {
  'use strict';

  /* =========================================================================
     1. CATALOGUE AUTHENTIQUE DES CRÉATIONS (Photos Réelles)
     ========================================================================= */
  const PRODUCTS = [
    {
      id: 'dziriette',
      name: 'Dziriettes El-Bahdja',
      arabic: 'دزيريات البهجة',
      origin: 'Alger · Tradition Casbah',
      category: 'algerois',
      badge: 'Pièce Signature',
      image: 'assets/images/dziriette.png',
      alt: 'Trois Dziriettes traditionnelles algériennes aux amandes et au miel sur plateau de cuivre',
      pricePiece: 290,
      priceBox500: 3400,
      isIndividual: true,
      excerpt:
        'Corolle de pâte fine plissée à la main, cœur moelleux d’amandes parfumées au zeste de citron de la Mitidja et bain de miel à la fleur d’oranger.',
      description:
        'Reine incontestée des réceptions algéroises, notre Dziriette est façonnée rosace par rosace à l’aide de la pince traditionnelle. Sa farce pure amande relevée de citron frais reste fondante sous son amande entière dorée au four.',
      tags: ['100% Amandes', 'Miel Fleur d’Oranger', 'Ciselé Main'],
      ingredients:
        'Amandes douces mondées (68%), miel pur de montagne, œufs fermiers, zeste de citron bio, eau de fleur d’oranger distillée au cuivre, beurre clarifié.',
      pairing: 'Thé vert à la menthe fraîche ou café turc parfumé d’une goutte de Ma Zhar.',
      shelfLife: '12 jours à température ambiante dans son écrin hermétique.'
    },
    {
      id: 'baklawa-royale',
      name: 'Baklawa Royale Amandes & Noix',
      arabic: 'بقلاوة ملكية باللوز والجوز',
      origin: 'Alger & Constantine',
      category: 'miel',
      badge: 'Grand Cru',
      image: 'assets/images/baklawa-royale.png',
      alt: 'Carré de Baklawa algérienne feuilletée garni de noix et d’un bouton de rose de Damas',
      pricePiece: 310,
      priceBox500: 3600,
      isIndividual: true,
      excerpt:
        'Quatorze feuilles de pâte étirées à la transparence, alliance d’amandes et de noix torréfiées, couronnée d’un bouton de rose.',
      description:
        'Fidèle au tour de main des grandes maisons d’Alger et de Cirta, notre Baklawa superpose sept couches inférieures et sept couches supérieures beurrées au smen fin, emprisonnant un pralin rustique d’amandes et de noix arrosé de miel pur dès la sortie du four.',
      tags: ['14 Feuilles Main', 'Amandes & Noix', 'Bouton de Rose'],
      ingredients:
        'Amandes torréfiées, cerneaux de noix, farine fine de blé tendre, beurre clarifié, miel pur toutes fleurs, eau de rose naturelle.',
      pairing: 'Café noir serré ou thé à la menthe légèrement infusé à la fleur d’oranger.',
      shelfLife: '21 jours à l’abri de l’humidité, croustillant préservé.'
    },
    {
      id: 'makrout-el-louz',
      name: 'Makrout El Louz Nacré',
      arabic: 'مقروط اللوز العاصمي',
      origin: 'Alger · Joyau Citadin',
      category: 'amandes',
      badge: 'Fondant Absolu',
      image: 'assets/images/makrout-el-louz.png',
      alt: 'Makrout el louz algérien en losange enrobé d’un voile immaculé de sucre glace en caissette dentelle',
      pricePiece: 270,
      priceBox500: 3200,
      isIndividual: true,
      excerpt:
        'Losange sans farine, 100% amandes blanches mondées et zeste de citron frais, délicatement trempé au sirop de fleur d’oranger et poudré de sucre glace.',
      description:
        'Incontournable des fiançailles et des mariages algérois, le Makrout El Louz séduit par sa robe immaculée qui craque imperceptiblement avant de révéler une pâte d’amande cuite d’une tendreté incomparable, naturellement sans gluten.',
      tags: ['Sans Gluten', 'Zeste de Citron', 'Robe Sucre Glace'],
      ingredients:
        'Amandes blanches mondées moulues à la pierre, sucre fin, œufs, zeste de citron jaune non traité, eau de fleur d’oranger, sucre glace.',
      pairing: 'Citronnade maison (Cherbet) de Boufarik ou café au lait d’après-midi.',
      shelfLife: '10 jours dans une boîte métallique ou écrin fermé.'
    },
    {
      id: 'mkhabez-rose',
      name: 'Mkhabez Tilia & Rose Blanche',
      arabic: 'مخبز الطلية الملكي',
      origin: 'Alger · Haute Couture',
      category: 'algerois',
      badge: 'Spécial Mariage',
      image: 'assets/images/mkhabez-rose.jpg',
      alt: 'Mkhabez algériens au glaçage royal blanc nacré ornés d’une rose sculptée main et cornets pistache',
      pricePiece: 320,
      priceBox500: 3750,
      isIndividual: true,
      excerpt:
        'Biscuit tendre aux trois fruits secs sous un glaçage royal traditionnel « Tilia » battu au jus de citron pendant quarante minutes.',
      description:
        'Véritable bijou de table, notre Mkhabez est recouvert de la véritable Tilia algéroise qui reste souple et fondante sans jamais durcir. Chaque pièce est couronnée d’une rose façonnée pétale par pétale en pâte d’amande fine.',
      tags: ['Glaçage Tilia', 'Fleur Façonnée Main', 'Personnalisable'],
      ingredients:
        'Amandes mondées, noix fines, sucre glace tamisé, blanc d’œuf, jus de citron frais, eau de fleur d’oranger, vanille Bourbon.',
      pairing: 'Thé blanc au jasmin ou café filtre arabica doux.',
      shelfLife: '10 à 14 jours au frais tempéré.'
    },
    {
      id: 'tcharak-msakar',
      name: 'Tcharak Msakar (Corne Poudrée)',
      arabic: 'تشاراك مسكر',
      origin: 'Alger & Blida',
      category: 'amandes',
      badge: 'Classique Aïd',
      image: 'assets/images/tcharak-msakar.jpg',
      alt: 'Croissants Tcharak Msakar algériens enrobés de sucre glace sur assiette artisanale',
      pricePiece: 260,
      priceBox500: 3100,
      isIndividual: true,
      excerpt:
        'Croissant de lune en pâte sablée fondante « pâte magique », cœur d’amandes à la cannelle douce et manteau velouté de sucre glace.',
      description:
        'Symbole du croissant des jours de fête, le Tcharak Msakar allie le sablé beurré ultra-fondant à une farce parfumée d’une pointe de cannelle de Ceylan et d’eau de fleur d’oranger distillée.',
      tags: ['Sablé Fondant', 'Amandes & Cannelle', 'Fleur d’Oranger'],
      ingredients:
        'Farine fine, smen et beurre doux, amandes moulues, cannelle de Ceylan, eau de fleur d’oranger, sucre glace.',
      pairing: 'Café du matin ou thé à la menthe du Sahara.',
      shelfLife: '15 jours à température ambiante.'
    },
    {
      id: 'tcharek-el-ariane',
      name: 'Tcharek El Ariane aux Amandes',
      arabic: 'تشاراك العريان',
      origin: 'Alger · Tradition Familiale',
      category: 'amandes',
      badge: 'Doré au Four',
      image: 'assets/images/tcharek-el-ariane.png',
      alt: 'Croissants Tcharek El Ariane dorés parsemés d’amandes concassées torréfiées',
      pricePiece: 260,
      priceBox500: 3100,
      isIndividual: true,
      excerpt:
        'Croissant brioché-sablé doré à l’œuf, généreusement habillé d’éclats d’amandes torréfiées et fourré de pâte d’amande moelleuse.',
      description:
        'Moins sucré que son cousin poudré, le Tcharek El Ariane séduit les amateurs de torréfaction franche : son enveloppe croquante aux amandes concassées contraste merveilleusement avec son cœur tendre.',
      tags: ['Amandes Torréfiées', 'Peu Sucré', 'Crousti-Fondant'],
      ingredients:
        'Amandes entières concassées, pâte sablée au beurre fin, farce d’amandes douces, vanille naturelle, fleur d’oranger.',
      pairing: 'Idéal avec un espresso serré ou un café au lait chaud.',
      shelfLife: '18 jours dans une boîte hermétique.'
    },
    {
      id: 'makrout-el-assel',
      name: 'Makrout El Assel Deglet Nour',
      arabic: 'مقروط العسل بدقلة نور',
      origin: 'Constantine, Bordj & Biskra',
      category: 'miel',
      badge: 'Terroir Oasis',
      image: 'assets/images/makrout-el-assel.jpg',
      alt: 'Makrout algérien doré à la semoule fourré aux dattes Deglet Nour et nappé de miel en caissette',
      pricePiece: 220,
      priceBox500: 2650,
      isIndividual: true,
      excerpt:
        'Semoule moyenne de blé dur sablée au smen une nuit entière, fourrée de pâte de dattes Deglet Nour de Tolga à la cannelle et au clou de girofle.',
      description:
        'Cuit au four jusqu’à obtenir une robe ambrée puis plongé dans un miel parfumé à l’eau de fleur d’oranger, notre Makrout s’effrite délicatement en bouche sans jamais être sec.',
      tags: ['Deglet Nour Tolga', 'Semoule Dorée', 'Cuit au Four'],
      ingredients:
        'Semoule de blé dur sélectionnée, dattes Deglet Nour dénoyautées main, beurre clarifié, miel, cannelle, sésame doré.',
      pairing: 'Lben frais ou thé vert sahraoui bien mousseux.',
      shelfLife: '20 jours à température ambiante.'
    },
    {
      id: 'baklawa-pistache',
      name: 'Baklawa Émeraude Pistache',
      arabic: 'بقلاوة بالفستق الحلبي',
      origin: 'Création Signature',
      category: 'miel',
      badge: 'Édition Prestige',
      image: 'assets/images/baklawa-pistache.webp',
      alt: 'Plateau de Baklawa croustillante généreusement garnie d’éclats de pistaches vertes et miel',
      pricePiece: 350,
      priceBox500: 4100,
      isIndividual: true,
      excerpt:
        'Feuilletage aérien doré au beurre clarifié, cœur intense de pistaches vertes concassées et filet léger de miel de fleur d’oranger.',
      description:
        'Pour les amateurs de pistache pure, une déclinaison haute pâtisserie au croquant incomparable, peu sucrée afin de laisser s’exprimer toute la longueur aromatique du fruit sec vert émeraude.',
      tags: ['100% Pistache Verte', 'Feuilletage Fin', 'Miel Léger'],
      ingredients:
        'Pistaches vertes non salées, pâte filo artisanale, beurre clarifié pur, miel d’oranger, goutte d’eau de rose.',
      pairing: 'Thé à la menthe douce sans sucre ou café moka.',
      shelfLife: '20 jours au sec.'
    },
    {
      id: 'samsa-amandes',
      name: 'Samsa Algéroise au Sésame Doré',
      arabic: 'صامصة عاصمية باللوز والعسل',
      origin: 'Alger & Blida',
      category: 'miel',
      badge: 'Croustillant Fin',
      image: 'assets/images/samsa-amandes.jpg',
      alt: 'Triangles de Samsa aux amandes nappés de miel brillant et garnis de graines de sésame grillées',
      pricePiece: 250,
      priceBox500: 2950,
      isIndividual: true,
      excerpt:
        'Triangle croustillant en feuille de dioul artisanale, farce fondante aux amandes torréfiées, miel ambré et pointes de sésame grillé.',
      description:
        'Star incontournable des veillées ramadanesques et des plateaux de thé, notre Samsa marie la finesse craquante de la feuille traditionnelle algéroise à un cœur d’amandes subtilement relevé d’eau de fleur d’oranger.',
      tags: ['Dioul Artisanal', 'Amandes & Sésame', 'Veillées & Thé'],
      ingredients:
        'Feuilles de dioul maison, amandes émondées et grillées, miel pur, graines de sésame dorées, eau de fleur d’oranger.',
      pairing: 'Thé à la menthe fraîche et pignons de pin.',
      shelfLife: '10 jours pour un croustillant optimal.'
    },
    {
      id: 'kalb-el-louz',
      name: 'Kalb El Louz Tradition (Chamia)',
      arabic: 'قلب اللوز الجزائري الأصيل',
      origin: 'Alger · Héritage Casbah',
      category: 'miel',
      badge: 'Recette Authentique',
      image: 'assets/images/kalb-el-louz.png',
      alt: 'Carré doré de Kalb El Louz algérien à la semoule et aux amandes baignant dans son sirop parfumé',
      pricePiece: 230,
      priceBox500: 2700,
      isIndividual: true,
      excerpt:
        'Grosse semoule travaillée longuement au smen, généreusement fourrée d’amandes torréfiées et imbibée de cherbet à l’eau de fleur d’oranger.',
      description:
        'Préparé sans lait ni yaourt selon la pure tradition des maîtres shamadjia d’Alger : la pâte repose toute une nuit avant cuisson sur plaque de cuivre pour offrir un grain fondant et caramélisé.',
      tags: ['Pur Smen', 'Cœur d’Amandes', 'Repos 24h'],
      ingredients:
        'Semoule grosse de blé dur, amandes grillées moulues, sucre, smen, eau de fleur d’oranger distillée.',
      pairing: 'Thé vert à la menthe brûlant après le dîner.',
      shelfLife: '7 jours à température ambiante ou au frais.'
    },
    {
      id: 'coffret-prestige',
      name: 'Grand Coffret Prestige (30 Pièces)',
      arabic: 'علبة الضيافة الفاخرة',
      origin: 'Sélection Signature Dar El Bahdja',
      category: 'coffrets',
      badge: 'Best-Seller Cadeau',
      image: 'assets/images/coffret-prestige.jpg',
      alt: 'Grand coffret assortiment de 30 gâteaux traditionnels algériens alignés en rangées : Baklawa, Cornets pistache, Mkhabez rose, Kefta aux noix et Tcharak Msakar',
      pricePiece: 7600,
      priceBox500: 7600,
      isIndividual: false,
      unitLabel: 'Coffret 30 pièces · 1,25 kg',
      excerpt:
        'Cinq rangées d’exception réunissant Baklawa Royale, Cornets Pistache, Mkhabez Rose, Kefta aux Noix et Tcharak Msakar.',
      description:
        'Présenté dans un écrin rigide prêt à offrir, ce coffret panoramique célèbre toute la palette de la pâtisserie fine algérienne. Idéal pour les invitations familiales, les fiançailles, l’Aïd ou les cadeaux d’affaires.',
      tags: ['30 Pièces Assorties', 'env. 1,25 kg', 'Prêt à Offrir'],
      ingredients:
        'Assortiment complet : Baklawa amandes, Cornets pistache ciselés, Mkhabez glaçage Tilia, Kefta aux cerneaux de noix, Tcharak Msakar et Ghribia.',
      pairing: 'Accompagne à merveille un grand plateau de thé et de café pour 10 à 15 convives.',
      shelfLife: '14 jours dans son coffret.'
    },
    {
      id: 'sniwa-baklawa',
      name: 'Sniwa Royale de Baklawa (Plateau Entier)',
      arabic: 'سنيوة البقلاوة الملكية',
      origin: 'Commande Cérémonie · 45 Losanges',
      category: 'coffrets',
      badge: 'Mariages & Khotba',
      image: 'assets/images/baklawa-sniwa.jpg',
      alt: 'Grand plateau rond Sniwa de Baklawa algérienne découpée en étoile ornée de noix, pistaches, amandes, noix de cajou et boutons de rose',
      pricePiece: 13900,
      priceBox500: 13900,
      isIndividual: false,
      unitLabel: 'Sniwa ronde · 45 pièces (2,2 kg)',
      excerpt:
        'La majestueuse Sniwa découpée en étoile géométrique « Nadjma », parée d’amandes, pistaches, noix, cajou, feuilles d’argent et boutons de rose.',
      description:
        'Pièce maîtresse des fiançailles (Khotba), des retours de noces et des grandes fêtes algériennes. Façonnée sur commande 48h à l’avance pour une fraîcheur et un croustillant spectaculaires.',
      tags: ['Découpe Nadjma', '45 Losanges', '2,2 kg Net'],
      ingredients:
        'Pâte feuilletée étirée main, amandes, noix, pistaches vertes, noix de cajou, boutons de rose séchés, miel pur de montagne.',
      pairing: 'Présentée au centre de la table d’honneur avec thé à la menthe et Cherbet.',
      shelfLife: '21 jours à température ambiante.'
    }
  ];

  /* =========================================================================
     2. DONNÉES PATRIMONIALES DES TERROIRS D'ALGÉRIE
     ========================================================================= */
  const TERROIRS = {
    alger: {
      tag: 'Tradition Citadine Algéroise',
      title: 'Alger la Blanche : L’Orfèvrerie de l’Amande',
      desc: 'Dans les demeures de la Casbah et des collines d’Alger, le gâteau est ciselé comme un bijou. Dziriettes finement plissées, Mkhabez au glaçage nacré fondant « Tilia », Cornets pistache et Tcharak Msakar poudré de sucre glace incarnent toute la délicatesse citadine.',
      img: 'assets/images/mkhabez-rose.jpg',
      alt: 'Assortiment de pâtisseries algéroises : Mkhabez rose blanche, cornets pistache et baklawa',
      specs: [
        '<strong>Ingrédients rois :</strong> Amandes blanches mondées, citron de la Mitidja, eau de fleur d’oranger distillée.',
        '<strong>Pièces emblématiques :</strong> Dziriettes, Mkhabez Royal, Makrout El Louz, Tcharak Msakar.',
        '<strong>Accord dégustation :</strong> Café turc parfumé d’une goutte de Ma Zhar.'
      ],
      btnLabel: 'Voir les créations d’Alger',
      filter: 'algerois'
    },
    constantine: {
      tag: 'Héritage de l’Antique Cirta',
      title: 'Constantine : Le Royaume du Miel, de la Noix & de l’Eau de Rose',
      desc: 'Ville des ponts suspendus et des maîtres distillateurs d’eau de rose et de fleur d’oranger, Constantine excelle dans l’art de la Baklawa aux cerneaux de noix et amandes, découpée en rosace géométrique (Nadjma) dans de grands plateaux de cuivre.',
      img: 'assets/images/baklawa-sniwa.jpg',
      alt: 'Grande Sniwa de Baklawa découpée en étoile ornée de noix, pistaches et boutons de rose',
      specs: [
        '<strong>Ingrédients rois :</strong> Cerneaux de noix, amandes torréfiées, miel ambré, eau de rose distillée (Ma Ward).',
        '<strong>Pièces emblématiques :</strong> Baklawa Constantinoise, Djouziettes aux noix, Tahboult.',
        '<strong>Accord dégustation :</strong> Thé vert infusé aux boutons de rose de Damas.'
      ],
      btnLabel: 'Explorer nos Feuilletés & Miels',
      filter: 'miel'
    },
    tlemcen: {
      tag: 'Raffinement Arabo-Andalou',
      title: 'Tlemcen : La Délicatesse des Vergers & Épices Douces',
      desc: 'Carrefour historique de l’art andalou, Tlemcen perpétue des pâtisseries subtiles où les amandes grillées rencontrent le sésame doré, la cannelle douce de Ceylan, le clou de girofle et le beurre clarifié longuement maturé.',
      img: 'assets/images/tcharek-el-ariane.png',
      alt: 'Croissants dorés aux amandes concassées sur marbre au soleil couchant',
      specs: [
        '<strong>Ingrédients rois :</strong> Amandes concassées grillées, graines de sésame, cannelle fine, miel pur.',
        '<strong>Pièces emblématiques :</strong> Tcharek aux amandes, Griwech au sésame, Ghribia fondante.',
        '<strong>Accord dégustation :</strong> Thé à la menthe fraîche servi dans des verres ciselés.'
      ],
      btnLabel: 'Découvrir la famille Amandes',
      filter: 'amandes'
    },
    sahara: {
      tag: 'Oasis des Ziban & Hauts-Plateaux',
      title: 'Biskra & Tolga : L’Or Ambré de la Datte Deglet Nour',
      desc: 'Des palmeraies baignées de soleil de Tolga jusqu’aux Hauts-Plateaux sétifiens et bordjiens, le blé dur d’Algérie donne la plus noble des semoules dorées, mariée à la datte Deglet Nour translucide et fondante comme du miel.',
      img: 'assets/images/makrout-el-assel.jpg',
      alt: 'Makrout algérien doré à la semoule fourré aux dattes Deglet Nour et miel',
      specs: [
        '<strong>Ingrédients rois :</strong> Datte Deglet Nour de Tolga, semoule de blé dur dorée, smen pur.',
        '<strong>Pièces emblématiques :</strong> Makrout El Assel, Bradj (Mbardja), Rfiss Tounsi aux dattes.',
        '<strong>Accord dégustation :</strong> Thé sahraoui infusé sur braise ou café épicé.'
      ],
      btnLabel: 'Découvrir nos créations au Miel',
      filter: 'miel'
    }
  };

  /* =========================================================================
     3. ÉTAT GLOBAL DE L'APPLICATION
     ========================================================================= */
  const STORAGE_CART_KEY = 'dar_el_bahdja_cart_v1';
  const STORAGE_THEME_KEY = 'dar_el_bahdja_theme_v1';
  const FREE_SHIPPING_THRESHOLD = 8000;
  const STANDARD_SHIPPING = 600;

  let activeFilter = 'all';
  let pricingMode = 'piece'; // 'piece' | 'box500'
  let cart = loadCart();

  // État Modale Produit
  let currentModalProduct = null;
  let currentModalQty = 1;

  // État Compositeur de Coffret Sur-Mesure
  let boxConfig = {
    capacity: 12,
    basePrice: 3200,
    name: 'Écrin Découverte (12 pièces)',
    counts: {} // { productId: count }
  };

  /* =========================================================================
     4. UTILITAIRES
     ========================================================================= */
  function formatDA(amount) {
    return amount.toLocaleString('fr-FR') + ' DA';
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast__dot" aria-hidden="true">✦</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 320);
    }, 3100);
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* =========================================================================
     5. THÈME JOUR / NUIT & HEADER
     ========================================================================= */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }

    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem(STORAGE_THEME_KEY, next);
        } catch (_) {}
      });
    }
  }

  function initHeaderAndMobileNav() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 20) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      },
      { passive: true }
    );

    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        mobileMenu.hidden = expanded;
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navToggle.setAttribute('aria-expanded', 'false');
          mobileMenu.hidden = true;
        });
      });
    }
  }

  /* =========================================================================
     6. GALERIE INTERACTIVE DU HERO
     ========================================================================= */
  function initHeroShowcase() {
    const mainImg = document.getElementById('heroMainImg');
    const titleEl = document.getElementById('heroCaptionTitle');
    const subEl = document.getElementById('heroCaptionSub');
    const thumbs = document.querySelectorAll('.hero__thumb');

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        thumbs.forEach((t) => t.classList.remove('is-active'));
        btn.classList.add('is-active');

        mainImg.style.opacity = '0.35';
        setTimeout(() => {
          mainImg.src = btn.dataset.img;
          mainImg.alt = btn.dataset.alt;
          titleEl.textContent = btn.dataset.title;
          subEl.textContent = btn.dataset.sub;
          mainImg.style.opacity = '1';
        }, 160);
      });
    });
  }

  /* =========================================================================
     7. RENDU DU CATALOGUE & FILTRES
     ========================================================================= */
  function getDisplayedPriceAndLabel(product) {
    if (!product.isIndividual) {
      return {
        price: product.pricePiece,
        unit: product.unitLabel || 'Coffret complet',
        variantKey: 'coffret',
        variantLabel: product.unitLabel || 'Coffret complet'
      };
    }

    if (pricingMode === 'box500') {
      return {
        price: product.priceBox500,
        unit: 'Écrin 500 g (~12-14 pièces)',
        variantKey: 'box500',
        variantLabel: 'Écrin 500 g'
      };
    }

    return {
      price: product.pricePiece,
      unit: 'La pièce façonnée main',
      variantKey: 'piece',
      variantLabel: 'À la pièce'
    };
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered =
      activeFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === activeFilter);

    grid.innerHTML = filtered
      .map((product) => {
        const pricing = getDisplayedPriceAndLabel(product);
        const tagsHTML = product.tags
          .map((t) => `<span class="product-card__tag">${escapeHTML(t)}</span>`)
          .join('');

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-card__media" data-open-modal="${product.id}" role="button" tabindex="0" aria-label="Voir les détails de ${escapeHTML(product.name)}">
              <img src="${product.image}" alt="${escapeHTML(product.alt)}" loading="lazy" />
              <span class="product-card__badge">${escapeHTML(product.badge)}</span>
              <span class="product-card__quick">Fiche dégustation →</span>
            </div>
            <div class="product-card__body">
              <div class="product-card__meta">
                <span class="product-card__origin">${escapeHTML(product.origin)}</span>
                <span class="product-card__arabic" lang="ar" dir="rtl">${escapeHTML(product.arabic)}</span>
              </div>
              <h3 class="product-card__title" data-open-modal="${product.id}">${escapeHTML(product.name)}</h3>
              <p class="product-card__excerpt">${escapeHTML(product.excerpt)}</p>
              <div class="product-card__tags">${tagsHTML}</div>
              <div class="product-card__footer">
                <div class="product-card__price-block">
                  <span class="product-card__price">${formatDA(pricing.price)}</span>
                  <span class="product-card__unit">${escapeHTML(pricing.unit)}</span>
                </div>
                <button
                  type="button"
                  class="product-card__add"
                  data-quick-add="${product.id}"
                  aria-label="Ajouter ${escapeHTML(product.name)} au panier"
                >
                  <span>+ Ajouter</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setFilter(filterValue) {
    activeFilter = filterValue;
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      const match = pill.dataset.filter === filterValue;
      pill.classList.toggle('is-active', match);
      pill.setAttribute('aria-selected', String(match));
    });
    renderProducts();
  }

  function initCatalogInteractions() {
    // Filtres par famille
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        setFilter(pill.dataset.filter);
      });
    });

    // Bascule tarifaire pièce / écrin 500g
    document.querySelectorAll('.unit-switch__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        pricingMode = btn.dataset.pricingMode;
        document.querySelectorAll('.unit-switch__btn').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderProducts();
      });
    });

    // Délégation de clics sur la grille produits
    const grid = document.getElementById('productsGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const quickAddBtn = e.target.closest('[data-quick-add]');
        if (quickAddBtn) {
          const prod = PRODUCTS.find((p) => p.id === quickAddBtn.dataset.quickAdd);
          if (prod) {
            const pricing = getDisplayedPriceAndLabel(prod);
            addToCart({
              key: `${prod.id}__${pricing.variantKey}`,
              productId: prod.id,
              title: prod.name,
              subtitle: pricing.variantLabel,
              price: pricing.price,
              image: prod.image,
              qty: 1
            });
          }
          return;
        }

        const modalTrigger = e.target.closest('[data-open-modal]');
        if (modalTrigger) {
          openProductModal(modalTrigger.dataset.openModal);
        }
      });

      grid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const modalTrigger = e.target.closest('[data-open-modal]');
          if (modalTrigger) {
            e.preventDefault();
            openProductModal(modalTrigger.dataset.openModal);
          }
        }
      });
    }

    // Liens filtres depuis le pied de page
    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        setFilter(link.dataset.footerFilter);
      });
    });
  }

  /* =========================================================================
     8. MODALE FICHE DÉGUSTATION PRODUIT
     ========================================================================= */
  function openProductModal(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    currentModalProduct = prod;
    currentModalQty = 1;

    const modal = document.getElementById('productModal');
    document.getElementById('modalImg').src = prod.image;
    document.getElementById('modalImg').alt = prod.alt;
    document.getElementById('modalOrigin').textContent = prod.origin;
    document.getElementById('modalArabic').textContent = prod.arabic;
    document.getElementById('modalTitle').textContent = prod.name;
    document.getElementById('modalSubtitle').textContent = prod.tags.join(' · ');
    document.getElementById('modalDesc').textContent = prod.description;
    document.getElementById('modalIngredients').textContent = prod.ingredients;
    document.getElementById('modalPairing').textContent = prod.pairing;
    document.getElementById('modalShelf').textContent = prod.shelfLife;
    document.getElementById('modalQtyValue').textContent = '1';

    const formatSelect = document.getElementById('modalFormat');
    if (prod.isIndividual) {
      formatSelect.innerHTML = `
        <option value="piece" ${pricingMode === 'piece' ? 'selected' : ''}>À la pièce — ${formatDA(prod.pricePiece)}</option>
        <option value="box500" ${pricingMode === 'box500' ? 'selected' : ''}>Écrin 500 g (~13 pcs) — ${formatDA(prod.priceBox500)}</option>
        <option value="box1000">Écrin 1 kg (~26 pcs) — ${formatDA(Math.round(prod.priceBox500 * 1.92))}</option>
      `;
    } else {
      formatSelect.innerHTML = `
        <option value="coffret" selected>${escapeHTML(prod.unitLabel || 'Coffret complet')} — ${formatDA(prod.pricePiece)}</option>
      `;
    }

    updateModalPriceDisplay();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentModalProduct = null;
  }

  function getModalSelectedVariant() {
    if (!currentModalProduct) return null;
    const val = document.getElementById('modalFormat').value;
    if (val === 'piece') {
      return { key: 'piece', label: 'À la pièce', unitPrice: currentModalProduct.pricePiece };
    }
    if (val === 'box500') {
      return { key: 'box500', label: 'Écrin 500 g', unitPrice: currentModalProduct.priceBox500 };
    }
    if (val === 'box1000') {
      return {
        key: 'box1000',
        label: 'Écrin 1 kg',
        unitPrice: Math.round(currentModalProduct.priceBox500 * 1.92)
      };
    }
    return {
      key: 'coffret',
      label: currentModalProduct.unitLabel || 'Coffret complet',
      unitPrice: currentModalProduct.pricePiece
    };
  }

  function updateModalPriceDisplay() {
    const variant = getModalSelectedVariant();
    if (!variant) return;
    const total = variant.unitPrice * currentModalQty;
    document.getElementById('modalTotalBtnPrice').textContent = formatDA(total);
  }

  function initModalEvents() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementById('modalCloseBtn');
    const formatSelect = document.getElementById('modalFormat');
    const minusBtn = document.getElementById('modalQtyMinus');
    const plusBtn = document.getElementById('modalQtyPlus');
    const addBtn = document.getElementById('modalAddBtn');

    closeBtn.addEventListener('click', closeProductModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });

    formatSelect.addEventListener('change', updateModalPriceDisplay);

    minusBtn.addEventListener('click', () => {
      if (currentModalQty > 1) {
        currentModalQty -= 1;
        document.getElementById('modalQtyValue').textContent = String(currentModalQty);
        updateModalPriceDisplay();
      }
    });

    plusBtn.addEventListener('click', () => {
      currentModalQty += 1;
      document.getElementById('modalQtyValue').textContent = String(currentModalQty);
      updateModalPriceDisplay();
    });

    addBtn.addEventListener('click', () => {
      if (!currentModalProduct) return;
      const variant = getModalSelectedVariant();
      addToCart({
        key: `${currentModalProduct.id}__${variant.key}`,
        productId: currentModalProduct.id,
        title: currentModalProduct.name,
        subtitle: variant.label,
        price: variant.unitPrice,
        image: currentModalProduct.image,
        qty: currentModalQty
      });
      closeProductModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!modal.hidden) closeProductModal();
        closeCartDrawer();
      }
    });
  }

  /* =========================================================================
     9. COMPOSITEUR INTERACTIF DE COFFRET SUR-MESURE
     ========================================================================= */
  const INDIVIDUAL_PASTRIES = PRODUCTS.filter((p) => p.isIndividual);

  function getBoxSelectedTotal() {
    return Object.values(boxConfig.counts).reduce((sum, n) => sum + n, 0);
  }

  function renderBuilderPickers() {
    const container = document.getElementById('builderPickers');
    if (!container) return;

    const totalSelected = getBoxSelectedTotal();
    const isFull = totalSelected >= boxConfig.capacity;

    container.innerHTML = INDIVIDUAL_PASTRIES.map((p) => {
      const qty = boxConfig.counts[p.id] || 0;
      return `
        <div class="picker-item">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
          <div class="picker-item__info">
            <div class="picker-item__name" title="${escapeHTML(p.name)}">${escapeHTML(p.name)}</div>
            <div class="picker-item__sub" lang="ar" dir="rtl">${escapeHTML(p.arabic)}</div>
          </div>
          <div class="picker-item__controls">
            <button type="button" class="picker-btn" data-box-minus="${p.id}" ${qty === 0 ? 'disabled' : ''} aria-label="Retirer ${escapeHTML(p.name)}">−</button>
            <span class="picker-qty">${qty}</span>
            <button type="button" class="picker-btn" data-box-plus="${p.id}" ${isFull ? 'disabled' : ''} aria-label="Ajouter ${escapeHTML(p.name)}">+</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderTrayPreview() {
    const totalSelected = getBoxSelectedTotal();
    const cap = boxConfig.capacity;
    const pct = Math.min(100, Math.round((totalSelected / cap) * 100));

    document.getElementById('trayTitle').textContent = boxConfig.name;
    document.getElementById('trayCountText').textContent = `${totalSelected} / ${cap} pièces sélectionnées`;
    document.getElementById('trayPercentText').textContent = `${pct}%`;
    document.getElementById('trayProgressFill').style.width = `${pct}%`;
    document.getElementById('trayTotalPrice').textContent = formatDA(boxConfig.basePrice);

    // Construction visuelle des alvéoles
    const slotsEl = document.getElementById('traySlots');
    const filledItems = [];
    INDIVIDUAL_PASTRIES.forEach((p) => {
      const count = boxConfig.counts[p.id] || 0;
      for (let i = 0; i < count; i += 1) {
        filledItems.push(p);
      }
    });

    const slotsHTML = [];
    for (let idx = 0; idx < cap; idx += 1) {
      const item = filledItems[idx];
      if (item) {
        slotsHTML.push(`
          <div class="tray-slot is-filled" title="${escapeHTML(item.name)}">
            <img src="${item.image}" alt="${escapeHTML(item.name)}" />
          </div>
        `);
      } else {
        slotsHTML.push(`<div class="tray-slot"><span class="tray-slot__dot"></span></div>`);
      }
    }
    slotsEl.innerHTML = slotsHTML.join('');

    const addBtn = document.getElementById('addCustomBoxBtn');
    const remaining = cap - totalSelected;
    if (remaining === 0) {
      addBtn.disabled = false;
      addBtn.innerHTML = `<span>Ajouter cet Écrin au Panier — ${formatDA(boxConfig.basePrice)}</span>`;
    } else {
      addBtn.disabled = true;
      addBtn.innerHTML = `<span>Encore ${remaining} pièce${remaining > 1 ? 's' : ''} à choisir</span>`;
    }
  }

  function initBoxBuilder() {
    const sizeSelector = document.getElementById('boxSizeSelector');
    const pickers = document.getElementById('builderPickers');
    const autoFillBtn = document.getElementById('autoFillBoxBtn');
    const resetBtn = document.getElementById('resetBoxBtn');
    const addBoxBtn = document.getElementById('addCustomBoxBtn');

    // Pré-remplir 4 pièces au démarrage pour montrer le fonctionnement visuel immédiatement
    boxConfig.counts = {
      dziriette: 3,
      'baklawa-royale': 3,
      'makrout-el-louz': 3,
      'mkhabez-rose': 3
    };

    renderBuilderPickers();
    renderTrayPreview();

    sizeSelector.addEventListener('click', (e) => {
      const card = e.target.closest('.size-card');
      if (!card) return;

      sizeSelector.querySelectorAll('.size-card').forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');

      const newCap = Number(card.dataset.capacity);
      boxConfig.capacity = newCap;
      boxConfig.basePrice = Number(card.dataset.basePrice);
      boxConfig.name = card.dataset.name;

      // Ajuster si le total actuel dépasse la nouvelle capacité
      let currentTotal = getBoxSelectedTotal();
      if (currentTotal > newCap) {
        for (const key of Object.keys(boxConfig.counts)) {
          while (boxConfig.counts[key] > 0 && currentTotal > newCap) {
            boxConfig.counts[key] -= 1;
            currentTotal -= 1;
          }
        }
      }

      renderBuilderPickers();
      renderTrayPreview();
    });

    pickers.addEventListener('click', (e) => {
      const plus = e.target.closest('[data-box-plus]');
      if (plus) {
        const id = plus.dataset.boxPlus;
        if (getBoxSelectedTotal() < boxConfig.capacity) {
          boxConfig.counts[id] = (boxConfig.counts[id] || 0) + 1;
          renderBuilderPickers();
          renderTrayPreview();
        }
        return;
      }

      const minus = e.target.closest('[data-box-minus]');
      if (minus) {
        const id = minus.dataset.boxMinus;
        if ((boxConfig.counts[id] || 0) > 0) {
          boxConfig.counts[id] -= 1;
          renderBuilderPickers();
          renderTrayPreview();
        }
      }
    });

    autoFillBtn.addEventListener('click', () => {
      boxConfig.counts = {};
      const favorites = [
        'dziriette',
        'baklawa-royale',
        'makrout-el-louz',
        'mkhabez-rose',
        'tcharak-msakar',
        'baklawa-pistache'
      ];
      const perKind = Math.floor(boxConfig.capacity / favorites.length);
      let rem = boxConfig.capacity % favorites.length;

      favorites.forEach((id) => {
        boxConfig.counts[id] = perKind + (rem > 0 ? 1 : 0);
        if (rem > 0) rem -= 1;
      });

      renderBuilderPickers();
      renderTrayPreview();
      showToast('Sélection Signature du Chef composée avec soin.');
    });

    resetBtn.addEventListener('click', () => {
      boxConfig.counts = {};
      renderBuilderPickers();
      renderTrayPreview();
    });

    addBoxBtn.addEventListener('click', () => {
      if (getBoxSelectedTotal() !== boxConfig.capacity) return;

      const summaryParts = [];
      INDIVIDUAL_PASTRIES.forEach((p) => {
        const c = boxConfig.counts[p.id] || 0;
        if (c > 0) summaryParts.push(`${c}× ${p.name.split(' ')[0]}`);
      });

      const note = document.getElementById('boxGiftNote').value.trim();
      const subtitle =
        summaryParts.join(', ') + (note ? ` · Carte : « ${note} »` : '');

      addToCart({
        key: `custom_${boxConfig.capacity}_${Date.now()}`,
        productId: 'custom-box',
        title: boxConfig.name,
        subtitle,
        price: boxConfig.basePrice,
        image: 'assets/images/plateau-royal.jpg',
        qty: 1
      });

      openCartDrawer();
    });
  }

  /* =========================================================================
     10. ONGLETS PATRIMONIAUX DES TERROIRS
     ========================================================================= */
  function initTerroirs() {
    const tabs = document.querySelectorAll('.terroir-tab');
    const imgEl = document.getElementById('terroirImg');
    const tagEl = document.getElementById('terroirTag');
    const titleEl = document.getElementById('terroirTitle');
    const descEl = document.getElementById('terroirDesc');
    const specsEl = document.getElementById('terroirSpecs');
    const filterBtn = document.getElementById('terroirFilterBtn');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const region = tab.dataset.region;
        const data = TERROIRS[region];
        if (!data) return;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        imgEl.src = data.img;
        imgEl.alt = data.alt;
        tagEl.textContent = data.tag;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        specsEl.innerHTML = data.specs.map((s) => `<li>${s}</li>`).join('');
        filterBtn.querySelector('span').textContent = data.btnLabel;
        filterBtn.dataset.targetFilter = data.filter;
      });
    });

    if (filterBtn) {
      filterBtn.addEventListener('click', () => {
        const targetFilter = filterBtn.dataset.targetFilter || 'all';
        setFilter(targetFilter);
      });
    }
  }

  /* =========================================================================
     11. PANIER GOURMAND & TUNNEL DE COMMANDE
     ========================================================================= */
  function addToCart(newItem) {
    const existing = cart.find((item) => item.key === newItem.key);
    if (existing) {
      existing.qty += newItem.qty;
    } else {
      cart.push({ ...newItem });
    }
    saveCart();
    renderCart();
    showToast(`${newItem.title} ajouté à votre panier.`);
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    return {
      count,
      subtotal,
      shipping,
      total: subtotal + shipping
    };
  }

  function renderCart() {
    const totals = getCartTotals();
    document.getElementById('cartCount').textContent = String(totals.count);

    // Barre livraison offerte
    const shipText = document.getElementById('freeShippingText');
    const shipFill = document.getElementById('freeShippingFill');
    if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
      shipText.innerHTML = '✦ Félicitations, la <strong>livraison soignée vous est offerte</strong> !';
      shipFill.style.width = '100%';
    } else {
      const rem = FREE_SHIPPING_THRESHOLD - totals.subtotal;
      const pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shipText.innerHTML = `Plus que <strong>${formatDA(rem)}</strong> pour bénéficier de la livraison offerte`;
      shipFill.style.width = `${pct}%`;
    }

    const container = document.getElementById('cartItemsContainer');
    const openCheckoutBtn = document.getElementById('openCheckoutBtn');

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <p class="cart-empty__title">Votre écrin est encore vide</p>
          <p>Explorez nos Dziriettes, Baklawas et Coffrets Prestige façonnés chaque matin à Alger.</p>
        </div>
      `;
      openCheckoutBtn.disabled = true;
    } else {
      openCheckoutBtn.disabled = false;
      container.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${escapeHTML(item.title)}" />
            <div>
              <div class="cart-item__title">${escapeHTML(item.title)}</div>
              <div class="cart-item__meta">${escapeHTML(item.subtitle || '')}</div>
              <div class="cart-item__controls">
                <button type="button" class="cart-item__btn" data-cart-minus="${escapeHTML(item.key)}" aria-label="Diminuer">−</button>
                <span>${item.qty}</span>
                <button type="button" class="cart-item__btn" data-cart-plus="${escapeHTML(item.key)}" aria-label="Augmenter">+</button>
              </div>
            </div>
            <div class="cart-item__right">
              <span class="cart-item__price">${formatDA(item.price * item.qty)}</span>
              <button type="button" class="cart-item__remove" data-cart-remove="${escapeHTML(item.key)}">Retirer</button>
            </div>
          </div>
        `
        )
        .join('');
    }

    document.getElementById('cartSubtotal').textContent = formatDA(totals.subtotal);
    document.getElementById('cartShipping').textContent =
      totals.subtotal === 0 ? '—' : totals.shipping === 0 ? 'Offerte' : formatDA(totals.shipping);
    document.getElementById('cartTotal').textContent = formatDA(totals.total);
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    backdrop.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function initCartEvents() {
    document.getElementById('cartTrigger').addEventListener('click', openCartDrawer);
    document.getElementById('cartCloseBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);

    const container = document.getElementById('cartItemsContainer');
    container.addEventListener('click', (e) => {
      const minus = e.target.closest('[data-cart-minus]');
      if (minus) {
        updateCartQty(minus.dataset.cartMinus, -1);
        return;
      }
      const plus = e.target.closest('[data-cart-plus]');
      if (plus) {
        updateCartQty(plus.dataset.cartPlus, 1);
        return;
      }
      const remove = e.target.closest('[data-cart-remove]');
      if (remove) {
        removeCartItem(remove.dataset.cartRemove);
      }
    });

    const openCheckoutBtn = document.getElementById('openCheckoutBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    const cancelCheckoutBtn = document.getElementById('cancelCheckoutBtn');
    const confirmedBox = document.getElementById('orderConfirmedBox');

    openCheckoutBtn.addEventListener('click', () => {
      confirmedBox.hidden = true;
      openCheckoutBtn.hidden = true;
      checkoutForm.hidden = false;
    });

    cancelCheckoutBtn.addEventListener('click', () => {
      checkoutForm.hidden = true;
      openCheckoutBtn.hidden = false;
    });

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('chkName').value.trim();
      const phone = document.getElementById('chkPhone').value.trim();
      const wilaya = document.getElementById('chkWilaya').value;
      const address = document.getElementById('chkAddress').value.trim();
      const payment = document.getElementById('chkPayment').value;

      if (!name || !phone || !address) {
        showToast('Veuillez renseigner votre nom, téléphone et adresse de livraison.');
        return;
      }

      const totals = getCartTotals();
      const orderRef = 'DEB-' + Math.floor(100000 + Math.random() * 900000);

      cart = [];
      saveCart();
      renderCart();

      checkoutForm.reset();
      checkoutForm.hidden = true;
      openCheckoutBtn.hidden = false;

      confirmedBox.hidden = false;
      confirmedBox.innerHTML = `
        <strong>Commande ${orderRef} enregistrée !</strong><br/>
        Merci <strong>${escapeHTML(name)}</strong>. Notre atelier d’Alger vous contactera au <strong>${escapeHTML(phone)}</strong> pour confirmer l’expédition vers <strong>${escapeHTML(wilaya)}</strong>.<br/>
        <em>Montant : ${formatDA(totals.total)} · ${escapeHTML(payment)}</em>
      `;
      showToast(`Commande ${orderRef} confirmée avec succès !`);
    });
  }

  /* =========================================================================
     12. FORMULAIRE DE DEVIS MARIAGE & CÉRÉMONIES
     ========================================================================= */
  function initQuoteForm() {
    const form = document.getElementById('eventQuoteForm');
    const feedback = document.getElementById('quoteFeedback');

    // Pré-sélection depuis la carte Mariage
    document.querySelectorAll('[data-event-preset]').forEach((cta) => {
      cta.addEventListener('click', () => {
        const preset = cta.dataset.eventPreset;
        const select = document.getElementById('quoteEvent');
        if (select && preset) {
          select.value = preset;
        }
      });
    });

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('quoteName').value.trim();
      const phone = document.getElementById('quotePhone').value.trim();
      const wilaya = document.getElementById('quoteWilaya').value;
      const eventType = document.getElementById('quoteEvent').value;
      const qty = document.getElementById('quoteGuests').value || '100';

      if (!name || !phone) {
        showToast('Merci d’indiquer votre nom et votre numéro de téléphone.');
        return;
      }

      feedback.hidden = false;
      feedback.innerHTML = `
        <strong>✦ Merci ${escapeHTML(name)}, votre demande a bien été transmise à notre Cheffe Pâtissière.</strong><br/>
        Un devis personnalisé pour <strong>${escapeHTML(qty)} pièces / coffrets</strong> (${escapeHTML(eventType)} — ${escapeHTML(wilaya)}) ainsi qu’une proposition de rendez-vous dégustation vous seront communiqués sous 24h au <strong>${escapeHTML(phone)}</strong>.
      `;
      form.reset();
      document.getElementById('quoteGuests').value = '100';
      showToast('Demande de devis envoyée à l’atelier Dar El Bahdja.');
    });
  }

  /* =========================================================================
     13. ANIMATIONS D'APPARITION FLUIDES (IntersectionObserver)
     ========================================================================= */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* =========================================================================
     INITIALISATION AU CHARGEMENT DU DOM
     ========================================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initTheme();
    initHeaderAndMobileNav();
    initHeroShowcase();
    renderProducts();
    initCatalogInteractions();
    initModalEvents();
    initBoxBuilder();
    initTerroirs();
    renderCart();
    initCartEvents();
    initQuoteForm();
    initScrollReveal();
  });
})();
