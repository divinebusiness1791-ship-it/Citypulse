'use strict';

/**
 * CITYPULSE — Interactive Event Discovery & Culture Platform
 * Pure Vanilla JavaScript | Central State Management | Safe DOM Rendering
 *
 * Note: All events below are illustrative demonstration entries designed
 * for a static showcase. No live external API is called.
 */

(function () {
  const STORAGE_KEY_SAVED = 'citypulse_saved_event_ids_v1';
  const WHATSAPP_BASE_URL = 'https://wa.me/2348129625368';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const FALLBACK_IMAGE_URI =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#141926"/><stop offset="100%" stop-color="#090b10"/>' +
        '</linearGradient></defs>' +
        '<rect width="800" height="500" fill="url(#g)"/>' +
        '<circle cx="400" cy="230" r="64" fill="none" stroke="#ff5a1f" stroke-width="3" opacity="0.7"/>' +
        '<text x="400" y="335" fill="#f4efe6" font-family="Georgia,serif" font-size="26" text-anchor="middle" opacity="0.85">CITYPULSE ARCHIVE</text>' +
      '</svg>'
    );

  const CATEGORIES = [
    'All',
    'Music',
    'Arts & Design',
    'Film & Stage',
    'Culinary',
    'Nightlife',
    'Talks',
  ];

  /** @type {Array<Object>} 14 Curated Demonstration Events */
  const EVENTS_DATA = [
    {
      id: 'evt-01',
      title: 'Nocturne Brass & Analog',
      subtitle: 'Six-piece horn collective meets modular synth tape loops in an open-air courtyard.',
      category: 'Music',
      date: '2026-12-12',
      time: '20:00 WAT',
      city: 'Lagos',
      venue: 'Victoria Island Sound Pavilion',
      curator: 'Kemi Adeyemi & Brass Syndicate',
      price: 'Demo Pass · $28',
      popularity: 94,
      featured: true,
      imageId: '1415201364774-f6f0bb35f28f',
      alt: 'Saxophonist performing under warm amber and violet stage lights',
      description:
        'An intimate late-evening concert pairing West African highlife horn voicings with warm analog synthesizers and custom quadraphonic courtyard speakers.',
      tags: ['Live Jazz', 'Analog Synth', 'Courtyard'],
    },
    {
      id: 'evt-02',
      title: 'Brutalist Light: Spatial Architecture',
      subtitle: 'Monumental laser geometry and acoustic resonance inside raw concrete vaults.',
      category: 'Arts & Design',
      date: '2026-12-18',
      time: '18:30 GMT',
      city: 'London',
      venue: 'Tate Bankside Vaults',
      curator: 'Studio Kengo & Hannah Lind',
      price: 'Demo Pass · $22',
      popularity: 98,
      featured: true,
      imageId: '1647794135618-b06e7a11d1ab',
      alt: 'Gallery visitors standing before an illuminated contemporary artwork installation',
      description:
        'After-hours architectural exhibition transforming subterranean concrete chambers with reactive light beams, mist curtains, and a generative ambient score.',
      tags: ['Light Art', 'Architecture', 'After Hours'],
    },
    {
      id: 'evt-03',
      title: 'Subterranean Frequencies 09',
      subtitle: 'Extended 6-hour vinyl & live hardware showcase inside a former turbine hall.',
      category: 'Nightlife',
      date: '2026-12-26',
      time: '23:00 CET',
      city: 'Berlin',
      venue: 'Kraftwerk Turbine Hall',
      curator: 'Monolith Collective',
      price: 'Demo Pass · $35',
      popularity: 96,
      featured: true,
      imageId: '1768054478994-16c5bd10be08',
      alt: 'Crowd watching a DJ perform on a brightly illuminated festival stage',
      description:
        'Deep dub techno, broken beat, and live modular sets curated for listeners who appreciate pristine room acoustics and strictly no-flash dancefloors.',
      tags: ['Electronic', 'Hardware Live', 'Late Night'],
    },
    {
      id: 'evt-04',
      title: 'Kuroshio Night Market & Fire Table',
      subtitle: 'Twelve regional street chefs cooking over binchotan charcoal beside the canal.',
      category: 'Culinary',
      date: '2026-12-19',
      time: '19:00 JST',
      city: 'Tokyo',
      venue: 'Shibuya Canal Terrace',
      curator: 'Chef Ren Takahashi',
      price: 'Demo Tasting · $42',
      popularity: 92,
      featured: false,
      imageId: '1761624780913-c523590ca6fa',
      alt: 'Street food vendor preparing freshly cooked dishes at a glowing night market stall',
      description:
        'A winter night market residency celebrating coastal seafood, fermented broths, roasted teas, and communal standing tables beneath paper lanterns.',
      tags: ['Night Market', 'Charcoal Grill', 'Tasting'],
    },
    {
      id: 'evt-05',
      title: 'Velvet Curtain: Contemporary Movement',
      subtitle: 'Dual-choreographer contemporary dance premiere scored by live cello.',
      category: 'Film & Stage',
      date: '2026-12-29',
      time: '19:30 TRT',
      city: 'Istanbul',
      venue: 'Zorlu Studio Stage',
      curator: 'Derya Kaya Ensemble',
      price: 'Demo Pass · $30',
      popularity: 85,
      featured: false,
      imageId: '1578920568769-3c1b145bc9ea',
      alt: 'Two contemporary dancers performing on an atmospheric indigo-lit theatre stage',
      description:
        'Exploring urban memory and physical momentum through minimalist lighting, theatrical haze, and improvisational string accompaniment.',
      tags: ['Contemporary Dance', 'Live Score', 'Theatre'],
    },
    {
      id: 'evt-06',
      title: 'Mirador Rooftop 35mm Cinema',
      subtitle: 'Restored world cinema classics projected onto a limestone terrace overlooking the river.',
      category: 'Film & Stage',
      date: '2027-01-08',
      time: '20:30 WET',
      city: 'Lisbon',
      venue: 'Alfama Sky Deck',
      curator: 'Cinemateca Do Sul',
      price: 'Demo Pass · $18',
      popularity: 89,
      featured: false,
      imageId: '1721733258290-cac1a9204564',
      alt: 'Audience seated outdoors on blankets watching a projected night cinema screening',
      description:
        'Bring a wool blanket for crisp winter screenings with wireless studio headphones, director Q&A notes, and warm spiced cider intermissions.',
      tags: ['35mm Film', 'Rooftop', 'Open Air'],
    },
    {
      id: 'evt-07',
      title: 'After-Hours Clay & Stoneware Salon',
      subtitle: 'Guided wheel-throwing session with natural ash glazes and ambient vinyl.',
      category: 'Arts & Design',
      date: '2027-01-14',
      time: '18:00 JST',
      city: 'Kyoto',
      venue: 'Higashiyama Kiln Loft',
      curator: 'Mina Sato Studio',
      price: 'Demo Workshop · $48',
      popularity: 81,
      featured: false,
      imageId: '1753164725860-ffcd260b7b32',
      alt: 'Ceramic artist hands shaping a clay vessel on a spinning pottery wheel',
      description:
        'Small-group evening ceramic residency designed for beginners and tactile makers, closing with matcha service and kiln firing previews.',
      tags: ['Ceramics', 'Craft Workshop', 'Small Group'],
    },
    {
      id: 'evt-08',
      title: 'Future Cities & Sonic Urbanism',
      subtitle: 'Architects and acoustic ecologists debate how sound shapes humane neighbourhoods.',
      category: 'Talks',
      date: '2027-01-21',
      time: '17:30 KST',
      city: 'Seoul',
      venue: 'Dongdaemun Timber Forum',
      curator: 'Civic Space Lab',
      price: 'Free Demo RSVP',
      popularity: 79,
      featured: false,
      imageId: '1533832024848-4ca8b44c4d32',
      alt: 'Modern architectural timber-lined auditorium interior with tiered seating',
      description:
        'Keynote dialogues and live field recordings examining quiet streets, nocturnal transit hubs, and community listening architecture.',
      tags: ['Urbanism', 'Keynote', 'Architecture'],
    },
    {
      id: 'evt-09',
      title: 'Midnight Marquee: Neo-Noir Retrospective',
      subtitle: 'Double-bill independent noir showcase inside a preserved 1950s neighbourhood cinema.',
      category: 'Film & Stage',
      date: '2027-01-24',
      time: '21:00 CET',
      city: 'Paris',
      venue: 'Le Grand Cine-Club',
      curator: 'Marc Moreau',
      price: 'Demo Pass · $16',
      popularity: 86,
      featured: false,
      imageId: '1758232589376-9f3db5aa371d',
      alt: 'Vintage cinema entrance glowing beneath warm neon marquee lights at night',
      description:
        'Two rare archival prints introduced by film historians, celebrating rain-slicked cinematography and jazz-inflected soundtracks.',
      tags: ['Retrospective', 'Cinema', 'Midnight'],
    },
    {
      id: 'evt-10',
      title: 'Solstice Synth & Laser Orchestra',
      subtitle: 'Eighteen-piece chamber ensemble fused with synchronized projection mapping.',
      category: 'Music',
      date: '2027-01-30',
      time: '20:30 EST',
      city: 'Montreal',
      venue: 'Place des Arts Mainstage',
      curator: 'Atelier Boreal',
      price: 'Demo Pass · $38',
      popularity: 90,
      featured: false,
      imageId: '1619229724165-4792c82a8305',
      alt: 'Wide concert hall crowd illuminated by warm golden stage spotlights',
      description:
        'Strings, brass, and polyphonic synthesizers perform a newly commissioned winter suite framed by responsive volumetric lighting.',
      tags: ['Orchestral', 'AV Show', 'Premiere'],
    },
    {
      id: 'evt-11',
      title: 'Taste of the Pass: Open-Kitchen Residency',
      subtitle: 'Six-course seasonal tasting menu served directly around a bustling chef counter.',
      category: 'Culinary',
      date: '2027-02-05',
      time: '19:30 CST',
      city: 'Mexico City',
      venue: 'Roma Norte Atelier',
      curator: 'Chef Sofia Delgado',
      price: 'Demo Tasting · $65',
      popularity: 88,
      featured: false,
      imageId: '1764408182167-043042cb086e',
      alt: 'Chefs plating intricate courses inside a warmly lit professional kitchen',
      description:
        'Heirloom corn, smoked chilies, and coastal botanicals prepared steps from guests in an intimate twenty-seat culinary laboratory.',
      tags: ['Chef Table', 'Botanical', 'Tasting Menu'],
    },
    {
      id: 'evt-12',
      title: 'Monochrome Horns & Blue Note Sessions',
      subtitle: 'Candlelit late-night quartet paying tribute to modal jazz improvisations.',
      category: 'Music',
      date: '2027-02-12',
      time: '21:30 EST',
      city: 'New York',
      venue: 'Greenwich Cellar',
      curator: 'Devon Brooks Quartet',
      price: 'Demo Pass · $32',
      popularity: 91,
      featured: false,
      imageId: '1641185867887-e8a0c79214b9',
      alt: 'Jazz saxophonist silhouetted in atmospheric stage haze inside a dark club',
      description:
        'Two acoustic sets with upright bass, brushed drums, and tenor sax in a brick-vaulted basement club with zero amplification.',
      tags: ['Modal Jazz', 'Acoustic', 'Cellar Club'],
    },
    {
      id: 'evt-13',
      title: 'Design & Civic Imagination Symposium',
      subtitle: 'Editorial directors and industrial designers unpack craft in the age of automation.',
      category: 'Talks',
      date: '2027-02-19',
      time: '16:00 CET',
      city: 'Milan',
      venue: 'Fondazione Auditorium',
      curator: 'Elena Conti & Forma Press',
      price: 'Demo Pass · $24',
      popularity: 83,
      featured: false,
      imageId: '1769755449087-464156398537',
      alt: 'Keynote speaker addressing an engaged audience in a modern auditorium',
      description:
        'Three rapid-fire salons covering circular furniture systems, independent print magazines, and tactile public signage.',
      tags: ['Design Talk', 'Print Culture', 'Symposium'],
    },
    {
      id: 'evt-14',
      title: 'Skyline Frequencies: High-Altitude Afterparty',
      subtitle: 'Panoramic rooftop selector series celebrating Afro-house and cosmic disco.',
      category: 'Nightlife',
      date: '2027-02-27',
      time: '22:00 SAST',
      city: 'Cape Town',
      venue: 'Silo Rooftop Observatory',
      curator: 'Tandiwe & Atlantic Sound',
      price: 'Demo Pass · $29',
      popularity: 87,
      featured: false,
      imageId: '1696176612891-7177982ee610',
      alt: 'Nighttime urban skyline viewed from an illuminated rooftop terrace',
      description:
        'Open-air rooftop decks overlooking the harbour with rotating guest selectors, botanical mocktails, and harbour-breeze sound.',
      tags: ['Rooftop', 'Afro-House', 'Skyline'],
    },
  ];

  /** Central Application State (Day 6) */
  const state = {
    searchQuery: '',
    activeCategory: 'All',
    sortBy: 'date',
    onlySaved: false,
    savedIds: loadSavedIds(),
    modalEventId: null,
    savedDrawerOpen: false,
    mobileMenuOpen: false,
    isSubmittingEnquiry: false,
    lastSubmittedSignature: null,
    lastSubmitTimestamp: 0,
  };

  /** Focus restoration trackers for accessible dialogs */
  let lastFocusedBeforeModal = null;
  let lastFocusedBeforeDrawer = null;
  let searchDebounceTimer = null;

  /* ========================================================================
     DOM References
     ======================================================================== */
  const dom = {
    featuredGrid: document.getElementById('featured-grid'),
    eventsGrid: document.getElementById('events-grid'),
    trendingGrid: document.getElementById('trending-grid'),
    categoryFilters: document.getElementById('category-filters'),
    searchInput: document.getElementById('event-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    sortSelect: document.getElementById('event-sort'),
    toggleSavedFilter: document.getElementById('toggle-saved-filter'),
    resultsCount: document.getElementById('results-count'),
    quickResetBtn: document.getElementById('quick-reset-btn'),
    emptyState: document.getElementById('empty-state'),
    emptyStateTitle: document.getElementById('empty-state-title'),
    emptyStateText: document.getElementById('empty-state-text'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),

    savedCountBadge: document.getElementById('saved-count-badge'),
    openSavedBtn: document.getElementById('open-saved-btn'),
    footerOpenSaved: document.getElementById('footer-open-saved'),
    savedDrawer: document.getElementById('saved-drawer'),
    closeSavedBtn: document.getElementById('close-saved-btn'),
    savedDrawerList: document.getElementById('saved-drawer-list'),
    savedDrawerEmpty: document.getElementById('saved-drawer-empty'),
    clearAllSavedBtn: document.getElementById('clear-all-saved-btn'),

    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),

    eventModal: document.getElementById('event-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalImage: document.getElementById('modal-image'),
    modalCategory: document.getElementById('modal-category'),
    modalPopularity: document.getElementById('modal-popularity'),
    modalTitle: document.getElementById('modal-title'),
    modalSubtitle: document.getElementById('modal-subtitle'),
    modalDatetime: document.getElementById('modal-datetime'),
    modalLocation: document.getElementById('modal-location'),
    modalCurator: document.getElementById('modal-curator'),
    modalPrice: document.getElementById('modal-price'),
    modalDescription: document.getElementById('modal-description'),
    modalTags: document.getElementById('modal-tags'),
    modalWhatsappPreview: document.getElementById('modal-whatsapp-preview'),
    modalSaveBtn: document.getElementById('modal-save-btn'),
    modalSaveLabel: document.getElementById('modal-save-label'),
    modalWhatsappLink: document.getElementById('modal-whatsapp-link'),

    enquiryForm: document.getElementById('enquiry-form'),
    enquiryName: document.getElementById('enquiry-name'),
    enquiryEmail: document.getElementById('enquiry-email'),
    enquiryInterest: document.getElementById('enquiry-interest'),
    enquiryMessage: document.getElementById('enquiry-message'),
    enquiryConsent: document.getElementById('enquiry-consent'),
    enquirySubmitBtn: document.getElementById('enquiry-submit-btn'),
    formStatus: document.getElementById('form-status'),

    footerCategoryLinks: document.getElementById('footer-category-links'),
    currentYear: document.getElementById('current-year'),
  };

  /* ========================================================================
     Storage & Helpers
     ======================================================================== */

  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_SAVED);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(EVENTS_DATA.map((item) => item.id));
      return parsed.filter((id) => typeof id === 'string' && validIds.has(id));
    } catch (_err) {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(state.savedIds));
    } catch (_err) {
      // Fail gracefully if storage is restricted in private browsing.
    }
  }

  function isEventSaved(eventId) {
    return state.savedIds.includes(eventId);
  }

  function buildImageUrl(imageId, width) {
    return `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=${width}&q=80`;
  }

  function formatDateReadable(isoDate) {
    const parts = isoDate.split('-').map(Number);
    const dateObj = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(dateObj);
  }

  function buildWhatsAppDetails(eventItem) {
    const message =
      `Hello CITYPULSE Concierge, I would like to enquire about "${eventItem.title}" ` +
      `in ${eventItem.city} (${formatDateReadable(eventItem.date)} at ${eventItem.venue}). ` +
      `Please share programme availability and sample pass details.`;
    return {
      message,
      url: `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`,
    };
  }

  function createSvgIcon(pathD, size = 18) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', pathD);
    svg.appendChild(path);
    return svg;
  }

  function createHeartIcon(size = 17) {
    return createSvgIcon(
      'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
      size
    );
  }

  function createResponsiveImage(eventItem, className, sizes, eager = false) {
    const img = document.createElement('img');
    img.className = className;
    img.src = buildImageUrl(eventItem.imageId, 800);
    img.srcset = [
      `${buildImageUrl(eventItem.imageId, 500)} 500w`,
      `${buildImageUrl(eventItem.imageId, 800)} 800w`,
      `${buildImageUrl(eventItem.imageId, 1200)} 1200w`,
    ].join(', ');
    img.sizes = sizes;
    img.alt = eventItem.alt;
    img.width = 800;
    img.height = 500;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = eager ? 'sync' : 'async';

    img.addEventListener(
      'error',
      () => {
        if (img.src !== FALLBACK_IMAGE_URI) {
          img.removeAttribute('srcset');
          img.src = FALLBACK_IMAGE_URI;
        }
      },
      { once: true }
    );

    return img;
  }

  /* ========================================================================
     Filtering & Sorting Logic
     ======================================================================== */

  function getFilteredAndSortedEvents() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = EVENTS_DATA.filter((item) => {
      if (state.activeCategory !== 'All' && item.category !== state.activeCategory) {
        return false;
      }
      if (state.onlySaved && !isEventSaved(item.id)) {
        return false;
      }
      if (query.length > 0) {
        const haystack = [
          item.title,
          item.subtitle,
          item.city,
          item.venue,
          item.category,
          item.curator,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === 'popularity') {
        return b.popularity - a.popularity;
      }
      if (state.sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return a.date.localeCompare(b.date);
    });

    return filtered;
  }

  function getCategoryCounts() {
    const counts = { All: EVENTS_DATA.length };
    for (const cat of CATEGORIES) {
      if (cat !== 'All') counts[cat] = 0;
    }
    for (const item of EVENTS_DATA) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }

  /* ========================================================================
     Rendering Functions (100% Safe DOM Creation)
     ======================================================================== */

  function renderFeaturedEvents() {
    const featured = EVENTS_DATA.filter((item) => item.featured).slice(0, 3);
    const fragment = document.createDocumentFragment();

    featured.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = index === 0 ? 'featured-card featured-card--lead' : 'featured-card';

      const media = document.createElement('div');
      media.className = 'featured-card-media';
      media.appendChild(
        createResponsiveImage(
          item,
          'featured-img',
          index === 0 ? '(max-width: 900px) 100vw, 55vw' : '(max-width: 900px) 100vw, 42vw',
          false
        )
      );

      const scrim = document.createElement('div');
      scrim.className = 'featured-card-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      media.appendChild(scrim);

      const body = document.createElement('div');
      body.className = 'featured-card-body';

      const badgeRow = document.createElement('div');
      badgeRow.className = 'featured-badge-row';

      const catPill = document.createElement('span');
      catPill.className = 'pill-category';
      catPill.textContent = item.category;

      const datePill = document.createElement('span');
      datePill.className = 'pill-date';
      datePill.textContent = `${formatDateReadable(item.date)} · ${item.city}`;

      badgeRow.append(catPill, datePill);

      const title = document.createElement('h3');
      title.className = 'featured-card-title';
      title.textContent = item.title;

      const place = document.createElement('p');
      place.className = 'featured-card-location';
      place.textContent = `${item.venue} · ${item.price}`;

      const actions = document.createElement('div');
      actions.className = 'featured-card-actions';

      const inspectBtn = document.createElement('button');
      inspectBtn.type = 'button';
      inspectBtn.className = 'btn btn-primary btn-sm';
      inspectBtn.dataset.openEvent = item.id;
      inspectBtn.textContent = 'View Programme';

      const saved = isEventSaved(item.id);
      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 'fav-btn';
      favBtn.dataset.toggleSave = item.id;
      favBtn.setAttribute('aria-pressed', String(saved));
      favBtn.setAttribute(
        'aria-label',
        saved ? `Remove ${item.title} from saved events` : `Save ${item.title} to favourites`
      );
      favBtn.appendChild(createHeartIcon(17));

      actions.append(inspectBtn, favBtn);
      body.append(badgeRow, title, place);

      if (index === 0) {
        const excerpt = document.createElement('p');
        excerpt.className = 'featured-card-excerpt';
        excerpt.textContent = item.subtitle;
        body.appendChild(excerpt);
      }

      body.appendChild(actions);
      card.append(media, body);
      fragment.appendChild(card);
    });

    dom.featuredGrid.replaceChildren(fragment);
  }

  function renderCategoryFilters() {
    const counts = getCategoryCounts();
    const fragment = document.createDocumentFragment();

    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-chip';
      btn.dataset.category = cat;
      btn.setAttribute('aria-pressed', String(state.activeCategory === cat));

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cat;

      const countSpan = document.createElement('span');
      countSpan.className = 'category-chip-count';
      countSpan.textContent = String(counts[cat] || 0);

      btn.append(labelSpan, countSpan);
      fragment.appendChild(btn);
    });

    dom.categoryFilters.replaceChildren(fragment);
  }

  function renderDiscoveryGrid() {
    const events = getFilteredAndSortedEvents();
    const fragment = document.createDocumentFragment();

    const hasActiveFilters =
      state.searchQuery.trim() !== '' || state.activeCategory !== 'All' || state.onlySaved;

    dom.quickResetBtn.hidden = !hasActiveFilters;
    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
    dom.toggleSavedFilter.setAttribute('aria-pressed', String(state.onlySaved));

    dom.resultsCount.textContent = `Showing ${events.length} of ${EVENTS_DATA.length} sample events`;

    if (events.length === 0) {
      dom.eventsGrid.replaceChildren();
      dom.emptyState.hidden = false;

      if (state.onlySaved && state.savedIds.length === 0) {
        dom.emptyStateTitle.textContent = 'No saved events yet';
        dom.emptyStateText.textContent =
          'Bookmark any event with the heart button and it will appear here and persist across visits.';
      } else {
        dom.emptyStateTitle.textContent = 'No matching events found';
        dom.emptyStateText.textContent =
          'Try adjusting your search keywords, switching categories, or resetting active filters.';
      }
      return;
    }

    dom.emptyState.hidden = true;

    events.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'event-card';

      const media = document.createElement('div');
      media.className = 'event-card-media';
      media.appendChild(
        createResponsiveImage(
          item,
          'event-card-img',
          '(max-width: 719px) 100vw, (max-width: 1119px) 50vw, 33vw',
          false
        )
      );

      const overlayTop = document.createElement('div');
      overlayTop.className = 'event-card-overlay-top';

      const catPill = document.createElement('span');
      catPill.className = 'pill-category';
      catPill.textContent = item.category;

      const saved = isEventSaved(item.id);
      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 'fav-btn';
      favBtn.dataset.toggleSave = item.id;
      favBtn.setAttribute('aria-pressed', String(saved));
      favBtn.setAttribute(
        'aria-label',
        saved ? `Remove ${item.title} from saved events` : `Save ${item.title} to favourites`
      );
      favBtn.appendChild(createHeartIcon(17));

      overlayTop.append(catPill, favBtn);
      media.appendChild(overlayTop);

      const body = document.createElement('div');
      body.className = 'event-card-body';

      const meta = document.createElement('div');
      meta.className = 'event-card-meta';

      const dateSpan = document.createElement('span');
      dateSpan.textContent = `${formatDateReadable(item.date)} · ${item.time}`;

      const popSpan = document.createElement('span');
      popSpan.className = 'event-card-popularity';
      popSpan.textContent = `${item.popularity}% pulse`;

      meta.append(dateSpan, popSpan);

      const title = document.createElement('h3');
      title.className = 'event-card-title';
      title.textContent = item.title;

      const place = document.createElement('p');
      place.className = 'event-card-place';
      place.textContent = `${item.city} — ${item.venue}`;

      const desc = document.createElement('p');
      desc.className = 'event-card-desc';
      desc.textContent = item.subtitle;

      const footer = document.createElement('div');
      footer.className = 'event-card-footer';

      const price = document.createElement('span');
      price.className = 'event-price';
      price.textContent = item.price;

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-outline-accent btn-sm';
      detailsBtn.dataset.openEvent = item.id;
      detailsBtn.textContent = 'View Details';

      footer.append(price, detailsBtn);
      body.append(meta, title, place, desc, footer);
      card.append(media, body);
      fragment.appendChild(card);
    });

    dom.eventsGrid.replaceChildren(fragment);
  }

  function renderTrendingEvents() {
    const topTrending = [...EVENTS_DATA]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 4);

    const fragment = document.createDocumentFragment();

    topTrending.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'trending-item';

      const rank = document.createElement('span');
      rank.className = 'trending-rank';
      rank.setAttribute('aria-hidden', 'true');
      rank.textContent = String(idx + 1).padStart(2, '0');

      const body = document.createElement('div');
      body.className = 'trending-body';

      const meta = document.createElement('p');
      meta.className = 'trending-meta';
      meta.textContent = `${item.category} · ${formatDateReadable(item.date)}`;

      const title = document.createElement('h3');
      title.className = 'trending-title';
      title.textContent = item.title;

      const place = document.createElement('p');
      place.className = 'trending-place';
      place.textContent = `${item.city} · ${item.venue}`;

      const actions = document.createElement('div');
      actions.className = 'trending-actions';

      const score = document.createElement('span');
      score.className = 'trending-score';
      score.textContent = `${item.popularity}/100 Radar Score`;

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn btn-ghost btn-sm';
      openBtn.dataset.openEvent = item.id;
      openBtn.textContent = 'Inspect';

      actions.append(score, openBtn);
      body.append(meta, title, place, actions);
      li.append(rank, body);
      fragment.appendChild(li);
    });

    dom.trendingGrid.replaceChildren(fragment);
  }

  function renderSavedIndicatorsAndDrawer() {
    dom.savedCountBadge.textContent = String(state.savedIds.length);

    const savedEvents = EVENTS_DATA.filter((item) => isEventSaved(item.id));
    dom.clearAllSavedBtn.hidden = savedEvents.length === 0;

    if (savedEvents.length === 0) {
      dom.savedDrawerList.replaceChildren();
      dom.savedDrawerEmpty.hidden = false;
      return;
    }

    dom.savedDrawerEmpty.hidden = true;
    const fragment = document.createDocumentFragment();

    savedEvents.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'saved-item-card';

      const thumb = createResponsiveImage(item, 'saved-item-thumb', '84px', false);

      const info = document.createElement('div');

      const title = document.createElement('h3');
      title.className = 'saved-item-title';
      title.textContent = item.title;

      const meta = document.createElement('p');
      meta.className = 'saved-item-meta';
      meta.textContent = `${item.city} · ${formatDateReadable(item.date)}`;

      const actions = document.createElement('div');
      actions.className = 'saved-item-actions';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'saved-item-btn';
      openBtn.dataset.openEvent = item.id;
      openBtn.textContent = 'Open';

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'saved-item-btn';
      removeBtn.dataset.toggleSave = item.id;
      removeBtn.textContent = 'Remove';

      actions.append(openBtn, removeBtn);
      info.append(title, meta, actions);
      card.append(thumb, info);
      fragment.appendChild(card);
    });

    dom.savedDrawerList.replaceChildren(fragment);
  }

  function syncModalSaveButton(eventItem) {
    const saved = isEventSaved(eventItem.id);
    dom.modalSaveBtn.setAttribute('aria-pressed', String(saved));
    dom.modalSaveLabel.textContent = saved ? 'Saved to Favourites' : 'Save Event';
  }

  function syncCategoryButtons() {
    const buttons = dom.categoryFilters.querySelectorAll('[data-category]');
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.category === state.activeCategory));
    });
  }

  function syncSaveButtonsInDom(eventId) {
    const item = EVENTS_DATA.find((e) => e.id === eventId);
    if (!item) return;
    const saved = isEventSaved(eventId);
    const buttons = document.querySelectorAll(`[data-toggle-save="${eventId}"]`);
    buttons.forEach((btn) => {
      if (btn.classList.contains('fav-btn')) {
        btn.setAttribute('aria-pressed', String(saved));
        btn.setAttribute(
          'aria-label',
          saved ? `Remove ${item.title} from saved events` : `Save ${item.title} to favourites`
        );
      }
    });
  }

  function renderAll() {
    renderCategoryFilters();
    renderFeaturedEvents();
    renderDiscoveryGrid();
    renderTrendingEvents();
    renderSavedIndicatorsAndDrawer();

    if (state.modalEventId) {
      const currentModalEvent = EVENTS_DATA.find((e) => e.id === state.modalEventId);
      if (currentModalEvent) {
        syncModalSaveButton(currentModalEvent);
      }
    }
  }

  /* ========================================================================
     State Actions
     ======================================================================== */

  function toggleSavedEvent(eventId) {
    if (isEventSaved(eventId)) {
      state.savedIds = state.savedIds.filter((id) => id !== eventId);
    } else {
      state.savedIds = [...state.savedIds, eventId];
    }
    persistSavedIds();

    syncSaveButtonsInDom(eventId);
    if (state.onlySaved) {
      renderDiscoveryGrid();
    }
    renderSavedIndicatorsAndDrawer();

    if (state.modalEventId === eventId) {
      const currentModalEvent = EVENTS_DATA.find((e) => e.id === eventId);
      if (currentModalEvent) syncModalSaveButton(currentModalEvent);
    }
  }

  function clearAllSavedEvents() {
    state.savedIds = [];
    persistSavedIds();
    renderFeaturedEvents();
    renderDiscoveryGrid();
    renderSavedIndicatorsAndDrawer();
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.activeCategory = 'All';
    state.onlySaved = false;
    state.sortBy = 'date';

    dom.searchInput.value = '';
    dom.sortSelect.value = 'date';

    syncCategoryButtons();
    renderDiscoveryGrid();
  }

  /* ========================================================================
     Accessible Modal & Drawer Management (Focus Trap + Escape + Restore)
     ======================================================================== */

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
  }

  function trapFocusInContainer(event, container) {
    if (event.key !== 'Tab') return;
    const focusable = getFocusableElements(container);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function syncBodyLock() {
    const anyDialogOpen = Boolean(state.modalEventId) || state.savedDrawerOpen;
    document.body.classList.toggle('modal-open', anyDialogOpen);
  }

  function openEventModal(eventId, triggerEl) {
    const item = EVENTS_DATA.find((e) => e.id === eventId);
    if (!item) return;

    if (state.savedDrawerOpen) {
      closeSavedDrawer(false);
    }

    lastFocusedBeforeModal = triggerEl || document.activeElement;
    state.modalEventId = eventId;

    dom.modalImage.src = buildImageUrl(item.imageId, 1000);
    dom.modalImage.alt = item.alt;
    dom.modalImage.onerror = () => {
      dom.modalImage.src = FALLBACK_IMAGE_URI;
    };

    dom.modalCategory.textContent = item.category;
    dom.modalPopularity.textContent = `Radar Popularity: ${item.popularity}/100`;
    dom.modalTitle.textContent = item.title;
    dom.modalSubtitle.textContent = item.subtitle;
    dom.modalDatetime.textContent = `${formatDateReadable(item.date)} · ${item.time}`;
    dom.modalLocation.textContent = `${item.city} — ${item.venue}`;
    dom.modalCurator.textContent = item.curator;
    dom.modalPrice.textContent = item.price;
    dom.modalDescription.textContent = item.description;

    const tagFragment = document.createDocumentFragment();
    item.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'modal-tag-pill';
      span.textContent = tag;
      tagFragment.appendChild(span);
    });
    dom.modalTags.replaceChildren(tagFragment);

    const whatsapp = buildWhatsAppDetails(item);
    dom.modalWhatsappPreview.textContent = whatsapp.message;
    dom.modalWhatsappLink.href = whatsapp.url;

    syncModalSaveButton(item);

    dom.eventModal.hidden = false;
    syncBodyLock();
    dom.modalCloseBtn.focus();
  }

  function closeEventModal() {
    if (!state.modalEventId) return;
    state.modalEventId = null;
    dom.eventModal.hidden = true;
    syncBodyLock();

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
    lastFocusedBeforeModal = null;
  }

  function openSavedDrawer(triggerEl) {
    lastFocusedBeforeDrawer = triggerEl || document.activeElement;
    state.savedDrawerOpen = true;
    dom.openSavedBtn.setAttribute('aria-expanded', 'true');
    dom.savedDrawer.hidden = false;
    renderSavedIndicatorsAndDrawer();
    syncBodyLock();
    dom.closeSavedBtn.focus();
  }

  function closeSavedDrawer(restoreFocus = true) {
    if (!state.savedDrawerOpen) return;
    state.savedDrawerOpen = false;
    dom.openSavedBtn.setAttribute('aria-expanded', 'false');
    dom.savedDrawer.hidden = true;
    syncBodyLock();

    if (
      restoreFocus &&
      lastFocusedBeforeDrawer &&
      typeof lastFocusedBeforeDrawer.focus === 'function'
    ) {
      lastFocusedBeforeDrawer.focus();
    }
    lastFocusedBeforeDrawer = null;
  }

  function toggleMobileMenu(forceState) {
    const nextState = typeof forceState === 'boolean' ? forceState : !state.mobileMenuOpen;
    state.mobileMenuOpen = nextState;
    dom.mobileMenuToggle.setAttribute('aria-expanded', String(nextState));
    dom.mobileMenuToggle.setAttribute(
      'aria-label',
      nextState ? 'Close navigation menu' : 'Open navigation menu'
    );
    dom.mobileNavDrawer.hidden = !nextState;
  }

  /* ========================================================================
     Enquiry Form Validation & Duplicate-Submission Protection (Day 9)
     ======================================================================== */

  function setFieldError(inputEl, errorElId, message) {
    const errorEl = document.getElementById(errorElId);
    if (!errorEl) return;

    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function validateEnquiryForm() {
    let firstInvalidField = null;
    const nameVal = dom.enquiryName.value.trim();
    const emailVal = dom.enquiryEmail.value.trim();
    const interestVal = dom.enquiryInterest.value.trim();
    const messageVal = dom.enquiryMessage.value.trim();
    const consentChecked = dom.enquiryConsent.checked;

    if (nameVal.length < 2) {
      setFieldError(
        dom.enquiryName,
        'enquiry-name-error',
        'Please enter your name (at least 2 characters).'
      );
      firstInvalidField = firstInvalidField || dom.enquiryName;
    } else {
      setFieldError(dom.enquiryName, 'enquiry-name-error', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailVal) {
      setFieldError(dom.enquiryEmail, 'enquiry-email-error', 'Please enter an email address.');
      firstInvalidField = firstInvalidField || dom.enquiryEmail;
    } else if (!emailRegex.test(emailVal)) {
      setFieldError(
        dom.enquiryEmail,
        'enquiry-email-error',
        'Please enter a valid email address (e.g. name@domain.com).'
      );
      firstInvalidField = firstInvalidField || dom.enquiryEmail;
    } else {
      setFieldError(dom.enquiryEmail, 'enquiry-email-error', '');
    }

    if (!interestVal) {
      setFieldError(
        dom.enquiryInterest,
        'enquiry-interest-error',
        'Please select a cultural interest.'
      );
      firstInvalidField = firstInvalidField || dom.enquiryInterest;
    } else {
      setFieldError(dom.enquiryInterest, 'enquiry-interest-error', '');
    }

    if (messageVal.length < 10) {
      setFieldError(
        dom.enquiryMessage,
        'enquiry-message-error',
        'Please write a short note of at least 10 characters.'
      );
      firstInvalidField = firstInvalidField || dom.enquiryMessage;
    } else {
      setFieldError(dom.enquiryMessage, 'enquiry-message-error', '');
    }

    if (!consentChecked) {
      setFieldError(
        dom.enquiryConsent,
        'enquiry-consent-error',
        'Please acknowledge that this is a static demonstration form.'
      );
      firstInvalidField = firstInvalidField || dom.enquiryConsent;
    } else {
      setFieldError(dom.enquiryConsent, 'enquiry-consent-error', '');
    }

    return {
      isValid: firstInvalidField === null,
      firstInvalidField,
      payload: {
        name: nameVal,
        email: emailVal,
        interest: interestVal,
        message: messageVal,
      },
    };
  }

  function showFormStatus(type, messageText) {
    dom.formStatus.className = `form-status form-status--${type}`;
    dom.formStatus.textContent = messageText;
    dom.formStatus.hidden = false;
  }

  function handleEnquirySubmit(event) {
    event.preventDefault();

    if (state.isSubmittingEnquiry) {
      return;
    }

    const validation = validateEnquiryForm();
    if (!validation.isValid) {
      showFormStatus('error', 'Please correct the highlighted fields before submitting.');
      validation.firstInvalidField.focus();
      return;
    }

    const signature = [
      validation.payload.name.toLowerCase(),
      validation.payload.email.toLowerCase(),
      validation.payload.interest,
      validation.payload.message.toLowerCase(),
    ].join('|');

    const now = Date.now();
    if (
      state.lastSubmittedSignature === signature &&
      now - state.lastSubmitTimestamp < 30000
    ) {
      showFormStatus(
        'error',
        'Duplicate submission blocked: this exact enquiry was just previewed. Edit your note to submit another.'
      );
      return;
    }

    state.isSubmittingEnquiry = true;
    dom.enquirySubmitBtn.disabled = true;
    dom.enquirySubmitBtn.textContent = 'Validating Demo Submission...';

    window.setTimeout(() => {
      state.isSubmittingEnquiry = false;
      state.lastSubmittedSignature = signature;
      state.lastSubmitTimestamp = Date.now();

      dom.enquirySubmitBtn.disabled = false;
      dom.enquirySubmitBtn.textContent = 'Submit Demonstration Enquiry';

      showFormStatus(
        'success',
        `Thank you, ${validation.payload.name}. Your demonstration enquiry for "${validation.payload.interest}" passed client-side validation. No personal data was transmitted or stored in localStorage.`
      );

      dom.enquiryForm.reset();
    }, 350);
  }

  /* ========================================================================
     Scroll Reveal Observer (Respecting Reduced Motion)
     ======================================================================== */

  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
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

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Event Listeners & Delegation
     ======================================================================== */

  function bindEvents() {
    // Delegated clicks for Save buttons and Event Detail triggers
    document.addEventListener('click', (event) => {
      const saveBtn = event.target.closest('[data-toggle-save]');
      if (saveBtn) {
        toggleSavedEvent(saveBtn.dataset.toggleSave);
        return;
      }

      const openBtn = event.target.closest('[data-open-event]');
      if (openBtn) {
        openEventModal(openBtn.dataset.openEvent, openBtn);
      }
    });

    // Category filter chips
    dom.categoryFilters.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-category]');
      if (!chip) return;
      state.activeCategory = chip.dataset.category;
      syncCategoryButtons();
      renderDiscoveryGrid();
    });

    // Live search with light debounce to minimise DOM churn while staying instant
    dom.searchInput.addEventListener('input', (event) => {
      const value = event.target.value;
      dom.clearSearchBtn.hidden = value.length === 0;
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = window.setTimeout(() => {
        state.searchQuery = value;
        renderDiscoveryGrid();
      }, 90);
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.clearSearchBtn.hidden = true;
      renderDiscoveryGrid();
      dom.searchInput.focus();
    });

    // Sort select
    dom.sortSelect.addEventListener('change', (event) => {
      state.sortBy = event.target.value;
      renderDiscoveryGrid();
    });

    // Saved-only discovery toggle
    dom.toggleSavedFilter.addEventListener('click', () => {
      state.onlySaved = !state.onlySaved;
      renderDiscoveryGrid();
    });

    // Reset filters
    dom.quickResetBtn.addEventListener('click', resetAllFilters);
    dom.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Saved drawer controls
    dom.openSavedBtn.addEventListener('click', () => openSavedDrawer(dom.openSavedBtn));
    dom.footerOpenSaved.addEventListener('click', () => openSavedDrawer(dom.footerOpenSaved));
    dom.closeSavedBtn.addEventListener('click', () => closeSavedDrawer(true));
    dom.clearAllSavedBtn.addEventListener('click', clearAllSavedEvents);

    dom.savedDrawer.addEventListener('click', (event) => {
      if (event.target === dom.savedDrawer) {
        closeSavedDrawer(true);
      }
    });

    // Modal controls
    dom.modalCloseBtn.addEventListener('click', closeEventModal);
    dom.modalSaveBtn.addEventListener('click', () => {
      if (state.modalEventId) {
        toggleSavedEvent(state.modalEventId);
      }
    });

    dom.eventModal.addEventListener('click', (event) => {
      if (event.target === dom.eventModal) {
        closeEventModal();
      }
    });

    // Global keyboard handling (Escape + Focus Trapping)
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (state.modalEventId) {
          closeEventModal();
          return;
        }
        if (state.savedDrawerOpen) {
          closeSavedDrawer(true);
          return;
        }
        if (state.mobileMenuOpen) {
          toggleMobileMenu(false);
          dom.mobileMenuToggle.focus();
        }
        return;
      }

      if (state.modalEventId) {
        trapFocusInContainer(event, dom.eventModal);
      } else if (state.savedDrawerOpen) {
        trapFocusInContainer(event, dom.savedDrawer);
      }
    });

    // Mobile navigation
    dom.mobileMenuToggle.addEventListener('click', () => toggleMobileMenu());
    dom.mobileNavDrawer.addEventListener('click', (event) => {
      if (event.target.matches('a')) {
        toggleMobileMenu(false);
      }
    });

    // Footer discipline quick-filter links
    dom.footerCategoryLinks.addEventListener('click', (event) => {
      const link = event.target.closest('[data-footer-category]');
      if (!link) return;
      state.activeCategory = link.dataset.footerCategory;
      state.onlySaved = false;
      syncCategoryButtons();
      renderDiscoveryGrid();
    });

    // Enquiry form live error clearing + submit
    dom.enquiryForm.addEventListener('submit', handleEnquirySubmit);
    [dom.enquiryName, dom.enquiryEmail, dom.enquiryInterest, dom.enquiryMessage, dom.enquiryConsent].forEach(
      (field) => {
        const evtName = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
        field.addEventListener(evtName, () => {
          if (field.getAttribute('aria-invalid') === 'true') {
            validateEnquiryForm();
          }
        });
      }
    );
  }

  /* ========================================================================
     Initialise Application
     ======================================================================== */

  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    renderAll();
    bindEvents();
    initScrollReveals();
  }

  init();
})();
