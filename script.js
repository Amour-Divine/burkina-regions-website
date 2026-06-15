/* ================================================================
   BURKINA FASO — Les 17 RÉGIONS ADMINISTRATIVES
   script.js
   ================================================================ */

const regions = [
  {
    id: 'bankui',
    name: 'Bankui',
    legacyName: 'Ancienne appellation : Boucle du Mouhoun',
    capital: 'Dédougou',
    description: 'Bankui se distingue par son poids agricole, ses plaines propices à la production céréalière et sa vocation de carrefour entre plusieurs espaces ruraux dynamiques.',
    economic: ['Production céréalière', 'Élevage extensif', 'Commerce local', 'Transformation agroalimentaire'],
    tourism: ['Paysages de plaines et de savane', 'Découverte du monde rural', 'Patrimoine ethnique local'],
    culture: ['Traditions communautaires Bwa', 'Artisanat local', 'Festivals de masques (FESTIMA)'],
    activities: ['Agriculture', 'Élevage', 'Commerce', 'Vie associative'],
    pitch: 'Une région adaptée aux projets agricoles, à la valorisation des filières locales et au développement d\'activités agropastorales de proximité.',
    area: '28 200 km²',
    population: '1 890 000',
    image: 'assets/images/bankui.jpg',
    alt: 'Paysage représentatif de la région Bankui'
  },
  {
    id: 'djoro',
    name: 'Djôrô',
    legacyName: 'Ancienne appellation : Sud-Ouest',
    capital: 'Gaoua',
    description: 'Djôrô présente un fort intérêt touristique et culturel grâce à ses paysages verdoyants, à l\'architecture Lobi unique et à ses savoir-faire reconnus à l\'échelle nationale.',
    economic: ['Agriculture vivrière', 'Exploitation fruitière (mangue, anacarde)', 'Artisanat Lobi', 'Mines d\'or'],
    tourism: ['Tatas Lobi (forteresses en banco)', 'Musée de Gaoua', 'Forêts sacrées et cascades'],
    culture: ['Patrimoine Lobi (statuaire, initiations)', 'Architecture en banco', 'Objets d\'art traditionnels'],
    activities: ['Agriculture', 'Artisanat', 'Tourisme culturel', 'Commerce de proximité'],
    pitch: 'Une région à fort potentiel pour le tourisme culturel, l\'artisanat de qualité et la valorisation d\'un patrimoine authentique et rare.',
    area: '16 200 km²',
    population: '845 000',
    image: 'assets/images/djoro.jpg',
    alt: 'Illustration de la région Djôrô'
  },
  {
    id: 'goulmou',
    name: 'Goulmou',
    legacyName: 'Ancienne appellation : Est',
    capital: 'Fada N\'Gourma',
    description: 'Goulmou occupe une position stratégique à l\'est du pays et dispose d\'un potentiel exceptionnel pour les échanges commerciaux, la faune sauvage et l\'agriculture extensive.',
    economic: ['Agriculture extensive', 'Échanges transfrontaliers', 'Mines d\'or et manganèse', 'Élevage transhumant'],
    tourism: ['Parc national d\'Arly', 'Réserves de Pama et Singou', 'Écosystème WAP (Patrimoine UNESCO)'],
    culture: ['Traditions Gourmantché', 'Masques et rites initiatiques', 'Chefferies coutumières'],
    activities: ['Commerce transfrontalier', 'Agriculture', 'Exploitation minière', 'Chasse sportive'],
    pitch: 'Son positionnement géographique exceptionnel et ses ressources naturelles en font une région incontournable pour le safari, le commerce et l\'investissement minier.',
    area: '31 500 km²',
    population: '1 420 000',
    image: 'assets/images/goulmou.jpg',
    alt: 'Illustration de la région Goulmou'
  },
  {
    id: 'guiriko',
    name: 'Guiriko',
    legacyName: 'Ancienne appellation : Hauts-Bassins',
    capital: 'Bobo-Dioulasso',
    description: 'Guiriko est l\'un des principaux pôles économiques du Burkina Faso. Sa capitale Bobo-Dioulasso combine dynamisme commercial, rayonnement culturel et attractivité urbaine de premier ordre.',
    economic: ['Industrie légère et textile', 'Commerce régional et transfrontalier', 'Agriculture cotonnière', 'Agroalimentaire'],
    tourism: ['Grande Mosquée de Dioulassoba', 'Quartier Kibidwé', 'Crocodiles sacrés de Dafra', 'Vie culturelle nocturne'],
    culture: ['Festival Jazztour', 'Musique mandingue', 'Gastronomie de renommée', 'Artisanat d\'excellence'],
    activities: ['Commerce', 'Transport', 'Services', 'Industrie de transformation'],
    pitch: 'Deuxième pôle économique du pays, Guiriko est la région privilégiée pour l\'investissement industriel, l\'entrepreneuriat et l\'accès aux marchés d\'Afrique de l\'Ouest.',
    area: '25 400 km²',
    population: '2 350 000',
    image: 'assets/images/guiriko.jpg',
    alt: 'Vue représentative de la région Guiriko'
  },
  {
    id: 'kadiogo',
    name: 'Kadiogo',
    legacyName: 'Ancienne appellation : Centre',
    capital: 'Ouagadougou',
    description: 'Kadiogo concentre les fonctions administratives, institutionnelles et culturelles du pays. Ouagadougou, sa capitale, est l\'une des métropoles les plus dynamiques et les plus créatives d\'Afrique subsaharienne.',
    economic: ['Administration et services publics', 'Commerce de gros et détail', 'Innovation numérique', 'BTP et immobilier'],
    tourism: ['FESPACO (festival mondial du cinéma africain)', 'SIAO (artisanat international)', 'Musées nationaux', 'Monument aux héros nationaux'],
    culture: ['Cinéma africain', 'Art contemporain', 'Festivals internationaux', 'Création artistique plurielle'],
    activities: ['Services tertiaires', 'Commerce', 'Administration', 'Numérique et médias'],
    pitch: 'Cœur institutionnel du Burkina Faso, Kadiogo est l\'espace de référence pour les projets d\'envergure nationale, l\'innovation, les services et la création.',
    area: '2 805 km²',
    population: '3 200 000',
    image: 'assets/images/kadiogo.jpg',
    alt: 'Illustration de la région Kadiogo'
  },
  {
    id: 'kuilse',
    name: 'Kuilsé',
    legacyName: 'Ancienne appellation : Centre-Nord',
    capital: 'Kaya',
    description: 'Kuilsé est une région de résilience et d\'ingéniosité. L\'agropastoralisme, les échanges commerciaux et les initiatives communautaires y occupent une place essentielle dans la vie économique.',
    economic: ['Élevage extensif et commerce de bétail', 'Agriculture pluviale', 'Mines d\'or (Barsalogho)', 'Services locaux'],
    tourism: ['Paysages sahéliens', 'Foires de bétail', 'Patrimoine Mossi'],
    culture: ['Traditions Mossi et culture du Naam', 'Architecture en banco', 'Solidarités communautaires'],
    activities: ['Élevage', 'Commerce de bétail', 'Agriculture', 'Transport'],
    pitch: 'Une région propice aux projets d\'appui aux filières animales, à la logistique et aux activités de services en zones semi-arides.',
    area: '19 800 km²',
    population: '1 600 000',
    image: 'assets/images/kuilse.jpg',
    alt: 'Illustration de la région Kuilsé'
  },
  {
    id: 'liptako',
    name: 'Liptako',
    legacyName: 'Ancienne appellation : Sahel',
    capital: 'Dori',
    description: 'Liptako se caractérise par ses vastes espaces ouverts, sa forte tradition pastorale peule et sa place dans les mobilités et les échanges du nord du pays.',
    economic: ['Élevage extensif (bovin, camelin)', 'Commerce transfrontalier', 'Artisanat du cuir', 'Gomme arabique'],
    tourism: ['Mares aux hippopotames', 'Paysages sahéliens', 'Culture nomade et pastorale'],
    culture: ['Traditions Peules et Touarègues', 'Bijouterie traditionnelle', 'Musique du désert'],
    activities: ['Pastoralisme', 'Commerce de bétail', 'Artisanat en cuir', 'Transport'],
    pitch: 'Une région à forte identité territoriale, favorable aux projets liés à l\'élevage, à la valorisation des savoir-faire pastoraux et au tourisme d\'aventure.',
    area: '22 500 km²',
    population: '980 000',
    image: 'assets/images/liptako.jpg',
    alt: 'Illustration de la région Liptako'
  },
  {
    id: 'nando',
    name: 'Nando',
    legacyName: 'Ancienne appellation : Centre-Ouest',
    capital: 'Koudougou',
    description: 'Nando bénéficie d\'une position centrale favorable aux échanges et d\'un tissu humain dynamique porté par l\'éducation, le commerce et la production agricole.',
    economic: ['Commerce régional', 'Agriculture cotonnière', 'Industrie textile (FASO FANI)', 'Petite transformation'],
    tourism: ['Patrimoine urbain de Koudougou', 'Vie estudiantine', 'Circuits régionaux'],
    culture: ['Tradition Gurunsi', 'Bogolan et teinture artisanale', 'Festival Koudou'],
    activities: ['Commerce', 'Agriculture', 'Éducation supérieure', 'Services'],
    pitch: 'Une région intéressante pour les services, la formation professionnelle, l\'entrepreneuriat local et la relance de l\'industrie textile.',
    area: '21 700 km²',
    population: '1 680 000',
    image: 'assets/images/nando.jpg',
    alt: 'Illustration de la région Nando'
  },
  {
    id: 'nakambe',
    name: 'Nakambé',
    legacyName: 'Ancienne appellation : Centre-Est',
    capital: 'Tenkodogo',
    description: 'Nakambé possède une base agricole solide et des traditions historiques fortement ancrées. Tenkodogo est l\'une des plus anciennes cités Mossi du pays.',
    economic: ['Agriculture (sésame, sorgho, karité)', 'Élevage', 'Commerce frontalier', 'Transformation locale'],
    tourism: ['Royauté historique de Tenkodogo', 'Sites Mossi sacrés', 'Marchés frontaliers animés'],
    culture: ['Première chefferie Mossi du Burkina', 'Teinture bogolan', 'Festivals traditionnels'],
    activities: ['Agriculture vivrière', 'Élevage', 'Commerce transfrontalier', 'Artisanat'],
    pitch: 'Carrefour commercial vers le Togo, le Bénin et le Ghana, Nakambé est adaptée aux projets agricoles, à l\'agro-transformation et à la valorisation des circuits locaux.',
    area: '14 700 km²',
    population: '1 450 000',
    image: 'assets/images/nakambe.jpg',
    alt: 'Illustration de la région Nakambé'
  },
  {
    id: 'nazinon',
    name: 'Nazinon',
    legacyName: 'Ancienne appellation : Centre-Sud',
    capital: 'Manga',
    description: 'Nazinon dispose d\'un environnement favorable à l\'agriculture, à l\'élevage et à une mise en valeur progressive de ses ressources artisanales et naturelles.',
    economic: ['Agriculture (sésame, sorgho)', 'Élevage', 'Artisanat (poterie, tissage)', 'Commerce local'],
    tourism: ['Marché de Manga', 'Poterie traditionnelle', 'Forêts classées et faune locale'],
    culture: ['Tradition Mossi du Zoundwéogo', 'Teinture indigo', 'Musique et danse locale'],
    activities: ['Agriculture vivrière', 'Commerce', 'Élevage', 'Artisanat'],
    pitch: 'Accessible depuis Ouagadougou, Nazinon offre des opportunités pour le développement territorial, l\'artisanat et la mise en valeur des productions locales.',
    area: '11 300 km²',
    population: '810 000',
    image: 'assets/images/nazinon.jpg',
    alt: 'Illustration de la région Nazinon'
  },
  {
    id: 'oubri',
    name: 'Oubri',
    legacyName: 'Ancienne appellation : Plateau Central',
    capital: 'Ziniaré',
    description: 'Oubri se distingue par sa proximité immédiate avec la capitale, son potentiel agricole périurbain et son cadre favorable aux circuits de visite de courte distance.',
    economic: ['Agriculture maraîchère', 'Carrières de granit', 'Mines d\'or', 'Services de proximité'],
    tourism: ['Lac Dem', 'Sites naturels du plateau', 'Chefferies Mossi de Ziniaré'],
    culture: ['Culture Mossi', 'Royauté Oubritenga', 'Festivals communautaires'],
    activities: ['Maraîchage', 'Commerce', 'Services', 'Transport'],
    pitch: 'Région périurbaine à fort potentiel pour l\'agriculture de proximité, l\'approvisionnement de la capitale et le tourisme de courte durée.',
    area: '8 500 km²',
    population: '940 000',
    image: 'assets/images/oubri.jpg',
    alt: 'Illustration de la région Oubri'
  },
  {
    id: 'sirba',
    name: 'Sirba',
    legacyName: 'Nouvelle région créée en 2025',
    capital: 'Bogandé',
    description: 'Sirba fait partie des nouvelles régions administratives issues du redécoupage de 2025. Elle représente un espace stratégique pour l\'organisation territoriale et la valorisation des ressources locales.',
    economic: ['Agriculture', 'Élevage', 'Commerce local', 'Services territoriaux'],
    tourism: ['Paysages de l\'est burkinabè', 'Découverte rurale', 'Immersion communautaire'],
    culture: ['Pratiques locales et hospitalité', 'Vie traditionnelle', 'Solidarités villageoises'],
    activities: ['Agriculture', 'Élevage', 'Commerce', 'Administration locale'],
    pitch: 'Une région à structurer et à développer, offrant des opportunités dans les services territoriaux, l\'élevage et la cohésion communautaire.',
    area: '10 500 km²',
    population: '560 000',
    image: 'assets/images/sirba.jpg',
    alt: 'Illustration de la région Sirba'
  },
  {
    id: 'soum',
    name: 'Soum',
    legacyName: 'Nouvelle région créée en 2025',
    capital: 'Djibo',
    description: 'Soum est une nouvelle région issue du redécoupage administratif de 2025. Elle renforce la lisibilité territoriale du nord du pays et affirme l\'identité des communautés locales.',
    economic: ['Élevage transhumant', 'Commerce de bétail', 'Services essentiels', 'Activités pastorales'],
    tourism: ['Découverte sahélienne', 'Paysages ouverts du nord', 'Culture locale authentique'],
    culture: ['Traditions pastorales', 'Vie communautaire', 'Savoirs locaux ancestraux'],
    activities: ['Élevage', 'Commerce', 'Transport', 'Services locaux'],
    pitch: 'Une région pertinente pour les projets d\'appui aux services territoriaux, à l\'élevage durable et au renforcement de la cohésion communautaire.',
    area: '12 200 km²',
    population: '420 000',
    image: 'assets/images/soum.jpg',
    alt: 'Illustration de la région du Soum'
  },
  {
    id: 'tannounyan',
    name: 'Tannounyan',
    legacyName: 'Ancienne appellation : Cascades',
    capital: 'Banfora',
    description: 'Tannounyan est la région la plus verte et la plus emblématique pour le tourisme. Ses paysages remarquables — cascades, dômes, lac — en font la vitrine naturelle du Burkina Faso.',
    economic: ['Agriculture irriguée (canne à sucre)', 'Fruiticulture (mangue, ananas)', 'Industrie sucrière (SN SOSUCO)', 'Transformation agroalimentaire'],
    tourism: ['Cascades de Karfiguela', 'Dômes de Fabédougou', 'Lac de Tengrela et hippopotames'],
    culture: ['Traditions Toussian et Gouin', 'Artisanat local', 'Gastronomie régionale'],
    activities: ['Tourisme', 'Agriculture sucrière', 'Commerce', 'Écotourisme'],
    pitch: 'Région phare pour le tourisme national et international, Tannounyan offre également un potentiel agricole irrigué exceptionnel pour les investisseurs agroalimentaires.',
    area: '18 400 km²',
    population: '860 000',
    image: 'assets/images/tannounyan.jpg',
    alt: 'Illustration de la région Tannounyan'
  },
  {
    id: 'tapoa',
    name: 'Tapoa',
    legacyName: 'Nouvelle région créée en 2025',
    capital: 'Diapaga',
    description: 'Tapoa figure parmi les nouvelles régions de 2025. Elle possède une visibilité particulière grâce à sa proximité avec d\'importants espaces naturels de l\'est et ses ressources fauniques.',
    economic: ['Élevage extensif', 'Agriculture', 'Écotourisme', 'Commerce local'],
    tourism: ['Réserve naturelle de la Tapoa', 'Circuits fauniques', 'Découverte environnementale'],
    culture: ['Traditions locales', 'Vie communautaire', 'Savoirs du terroir'],
    activities: ['Agriculture', 'Élevage', 'Tourisme nature', 'Commerce'],
    pitch: 'Un territoire intéressant pour l\'écotourisme, les activités rurales et la valorisation des ressources naturelles de l\'est burkinabè.',
    area: '14 600 km²',
    population: '520 000',
    image: 'assets/images/tapoa.jpg',
    alt: 'Illustration de la région de la Tapoa'
  },
  {
    id: 'sourou',
    name: 'Sourou',
    legacyName: 'Nouvelle région créée en 2025',
    capital: 'Tougan',
    description: 'Sourou est une nouvelle région qui met en valeur un bassin de production agricole reconnu, alimenté par les eaux du fleuve Sourou, et renforce l\'organisation territoriale du nord-ouest.',
    economic: ['Agriculture irriguée', 'Maraîchage (oignon, tomate)', 'Commerce local', 'Élevage'],
    tourism: ['Paysages agricoles irrigués', 'Fleuve Sourou', 'Vie rurale authentique'],
    culture: ['Communautés Samo et Marka', 'Traditions rurales', 'Artisanat textile'],
    activities: ['Agriculture irriguée', 'Élevage', 'Commerce', 'Transformation locale'],
    pitch: 'Une région prometteuse pour la mise en valeur du potentiel hydro-agricole et le développement de chaînes de transformation alimentaire.',
    area: '9 800 km²',
    population: '410 000',
    image: 'assets/images/sourou.jpg',
    alt: 'Illustration de la région du Sourou'
  },
  {
    id: 'yaadga',
    name: 'Yaadga',
    legacyName: 'Ancienne appellation : Nord',
    capital: 'Ouahigouya',
    description: 'Yaadga se démarque par son rôle régional, son ancrage Mossi profond, ses activités marchandes et ses méthodes paysannes innovantes de gestion des terres semi-arides (zaï, demi-lunes).',
    economic: ['Commerce (oignon de Ouahigouya)', 'Artisanat textile (Faso Dan Fani)', 'Élevage', 'Agriculture maraîchère'],
    tourism: ['Chefferies royales Mossi', 'Techniques agricoles patrimoniales', 'Marché de Ouahigouya'],
    culture: ['Monarchie Mossi', 'Tissu Faso Dan Fani', 'Patrimoine oral et funérailles royales'],
    activities: ['Commerce', 'Agriculture', 'Élevage', 'Artisanat'],
    pitch: 'Une région pertinente pour le commerce régional, la filière textile artisanale et les activités de développement local à fort ancrage culturel.',
    area: '16 200 km²',
    population: '1 550 000',
    image: 'assets/images/yaadga.jpg',
    alt: 'Illustration de la région Yaadga'
  }
];

