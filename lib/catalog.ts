import { ASSETS } from './brand';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  rateBenchmarkPkr: string;
  warrantyNote: string;
  summary: string;
  process: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
  climateEngineering: string;
  substrateSpecs: {
    layer: string;
    material: string;
    purpose: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface LandmarkProject {
  id: string;
  name: string;
  developer: string;
  area: string;
  type: string;
  filterGroup: 'high-rise' | 'coastal' | 'commercial' | 'specialized';
  scope: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  gallery?: string[];
  projectUrl?: string;
  developerLogo?: string;
  systemUsed: string;
}

export type ShadeCollectionTitle =
  | '2027 Signature Neutrals'
  | 'Coastal & Weather-Shield Exteriors'
  | 'Rockwall & Natural Stone Textures'
  | 'Limewash & Seamless Microcement';

export interface ShadeCollectionMeta {
  id: string;
  title: ShadeCollectionTitle;
  shortTitle: string;
  subtitle: string;
}

export interface ShadeSwatch {
  id: string;
  code: string;
  name: string;
  collection: ShadeCollectionTitle;
  hex: string;
  lrv: number;
  undertone: string;
  bestFor: string;
  description: string;
  recommendedSheen: 'Velvet Matte' | 'Eggshell' | 'Stone Rockwall';
  pairingNote: string;
}

export interface ExecutionStep {
  number: string;
  title: string;
  detail: string;
  metric: string;
}

export interface AreaCoverage {
  id: string;
  name: string;
  zone: string;
  focus: string;
  climateNote: string;
  recommendedSystems: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'interior-architectural-painting',
    index: '01',
    title: 'Interior Architectural Painting',
    shortTitle: 'Interior Painting',
    category: 'Residential & Commercial',
    rateBenchmarkPkr: 'PKR 55 – 140 / sq. ft.',
    warrantyNote: 'Up to 5-Year Adhesion & Film Integrity Warranty',
    summary:
      'Museum-grade wall & ceiling finishes in velvet matte, eggshell, and low-VOC luxury emulsions for DHA & Clifton residences.',
    process: [
      'Moisture & substrate audit',
      'Dustless sanding & skim putty',
      'Alkali-resistant primer',
      '2–3 precision topcoats',
      'Zero-splatter handover',
    ],
    idealFor: 'DHA Phases 1–8 Villas, Clifton Apartments, Corporate Suites',
    image: ASSETS.studioSalon,
    imageAlt: 'Minimalist architectural living salon finished in warm alabaster velvet matte emulsion',
    climateEngineering:
      'Karachi coastal humidity causes interior plaster alkalinity and hairline efflorescence along ground-floor walls. Every Dura-Pro interior begins with digital Protimeter moisture verification and alkali-blocking sealing before luxury low-VOC topcoats are rolled.',
    substrateSpecs: [
      {
        layer: '01. Base Remediation',
        material: 'Polymer-Modified Skim Putty & Fine Filler',
        purpose: 'Levels undulations and eliminates pinholes under raking daylight.',
      },
      {
        layer: '02. Barrier Coat',
        material: 'Alkali-Resistant Interior Acrylic Primer',
        purpose: 'Locks masonry salts and ensures uniform sheen absorption.',
      },
      {
        layer: '03. Architectural Finish',
        material: '2–3 Coats Low-VOC Velvet Matte / Washable Eggshell',
        purpose: 'Delivers glare-free depth with stain resistance for inhabited homes.',
      },
    ],
    faqs: [
      {
        question: 'Can Dura-Pro paint an occupied DHA or Clifton villa without dust damage?',
        answer:
          'Yes. We isolate every room using taped floor protection, poly-sheeting over millwork and furniture, and vacuum-assisted sanding so occupied homes remain livable throughout execution.',
      },
      {
        question: 'How long does a 500 sq. yard bungalow interior repaint take?',
        answer:
          'A complete 500 sq. yard interior with full putty rectification and three finish coats typically completes in 12 to 16 working days under a dedicated site supervisor.',
      },
    ],
  },
  {
    id: 'exterior-coastal-facade',
    index: '02',
    title: 'Exterior & Coastal Facade Protection',
    shortTitle: 'Coastal Facades',
    category: 'Weatherproofing & High-Rise',
    rateBenchmarkPkr: 'PKR 65 – 160 / sq. ft.',
    warrantyNote: 'Up to 7-Year Coastal UV & Anti-Chalking System',
    summary:
      'Salt-air and UV-shielded elastomeric facade coatings engineered specifically for Karachi’s coastal humidity and monsoon exposure.',
    process: [
      'High-pressure wash & efflorescence treatment',
      'Elastomeric crack bridging',
      'Penetrating exterior sealer',
      'UV-stable weather shield topcoats',
    ],
    idealFor: 'High-Rise Towers, Coastal Clifton Bungalows, Commercial Plazas',
    image: ASSETS.coastalTower,
    imageAlt: 'Contemporary coastal high-rise facade finished in weather-shield warm travertine stone coating',
    climateEngineering:
      'Within 5 km of the Arabian Sea, chloride-laden breezes rapidly chalk ordinary emulsions and corrode exposed stucco. Our coastal facade envelope pairs deep-penetrating silane/acrylic sealers with flexible elastomeric topcoats that bridge thermal cracks.',
    substrateSpecs: [
      {
        layer: '01. Decontamination',
        material: '3,000 PSI Pressure Wash & Anti-Fungal Wash',
        purpose: 'Removes airborne marine salt crystals, dust, and chalked film.',
      },
      {
        layer: '02. Crack Bridging',
        material: 'Elastomeric Fiber-Reinforced Exterior Filler',
        purpose: 'Accommodates thermal expansion from 42°C Karachi summers.',
      },
      {
        layer: '03. Weather Envelope',
        material: 'Penetrating Sealer + 2–3 Coats UV-Stable Elastomeric Shield',
        purpose: 'Blocks driving monsoon rain while remaining vapor-permeable.',
      },
    ],
    faqs: [
      {
        question: 'Why do exterior facades near Clifton and DHA Phase 8 peel within two years?',
        answer:
          'Most contractors skip salt-wash decontamination and apply rigid paint directly over damp masonry. Our penetrating sealer and elastomeric system prevents trapped vapor blistering and salt spalling.',
      },
      {
        question: 'Do you handle high-rise exterior swing-stage rigging?',
        answer:
          'Yes. Dura-Pro operates insured motorized cradle and rope-access teams used across 16+ Karachi high-rise towers.',
      },
    ],
  },
  {
    id: 'rockwall-architectural-textures',
    index: '03',
    title: 'Rockwall, Limewash & Microcement Textures',
    shortTitle: 'Rockwall & Limewash',
    category: 'Signature Decorative Finishes',
    rateBenchmarkPkr: 'PKR 90 – 480 / sq. ft.',
    warrantyNote: 'Fade-Resistant Natural Mineral Pigments',
    summary:
      'Hand-troweled natural stone Rockwall, European limewash, travertine plaster, and seamless microcement feature walls.',
    process: [
      'On-site daylight sample board',
      'Reinforced base coat',
      'Artisan trowel/spray application',
      'Breathable hydrophobic top sealer',
    ],
    idealFor: 'Double-Height Lobbies, Exterior Elevations, Feature Walls',
    image: ASSETS.rockwallTexture,
    imageAlt: 'Macro architectural detail of hand-troweled natural stone Rockwall and warm limewash mineral plaster',
    climateEngineering:
      'Crushed natural marble aggregates and mineral slaked lime breathe naturally in Karachi’s humidity, resisting peeling while developing a timeless architectural patina under harsh coastal sun.',
    substrateSpecs: [
      {
        layer: '01. Architectural Sample',
        material: '2×2 ft On-Site Daylight Sample Panel',
        purpose: 'Confirms mineral grain, trowel rhythm, and exact undertone in situ.',
      },
      {
        layer: '02. Quartz Bonding Coat',
        material: 'Tinted Silica-Grip Architectural Primer',
        purpose: 'Creates mechanical tooth for heavy natural stone aggregate.',
      },
      {
        layer: '03. Artisan Mineral Layer',
        material: 'Hand-Troweled Rockwall / Slaked Limewash / Microcement + Hydrophobic Seal',
        purpose: 'Delivers seamless stone tactility with weather and stain resilience.',
      },
    ],
    faqs: [
      {
        question: 'Will Dura-Pro create a physical sample board before full application?',
        answer:
          'Always. Before mixing project batches, our artisans prepare on-site sample boards so homeowners and architects can inspect the mineral texture under morning and evening light.',
      },
      {
        question: 'Is natural stone Rockwall suitable for full exterior villa elevations?',
        answer:
          'Yes. Exterior-grade crushed marble Rockwall with hydrophobic sealing is one of the longest-lasting elevation finishes in Karachi, requiring zero repainting for 8–10+ years.',
      },
    ],
  },
  {
    id: 'builder-turnkey-highrise',
    index: '04',
    title: 'High-Rise & Developer Turnkey Contracts',
    shortTitle: 'Developer Turnkey',
    category: 'B2B Institutional',
    rateBenchmarkPkr: 'Custom BOQ / Tender Pricing',
    warrantyNote: 'Milestone SLA & Snag-Free Handover Guarantee',
    summary:
      'Full-lifecycle painting execution for Karachi’s premier real estate developers with dedicated site engineers, safety rigging, and milestone SLAs.',
    process: [
      'BOQ & substrate specification',
      'Dedicated site supervisor & QA logs',
      'Multi-floor swing-stage execution',
      'Snag-list clearance & handover',
    ],
    idealFor: 'Builders, Architects, Commercial Towers, Malls',
    image: ASSETS.commercialLobby,
    imageAlt: 'Double-height commercial tower atrium finished with turnkey architectural microcement and floor coatings',
    climateEngineering:
      'Multi-storey concrete towers demand coordinated wet-trade sequencing across exterior elevations, basements, staircases, and apartment interiors. Our institutional crews deliver predictable floor-by-floor milestones without stalling occupancy.',
    substrateSpecs: [
      {
        layer: '01. Technical BOQ Audit',
        material: 'Substrate Specification & Mockup Apartment Approval',
        purpose: 'Locks per-sq-ft consumption, dry-film thickness, and paint house brands.',
      },
      {
        layer: '02. Multi-Crew Mobilization',
        material: 'Dedicated Site Engineer, Safety Harnesses & Daily QA Logs',
        purpose: 'Runs parallel exterior swing-stage and interior unit finishes safely.',
      },
      {
        layer: '03. Snag-List Clearance',
        material: 'Floor-by-Floor Inspection & Final Touch-Up Handover',
        purpose: 'Ensures spotless presentation prior to buyer possession.',
      },
    ],
    faqs: [
      {
        question: 'Which Karachi real estate developers has Dura-Pro delivered for?',
        answer:
          'Since 2013 we have executed 16+ verified landmark towers and malls for Shayan Builders, Country Group, Zain Group, Al Sadiq Group, Thara Group, Greystone Developers, and more.',
      },
      {
        question: 'Can you quote directly from architectural drawings and tender BOQs?',
        answer:
          'Yes. Submit your BOQ or floor count via our Builders & Architects portal or corporate desk (+92 346 4672443) for a structured item-wise commercial proposal within 48 hours.',
      },
    ],
  },
  {
    id: 'roof-waterproofing-heatproofing',
    index: '05',
    title: 'Zero-Demolition Roof Waterproofing & Heat Proofing',
    shortTitle: 'Roof Waterproofing',
    category: 'Structural Protection',
    rateBenchmarkPkr: 'PKR 85 – 190 / sq. ft.',
    warrantyNote: 'Multi-Monsoon Seepage Barrier & Up to 6°C Thermal Reduction',
    summary:
      'Multi-layer elastomeric membrane and solar-reflective cool-roof coatings that stop monsoon seepage and cut indoor temperatures by up to 6°C.',
    process: [
      'Thermal/moisture scan',
      'Fillet & parapet sealing',
      'Fiber-mesh reinforced membrane',
      'Solar-reflective topcoat',
    ],
    idealFor: 'Concrete Roof Slabs, Terraces, Overhead Water Tanks',
    image: ASSETS.heroVilla,
    imageAlt: 'Modern coastal concrete villa terrace protected with seamless elastomeric waterproofing and heat-reflective finish',
    climateEngineering:
      'Standing monsoon water on flat Karachi RCC roofs exploits parapet joints and hairline slab cracks, while 42°C summer solar gain turns top floors unbearable. Our zero-demolition fiber-reinforced elastomeric envelope solves both without hacking existing chips.',
    substrateSpecs: [
      {
        layer: '01. Joint Reinforcement',
        material: 'Polyurethane Sealant & Corner Fillet Mortar',
        purpose: 'Seals vulnerable roof-to-parapet junctions and drain outlets.',
      },
      {
        layer: '02. Waterproof Membrane',
        material: '2-Coat Liquid Elastomeric Membrane + Alkali-Resistant Fiber Mesh',
        purpose: 'Creates a monolithic seamless barrier across slab hairlines.',
      },
      {
        layer: '03. Solar Shield',
        material: 'High-SRI White Elastomeric Heat-Reflective Topcoat',
        purpose: 'Reflects UV radiation to reduce indoor ceiling temperatures by up to 6°C.',
      },
    ],
    faqs: [
      {
        question: 'Do we need to break existing roof chips or tiles for waterproofing?',
        answer:
          'No. Our zero-demolition system bonds directly over cleaned concrete slabs, marble chips, or screed after repairing loose pockets and sealing parapet fillets.',
      },
      {
        question: 'Does the heat-proofing layer actually lower top-floor AC load?',
        answer:
          'Yes. High-SRI solar-reflective topcoats deflect radiant roof heat, measurably dropping ceiling surface temperatures and easing peak summer cooling loads.',
      },
    ],
  },
  {
    id: 'epoxy-floor-coatings',
    index: '06',
    title: 'Industrial & Architectural Epoxy Flooring',
    shortTitle: 'Epoxy Flooring',
    category: 'Commercial & Heavy-Duty',
    rateBenchmarkPkr: 'PKR 180 – 450 / sq. ft.',
    warrantyNote: 'High-Load Abrasion & Chemical Resistant Systems',
    summary:
      'Seamless, high-load self-leveling epoxy and PU floor systems for basement parking, showrooms, hospitals, and sports courts.',
    process: [
      'Diamond grinding & shot blasting',
      'Moisture-barrier epoxy primer',
      'Self-leveling resin body coat',
      'Anti-slip / UV-stable polyurethane seal',
    ],
    idealFor: 'Mall Basements, Showrooms, Healthcare, Sports Pavilions',
    image: ASSETS.commercialLobby,
    imageAlt: 'Seamless architectural epoxy and satin polyurethane floor coating inside a luxury commercial space',
    climateEngineering:
      'High water-table basements across Clifton, DHA, and Safoora suffer negative hydrostatic vapor pressure that lifts standard epoxy. We mechanically diamond-grind slabs and apply damp-tolerant moisture-barrier primers prior to self-leveling resin.',
    substrateSpecs: [
      {
        layer: '01. Mechanical Profile',
        material: 'Planetary Diamond Grinding & Vacuum Extraction',
        purpose: 'Opens concrete pores to CSP-3 profile for permanent chemical bond.',
      },
      {
        layer: '02. Vapor Barrier',
        material: 'Solvent-Free Moisture-Tolerant Epoxy Primer',
        purpose: 'Prevents osmotic blistering from sub-slab coastal moisture.',
      },
      {
        layer: '03. Wearing System',
        material: 'Self-Leveling Epoxy Body Coat + Anti-Slip / UV PU Topcoat',
        purpose: 'Withstands vehicular tire turn, oil spills, or athletic court impact.',
      },
    ],
    faqs: [
      {
        question: 'Have you executed commercial mall basements and sports courts in Karachi?',
        answer:
          'Yes — including high-traffic mall parking epoxy at City Tower Mall & Residency and specialized athletic court coatings at Ignite Clifton Sports Pavilion.',
      },
      {
        question: 'How soon can vehicles or foot traffic resume after epoxy application?',
        answer:
          'Light foot traffic resumes in 24 hours; heavy vehicular parking decks reach full mechanical and chemical cure in 72 hours.',
      },
    ],
  },
  {
    id: 'wood-polish-deco-refinishing',
    index: '07',
    title: 'Fine Wood Polish, PU Lacquer & Deco Finishes',
    shortTitle: 'Wood Polish & Deco',
    category: 'Architectural Millwork',
    rateBenchmarkPkr: 'PKR 150 – 380 / sq. ft.',
    warrantyNote: 'Zero-Yellowing 2K Polyurethane & Fine Spray Finish',
    summary:
      'Furniture-grade matte/gloss polyurethane lacquer, natural teak/ash staining, and automotive-smooth Deco finishes for doors and cabinetry.',
    process: [
      'Stripping & grain preparation',
      'Wood-rot consolidation',
      '2K PU sealer coats',
      'Dust-free spray topcoat',
    ],
    idealFor: 'Main Entrance Doors, Staircases, Custom Wardrobes',
    image: ASSETS.craftsmanPlaster,
    imageAlt: 'Master architectural finisher carefully working on sunlit villa millwork and mineral surfaces',
    climateEngineering:
      'Coastal humidity swells exterior teak entrance doors and yellows inferior nitrocellulose lacquers. Our 2K Italian-spec polyurethane sealers lock timber moisture equilibrium while preserving raw open-pore matte or silky satin aesthetics.',
    substrateSpecs: [
      {
        layer: '01. Grain Preparation',
        material: 'Progressive 180–400 Grit Sanding & Timber Stain Balancing',
        purpose: 'Unifies natural Burmese teak, ash, or walnut veneer tone.',
      },
      {
        layer: '02. Sealer Build',
        material: '2K Polyurethane Sanding Sealer (2–3 Spray Coats)',
        purpose: 'Fills pores or retains crisp open-grain architectural relief.',
      },
      {
        layer: '03. Final Lacquer',
        material: 'Non-Yellowing Dead-Matte, Satin, or High-Gloss 2K PU / Deco Topcoat',
        purpose: 'Resists scratches, humidity, and coastal UV exposure.',
      },
    ],
    faqs: [
      {
        question: 'Can you achieve an ultra-matte raw wood look on solid ash or teak doors?',
        answer:
          'Yes. Our dead-matte 2K PU topcoat (5%–10% sheen) protects solid timber from moisture and fingerprints while looking completely natural and unvarnished.',
      },
      {
        question: 'Do you refinish existing kitchen cabinetry and bedroom wardrobes on-site?',
        answer:
          'Yes. Doors and shutters are removed to a masked spray enclosure for dust-free Deco or PU refinishing while carcasses are precision-masked in place.',
      },
    ],
  },
];