/* ---- DOM ---- */
const regionsGrid  = document.getElementById('regionsGrid');
const regionSearch = document.getElementById('regionSearch');
const regionCount  = document.getElementById('regionCount');
const yearEl       = document.getElementById('year');
const backToTop    = document.getElementById('backToTop');
const navToggle    = document.querySelector('.nav-toggle');
const siteNav      = document.querySelector('.site-nav');
const navLinks     = document.querySelectorAll('.site-nav a');
const regionModal  = document.getElementById('regionModal');
const closeModal   = document.getElementById('closeModal');

const galleryLightbox = document.getElementById('galleryLightbox');
const closeLightbox   = document.getElementById('closeLightbox');
const lightboxImage   = document.getElementById('lightboxImage');

const modalTitle       = document.getElementById('modalTitle');
const modalLegacyName  = document.getElementById('modalLegacyName');
const modalCapital     = document.getElementById('modalCapital');
const modalDescription = document.getElementById('modalDescription');
const modalEconomic    = document.getElementById('modalEconomic');
const modalTourism     = document.getElementById('modalTourism');
const modalCulture     = document.getElementById('modalCulture');
const modalActivities  = document.getElementById('modalActivities');
const modalPitch       = document.getElementById('modalPitch');
const modalImage       = document.getElementById('modalImage');
const modalArea        = document.getElementById('modalArea');
const modalPopulation  = document.getElementById('modalPopulation');
const modalShareBtn    = document.getElementById('modalShareBtn');
const themeToggle      = document.getElementById('themeToggle');