export const LANDMARK_PROJECTS: LandmarkProject[] = [
  {
    id: 'shayan-grand-residency',
    name: 'Shayan Grand Residency',
    developer: 'Shayan Builders & Developers',
    area: 'Main Jinnah Avenue, Karachi',
    type: 'Residential High-Rise',
    filterGroup: 'high-rise',
    scope: 'Full Exterior Weather-Shield & Interior Turnkey',
    featured: true,
    image: '/images/projects/shayan-grand-residency-1.jpg',
    imageAlt: 'Shayan Grand Residency completed high-rise tower exterior on Main Jinnah Avenue, Karachi',
    gallery: [
      '/images/projects/shayan-grand-residency-1.jpg',
      '/images/projects/shayan-grand-residency-2.jpg',
      '/images/projects/shayan-grand-residency-3.jpg',
    ],
    projectUrl: 'https://shayanbuilders.com/shayan-grand-residency/',
    developerLogo: '/images/partners/shayan-builders-logo.png',
    systemUsed: 'Turnkey Exterior Weather-Shield + Low-VOC Interior System',
  },
  {
    id: 'garden-square',
    name: 'Garden Square',
    developer: 'Shayan Builders & Jumani Group',
    area: 'Karachi',
    type: 'Mixed-Use Residential',
    filterGroup: 'high-rise',
    scope: 'Exterior Protective Coatings & Interiors',
    featured: true,
    image: '/images/projects/garden-square-3.jpg',
    imageAlt: 'Garden Square three-tower residential elevation by Shayan Builders',
    gallery: [
      '/images/projects/garden-square-3.jpg',
      '/images/projects/garden-square-hero.png',
    ],
    projectUrl: 'https://shayanbuilders.com/garden-square/',
    developerLogo: '/images/partners/shayan-builders-logo.png',
    systemUsed: 'Alkali-Resistant Exterior Shield & Washable Interior Matte',
  },
  {
    id: 'shayan-iconic-homes',
    name: 'Shayan Iconic Residency',
    developer: 'Shayan Builders & Developers',
    area: 'Karachi',
    type: 'Residential High-Rise',
    filterGroup: 'high-rise',
    scope: 'Turnkey Architectural Painting & Facade Execution',
    featured: true,
    image: '/images/projects/shayan-iconic-residency-1.jpg',
    imageAlt: 'Shayan Iconic Residency twin-tower aerial view during exterior coating works in Karachi',
    gallery: [
      '/images/projects/shayan-iconic-residency-1.jpg',
      '/images/projects/shayan-iconic-residency-2.jpg',
      '/images/projects/shayan-iconic-residency-3.jpg',
    ],
    projectUrl: 'https://shayanbuilders.com/shayan-iconic-residency/',
    developerLogo: '/images/partners/shayan-builders-logo.png',
    systemUsed: 'Complete Interior & Exterior Multi-Coat System',
  },
  {
    id: 'shayan-business-avenue',
    name: 'Shayan Business Avenue',
    developer: 'Shayan Builders & Developers',
    area: 'Shahrah-e-Faisal, Karachi',
    type: 'Corporate Commercial Tower',
    filterGroup: 'commercial',
    scope: 'Commercial Tower Coating System & Executive Interiors',
    featured: true,
    image: '/images/projects/shayan-business-avenue-2-1.jpg',
    imageAlt: 'Shayan Business Avenue commercial high-rise elevation on Shahrah-e-Faisal, Karachi',
    gallery: [
      '/images/projects/shayan-business-avenue-2-1.jpg',
      '/images/projects/shayan-business-avenue-2-2.jpg',
    ],
    projectUrl: 'https://shayanbuilders.com/shayan-business-avenue-2/',
    developerLogo: '/images/partners/shayan-builders-logo.png',
    systemUsed: 'High-Rise Weather-Shield & Corporate Low-VOC Emulsion Suite',
  },
  {
    id: 'iconic-homes',
    name: 'Iconic Homes',
    developer: 'Iconic Builders & Developers',
    area: 'Soldier Bazaar, Karachi',
    type: 'Residential Apartments',
    filterGroup: 'high-rise',
    scope: 'Full Exterior Weather-Shield & Residential Interiors',
    featured: true,
    image: '/images/projects/iconic-homes-2.png',
    imageAlt: 'Iconic Homes completed residential apartment building exterior in Soldier Bazaar, Karachi',
    gallery: [
      '/images/projects/iconic-homes-2.png',
      '/images/projects/iconic-homes-3.png',
    ],
    projectUrl: 'https://iconicbuildersdevelopers.pk/portfolio/iconic-homes/',
    developerLogo: '/images/partners/iconic-builders-logo.png',
    systemUsed: 'Exterior Alkali-Resistant Weather Coat & Velvet Matte Interiors',
  },
  {
    id: 'hajra-comforts',
    name: 'Hajra Comforts',
    developer: 'Iconic Builders & Developers',
    area: 'Scheme 7, Karachi',
    type: 'Modern Residential Tower',
    filterGroup: 'high-rise',
    scope: 'Exterior Facade Coatings, Stone Accents & Turnkey Interiors',
    featured: true,
    image: '/images/projects/hajra-comforts-3.png',
    imageAlt: 'Hajra Comforts completed apartment tower aerial view opposite Askari Park in Scheme 7, Karachi',
    gallery: [
      '/images/projects/hajra-comforts-3.png',
      '/images/projects/hajra-comforts-2.png',
      '/images/projects/hajra-comforts-1.png',
    ],
    projectUrl: 'https://iconicbuildersdevelopers.pk/portfolio/hajra-comforts/',
    developerLogo: '/images/partners/iconic-builders-logo.png',
    systemUsed: 'UV-Stable Exterior Shield & Low-VOC Interior Coating System',
  },
  {
    id: 'country-infinity-tower',
    name: 'Country Infinity Tower',
    developer: 'Country Group Builders & Developers',
    area: 'Clifton, Karachi',
    type: 'Coastal Luxury High-Rise',
    filterGroup: 'coastal',
    scope: 'Salt-Resistant Coastal Facade System',
    featured: true,
    image: ASSETS.coastalTower,
    imageAlt: 'Coastal luxury high-rise tower facade in Clifton finished with weather-shield coating',
    systemUsed: 'Elastomeric Coastal Weather-Shield & Penetrating Sealer',
  },
  {
    id: 'sadiq-trade-center',
    name: 'Sadiq Trade Center',
    developer: 'Al Sadiq Group',
    area: 'SMCHS, Karachi',
    type: 'Corporate Commercial Tower',
    filterGroup: 'commercial',
    scope: 'Commercial Facade & Executive Interiors',
    featured: true,
    image: ASSETS.commercialLobby,
    imageAlt: 'Sadiq Trade Center corporate atrium and architectural interior finishes',
    systemUsed: 'Commercial Elastomeric Facade & Satin Executive Emulsions',
  },
  {
    id: 'city-tower-mall-residency',
    name: 'City Tower Mall & Residency',
    developer: 'Zain Group Builders & Developers',
    area: 'Safoora, Karachi',
    type: 'Commercial Mall & Towers',
    filterGroup: 'commercial',
    scope: 'High-Traffic Mall Coatings & Parking Epoxy',
    featured: true,
    image: ASSETS.rockwallTexture,
    imageAlt: 'City Tower Mall & Residency mineral stone facade and high-traffic commercial coatings',
    systemUsed: 'High-Traffic Commercial Coatings & Self-Leveling Parking Epoxy',
  },
  {
    id: 'address-tower',
    name: 'Address Tower',
    developer: 'Greystone Developers',
    area: 'Clifton, Karachi',
    type: 'Luxury High-Rise',
    filterGroup: 'coastal',
    scope: 'Architectural Exterior & Interior Finishes',
    systemUsed: 'Marine-Grade Facade Envelope & Velvet Matte Interiors',
  },
  {
    id: 'iconic-goldline',
    name: 'Iconic Goldline',
    developer: 'Shayan & Iconic Builders',
    area: 'Karachi',
    type: 'Luxury Residential Tower',
    filterGroup: 'high-rise',
    scope: 'Facade Coating System & Common Area Finishes',
    developerLogo: '/images/partners/shayan-builders-logo.png',
    systemUsed: 'UV-Stable Weather-Shield & Textured Lobby Finishes',
  },
  {
    id: 'afroze-mobile-mall-residency',
    name: 'Afroze Mobile Mall & Residency',
    developer: 'Thara Group',
    area: 'Karachi',
    type: 'Commercial & Residential',
    filterGroup: 'commercial',
    scope: 'Turnkey Commercial Painting & Protective Systems',
    systemUsed: 'Scuff-Resistant Commercial Wall System & Exterior Weather Coat',
  },
  {
    id: 'faizan-heights-landmark',
    name: 'Faizan Heights & Landmark',
    developer: 'Faizan Builders & Developers',
    area: 'Karachi',
    type: 'High-Rise Development',
    filterGroup: 'high-rise',
    scope: 'Full Building Coating Execution',
    systemUsed: 'Multi-Floor Swing-Stage Facade & Interior Turnkey',
  },
  {
    id: 'centric-tower',
    name: 'Centric Tower',
    developer: 'Centric Builders & Developers',
    area: 'Gulshan-e-Iqbal, Karachi',
    type: 'Commercial & Residential',
    filterGroup: 'commercial',
    scope: 'Exterior Facade & Interior Finishes',
    systemUsed: 'Elastomeric Facade Shield & Low-VOC Emulsion Suite',
  },
  {
    id: 'rj-haven',
    name: 'RJ Haven',
    developer: 'Shaikhani / RJ Group',
    area: 'PECHS, Karachi',
    type: 'Residential Tower',
    filterGroup: 'high-rise',
    scope: 'Architectural Coatings',
    systemUsed: 'Exterior Weather-Shield & Velvet Matte Interiors',
  },
  {
    id: 'dr-tower',
    name: 'DR Tower',
    developer: 'I.S. Dulara / Shoaib Dulara Developers',
    area: 'Karachi',
    type: 'High-Rise Tower',
    filterGroup: 'high-rise',
    scope: 'Turnkey Painting & Weatherproofing',
    systemUsed: 'Full Building Elastomeric Waterproofing & Interior Package',
  },
  {
    id: 'airport-residency',
    name: 'Airport Residency',
    developer: 'Sheryar Builders',
    area: 'Karachi',
    type: 'Residential Project',
    filterGroup: 'high-rise',
    scope: 'Exterior & Interior Coating System',
    systemUsed: 'Anti-Dust Exterior Weather Coat & Interior Matte System',
  },
  {
    id: 'tricon-tower',
    name: 'Tricon Tower',
    developer: 'Commercial High-Rise Partner',
    area: 'Karachi',
    type: 'Corporate Tower',
    filterGroup: 'commercial',
    scope: 'Facade Restoration & Protective Coatings',
    systemUsed: 'Facade Crack Remediation & UV-Resistant Weather Shield',
  },
  {
    id: 'ignite-clifton-sports-pavilion',
    name: 'Ignite Clifton Sports Pavilion',
    developer: 'Ignite Sports Facilities',
    area: 'Clifton, Karachi',
    type: 'Sports & Recreation',
    filterGroup: 'specialized',
    scope: 'Specialized Court Epoxy & Architectural Finishes',
    featured: true,
    image: ASSETS.studioSalon,
    imageAlt: 'Ignite Clifton Sports Pavilion specialized architectural and resin surface finishes',
    systemUsed: 'High-Impact Polyurethane Court System & Coastal Wall Coatings',
  },
];