/* ---- SEO DYNAMIQUE (VALEURS PAR DÉFAUT) ---- */
const defaultMeta = {
  title: document.title,
  description: document.querySelector('meta[name="description"]').getAttribute('content'),
  ogTitle: document.getElementById('ogTitle')?.getAttribute('content'),
  ogDesc: document.getElementById('ogDesc')?.getAttribute('content'),
  ogImage: document.getElementById('ogImage')?.getAttribute('content')
};

/* ---- UTILITAIRES ---- */
const escapeHtml = (str) => str
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const placeholderImage = (label) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#C8922B" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#1F6B3F" stop-opacity="0.35"/>
      </linearGradient>
    </defs>
    <rect width="900" height="600" fill="#F6F3EE"/>
    <rect width="900" height="600" fill="url(#g)"/>
    <circle cx="750" cy="120" r="90" fill="rgba(201,63,43,0.12)"/>
    <circle cx="150" cy="480" r="130" fill="rgba(31,107,63,0.12)"/>
    <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle"
      fill="#5C4F3D" font-size="26" font-family="Georgia, serif" font-style="italic">Image à insérer</text>
    <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle"
      fill="#1C1610" font-size="34" font-family="Georgia, serif" font-weight="700">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const applyImageFallback = () => {
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    if (!img._fallbackBound) {
      img._fallbackBound = true;
      img.addEventListener('error', () => {
        img.src = placeholderImage(img.dataset.fallback || 'Région');
      });
    }
  });
};