export const SHADE_COLLECTION_META: ShadeCollectionMeta[] = [
  {
    id: 'signature-neutrals',
    title: '2027 Signature Neutrals',
    shortTitle: '2027 Signature Neutrals',
    subtitle:
      'Warm plaster whites, limestone creams, and architectural greiges for sunlit DHA & Clifton interiors.',
  },
  {
    id: 'coastal-exteriors',
    title: 'Coastal & Weather-Shield Exteriors',
    shortTitle: 'Coastal Exteriors',
    subtitle:
      'UV-stable, salt-air and monsoon-resilient exterior tones engineered for Karachi bungalows and towers.',
  },
  {
    id: 'rockwall-stones',
    title: 'Rockwall & Natural Stone Textures',
    shortTitle: 'Rockwall & Stone',
    subtitle:
      'Tactile stone-relief and mineral texture shades for statement facades, double-height lobbies, and feature walls.',
  },
  {
    id: 'limewash-microcement',
    title: 'Limewash & Seamless Microcement',
    shortTitle: 'Limewash & Microcement',
    subtitle:
      'Cloud-like mineral movement and seamless architectural surfaces for quiet luxury interiors.',
  },
];

export const SHADE_COLLECTIONS: ShadeSwatch[] = [
  // 2027 Signature Neutrals
  {
    id: 'bahadurabad-linen',
    code: 'DP-101',
    name: 'Bahadurabad Linen',
    collection: '2027 Signature Neutrals',
    hex: '#EFEAE1',
    lrv: 81,
    undertone: 'Warm Ivory / Raw Linen',
    bestFor: 'Drawing Rooms, Bedrooms, Hallways',
    description:
      'Warm plaster white calibrated for sunlit Karachi rooms — eliminates coastal glare while keeping spaces serene.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Pairs naturally with brushed oak millwork, linen drapery, and travertine floors.',
  },
  {
    id: 'clifton-limestone',
    code: 'DP-104',
    name: 'Clifton Limestone',
    collection: '2027 Signature Neutrals',
    hex: '#E3DBD0',
    lrv: 72,
    undertone: 'Soft Chalky Greige',
    bestFor: 'Open-Plan Living, Ceilings & Trim',
    description:
      'A gallery-grade chalky greige that transitions seamlessly between bright afternoon sun and warm 2700K lamps.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Complements Bahadurabad Linen ceilings and muted antique brass hardware.',
  },
  {
    id: 'travertine-mist',
    code: 'DP-108',
    name: 'Travertine Mist',
    collection: '2027 Signature Neutrals',
    hex: '#D5CBBF',
    lrv: 64,
    undertone: 'Warm Stone / Taupe',
    bestFor: 'Lounges, Dining Spaces, Study',
    description:
      'Poised architectural stone taupe offering calm mid-tone grounding for formal lounges and executive studies.',
    recommendedSheen: 'Eggshell',
    pairingNote: 'Anchors crisp alabaster ceilings and black steel fenestration.',
  },
  {
    id: 'arabian-sand',
    code: 'DP-112',
    name: 'Arabian Sand',
    collection: '2027 Signature Neutrals',
    hex: '#C6B7A4',
    lrv: 53,
    undertone: 'Earthy Sand / Oat',
    bestFor: 'Feature Walls, Accent Alcoves',
    description:
      'Sun-warmed desert oat neutral bringing quiet architectural depth to recessed alcoves and dining salons.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Rich alongside smoked walnut joinery and natural limestone plinths.',
  },
  // Coastal & Weather-Shield Exteriors
  {
    id: 'manora-salt-mist',
    code: 'DP-201',
    name: 'Manora Salt Mist',
    collection: 'Coastal & Weather-Shield Exteriors',
    hex: '#E6E2DA',
    lrv: 76,
    undertone: 'Cool Coastal Cream',
    bestFor: 'High-Rise Facades & Exterior Walls',
    description:
      'UV-stable high-LRV coastal cream formulated to deflect Karachi summer heat while resisting marine chalking.',
    recommendedSheen: 'Eggshell',
    pairingNote: 'Ideal primary envelope for Clifton towers and DHA Phase 6–8 villas.',
  },
  {
    id: 'karsaz-dune',
    code: 'DP-205',
    name: 'Karsaz Dune',
    collection: 'Coastal & Weather-Shield Exteriors',
    hex: '#C8B9A6',
    lrv: 55,
    undertone: 'Warm Sun-Baked Sand',
    bestFor: 'DHA Villas & Boundary Elevations',
    description:
      'Dust-forgiving sun-baked sand weather shield engineered to hold its warm stone tone through harsh monsoons.',
    recommendedSheen: 'Eggshell',
    pairingNote: 'Pairs effortlessly with Harbour Slate architectural louvers and courtyard stone.',
  },
  {
    id: 'harbour-slate',
    code: 'DP-209',
    name: 'Harbour Slate',
    collection: 'Coastal & Weather-Shield Exteriors',
    hex: '#4A5868',
    lrv: 16,
    undertone: 'Muted Steel Blue-Grey',
    bestFor: 'Architectural Trim, Louvers & Facade Bands',
    description:
      'Refined desaturated coastal slate designed for tower fins, balcony fascia bands, and modern elevation frames.',
    recommendedSheen: 'Eggshell',
    pairingNote: 'Balances Manora Salt Mist expanses with composed architectural contrast.',
  },
  {
    id: 'umber-basalt',
    code: 'DP-214',
    name: 'Umber Basalt',
    collection: 'Coastal & Weather-Shield Exteriors',
    hex: '#2F2B28',
    lrv: 7,
    undertone: 'Deep Volcanic Charcoal',
    bestFor: 'Plinths, Gates & Modern Accents',
    description:
      'UV-stabilized deep volcanic charcoal resistant to coastal fading on boundary gates, plinths, and soffits.',
    recommendedSheen: 'Eggshell',
    pairingNote: 'Frames tropical courtyard greenery and brushed bronze exterior lighting.',
  },
  // Rockwall & Natural Stone Textures
  {
    id: 'chalkstone-rockwall',
    code: 'DP-301',
    name: 'Chalkstone Rockwall',
    collection: 'Rockwall & Natural Stone Textures',
    hex: '#E5DFD5',
    lrv: 74,
    undertone: 'Raw Limestone',
    bestFor: 'Exterior Facades & Feature Walls',
    description:
      'Hand-troweled crushed natural limestone aggregate delivering breathable, zero-peel stone relief for Karachi facades.',
    recommendedSheen: 'Stone Rockwall',
    pairingNote: 'Our flagship mineral texture for contemporary DHA bungalows and double-height porches.',
  },
  {
    id: 'canyon-clay-rockwall',
    code: 'DP-305',
    name: 'Canyon Clay Rockwall',
    collection: 'Rockwall & Natural Stone Textures',
    hex: '#C59B7E',
    lrv: 44,
    undertone: 'Warm Terracotta Sand',
    bestFor: 'Courtyards, Entrances & Terraces',
    description:
      'Mineral terracotta sand Rockwall imbued with natural earth pigments that deepen under late-afternoon raking light.',
    recommendedSheen: 'Stone Rockwall',
    pairingNote: 'Stunning across entry courts, feature walls, and sheltered terrace volumes.',
  },
  {
    id: 'sienna-quartz',
    code: 'DP-309',
    name: 'Sienna Quartz',
    collection: 'Rockwall & Natural Stone Textures',
    hex: '#A66E52',
    lrv: 27,
    undertone: 'Burnished Earth',
    bestFor: 'Accent Columns & Architectural Niches',
    description:
      'Rich burnished mineral quartz aggregate providing sculptural warmth and weatherproof stone tactility.',
    recommendedSheen: 'Stone Rockwall',
    pairingNote: 'Use on architectural columns and recessed portals alongside Chalkstone Rockwall.',
  },
  {
    id: 'obsidian-slate-rockwall',
    code: 'DP-312',
    name: 'Obsidian Slate Rockwall',
    collection: 'Rockwall & Natural Stone Textures',
    hex: '#3B3734',
    lrv: 10,
    undertone: 'Charcoal Mineral',
    bestFor: 'Feature Walls & Commercial Lobbies',
    description:
      'Grounded dark charcoal mineral stone relief engineered for luxury tower lobbies and monolithic feature walls.',
    recommendedSheen: 'Stone Rockwall',
    pairingNote: 'Highlights brushed champagne bronze trim and warm architectural grazing lights.',
  },
  // Limewash & Seamless Microcement
  {
    id: 'alabaster-cloud',
    code: 'DP-401',
    name: 'Alabaster Cloud',
    collection: 'Limewash & Seamless Microcement',
    hex: '#F1ECE4',
    lrv: 84,
    undertone: 'Soft Mineral Chalk',
    bestFor: 'Master Suites & Galleries',
    description:
      'Breathable hand-brushed European limewash with luminous cloud-like mineral tonal movement.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Transforms serene master suites and art walls without visual heaviness.',
  },
  {
    id: 'putty-veil',
    code: 'DP-404',
    name: 'Putty Veil',
    collection: 'Limewash & Seamless Microcement',
    hex: '#D2C8BC',
    lrv: 61,
    undertone: 'Organic Putty',
    bestFor: 'Living Rooms & Stairwells',
    description:
      'Seamless hand-troweled microcement and organic putty limewash crafted for double-height stairwells and salons.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Sealed with dead-matte polyurethane for effortless daily cleaning.',
  },
  {
    id: 'nordic-fjord',
    code: 'DP-408',
    name: 'Nordic Fjord',
    collection: 'Limewash & Seamless Microcement',
    hex: '#5E7184',
    lrv: 23,
    undertone: 'Calm Slate Blue',
    bestFor: 'Studies, Powder Rooms & Accent Walls',
    description:
      'Atmospheric slate-blue mineral wash offering composed quietude for home libraries, studies, and powder rooms.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Pairs gracefully with unlacquered brass, pale oak, and Alabaster Cloud ceilings.',
  },
  {
    id: 'olive-moss-plaster',
    code: 'DP-411',
    name: 'Olive Moss Plaster',
    collection: 'Limewash & Seamless Microcement',
    hex: '#6E725E',
    lrv: 24,
    undertone: 'Botanical Sage-Olive',
    bestFor: 'Calm Lounges & Libraries',
    description:
      'Organic botanical sage-olive mineral plaster with velvety depth suited for intimate lounges and courtyard suites.',
    recommendedSheen: 'Velvet Matte',
    pairingNote: 'Harmonizes with travertine tables, rattan, and natural teak doors.',
  },
];