/* ---- RENDU DES CARTES ---- */
const renderRegions = (query = '') => {
  const q = query.trim().toLowerCase();
  const filtered = regions.filter((r) => {
    return [r.name, r.capital, r.legacyName].join(' ').toLowerCase().includes(q);
  });

  regionCount.textContent = filtered.length;

  regionsGrid.innerHTML = filtered.map((r) => `
    <article class="region-card reveal visible">
      <div class="region-img-wrap">
        <img src="${r.image}" alt="${escapeHtml(r.alt)}" data-fallback="${escapeHtml(r.name)}" loading="lazy">
        <span class="region-badge">${escapeHtml(r.capital)}</span>
      </div>
      <div class="region-body">
        <div class="region-header">
          <div class="region-names">
            <h3>${escapeHtml(r.name)}</h3>
            <span class="region-old-name">${escapeHtml(r.legacyName)}</span>
          </div>
          <span class="region-capital">Chef-lieu</span>
        </div>
        <p class="region-desc">${escapeHtml(r.description)}</p>
        <div class="region-tags">
          ${r.economic.slice(0, 3).map((item) => `<span>${escapeHtml(item)}</span>`).join('')}
        </div>
        <div class="region-footer">
          <span class="region-img-hint">${escapeHtml(r.id)}.jpg</span>
          <button class="region-cta-btn" type="button" data-region="${r.id}">Fiche complète</button>
        </div>
      </div>
    </article>
  `).join('');

  applyImageFallback();
  bindRegionButtons();
};