export const EXECUTION_STEPS: ExecutionStep[] = [
  {
    number: '01',
    title: 'Digital Moisture & Substrate Diagnostics',
    detail:
      'Every project begins with electronic Protimeter dampness readings, alkalinity checks, and hairline crack mapping before a single tin is opened.',
    metric: 'Zero-Fee Site Audit',
  },
  {
    number: '02',
    title: 'Zero-Splatter Architectural Masking',
    detail:
      'Italian floor paper, poly-sheeting over custom woodwork, and crisp low-tack tape shield marble, glazing, and switches throughout execution.',
    metric: '100% Surface Protection',
  },
  {
    number: '03',
    title: 'Dustless Mechanical Prep & Skim Putty',
    detail:
      'Efflorescence scraping, polymer-modified putty leveling, and fine dust-controlled sanding produce knife-straight walls under raking coastal sun.',
    metric: 'Gallery-Flat Substrates',
  },
  {
    number: '04',
    title: 'Coastal Sealing & Elastomeric Priming',
    detail:
      'Alkali-resistant interior primers and deep-penetrating marine exterior sealers lock masonry salts so topcoats bond permanently.',
    metric: 'Salt-Air Barrier',
  },
  {
    number: '05',
    title: 'Precision Multi-Coat & Daily Supervisor Logs',
    detail:
      'Dedicated site supervisors verify recoat intervals, dry-film uniformity, and factory-sealed original batches with daily WhatsApp progress logs.',
    metric: 'Daily QA Reporting',
  },
  {
    number: '06',
    title: 'Snag-List Clearance & White-Glove Handover',
    detail:
      'Raking-light final walkthrough, precision touch-ups, complete masking removal, and spotless post-project cleanup ready for immediate occupancy.',
    metric: 'Stress-Free Handover',
  },
];

export const KARACHI_AREAS: AreaCoverage[] = [
  {
    id: 'dha-karachi',
    name: 'DHA Phases 1 – 8',
    zone: 'South Coastal Residential',
    focus: '500 to 2,000 sq. yd. luxury villas, new builds & inhabited architectural repaints',
    climateNote:
      'Phase 6, 7 & 8 residences face intense sea-breeze salinity and ground-floor capillary dampness; we specify penetrating silane sealers and breathable mineral Rockwall.',
    recommendedSystems: ['Interior Architectural Painting', 'Coastal Facade Protection', 'Natural Rockwall & Limewash'],
  },
  {
    id: 'clifton',
    name: 'Clifton Blocks 1 – 9',
    zone: 'Prime Seafront & High-Rise Belt',
    focus: 'Luxury apartments, seafront high-rises (Country Infinity, Address Tower) & diplomatic villas',
    climateNote:
      'Direct Arabian Sea humidity demands high-build elastomeric weather-shield exteriors and low-VOC zero-odor emulsions for occupied luxury apartments.',
    recommendedSystems: ['Exterior & Coastal Facade Protection', 'High-Rise Turnkey', 'Epoxy & Court Coatings'],
  },
  {
    id: 'bahadurabad',
    name: 'Bahadurabad & KDA Scheme 1',
    zone: 'Headquarters & Central Heritage Villas',
    focus: 'Rapid-response home consultations from our 60/3 Bahadurabad studio',
    climateNote:
      'Mature masonry bungalows benefit from zero-demolition roof waterproofing, damp-wall salt remediation, and fine teak PU door refinishing.',
    recommendedSystems: ['Roof Waterproofing & Heat Proofing', 'Fine Wood Polish & PU', 'Interior Emulsions'],
  },
  {
    id: 'pechs-smchs',
    name: 'PECHS & SMCHS',
    zone: 'Commercial Towers & Modern Residences',
    focus: 'Corporate towers (Sadiq Trade Center, RJ Haven), clinics, and renovated townhouses',
    climateNote:
      'Fast-turnaround commercial suites and dustless off-hours execution keep offices and clinics operational during refurbishment.',
    recommendedSystems: ['Developer & Commercial Turnkey', 'Interior Architectural Painting', 'Epoxy Flooring'],
  },
  {
    id: 'gulshan-safoora',
    name: 'Gulshan-e-Iqbal, Johar & Safoora',
    zone: 'High-Rise & Mixed-Use Corridor',
    focus: 'Large residential complexes, Gulistan-e-Johar apartments & commercial malls (City Tower Mall, Centric Tower)',
    climateNote:
      'High-dust urban corridors require anti-carbonation exterior weather shields and heavy-load self-leveling basement parking epoxy.',
    recommendedSystems: ['High-Rise Turnkey Contracts', 'Industrial Epoxy Flooring', 'Roof Heat Proofing'],
  },
  {
    id: 'scheme33-nazimabad',
    name: 'Scheme 33 & North Nazimabad',
    zone: 'Northern Residential & Developing Societies',
    focus: 'Family bungalows, newly constructed society residences & multi-storey apartment blocks',
    climateNote:
      'Inland summer heat spikes demand high-SRI solar-reflective roof waterproofing, alkali-resistant plaster priming, and durable exterior Rockwall.',
    recommendedSystems: ['Roof Waterproofing & Heat Proofing', 'Interior Architectural Painting', 'Rockwall & Stone Textures'],
  },
  {
    id: 'bahria-town',
    name: 'Bahria Town Karachi',
    zone: 'Master-Planned Villas & Precincts',
    focus: 'New-construction 125–1,000 sq. yd. villas, Precinct elevations & commercial avenues',
    climateNote:
      'Extreme dry summer heat and desert-wind dust call for UV-stable natural Rockwall elevations and solar-reflective cool-roof membranes.',
    recommendedSystems: ['Rockwall & Limewash Textures', 'Roof Heat Proofing', 'Interior Architectural Painting'],
  },
];