/* ---- MODAL ---- */
const fillList = (el, items) => {
  el.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
};

const openRegionModal = (id) => {
  const r = regions.find((item) => item.id === id);
  if (!r) return;

  modalLegacyName.textContent  = r.legacyName;
  modalTitle.textContent       = r.name;
  modalCapital.textContent     = `Chef-lieu : ${r.capital}`;
  modalDescription.textContent = r.description;
  modalPitch.textContent       = r.pitch;
  modalImage.src               = r.image;
  modalImage.alt               = r.alt;
  modalImage.onerror           = () => { modalImage.src = placeholderImage(r.name); };

  modalArea.textContent       = r.area || 'N/A';
  modalPopulation.textContent = r.population || 'N/A';

  fillList(modalEconomic,   r.economic);
  fillList(modalTourism,    r.tourism);
  fillList(modalCulture,    r.culture);
  fillList(modalActivities, r.activities);

  // Mise à jour SEO
  const regionTitle = `${r.name} — Burkina Faso`;
  document.title = regionTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', r.description);
  document.getElementById('ogTitle')?.setAttribute('content', regionTitle);
  document.getElementById('ogDesc')?.setAttribute('content', r.description);
  document.getElementById('ogImage')?.setAttribute('content', window.location.origin + '/' + r.image);

  // Configuration du partage
  modalShareBtn.onclick = async () => {
    const shareData = {
      title: `Région ${r.name} — Burkina Faso`,
      text: `Découvrez les potentialités de la région ${r.name} sur cette vitrine régionale.`,
      url: window.location.origin + window.location.pathname + '#' + r.id
    };

    if (navigator.share) {
      try { await navigator.share(shareData); } catch (err) { console.log('Partage annulé'); }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert('Lien de la fiche copié dans le presse-papier !');
    }
  };

  // Redéclencher l'animation pour un changement fluide
  const animElements = [
    document.querySelector('.modal-media'),
    document.querySelector('.modal-body')
  ];

  animElements.forEach(el => {
    el.style.animation = 'none';
    void el.offsetWidth; // Force le reflow
    el.style.animation = '';
  });

  if (!regionModal.open) {
    regionModal.showModal();
    closeModal.focus(); // Donne le focus au bouton de fermeture à l'ouverture
  }
  document.body.style.overflow = 'hidden';
};