export const HOME_FAQS = [
  {
    question: 'Is the on-site inspection and written quotation truly complimentary?',
    answer:
      'Yes. Our technical estimator visits your property anywhere across DHA, Clifton, PECHS, Bahadurabad, Gulshan, or Bahria Town at zero fee to take digital moisture readings, measure paintable surfaces, and deliver a transparent itemized PKR quotation.',
  },
  {
    question: 'How does Dura-Pro prevent salt-air peeling and dampness in Karachi homes?',
    answer:
      'Peeling occurs when moisture and masonry salts push paint film from behind. We identify damp sources with electronic moisture meters, strip compromised plaster, apply alkali-resistant penetrating sealers, and finish with breathable coastal elastomeric or natural mineral Rockwall systems.',
  },
  {
    question: 'Which paint manufacturers and coating brands do you execute with?',
    answer:
      'We are an architectural execution house specifying authentic, factory-sealed systems from Jotun, Dulux, Nippon, Berger, Gobis, and custom imported European mineral limewash and microcement lines — tailored transparently to your substrate and budget.',
  },
  {
    question: 'Do you handle both occupied single bungalows and 20+ storey builder towers?',
    answer:
      'Yes. We operate dedicated divisions: white-glove residential craft teams for DHA and Clifton villas, and insured swing-stage institutional crews for Karachi’s top developers.',
  },
  {
    question: 'Can I see physical Rockwall or shade samples on my wall before committing?',
    answer:
      'Absolutely. After your site inspection, our artisans prepare complimentary daylight sample boards directly on your substrate so you can judge undertone and texture before full execution begins.',
  },
];

export interface VillaTestimonial {
  id: string;
  ownerName: string;
  neighborhood: string;
  areaGroup: 'dha' | 'clifton';
  propertySpec: string;
  rating: 5 | 4;
  completedDate: string;
  systemExecuted: string;
  shadeOrFinish: string;
  duration: string;
  quote: string;
  beforeNote: string;
  afterNote: string;
}

export const VILLA_TESTIMONIALS: VillaTestimonial[] = [
  {
    id: 'dha-phase-6-coastal-rockwall',
    ownerName: 'Tariq & Ayesha Mehmood',
    neighborhood: 'DHA Phase 6, Karachi',
    areaGroup: 'dha',
    propertySpec: '1,000 Sq. Yds. Corner Villa',
    rating: 5,
    completedDate: 'October 2026',
    systemExecuted: 'Coastal Facade & Hand-Troweled Rockwall',
    shadeOrFinish: 'DP-301 Chalkstone Rockwall',
    duration: '18 Days',
    quote:
      'Every two summers our sea-facing facade used to blister. Dura-Pro moisture-tested the walls, stripped the bad plaster, and finished it in natural Rockwall with daily WhatsApp updates.',
    beforeNote: 'Salt-air bubbling on western facade and damp boundary patches.',
    afterNote: 'Silane damp barrier + 7-year UV DP-301 Chalkstone Rockwall.',
  },
  {
    id: 'clifton-block-4-interior-limewash',
    ownerName: 'Dr. Kamran Siddiqui',
    neighborhood: 'Clifton Block 4, Karachi',
    areaGroup: 'clifton',
    propertySpec: '500 Sq. Yds. Residence',
    rating: 5,
    completedDate: 'September 2026',
    systemExecuted: 'Interior Architectural Painting & Limewash',
    shadeOrFinish: 'DP-101 Bahadurabad Linen',
    duration: '12 Days',
    quote:
      'We stayed in the house during the repaint and barely noticed dust or odor. Free daylight sample boards made shade selection effortless and every edge is razor-sharp.',
    beforeNote: 'Uneven roller marks, ceiling hairline cracks, and faded hallways.',
    afterNote: 'Dustless skim leveling, masked floors, and velvet-matte DP-101 Linen.',
  },
  {
    id: 'dha-phase-8-waterproofing-exterior',
    ownerName: 'Salman & Nadia Lakhani',
    neighborhood: 'DHA Phase 8, Karachi',
    areaGroup: 'dha',
    propertySpec: '2,000 Sq. Yds. Bungalow',
    rating: 5,
    completedDate: 'August 2026',
    systemExecuted: 'Zero-Demolition Roof Waterproofing & Weather Shield',
    shadeOrFinish: 'DP-203 Sea-Salt Chalk',
    duration: '14 Days',
    quote:
      'Others wanted to break our roof tiles to stop monsoon leaks. Dura-Pro sealed the parapet joints with zero demolition—upstairs rooms stayed bone-dry and noticeably cooler.',
    beforeNote: 'Monsoon ceiling seepage and intense afternoon roof heat transfer.',
    afterNote: '5-coat cool-roof elastomeric seal (zero demolition) + DP-203 Exterior.',
  },
  {
    id: 'clifton-block-2-wood-pu-interiors',
    ownerName: 'Farah & Humayun Qureshi',
    neighborhood: 'Clifton Block 2, Karachi',
    areaGroup: 'clifton',
    propertySpec: '600 Sq. Yds. Villa',
    rating: 5,
    completedDate: 'July 2026',
    systemExecuted: 'Fine Wood PU Lacquer & Architectural Interiors',
    shadeOrFinish: 'DP-104 Clifton Limestone',
    duration: '15 Days',
    quote:
      'They stripped our weathered Burma teak doors back to bare grain and sprayed a silky satin PU finish. Transparent written PKR billing with zero surprise add-ons.',
    beforeNote: 'Sun-bleached Burma teak doors and patchy earlier paint touch-ups.',
    afterNote: 'Marine UV satin PU wood finish + uniform DP-104 Limestone interiors.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === slug);
}

export function filterProjectsByGroup(
  group: 'all' | LandmarkProject['filterGroup'],
  query = ''
): LandmarkProject[] {
  const normalized = query.trim().toLowerCase();
  return LANDMARK_PROJECTS.filter((project) => {
    const matchesGroup = group === 'all' || project.filterGroup === group;
    if (!matchesGroup) return false;
    if (!normalized) return true;
    return (
      project.name.toLowerCase().includes(normalized) ||
      project.developer.toLowerCase().includes(normalized) ||
      project.area.toLowerCase().includes(normalized) ||
      project.scope.toLowerCase().includes(normalized)
    );
  });
}

export function filterTestimonialsByArea(
  area: 'all' | VillaTestimonial['areaGroup']
): VillaTestimonial[] {
  if (area === 'all') return VILLA_TESTIMONIALS;
  return VILLA_TESTIMONIALS.filter((item) => item.areaGroup === area);
}

export interface ArchitecturalPartner {
  id: string;
  monogram: string;
  logo?: string;
  websiteUrl?: string;
  name: string;
  discipline: 'developer' | 'consultant';
  disciplineLabel: string;
  focusTag: string;
}

export const ARCHITECTURAL_PARTNERS: ArchitecturalPartner[] = [
  {
    id: 'shayan-builders',
    monogram: 'SB',
    logo: '/images/partners/shayan-builders-logo.png',
    websiteUrl: 'https://shayanbuilders.com/',
    name: 'Shayan Builders & Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: '5 Landmark Towers',
  },
  {
    id: 'iconic-builders',
    monogram: 'IB',
    logo: '/images/partners/iconic-builders-logo.png',
    websiteUrl: 'https://iconicbuildersdevelopers.pk/',
    name: 'Iconic Builders & Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Residential Landmarks',
  },
  {
    id: 'country-group',
    monogram: 'CG',
    name: 'Country Group',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Clifton Coastal High-Rise',
  },
  {
    id: 'indus-structural',
    monogram: 'IS',
    name: 'Indus Structural Consultants',
    discipline: 'consultant',
    disciplineLabel: 'Structural Consultant',
    focusTag: 'RCC & Facade QA',
  },
  {
    id: 'zain-group',
    monogram: 'ZG',
    name: 'Zain Group Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Malls & Mixed-Use',
  },
  {
    id: 'al-sadiq-group',
    monogram: 'AS',
    name: 'Al Sadiq Group',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Corporate Trade Centers',
  },
  {
    id: 'clifton-civil-associates',
    monogram: 'CC',
    name: 'Clifton Civil & Structural',
    discipline: 'consultant',
    disciplineLabel: 'Structural Consultant',
    focusTag: 'Coastal Envelope Engineering',
  },
  {
    id: 'thara-group',
    monogram: 'TG',
    name: 'Thara Group',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Commercial Turnkey',
  },
  {
    id: 'faizan-builders',
    monogram: 'FB',
    name: 'Faizan Builders & Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'High-Rise Developments',
  },
  {
    id: 'maritime-facade-engineers',
    monogram: 'MF',
    name: 'Maritime Facade Engineering',
    discipline: 'consultant',
    disciplineLabel: 'Structural Consultant',
    focusTag: 'Waterproofing & Seismic Joints',
  },
  {
    id: 'greystone-developers',
    monogram: 'GD',
    name: 'Greystone Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Luxury Coastal Towers',
  },
  {
    id: 'centric-builders',
    monogram: 'CB',
    name: 'Centric Builders & Developers',
    discipline: 'developer',
    disciplineLabel: 'Real Estate Developer',
    focusTag: 'Gulshan Mixed-Use',
  },
  {
    id: 'karachi-atelier-structures',
    monogram: 'KA',
    name: 'Karachi Atelier & Structures',
    discipline: 'consultant',
    disciplineLabel: 'Structural Consultant',
    focusTag: 'Villa & BOQ Supervision',
  },
];

export function filterPartnersByDiscipline(
  discipline: 'all' | ArchitecturalPartner['discipline']
): ArchitecturalPartner[] {
  if (discipline === 'all') return ARCHITECTURAL_PARTNERS;
  return ARCHITECTURAL_PARTNERS.filter((partner) => partner.discipline === discipline);
}

export function getAverageTestimonialRating(items: VillaTestimonial[] = VILLA_TESTIMONIALS): number {
  if (items.length === 0) return 0;
  const total = items.reduce((sum, item) => sum + item.rating, 0);
  return Number((total / items.length).toFixed(1));
}