const closeRegionModal = () => {
  regionModal.close();
  document.body.style.overflow = '';
  
  // Réinitialisation SEO
  document.title = defaultMeta.title;
  document.querySelector('meta[name="description"]').setAttribute('content', defaultMeta.description);
  document.getElementById('ogTitle')?.setAttribute('content', defaultMeta.ogTitle);
  document.getElementById('ogDesc')?.setAttribute('content', defaultMeta.ogDesc);
  document.getElementById('ogImage')?.setAttribute('content', defaultMeta.ogImage);
  
  // Nettoyage de l'URL sans recharger
  history.pushState("", document.title, window.location.pathname + window.location.search);
};

const openGalleryLightbox = (imgSrc, imgAlt) => {
  lightboxImage.src = imgSrc;
  lightboxImage.alt = imgAlt;
  galleryLightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeGalleryLightbox = () => {
  galleryLightbox.classList.remove('active');
  document.body.style.overflow = '';
};

const bindGalleryImages = () => {
  document.querySelectorAll('.gallery-card img').forEach((img) => {
    img.addEventListener('click', () => {
      openGalleryLightbox(img.src, img.alt);
    });
  });
};

const bindRegionButtons = () => {
  document.querySelectorAll('[data-region]').forEach((btn) => {
    btn.addEventListener('click', () => openRegionModal(btn.dataset.region));
  });
};

/* ---- NAVIGATION PAR ANCRE ---- */
const handleHashNavigation = () => {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    openRegionModal(hash);
  }
};

/* ---- REVEAL AU SCROLL ---- */
const initReveal = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
};

/* ---- NAV ACTIVE ---- */
const handleActiveNav = () => {
  const scrollPos = window.scrollY + 120;
  document.querySelectorAll('main section, footer').forEach((section) => {
    const id   = section.getAttribute('id');
    const link = id ? document.querySelector(`.site-nav a[href="#${id}"]`) : null;
    if (!link) return;

    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
};

/* ---- HEADER SCROLL ---- */
const handleHeaderScroll = () => {
  const header = document.querySelector('.site-header');
  header.classList.toggle('scrolled', window.scrollY > 40);
};

/* ---- GESTION DU THÈME ---- */
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
};

/* ---- EVENTS ---- */
regionSearch.addEventListener('input', (e) => renderRegions(e.target.value));

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  // Empêcher le défilement du corps quand le menu est ouvert sur mobile
  document.body.style.overflow = isOpen ? 'hidden' : '';
  
  if (isOpen) {
    // Optionnel : mettre le focus sur le premier lien pour l'accessibilité
    const firstLink = siteNav.querySelector('a');
    if (firstLink) setTimeout(() => firstLink.focus(), 100);
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
  handleActiveNav();
  handleHeaderScroll();
}, { passive: true });

window.addEventListener('hashchange', handleHashNavigation);

closeModal.addEventListener('click', closeRegionModal);

regionModal.addEventListener('click', (e) => {
  const rect = regionModal.getBoundingClientRect();
  const inside = (
    e.clientX >= rect.left && e.clientX <= rect.right &&
    e.clientY >= rect.top  && e.clientY <= rect.bottom
  );
  if (!inside) closeRegionModal();
});

closeLightbox.addEventListener('click', closeGalleryLightbox);

galleryLightbox.addEventListener('click', (e) => {
  if (e.target === galleryLightbox) {
    closeGalleryLightbox();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && regionModal.open) {
    closeRegionModal();
  }
  if (e.key === 'Escape' && galleryLightbox.classList.contains('active')) closeGalleryLightbox();

  // Implémentation du Focus Trap pour la modale
  if (e.key === 'Tab' && regionModal.open) {
    const focusables = regionModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      last.focus();
      e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === last) {
      first.focus();
      e.preventDefault();
    }
  }
});

/* ---- INIT ---- */
yearEl.textContent = new Date().getFullYear();
renderRegions();
applyImageFallback();
initReveal();
handleActiveNav();
bindGalleryImages();
handleHashNavigation();
initTheme();
