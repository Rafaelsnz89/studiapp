import { useState, useEffect, useRef } from 'react';

// ── Brand names suggestion (rendered on landing) ──
const BRAND_NAMES = [
  'StudIA',
  'RévisIA',
  'MémoMind',
  'BrainLeap',
  'Synapse Étude',
  'CortexLearn',
  'NeuralRev',
  'StudyFlow',
  'CérébroAI',
  'LumièreIA',
];

// ── Demo data ──
const DEMO_COURSES = [
  {
    id: 1,
    title: 'Biochimie des protéines',
    subject: 'Biochimie',
    year: 'L2',
    date: '2024-11-15',
    pages: 42,
    color: '#6C63FF',
    icon: '🧬',
    progress: 78,
    summary:
      "Les protéines sont des macromolécules biologiques essentielles constituées de chaînes d'acides aminés. Leur structure tridimensionnelle détermine leur fonction biologique. On distingue quatre niveaux : primaire (séquence), secondaire (hélices α, feuillets β), tertiaire (repliement global) et quaternaire (association de sous-unités).",
    keyPoints: [
      "Structure primaire = séquence d'acides aminés",
      'Liaisons hydrogène → hélices α et feuillets β',
      'Structure tertiaire stabilisée par ponts disulfures',
      'Dénaturation = perte de la conformation native',
      'Enzymes = protéines à activité catalytique',
    ],
    mnemonic:
      "Pour retenir les 4 structures : 'Papa Sait Très Bien Ça' → Primaire, Secondaire, Tertiaire, Quaternaire, Biologique, Catalytique",
    quiz: [
      {
        q: 'Quel type de liaison maintient la structure secondaire ?',
        options: ['Ionique', 'Hydrogène', 'Covalente', 'Van der Waals'],
        answer: 1,
        explanation:
          'Les liaisons hydrogène entre les groupements C=O et N-H du squelette peptidique stabilisent les hélices α et feuillets β.',
      },
      {
        q: 'La dénaturation protéique est-elle toujours irréversible ?',
        type: 'vf',
        answer: false,
        explanation:
          'Certaines protéines peuvent se renaturer spontanément si les conditions redeviennent favorables (ex : RNase A).',
      },
      {
        q: 'La _____ est la séquence linéaire des acides aminés.',
        type: 'trou',
        answer: 'structure primaire',
        explanation:
          "La structure primaire correspond à l'enchaînement des acides aminés reliés par des liaisons peptidiques.",
      },
    ],
  },
  {
    id: 2,
    title: 'Management stratégique',
    subject: 'Management',
    year: 'M1',
    date: '2024-11-20',
    pages: 58,
    color: '#F59E0B',
    icon: '📊',
    progress: 45,
    summary:
      "Le management stratégique vise à définir et mettre en œuvre la stratégie d'une organisation pour atteindre ses objectifs à long terme. Il intègre l'analyse de l'environnement (PESTEL, Porter), le diagnostic interne (SWOT, chaîne de valeur) et la formulation de stratégies génériques (domination par les coûts, différenciation, focalisation).",
    keyPoints: [
      'PESTEL : Politique, Économique, Social, Technologique, Environnemental, Légal',
      '5 forces de Porter : concurrents, fournisseurs, clients, entrants, substituts',
      'Stratégies génériques de Porter : coûts, différenciation, focus',
      'Matrice BCG : vedettes, vaches à lait, dilemmes, poids morts',
      'Vision / Mission / Objectifs stratégiques',
    ],
    mnemonic:
      "Pour les 5 forces de Porter : 'Cinq Fournisseurs Clients Entrent Subtilement' → Concurrents, Fournisseurs, Clients, Entrants, Substituts",
    quiz: [
      {
        q: "Quelle matrice permet d'analyser le portefeuille d'activités ?",
        options: ['SWOT', 'BCG', 'PESTEL', 'McKinsey'],
        answer: 1,
        explanation:
          'La matrice BCG (Boston Consulting Group) classe les DAS selon leur part de marché relative et la croissance du marché.',
      },
      {
        q: 'La différenciation consiste à proposer un produit au prix le plus bas.',
        type: 'vf',
        answer: false,
        explanation:
          "La différenciation vise à rendre l'offre unique et valorisée par les clients, pas nécessairement la moins chère.",
      },
      {
        q: "L'analyse _____ étudie l'environnement macro-économique.",
        type: 'trou',
        answer: 'PESTEL',
        explanation:
          'PESTEL analyse les facteurs Politiques, Économiques, Sociaux, Technologiques, Environnementaux et Légaux.',
      },
    ],
  },
  {
    id: 3,
    title: 'Droit des contrats',
    subject: 'Droit',
    year: 'L3',
    date: '2024-11-25',
    pages: 35,
    color: '#10B981',
    icon: '⚖️',
    progress: 62,
    summary:
      'Le contrat est un accord de volontés entre deux ou plusieurs parties, créant des obligations juridiques. La validité du contrat suppose : le consentement (libre et éclairé), la capacité des parties, un contenu licite et certain. Le Code civil distingue les contrats synallagmatiques (obligations réciproques) et unilatéraux, nommés et innommés.',
    keyPoints: [
      '4 conditions de validité : consentement, capacité, objet licite, cause licite',
      'Vices du consentement : erreur, dol, violence',
      'Force obligatoire du contrat : res inter alios acta',
      'Nullité relative vs nullité absolue',
      'Résolution et résiliation du contrat',
    ],
    mnemonic:
      "Les 4 conditions de validité : 'Consentir Avec Objet Certain' → Consentement, sAges parties, Objet licite, Cause déterminée",
    quiz: [
      {
        q: 'Quel vice du consentement consiste en une manœuvre frauduleuse ?',
        options: ["L'erreur", 'La violence', 'Le dol', 'La lésion'],
        answer: 2,
        explanation:
          "Le dol consiste en des manœuvres frauduleuses destinées à tromper l'autre partie pour l'amener à contracter.",
      },
      {
        q: 'Un contrat synallagmatique crée des obligations à la charge des deux parties.',
        type: 'vf',
        answer: true,
        explanation:
          'Dans un contrat synallagmatique, les deux parties ont des obligations réciproques (ex : vente = payer le prix / livrer la chose).',
      },
      {
        q: "La _____ est une cause de nullité qui protège l'intérêt général.",
        type: 'trou',
        answer: 'nullité absolue',
        explanation:
          "La nullité absolue protège l'ordre public et peut être invoquée par tout intéressé, contrairement à la nullité relative.",
      },
    ],
  },
  {
    id: 4,
    title: 'Psychologie cognitive',
    subject: 'Psychologie',
    year: 'L2',
    date: '2024-12-01',
    pages: 49,
    color: '#EC4899',
    icon: '🧠',
    progress: 30,
    summary:
      "La psychologie cognitive étudie les processus mentaux : perception, attention, mémoire, langage, raisonnement et résolution de problèmes. Elle repose sur le paradigme du traitement de l'information, assimilant le cerveau à un système de traitement. Les modèles de mémoire distinguent mémoire sensorielle, de travail et à long terme.",
    keyPoints: [
      'Mémoire de travail : capacité limitée (7±2 éléments selon Miller)',
      'Mémoire à long terme : déclarative (épisodique, sémantique) et procédurale',
      'Biais cognitifs : heuristiques, effets de cadrage, ancrage',
      'Attention : sélective, divisée, soutenue',
      "Modèle d'Atkinson-Shiffrin : registre sensoriel → MCT → MLT",
    ],
    mnemonic:
      "Pour les types de mémoire LT : 'Déclarons Épisodiquement Sémantique Puis Procédons' → Déclarative (Épisodique + Sémantique) et Procédurale",
    quiz: [
      {
        q: 'Selon Miller, quelle est la capacité de la mémoire de travail ?',
        options: ['3±1', '5±1', '7±2', '10±3'],
        answer: 2,
        explanation:
          'George Miller a établi en 1956 que la mémoire de travail peut retenir 7 ± 2 éléments (chunks) simultanément.',
      },
      {
        q: 'La mémoire procédurale est une forme de mémoire déclarative.',
        type: 'vf',
        answer: false,
        explanation:
          'La mémoire procédurale (savoir-faire) est non-déclarative. La mémoire déclarative comprend les mémoires épisodique et sémantique.',
      },
      {
        q: "L'_____ est un biais cognitif lié au premier élément présenté.",
        type: 'trou',
        answer: 'ancrage',
        explanation:
          "L'effet d'ancrage est la tendance à trop s'appuyer sur la première information reçue lors de la prise de décision.",
      },
    ],
  },
];

const EXAM_RESOURCES = [
  {
    id: 1,
    title: 'Annales Biochimie L2 - 2023',
    subject: 'Biochimie',
    year: 'L2',
    type: 'Examen',
    date: '2023',
    pages: 8,
  },
  {
    id: 2,
    title: 'TD Enzymologie - L2 Biochimie',
    subject: 'Biochimie',
    year: 'L2',
    type: 'TD',
    date: '2023',
    pages: 12,
  },
  {
    id: 3,
    title: 'Partiel Management M1 - 2023',
    subject: 'Management',
    year: 'M1',
    type: 'Partiel',
    date: '2023',
    pages: 6,
  },
  {
    id: 4,
    title: 'Cas pratique Porter - M1',
    subject: 'Management',
    year: 'M1',
    type: 'Cas pratique',
    date: '2022',
    pages: 4,
  },
  {
    id: 5,
    title: 'Annales Droit des contrats - L3',
    subject: 'Droit',
    year: 'L3',
    type: 'Examen',
    date: '2023',
    pages: 10,
  },
  {
    id: 6,
    title: "Commentaire d'arrêt - L3 Droit",
    subject: 'Droit',
    year: 'L3',
    type: 'Méthodo',
    date: '2022',
    pages: 5,
  },
  {
    id: 7,
    title: 'Annales Psycho Cognitive - L2',
    subject: 'Psychologie',
    year: 'L2',
    type: 'Examen',
    date: '2023',
    pages: 9,
  },
  {
    id: 8,
    title: 'Fiches de révision Mémoire - L2',
    subject: 'Psychologie',
    year: 'L2',
    type: 'Fiches',
    date: '2023',
    pages: 15,
  },
];

const PLANS = [
  {
    name: 'Gratuit',
    price: '0€',
    period: '/mois',
    color: '#6B7280',
    features: [
      '3 cours importés',
      'Fiches niveau basique',
      '5 quiz par mois',
      'Accès limité annales',
    ],
    cta: 'Commencer gratuitement',
    highlight: false,
  },
  {
    name: 'Premium Étudiant',
    price: '9,99€',
    period: '/mois',
    color: '#6C63FF',
    features: [
      'Cours illimités',
      '3 niveaux de synthèse',
      'Quiz illimités',
      'Podcasts pédagogiques',
      'Moyens mnémotechniques',
      'Annales complètes',
      'Suivi de progression',
    ],
    cta: 'Essai gratuit 14 jours',
    highlight: true,
  },
  {
    name: 'Pro Réussite',
    price: '19,99€',
    period: '/mois',
    color: '#F59E0B',
    features: [
      'Tout Premium +',
      'Mini examens blancs',
      'Coaching IA personnalisé',
      'Corrections détaillées',
      'Export PDF/Audio',
      'Support prioritaire',
      'Accès famille (2 comptes)',
    ],
    cta: 'Choisir Pro',
    highlight: false,
  },
];

const VOICES = [
  {
    id: 'claire',
    name: 'Claire',
    desc: 'Voix féminine, claire et pédagogique',
    style: '🎙️',
  },
  {
    id: 'thomas',
    name: 'Thomas',
    desc: 'Voix masculine, dynamique et rythmée',
    style: '🎤',
  },
  {
    id: 'sofia',
    name: 'Sofia',
    desc: 'Voix féminine, douce et apaisante',
    style: '🎵',
  },
  {
    id: 'alex',
    name: 'Alex',
    desc: 'Voix neutre, professionnelle et précise',
    style: '📢',
  },
];

// ── Color utils ──
function hsl(h, s, l) {
  return `hsl(${h},${s}%,${l}%)`;
}
const ACCENT = '#6C63FF';
const ACCENT2 = '#F59E0B';
const SUCCESS = '#10B981';
const DANGER = '#EF4444';

// ── Components ──
function Badge({ children, color = ACCENT, small }) {
  return (
    <span
      style={{
        background: color + '18',
        color,
        border: `1px solid ${color}33`,
        borderRadius: 20,
        padding: small ? '2px 8px' : '4px 12px',
        fontSize: small ? 11 : 12,
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

function ProgressBar({ value, color = ACCENT, height = 6 }) {
  return (
    <div
      style={{
        background: '#f1f0ff',
        borderRadius: 99,
        height,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: '100%',
          background: color,
          borderRadius: 99,
          transition: 'width .6s ease',
        }}
      />
    </div>
  );
}

function Card({ children, style = {}, onClick, hover }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff',
        borderRadius: 16,
        border: '1px solid #ede9fe',
        padding: '20px 22px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all .2s',
        boxShadow:
          hov && hover ? '0 8px 32px #6c63ff18' : '0 2px 8px #6c63ff08',
        transform: hov && hover ? 'translateY(-2px)' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Btn({
  children,
  onClick,
  variant = 'primary',
  small,
  full,
  disabled,
  style: s = {},
}) {
  const [hov, setHov] = useState(false);
  const base = {
    border: 'none',
    borderRadius: 10,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 600,
    fontSize: small ? 13 : 14,
    transition: 'all .18s',
    padding: small ? '7px 16px' : '11px 22px',
    width: full ? '100%' : undefined,
    opacity: disabled ? 0.5 : 1,
    ...s,
  };
  const variants = {
    primary: { background: hov ? '#5a52e0' : ACCENT, color: '#fff' },
    secondary: {
      background: hov ? '#f3f0ff' : '#fff',
      color: ACCENT,
      border: `1.5px solid ${ACCENT}`,
    },
    ghost: { background: hov ? '#f5f5ff' : 'transparent', color: '#6b7280' },
    danger: { background: hov ? '#dc2626' : DANGER, color: '#fff' },
    success: { background: hov ? '#059669' : SUCCESS, color: '#fff' },
    amber: { background: hov ? '#d97706' : ACCENT2, color: '#fff' },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ ...base, ...(variants[variant] || variants.primary) }}
    >
      {children}
    </button>
  );
}

function Icon({ name, size = 18, color }) {
  const icons = {
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    book: 'M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z',
    brain:
      'M9.5 2A2.5 2.5 0 007 4.5v.5a2.5 2.5 0 01-2.5 2.5A2.5 2.5 0 002 10v4a2.5 2.5 0 002.5 2.5A2.5 2.5 0 007 19v.5A2.5 2.5 0 009.5 22h5a2.5 2.5 0 002.5-2.5V19a2.5 2.5 0 012.5-2.5A2.5 2.5 0 0022 14v-4a2.5 2.5 0 00-2.5-2.5A2.5 2.5 0 0117 4.5V4a2.5 2.5 0 00-2.5-2.5h-5z',
    mic: 'M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8',
    quiz: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    chart: 'M18 20V10M12 20V4M6 20v-6',
    star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    settings:
      'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z',
    user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
    archive: 'M21 8v13H3V8M23 3H1v5h22V3zM10 12h4',
    upload: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12',
    play: 'M5 3l14 9-14 9V3z',
    check: 'M20 6L9 17l-5-5',
    x: 'M18 6L6 18M6 6l12 12',
    arrow: 'M5 12h14M12 5l7 7-7 7',
    plus: 'M12 5v14M5 12h14',
    flash: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    trophy:
      'M8 21l4-4 4 4M6 9H3l3-7h12l3 7h-3c0 3.31-2.69 6-6 6s-6-2.69-6-6zM3 9a9 9 0 0018 0',
    time: 'M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zM12 6v6l4 2',
    bolt: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    price: 'M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6',
    pen: 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z',
  };
  const d = icons[name] || icons.home;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || 'currentColor'}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        flexShrink: 0,
      }}
    >
      <path d={d} />
    </svg>
  );
}

function Stat({ label, value, color = ACCENT, icon }) {
  return (
    <Card style={{ flex: 1, minWidth: 120 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            background: color + '18',
            borderRadius: 8,
            padding: 7,
            color,
          }}
        >
          <Icon name={icon} size={18} />
        </div>
        <span style={{ fontSize: 12, color: '#9ca3af', fontWeight: 500 }}>
          {label}
        </span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: '#1f2937' }}>
        {value}
      </div>
    </Card>
  );
}

// ── NAV ──
function Nav({ page, setPage, user }) {
  const links = [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'home' },
    { id: 'courses', label: 'Mes cours', icon: 'book' },
    { id: 'quiz', label: 'Quiz', icon: 'quiz' },
    { id: 'annales', label: 'Annales', icon: 'archive' },
    { id: 'pricing', label: 'Abonnements', icon: 'price' },
  ];
  return (
    <nav
      style={{
        width: 220,
        minHeight: '100vh',
        background: '#fff',
        borderRight: '1px solid #ede9fe',
        display: 'flex',
        flexDirection: 'column',
        padding: '0 0 16px',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          padding: '22px 20px 16px',
          borderBottom: '1px solid #f5f3ff',
          cursor: 'pointer',
        }}
        onClick={() => setPage('landing')}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 18 }}>✦</span>
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: 18,
              color: '#1f2937',
              letterSpacing: -0.5,
            }}
          >
            StudIA
          </span>
        </div>
        <div
          style={{
            fontSize: 11,
            color: '#9ca3af',
            marginTop: 4,
            marginLeft: 46,
          }}
        >
          IA pour réussir
        </div>
      </div>
      <div style={{ flex: 1, padding: '12px 10px' }}>
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => setPage(l.id)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 10,
              border: 'none',
              background: page === l.id ? '#f3f0ff' : 'transparent',
              color: page === l.id ? ACCENT : '#6b7280',
              fontWeight: page === l.id ? 600 : 500,
              fontSize: 14,
              cursor: 'pointer',
              marginBottom: 2,
              transition: 'all .15s',
              textAlign: 'left',
            }}
          >
            <Icon
              name={l.icon}
              size={17}
              color={page === l.id ? ACCENT : '#9ca3af'}
            />
            {l.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '12px 10px', borderTop: '1px solid #f5f3ff' }}>
        <button
          onClick={() => setPage('profile')}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 12px',
            borderRadius: 10,
            border: 'none',
            background: page === 'profile' ? '#f3f0ff' : 'transparent',
            cursor: 'pointer',
            transition: 'all .15s',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            {user?.name?.[0] || 'A'}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1f2937' }}>
              {user?.name || 'Alice Martin'}
            </div>
            <div style={{ fontSize: 11, color: '#9ca3af' }}>Premium ✦</div>
          </div>
        </button>
      </div>
    </nav>
  );
}

function Layout({ children, page, setPage, user }) {
  const noNav = ['landing', 'login', 'onboarding'].includes(page);
  if (noNav) return <div style={{ minHeight: '100vh' }}>{children}</div>;
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#faf9ff' }}>
      <Nav page={page} setPage={setPage} user={user} />
      <main
        style={{
          marginLeft: 220,
          flex: 1,
          padding: '32px 36px',
          minHeight: '100vh',
        }}
      >
        {children}
      </main>
    </div>
  );
}

// ── PAGES ──

function LandingPage({ setPage }) {
  const [heroHov, setHeroHov] = useState(false);
  const features = [
    {
      icon: 'upload',
      title: 'Import universel',
      desc: "PDF, DOCX, TXT, images, texte brut — chargez n'importe quel cours en quelques secondes.",
    },
    {
      icon: 'bolt',
      title: 'Fiches synthétiques',
      desc: '3 niveaux de synthèse générés par IA : essentiel, développé, complet.',
    },
    {
      icon: 'mic',
      title: 'Podcasts pédagogiques',
      desc: 'Transformez vos cours en podcasts avec choix du style de voix, du ton et du rythme.',
    },
    {
      icon: 'quiz',
      title: 'Quiz intelligents',
      desc: 'QCM, vrai/faux, textes à trous, flashcards et mini-examens notés sur 20.',
    },
    {
      icon: 'brain',
      title: 'Moyens mnémotechniques',
      desc: "L'IA génère des astuces mémoire sur mesure pour chaque notion clé.",
    },
    {
      icon: 'archive',
      title: 'Annales classées',
      desc: "Base d'examens et de sujets types organisés par matière et année d'étude.",
    },
  ];
  return (
    <div
      style={{
        fontFamily: "'Clash Display', system-ui, sans-serif",
        background: '#faf9ff',
        minHeight: '100vh',
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 60px',
          background: '#fff',
          borderBottom: '1px solid #ede9fe',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 18, color: '#fff' }}>✦</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 20, color: '#1f2937' }}>
            StudIA
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Btn variant="ghost" onClick={() => setPage('login')}>
            Connexion
          </Btn>
          <Btn onClick={() => setPage('onboarding')}>
            Commencer gratuitement →
          </Btn>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          padding: '80px 60px 60px',
          textAlign: 'center',
          maxWidth: 900,
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#f3f0ff',
            border: '1px solid #ddd6fe',
            borderRadius: 99,
            padding: '6px 16px',
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 13, color: ACCENT, fontWeight: 600 }}>
            ✦ Nouveau • IA pédagogique de nouvelle génération
          </span>
        </div>
        <h1
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: '#1f2937',
            lineHeight: 1.1,
            marginBottom: 20,
            letterSpacing: -2,
          }}
        >
          Révise plus vite,
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            retiens mieux.
          </span>
        </h1>
        <p
          style={{
            fontSize: 19,
            color: '#6b7280',
            lineHeight: 1.7,
            maxWidth: 620,
            margin: '0 auto 36px',
          }}
        >
          StudIA transforme tes cours en fiches, podcasts et quiz intelligents.
          L'IA travaille pour toi, tu te concentres sur la réussite.
        </p>
        <div
          style={{
            display: 'flex',
            gap: 14,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Btn
            onClick={() => setPage('onboarding')}
            style={{ padding: '14px 30px', fontSize: 16 }}
          >
            Essayer gratuitement — sans CB
          </Btn>
          <Btn
            variant="secondary"
            onClick={() => setPage('dashboard')}
            style={{ padding: '14px 30px', fontSize: 16 }}
          >
            Voir la démo →
          </Btn>
        </div>
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 14 }}>
          +12 000 étudiants • Noté 4.8/5 • Sans engagement
        </p>
      </section>

      {/* Mock dashboard preview */}
      <div style={{ padding: '0 40px 60px', maxWidth: 1000, margin: '0 auto' }}>
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            border: '1px solid #ede9fe',
            overflow: 'hidden',
            boxShadow: '0 20px 80px #6c63ff18',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg,#6C63FF,#8b5cf6)',
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {['#ff6b6b', '#ffd93d', '#6bcb77'].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: c,
                }}
              />
            ))}
            <span
              style={{
                color: 'rgba(255,255,255,.7)',
                fontSize: 13,
                marginLeft: 8,
              }}
            >
              studia.app — Tableau de bord
            </span>
          </div>
          <div
            style={{
              padding: 24,
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 12,
            }}
          >
            {[
              ['📚', '42', 'Cours importés'],
              ['🎯', '87%', 'Moyenne quiz'],
              ['⏱️', '24h', 'Temps de révision'],
              ['🏆', '12', 'Fiches créées'],
            ].map(([ic, v, l]) => (
              <div
                key={l}
                style={{
                  background: '#faf9ff',
                  borderRadius: 12,
                  padding: '16px',
                  textAlign: 'center',
                  border: '1px solid #ede9fe',
                }}
              >
                <div style={{ fontSize: 22 }}>{ic}</div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: '#1f2937',
                    marginTop: 4,
                  }}
                >
                  {v}
                </div>
                <div style={{ fontSize: 12, color: '#9ca3af' }}>{l}</div>
              </div>
            ))}
          </div>
          <div
            style={{
              padding: '0 24px 24px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
            }}
          >
            {DEMO_COURSES.slice(0, 2).map((c) => (
              <div
                key={c.id}
                style={{
                  background: '#faf9ff',
                  borderRadius: 12,
                  padding: 16,
                  border: '1px solid #ede9fe',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                  <div>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: '#1f2937',
                      }}
                    >
                      {c.title}
                    </div>
                    <Badge color={c.color} small>
                      {c.subject}
                    </Badge>
                  </div>
                </div>
                <ProgressBar value={c.progress} color={c.color} />
                <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>
                  {c.progress}% maîtrisé
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <section
        style={{
          padding: '60px',
          background: '#fff',
          borderTop: '1px solid #f5f3ff',
        }}
      >
        <h2
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: '#1f2937',
            textAlign: 'center',
            marginBottom: 8,
            letterSpacing: -1,
          }}
        >
          Tout ce dont tu as besoin pour réussir
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#9ca3af',
            marginBottom: 48,
            fontSize: 16,
          }}
        >
          Un assistant IA complet, conçu pour les étudiants du supérieur
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 20,
            maxWidth: 1000,
            margin: '0 auto',
          }}
        >
          {features.map((f) => (
            <Card key={f.title} hover>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: ACCENT + '12',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: ACCENT,
                  marginBottom: 14,
                }}
              >
                <Icon name={f.icon} size={22} />
              </div>
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: 16,
                  color: '#1f2937',
                  marginBottom: 6,
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Brand names */}
      <section style={{ padding: '50px 60px', background: '#faf9ff' }}>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: 16,
          }}
        >
          💡 Noms de marque suggérés pour ce produit
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {BRAND_NAMES.map((n, i) => (
            <span
              key={n}
              style={{
                background:
                  [ACCENT, '#F59E0B', '#10B981', '#EC4899', '#3B82F6'][i % 5] +
                  '18',
                color: [ACCENT, '#d97706', '#059669', '#db2777', '#2563eb'][
                  i % 5
                ],
                border: `1px solid ${
                  [ACCENT, '#F59E0B', '#10B981', '#EC4899', '#3B82F6'][i % 5]
                }33`,
                borderRadius: 20,
                padding: '6px 16px',
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {i === 0 ? '⭐ ' : ''}
              {n}
            </span>
          ))}
        </div>
        <p style={{ fontSize: 13, color: '#9ca3af', marginTop: 12 }}>
          Le nom retenu pour ce MVP est <strong>StudIA</strong> — clair,
          mémorisable et centré sur l'IA.
        </p>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: '30px 60px',
          background: '#1f2937',
          color: '#9ca3af',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 14 }}>✦</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 700 }}>StudIA</span>
        </div>
        <span style={{ fontSize: 13 }}>
          © 2025 StudIA • Révise mieux avec l'IA
        </span>
        <div style={{ display: 'flex', gap: 20, fontSize: 13 }}>
          <span style={{ cursor: 'pointer' }}>Confidentialité</span>
          <span style={{ cursor: 'pointer' }}>CGU</span>
          <span style={{ cursor: 'pointer' }}>Contact</span>
        </div>
      </footer>
    </div>
  );
}

function LoginPage({ setPage }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#f5f3ff 0%,#fff 50%,#fef3c7 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
            }}
          >
            <span style={{ fontSize: 26 }}>✦</span>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1f2937' }}>
            StudIA
          </h1>
          <p style={{ color: '#9ca3af', marginTop: 4 }}>
            {mode === 'login' ? 'Bon retour 👋' : 'Crée ton compte 🚀'}
          </p>
        </div>
        <Card style={{ padding: 32 }}>
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginBottom: 24,
              background: '#f5f3ff',
              borderRadius: 10,
              padding: 4,
            }}
          >
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 8,
                  border: 'none',
                  background: mode === m ? '#fff' : 'transparent',
                  color: mode === m ? ACCENT : '#9ca3af',
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all .15s',
                  boxShadow: mode === m ? '0 1px 4px #6c63ff18' : 'none',
                }}
              >
                {m === 'login' ? 'Connexion' : 'Inscription'}
              </button>
            ))}
          </div>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 6,
            }}
          >
            Adresse e-mail
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="prenom@etudiant.fr"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 10,
              border: '1.5px solid #ede9fe',
              fontSize: 14,
              marginBottom: 14,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 6,
            }}
          >
            Mot de passe
          </label>
          <input
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            type="password"
            placeholder="••••••••"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 10,
              border: '1.5px solid #ede9fe',
              fontSize: 14,
              marginBottom: 20,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <Btn
            full
            onClick={() => setPage('dashboard')}
            style={{ fontSize: 15, padding: '12px' }}
          >
            {mode === 'login' ? 'Se connecter →' : 'Créer mon compte →'}
          </Btn>
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <span style={{ fontSize: 13, color: '#9ca3af' }}>
              {mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà inscrit ? '}
              <button
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                style={{
                  color: ACCENT,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                {mode === 'login' ? "S'inscrire" : 'Se connecter'}
              </button>
            </span>
          </div>
          <div
            style={{
              marginTop: 20,
              padding: '14px',
              background: '#faf9ff',
              borderRadius: 10,
              border: '1px solid #ede9fe',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: 12, color: '#9ca3af' }}>
              🔒 Données protégées • Aucune CB requise • Supabase Auth
            </span>
          </div>
        </Card>
        <p style={{ textAlign: 'center', marginTop: 16 }}>
          <button
            onClick={() => setPage('landing')}
            style={{
              color: '#9ca3af',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            ← Retour à l'accueil
          </button>
        </p>
      </div>
    </div>
  );
}

function OnboardingPage({ setPage, setUser }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    level: '',
    subjects: [],
    goal: '',
    format: '',
  });
  const levels = [
    'Licence 1',
    'Licence 2',
    'Licence 3',
    'Master 1',
    'Master 2',
    'BTS/BUT',
    'Prépa',
    'Doctorat',
  ];
  const subjects = [
    'Biochimie',
    'Management',
    'Droit',
    'Psychologie',
    'Mathématiques',
    'Physique',
    'Médecine',
    'Économie',
    'Histoire',
    'Informatique',
    'Philosophie',
    'Langues',
  ];
  const goals = [
    {
      v: 'exam',
      label: 'Préparer un examen 🎓',
      desc: 'Révisions intensives avant les partiels',
    },
    {
      v: 'daily',
      label: 'Révision quotidienne 📅',
      desc: 'Consolider au fil des cours',
    },
    {
      v: 'speed',
      label: "Aller à l'essentiel ⚡",
      desc: 'Fiches ultra-synthétiques',
    },
    { v: 'deep', label: 'Approfondir 🔬', desc: 'Comprendre en profondeur' },
  ];
  const formats = [
    {
      v: 'fiche',
      label: 'Fiches textuelles 📄',
      desc: 'Résumés structurés à lire',
    },
    { v: 'podcast', label: 'Podcasts audio 🎧', desc: 'Réviser en écoutant' },
    {
      v: 'quiz',
      label: 'Quiz interactifs 🎯',
      desc: 'Apprendre par la pratique',
    },
    { v: 'mix', label: 'Mix complet 🌈', desc: 'Un peu de tout' },
  ];
  const steps = [
    {
      title: "Quel est ton niveau d'étude ?",
      subtitle: 'On adapte les contenus à ton cursus.',
    },
    {
      title: 'Quelles sont tes matières principales ?',
      subtitle: "Choisis jusqu'à 4 matières (tu pourras en ajouter plus tard).",
    },
    {
      title: 'Quel est ton objectif de révision ?',
      subtitle: "On personnalise ta stratégie d'apprentissage.",
    },
    {
      title: 'Quel format préfères-tu ?',
      subtitle: 'Choisis comment tu veux apprendre avec StudIA.',
    },
  ];
  const canNext = [
    !!data.level,
    data.subjects.length > 0,
    !!data.goal,
    !!data.format,
  ][step];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#faf9ff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div style={{ width: '100%', maxWidth: 580 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
            }}
          >
            <span style={{ fontSize: 22 }}>✦</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1f2937' }}>
            Personnalisation
          </h1>
        </div>
        {/* Progress */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
          {steps.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 99,
                background: i <= step ? ACCENT : '#ede9fe',
                transition: 'background .3s',
              }}
            />
          ))}
        </div>
        <Card style={{ padding: 32 }}>
          <p
            style={{
              fontSize: 12,
              color: ACCENT,
              fontWeight: 600,
              marginBottom: 6,
            }}
          >
            ÉTAPE {step + 1} / {steps.length}
          </p>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#1f2937',
              marginBottom: 6,
            }}
          >
            {steps[step].title}
          </h2>
          <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24 }}>
            {steps[step].subtitle}
          </p>

          {step === 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4,1fr)',
                gap: 8,
              }}
            >
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setData({ ...data, level: l })}
                  style={{
                    padding: '10px 8px',
                    borderRadius: 10,
                    border: `1.5px solid ${
                      data.level === l ? ACCENT : '#ede9fe'
                    }`,
                    background: data.level === l ? '#f3f0ff' : '#fff',
                    color: data.level === l ? ACCENT : '#374151',
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all .15s',
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
          {step === 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {subjects.map((s) => {
                const sel = data.subjects.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => {
                      if (sel)
                        setData({
                          ...data,
                          subjects: data.subjects.filter((x) => x !== s),
                        });
                      else if (data.subjects.length < 4)
                        setData({ ...data, subjects: [...data.subjects, s] });
                    }}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 20,
                      border: `1.5px solid ${sel ? ACCENT : '#ede9fe'}`,
                      background: sel ? '#f3f0ff' : '#fff',
                      color: sel ? ACCENT : '#374151',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer',
                      transition: 'all .15s',
                    }}
                  >
                    {sel ? '✓ ' : ''}
                    {s}
                  </button>
                );
              })}
            </div>
          )}
          {step === 2 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              {goals.map((g) => (
                <button
                  key={g.v}
                  onClick={() => setData({ ...data, goal: g.v })}
                  style={{
                    padding: '14px',
                    borderRadius: 12,
                    border: `1.5px solid ${
                      data.goal === g.v ? ACCENT : '#ede9fe'
                    }`,
                    background: data.goal === g.v ? '#f3f0ff' : '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all .15s',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: data.goal === g.v ? ACCENT : '#1f2937',
                      marginBottom: 4,
                    }}
                  >
                    {g.label}
                  </div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>{g.desc}</div>
                </button>
              ))}
            </div>
          )}
          {step === 3 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              {formats.map((f) => (
                <button
                  key={f.v}
                  onClick={() => setData({ ...data, format: f.v })}
                  style={{
                    padding: '14px',
                    borderRadius: 12,
                    border: `1.5px solid ${
                      data.format === f.v ? ACCENT : '#ede9fe'
                    }`,
                    background: data.format === f.v ? '#f3f0ff' : '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all .15s',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: data.format === f.v ? ACCENT : '#1f2937',
                      marginBottom: 4,
                    }}
                  >
                    {f.label}
                  </div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>{f.desc}</div>
                </button>
              ))}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 28,
            }}
          >
            <Btn
              variant="ghost"
              onClick={() =>
                step > 0 ? setStep((s) => s - 1) : setPage('login')
              }
            >
              {step === 0 ? 'Retour' : '← Précédent'}
            </Btn>
            <Btn
              disabled={!canNext}
              onClick={() => {
                if (step < 3) setStep((s) => s + 1);
                else {
                  setUser({ name: 'Alice Martin', ...data });
                  setPage('dashboard');
                }
              }}
            >
              {step === 3 ? 'Commencer StudIA ✦' : 'Suivant →'}
            </Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}

function DashboardPage({ setPage, setActiveCourse }) {
  const recent = DEMO_COURSES.slice(0, 3);
  const suggestions = [
    {
      text: "Tu n'as pas révisé Psychologie Cognitive depuis 3 jours",
      action: 'Reprendre',
      course: 4,
    },
    {
      text: 'Ton score en Droit des contrats est en dessous de 70%',
      action: 'Refaire le quiz',
      course: 3,
    },
    {
      text: 'Nouveau podcast disponible pour Biochimie',
      action: 'Écouter',
      course: 1,
    },
  ];
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#1f2937',
            marginBottom: 4,
          }}
        >
          Bonjour Alice 👋
        </h1>
        <p style={{ color: '#9ca3af', fontSize: 15 }}>
          Prête pour une session de révision ? Tu as 2 cours à revoir
          aujourd'hui.
        </p>
      </div>

      {/* Stats */}
      <div
        style={{ display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap' }}
      >
        <Stat label="Cours importés" value="4" icon="book" color={ACCENT} />
        <Stat label="Quiz terminés" value="12" icon="quiz" color="#F59E0B" />
        <Stat
          label="Moyenne générale"
          value="14,5/20"
          icon="star"
          color={SUCCESS}
        />
        <Stat label="Heures révisées" value="24h" icon="time" color="#EC4899" />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: 20,
          marginBottom: 20,
        }}
      >
        {/* Recent courses */}
        <Card>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1f2937' }}>
              📚 Reprendre où j'en étais
            </h2>
            <button
              onClick={() => setPage('courses')}
              style={{
                fontSize: 13,
                color: ACCENT,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Voir tout →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recent.map((c) => (
              <div
                key={c.id}
                onClick={() => {
                  setActiveCourse(c);
                  setPage('course-detail');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid #f5f3ff',
                  cursor: 'pointer',
                  background: '#faf9ff',
                  transition: 'all .15s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = '#f3f0ff')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = '#faf9ff')
                }
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: c.color + '18',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                  }}
                >
                  {c.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{ fontWeight: 600, fontSize: 14, color: '#1f2937' }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginTop: 4,
                    }}
                  >
                    <Badge color={c.color} small>
                      {c.subject}
                    </Badge>
                    <span style={{ fontSize: 12, color: '#9ca3af' }}>
                      {c.year}
                    </span>
                  </div>
                  <ProgressBar value={c.progress} color={c.color} height={5} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: c.color }}>
                  {c.progress}%
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Suggestions */}
        <Card>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#1f2937',
              marginBottom: 16,
            }}
          >
            💡 Suggestions IA
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {suggestions.map((s, i) => (
              <div
                key={i}
                style={{
                  padding: '12px',
                  background: '#faf9ff',
                  borderRadius: 10,
                  border: '1px solid #ede9fe',
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    color: '#374151',
                    marginBottom: 8,
                    lineHeight: 1.5,
                  }}
                >
                  {s.text}
                </p>
                <button
                  onClick={() => {
                    setActiveCourse(
                      DEMO_COURSES.find((c) => c.id === s.course)
                    );
                    setPage('course-detail');
                  }}
                  style={{
                    fontSize: 12,
                    color: ACCENT,
                    background: '#f3f0ff',
                    border: `1px solid ${ACCENT}33`,
                    borderRadius: 8,
                    padding: '5px 12px',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  {s.action} →
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Progress chart mock */}
      <Card>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: 16,
          }}
        >
          📈 Progression cette semaine
        </h2>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 12,
            height: 100,
          }}
        >
          {[30, 55, 42, 70, 65, 80, 90].map((v, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: v,
                  borderRadius: '6px 6px 0 0',
                  background: `linear-gradient(180deg,${ACCENT},#a78bfa)`,
                  opacity: 0.7 + i * 0.04,
                }}
              />
              <span style={{ fontSize: 11, color: '#9ca3af' }}>
                {['L', 'M', 'Me', 'J', 'V', 'Sa', 'Di'][i]}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CoursesPage({ setPage, setActiveCourse }) {
  const [view, setView] = useState('grid');
  const [filter, setFilter] = useState('all');
  const [showUpload, setShowUpload] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const subjects = ['all', 'Biochimie', 'Management', 'Droit', 'Psychologie'];
  const filtered =
    filter === 'all'
      ? DEMO_COURSES
      : DEMO_COURSES.filter((c) => c.subject === filter);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: '#1f2937',
              marginBottom: 4,
            }}
          >
            Mes cours
          </h1>
          <p style={{ color: '#9ca3af', fontSize: 14 }}>
            {DEMO_COURSES.length} cours importés
          </p>
        </div>
        <Btn onClick={() => setShowUpload(true)}>
          <Icon name="upload" size={16} /> Importer un cours
        </Btn>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.5)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setShowUpload(false)}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: 32,
              width: 480,
              maxWidth: '90vw',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#1f2937',
                marginBottom: 4,
              }}
            >
              📚 Importer un cours
            </h2>
            <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 20 }}>
              PDF, DOCX, TXT, images, texte brut
            </p>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={() => setDragOver(false)}
              style={{
                border: `2px dashed ${dragOver ? ACCENT : '#ede9fe'}`,
                borderRadius: 14,
                padding: '40px 20px',
                textAlign: 'center',
                background: dragOver ? '#f3f0ff' : '#faf9ff',
                transition: 'all .2s',
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>☁️</div>
              <p style={{ fontWeight: 600, color: '#374151', marginBottom: 4 }}>
                Glisse-dépose tes fichiers ici
              </p>
              <p style={{ fontSize: 13, color: '#9ca3af' }}>ou</p>
              <Btn variant="secondary" style={{ marginTop: 8 }}>
                Parcourir les fichiers
              </Btn>
            </div>
            <div
              style={{
                background: '#faf9ff',
                borderRadius: 10,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <p style={{ fontSize: 13, color: '#9ca3af' }}>
                Formats supportés :{' '}
                <strong style={{ color: '#374151' }}>
                  PDF, DOCX, TXT, JPG, PNG, texte brut
                </strong>
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Btn variant="ghost" onClick={() => setShowUpload(false)} full>
                Annuler
              </Btn>
              <Btn full onClick={() => setShowUpload(false)}>
                Analyser avec l'IA ✦
              </Btn>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}
      >
        {subjects.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '7px 16px',
              borderRadius: 20,
              border: `1.5px solid ${filter === s ? ACCENT : '#ede9fe'}`,
              background: filter === s ? '#f3f0ff' : '#fff',
              color: filter === s ? ACCENT : '#6b7280',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {s === 'all' ? 'Tous les cours' : s}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2,1fr)',
          gap: 16,
        }}
      >
        {filtered.map((c) => (
          <Card
            key={c.id}
            hover
            onClick={() => {
              setActiveCourse(c);
              setPage('course-detail');
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: c.color + '18',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                {c.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 15,
                      color: '#1f2937',
                      marginBottom: 6,
                    }}
                  >
                    {c.title}
                  </h3>
                  <span
                    style={{
                      fontSize: 12,
                      color: '#9ca3af',
                      whiteSpace: 'nowrap',
                      marginLeft: 8,
                    }}
                  >
                    {c.pages} pages
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <Badge color={c.color} small>
                    {c.subject}
                  </Badge>
                  <Badge color="#9ca3af" small>
                    {c.year}
                  </Badge>
                  <Badge color="#9ca3af" small>
                    {c.date}
                  </Badge>
                </div>
                <ProgressBar value={c.progress} color={c.color} />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 6,
                  }}
                >
                  <span style={{ fontSize: 12, color: '#9ca3af' }}>
                    Maîtrise : {c.progress}%
                  </span>
                  <span
                    style={{ fontSize: 12, color: c.color, fontWeight: 600 }}
                  >
                    → Ouvrir
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CourseDetailPage({ course, setPage }) {
  const [tab, setTab] = useState('fiche');
  const [summaryLevel, setSummaryLevel] = useState(1);
  const tabs = [
    { id: 'fiche', label: '📄 Fiche', icon: 'pen' },
    { id: 'podcast', label: '🎧 Podcast', icon: 'mic' },
    { id: 'quiz', label: '🎯 Quiz', icon: 'quiz' },
    { id: 'mnemonic', label: '🧠 Mnémo', icon: 'brain' },
  ];
  if (!course) return <div>Aucun cours sélectionné.</div>;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 24,
        }}
      >
        <button
          onClick={() => setPage('courses')}
          style={{
            background: '#f3f0ff',
            border: 'none',
            borderRadius: 10,
            padding: '8px 14px',
            color: ACCENT,
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          ← Retour
        </button>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: course.color + '18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
        >
          {course.icon}
        </div>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1f2937' }}>
            {course.title}
          </h1>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge color={course.color}>{course.subject}</Badge>
            <Badge color="#9ca3af">{course.year}</Badge>
            <Badge color={SUCCESS}>{course.progress}% maîtrisé</Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          marginBottom: 24,
          background: '#f5f3ff',
          borderRadius: 12,
          padding: 4,
          width: 'fit-content',
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '9px 18px',
              borderRadius: 9,
              border: 'none',
              background: tab === t.id ? '#fff' : 'transparent',
              color: tab === t.id ? ACCENT : '#6b7280',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              transition: 'all .15s',
              boxShadow: tab === t.id ? '0 1px 4px #6c63ff18' : 'none',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'fiche' && (
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}
        >
          <div>
            <Card style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 16,
                }}
              >
                <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1f2937' }}>
                  📝 Niveau de synthèse
                </h2>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { v: 1, l: 'Essentiel' },
                    { v: 2, l: 'Développé' },
                    { v: 3, l: 'Complet' },
                  ].map((lv) => (
                    <button
                      key={lv.v}
                      onClick={() => setSummaryLevel(lv.v)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 20,
                        border: `1.5px solid ${
                          summaryLevel === lv.v ? ACCENT : '#ede9fe'
                        }`,
                        background: summaryLevel === lv.v ? '#f3f0ff' : '#fff',
                        color: summaryLevel === lv.v ? ACCENT : '#6b7280',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {lv.l}
                    </button>
                  ))}
                </div>
              </div>
              <div
                style={{
                  background: '#faf9ff',
                  borderRadius: 12,
                  padding: 18,
                  border: '1px solid #ede9fe',
                }}
              >
                <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.8 }}>
                  {course.summary}
                </p>
              </div>
            </Card>
            <Card>
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#1f2937',
                  marginBottom: 14,
                }}
              >
                🔑 Points clés
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {course.keyPoints.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '10px 12px',
                      background: '#faf9ff',
                      borderRadius: 10,
                      border: '1px solid #f5f3ff',
                    }}
                  >
                    <span
                      style={{
                        background: ACCENT + '18',
                        color: ACCENT,
                        borderRadius: '50%',
                        width: 22,
                        height: 22,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        color: '#374151',
                        lineHeight: 1.5,
                      }}
                    >
                      {p}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Card style={{ marginBottom: 16 }}>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#1f2937',
                  marginBottom: 10,
                }}
              >
                ⚡ Actions rapides
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Btn
                  full
                  variant="secondary"
                  onClick={() => setPage('quiz')}
                  small
                >
                  🎯 Faire le quiz
                </Btn>
                <Btn full variant="ghost" small>
                  🎧 Écouter le podcast
                </Btn>
                <Btn full variant="ghost" small>
                  📥 Exporter la fiche
                </Btn>
              </div>
            </Card>
            <Card>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#1f2937',
                  marginBottom: 10,
                }}
              >
                📊 Statistiques
              </h3>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                {[
                  ['Révisions', '3'],
                  ['Score moyen', '14/20'],
                  ['Temps passé', '2h30'],
                  ['Dernière révision', 'Il y a 2j'],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    style={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <span style={{ fontSize: 13, color: '#9ca3af' }}>{l}</span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: '#1f2937',
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'podcast' && <PodcastTab course={course} />}
      {tab === 'quiz' && <QuizTab course={course} setPage={setPage} />}
      {tab === 'mnemonic' && (
        <Card>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#1f2937',
              marginBottom: 14,
            }}
          >
            🧠 Moyen mnémotechnique
          </h2>
          <div
            style={{
              background: 'linear-gradient(135deg,#f3f0ff,#fef3c7)',
              borderRadius: 14,
              padding: 20,
              border: '1px solid #ede9fe',
            }}
          >
            <p
              style={{
                fontSize: 15,
                color: '#374151',
                lineHeight: 1.8,
                fontStyle: 'italic',
              }}
            >
              "{course.mnemonic}"
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <h3
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: '#1f2937',
                marginBottom: 10,
              }}
            >
              Conseils personnalisés IA
            </h3>
            {[
              'Révise ce chapitre 2h avant de dormir pour consolider en MLT.',
              'Crée des associations visuelles pour chaque point clé.',
              'Teste-toi sans regarder tes notes dans 24h.',
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 10,
                  padding: '10px',
                  background: '#faf9ff',
                  borderRadius: 10,
                  marginBottom: 8,
                  border: '1px solid #ede9fe',
                }}
              >
                <span style={{ fontSize: 16 }}>{'💡🔄🎯'[i]}</span>
                <span style={{ fontSize: 13, color: '#374151' }}>{t}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function PodcastTab({ course }) {
  const [voice, setVoice] = useState('claire');
  const [tone, setTone] = useState('pedagogique');
  const [speed, setSpeed] = useState('normal');
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generated, setGenerated] = useState(false);

  const tones = [
    { v: 'pedagogique', l: 'Pédagogique' },
    { v: 'conversationnel', l: 'Conversationnel' },
    { v: 'dynamique', l: 'Dynamique' },
    { v: 'apaisant', l: 'Apaisant' },
  ];
  const speeds = [
    { v: 'lent', l: 'Lent 0.75x' },
    { v: 'normal', l: 'Normal 1x' },
    { v: 'rapide', l: 'Rapide 1.25x' },
    { v: 'tresrapide', l: 'Rapide 1.5x' },
  ];

  useEffect(() => {
    let t;
    if (playing) {
      t = setInterval(
        () =>
          setProgress((p) => {
            if (p >= 100) {
              setPlaying(false);
              return 0;
            }
            return p + 0.5;
          }),
        150
      );
    }
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      <Card>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: 16,
          }}
        >
          🎙️ Paramètres du podcast
        </h2>
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 8,
            }}
          >
            Voix (fictive)
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {VOICES.map((v) => (
              <button
                key={v.id}
                onClick={() => setVoice(v.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: `1.5px solid ${voice === v.id ? ACCENT : '#ede9fe'}`,
                  background: voice === v.id ? '#f3f0ff' : '#fff',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 20 }}>{v.style}</span>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: voice === v.id ? ACCENT : '#1f2937',
                    }}
                  >
                    {v.name}
                  </div>
                  <div style={{ fontSize: 11, color: '#9ca3af' }}>{v.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 8,
            }}
          >
            Ton
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tones.map((t) => (
              <button
                key={t.v}
                onClick={() => setTone(t.v)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: `1.5px solid ${tone === t.v ? ACCENT : '#ede9fe'}`,
                  background: tone === t.v ? '#f3f0ff' : '#fff',
                  color: tone === t.v ? ACCENT : '#6b7280',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {t.l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 8,
            }}
          >
            Vitesse
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {speeds.map((s) => (
              <button
                key={s.v}
                onClick={() => setSpeed(s.v)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: `1.5px solid ${speed === s.v ? ACCENT : '#ede9fe'}`,
                  background: speed === s.v ? '#f3f0ff' : '#fff',
                  color: speed === s.v ? ACCENT : '#6b7280',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {s.l}
              </button>
            ))}
          </div>
        </div>
        <Btn full onClick={() => setGenerated(true)}>
          ✦ Générer le podcast
        </Btn>
        <p
          style={{
            fontSize: 11,
            color: '#9ca3af',
            marginTop: 8,
            textAlign: 'center',
          }}
        >
          Voix fictives synthétiques uniquement — aucune voix de célébrité
        </p>
      </Card>
      <Card>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: 16,
          }}
        >
          🎧 Lecteur
        </h2>
        {generated ? (
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg,#f3f0ff,#faf9ff)',
                borderRadius: 14,
                padding: 20,
                marginBottom: 16,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 8 }}>{course.icon}</div>
              <div
                style={{ fontWeight: 700, color: '#1f2937', marginBottom: 4 }}
              >
                {course.title}
              </div>
              <div style={{ fontSize: 13, color: '#9ca3af' }}>
                Voix : {VOICES.find((v) => v.id === voice)?.name} •{' '}
                {tones.find((t) => t.v === tone)?.l}
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <ProgressBar value={progress} color={ACCENT} height={8} />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 4,
                }}
              >
                <span style={{ fontSize: 12, color: '#9ca3af' }}>
                  {Math.floor((progress * 18) / 100)}:
                  {String(
                    Math.floor((((progress * 18) / 100) % 1) * 60)
                  ).padStart(2, '0')}
                </span>
                <span style={{ fontSize: 12, color: '#9ca3af' }}>18:00</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              <button
                onClick={() => setProgress((p) => Math.max(0, p - 5))}
                style={{
                  background: '#f3f0ff',
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 16px',
                  cursor: 'pointer',
                  fontSize: 16,
                }}
              >
                ⏮
              </button>
              <button
                onClick={() => setPlaying((p) => !p)}
                style={{
                  background: ACCENT,
                  border: 'none',
                  borderRadius: 12,
                  padding: '12px 20px',
                  cursor: 'pointer',
                  fontSize: 18,
                  color: '#fff',
                }}
              >
                {playing ? '⏸' : '▶'}
              </button>
              <button
                onClick={() => setProgress((p) => Math.min(100, p + 5))}
                style={{
                  background: '#f3f0ff',
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 16px',
                  cursor: 'pointer',
                  fontSize: 16,
                }}
              >
                ⏭
              </button>
            </div>
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#9ca3af',
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎙️</div>
            <p style={{ fontSize: 14 }}>
              Configure et génère ton podcast
              <br />
              pour l'écouter ici.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}

function QuizTab({ course, setPage }) {
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [trou, setTrou] = useState('');
  const [showResults, setShowResults] = useState(false);
  const qs = course.quiz;
  const q = qs[qIndex];

  if (showResults) {
    const score = qs.filter((q, i) => {
      const a = answers[i];
      if (q.type === 'vf') return a === q.answer;
      if (q.type === 'trou')
        return a?.toLowerCase().trim() === q.answer.toLowerCase();
      return a === q.answer;
    }).length;
    const note = Math.round((score / qs.length) * 20);
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>
            {note >= 14 ? '🏆' : note >= 10 ? '🎯' : '📚'}
          </div>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: '#1f2937',
              marginBottom: 4,
            }}
          >
            <span
              style={{
                color: note >= 14 ? SUCCESS : note >= 10 ? ACCENT2 : DANGER,
              }}
            >
              {note}
            </span>
            /20
          </h2>
          <p style={{ color: '#6b7280', marginBottom: 24 }}>
            {score}/{qs.length} bonne{score > 1 ? 's' : ''} réponse
            {score > 1 ? 's' : ''}
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              textAlign: 'left',
              maxWidth: 500,
              margin: '0 auto 24px',
            }}
          >
            {qs.map((q, i) => {
              const a = answers[i];
              let correct =
                q.type === 'vf'
                  ? a === q.answer
                  : q.type === 'trou'
                  ? a?.toLowerCase().trim() === q.answer.toLowerCase()
                  : a === q.answer;
              return (
                <div
                  key={i}
                  style={{
                    padding: '14px',
                    borderRadius: 12,
                    border: `1.5px solid ${correct ? SUCCESS : DANGER}22`,
                    background: correct ? '#f0fdf4' : '#fff1f2',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ fontSize: 16 }}>
                      {correct ? '✅' : '❌'}
                    </span>
                    <div>
                      <p
                        style={{
                          fontWeight: 600,
                          fontSize: 14,
                          color: '#1f2937',
                          marginBottom: 4,
                        }}
                      >
                        {q.q}
                      </p>
                      <p
                        style={{
                          fontSize: 13,
                          color: correct ? '#059669' : '#dc2626',
                        }}
                      >
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <Btn
            onClick={() => {
              setQIndex(0);
              setAnswers({});
              setTrou('');
              setShowResults(false);
            }}
          >
            Recommencer le quiz
          </Btn>
        </div>
      </Card>
    );
  }

  return (
    <Card style={{ maxWidth: 600 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div>
          <span style={{ fontSize: 12, color: '#9ca3af', fontWeight: 600 }}>
            QUESTION {qIndex + 1} / {qs.length}
          </span>
          <div style={{ display: 'inline-block', marginLeft: 8 }}>
            <Badge
              color={
                q.type === 'vf'
                  ? '#F59E0B'
                  : q.type === 'trou'
                  ? '#10B981'
                  : ACCENT
              }
              small
            >
              {q.type === 'vf'
                ? 'Vrai / Faux'
                : q.type === 'trou'
                ? 'Texte à trous'
                : 'QCM'}
            </Badge>
          </div>
        </div>
        <ProgressBar value={(qIndex / qs.length) * 100} color={ACCENT} />
      </div>
      <h2
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#1f2937',
          marginBottom: 20,
          lineHeight: 1.4,
        }}
      >
        {q.q}
      </h2>

      {q.type === 'vf' && (
        <div style={{ display: 'flex', gap: 12 }}>
          {[true, false].map((v) => (
            <button
              key={String(v)}
              onClick={() => setAnswers({ ...answers, [qIndex]: v })}
              style={{
                flex: 1,
                padding: '16px',
                borderRadius: 12,
                border: `2px solid ${
                  answers[qIndex] === v ? (v ? SUCCESS : DANGER) : '#ede9fe'
                }`,
                background:
                  answers[qIndex] === v ? (v ? '#f0fdf4' : '#fff1f2') : '#fff',
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer',
                color:
                  answers[qIndex] === v ? (v ? SUCCESS : DANGER) : '#374151',
                transition: 'all .15s',
              }}
            >
              {v ? '✅ Vrai' : '❌ Faux'}
            </button>
          ))}
        </div>
      )}
      {q.type === 'trou' && (
        <div>
          <p style={{ fontSize: 14, color: '#9ca3af', marginBottom: 10 }}>
            Complète la phrase avec le mot manquant :
          </p>
          <input
            value={trou}
            onChange={(e) => {
              setTrou(e.target.value);
              setAnswers({ ...answers, [qIndex]: e.target.value });
            }}
            placeholder="Votre réponse..."
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 12,
              border: '1.5px solid #ede9fe',
              fontSize: 15,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>
      )}
      {!q.type && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAnswers({ ...answers, [qIndex]: i })}
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                border: `1.5px solid ${
                  answers[qIndex] === i ? ACCENT : '#ede9fe'
                }`,
                background: answers[qIndex] === i ? '#f3f0ff' : '#fff',
                color: answers[qIndex] === i ? ACCENT : '#374151',
                fontWeight: answers[qIndex] === i ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all .15s',
              }}
            >
              <span
                style={{ color: '#9ca3af', marginRight: 10, fontWeight: 600 }}
              >
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          ))}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 24,
        }}
      >
        <Btn
          variant="ghost"
          onClick={() => qIndex > 0 && setQIndex((q) => q - 1)}
          disabled={qIndex === 0}
        >
          ← Précédent
        </Btn>
        <Btn
          disabled={answers[qIndex] === undefined}
          onClick={() => {
            if (qIndex < qs.length - 1) setQIndex((q) => q + 1);
            else setShowResults(true);
          }}
        >
          {qIndex < qs.length - 1 ? 'Suivant →' : 'Voir mes résultats'}
        </Btn>
      </div>
    </Card>
  );
}

function AnnalesPage() {
  const [subject, setSubject] = useState('all');
  const [year, setYear] = useState('all');
  const subjects = ['all', 'Biochimie', 'Management', 'Droit', 'Psychologie'];
  const years = ['all', 'L1', 'L2', 'L3', 'M1', 'M2'];
  const filtered = EXAM_RESOURCES.filter(
    (r) =>
      (subject === 'all' || r.subject === subject) &&
      (year === 'all' || r.year === year)
  );
  const typeColors = {
    Examen: DANGER,
    TD: '#3B82F6',
    Partiel: '#F59E0B',
    'Cas pratique': SUCCESS,
    Méthodo: '#8B5CF6',
    Fiches: '#EC4899',
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#1f2937',
            marginBottom: 4,
          }}
        >
          📚 Annales & Ressources
        </h1>
        <p style={{ color: '#9ca3af', fontSize: 14 }}>
          {EXAM_RESOURCES.length} ressources disponibles, classées par matière
          et année
        </p>
      </div>
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#374151',
            alignSelf: 'center',
          }}
        >
          Matière :
        </span>
        {subjects.map((s) => (
          <button
            key={s}
            onClick={() => setSubject(s)}
            style={{
              padding: '5px 14px',
              borderRadius: 20,
              border: `1.5px solid ${subject === s ? ACCENT : '#ede9fe'}`,
              background: subject === s ? '#f3f0ff' : '#fff',
              color: subject === s ? ACCENT : '#6b7280',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {s === 'all' ? 'Toutes' : s}
          </button>
        ))}
      </div>
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#374151',
            alignSelf: 'center',
          }}
        >
          Niveau :
        </span>
        {years.map((y) => (
          <button
            key={y}
            onClick={() => setYear(y)}
            style={{
              padding: '5px 14px',
              borderRadius: 20,
              border: `1.5px solid ${year === y ? ACCENT2 : '#ede9fe'}`,
              background: year === y ? '#fef3c7' : '#fff',
              color: year === y ? '#d97706' : '#6b7280',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {y === 'all' ? 'Tous niveaux' : y}
          </button>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2,1fr)',
          gap: 14,
        }}
      >
        {filtered.map((r) => (
          <Card key={r.id} hover>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ fontSize: 28 }}>📄</div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#1f2937',
                    marginBottom: 8,
                  }}
                >
                  {r.title}
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 6,
                    flexWrap: 'wrap',
                    marginBottom: 10,
                  }}
                >
                  <Badge color={typeColors[r.type] || ACCENT} small>
                    {r.type}
                  </Badge>
                  <Badge color="#9ca3af" small>
                    {r.year} • {r.date}
                  </Badge>
                  <Badge color="#9ca3af" small>
                    {r.pages} pages
                  </Badge>
                </div>
                <Btn variant="secondary" small>
                  Télécharger →
                </Btn>
              </div>
            </div>
          </Card>
        ))}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
          <div style={{ fontSize: 48 }}>🔍</div>
          <p style={{ marginTop: 12 }}>Aucune ressource pour ces filtres.</p>
        </div>
      )}
    </div>
  );
}

function PricingPage({ setPage }) {
  const [annual, setAnnual] = useState(false);
  return (
    <div>
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: '#1f2937',
            marginBottom: 8,
            letterSpacing: -1,
          }}
        >
          Choisis ton plan
        </h1>
        <p style={{ color: '#9ca3af', fontSize: 16, marginBottom: 20 }}>
          Simple, transparent, sans engagement. Change ou annule à tout moment.
        </p>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#f5f3ff',
            padding: '6px 16px',
            borderRadius: 99,
          }}
        >
          <span
            style={{
              fontSize: 13,
              color: annual ? '#9ca3af' : ACCENT,
              fontWeight: 600,
            }}
          >
            Mensuel
          </span>
          <div
            onClick={() => setAnnual((a) => !a)}
            style={{
              width: 44,
              height: 24,
              background: annual ? ACCENT : '#ddd6fe',
              borderRadius: 99,
              position: 'relative',
              cursor: 'pointer',
              transition: 'background .2s',
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: '#fff',
                borderRadius: '50%',
                position: 'absolute',
                top: 3,
                left: annual ? 23 : 3,
                transition: 'left .2s',
              }}
            />
          </div>
          <span
            style={{
              fontSize: 13,
              color: annual ? ACCENT : '#9ca3af',
              fontWeight: 600,
            }}
          >
            Annuel{' '}
            <Badge color={SUCCESS} small>
              -20%
            </Badge>
          </span>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 20,
        }}
      >
        {PLANS.map((p) => (
          <Card
            key={p.name}
            style={{
              border: p.highlight ? `2px solid ${ACCENT}` : '1px solid #ede9fe',
              position: 'relative',
            }}
          >
            {p.highlight && (
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: ACCENT,
                  color: '#fff',
                  borderRadius: 99,
                  padding: '4px 16px',
                  fontSize: 12,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                ⭐ Le plus populaire
              </div>
            )}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: p.color + '18',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: p.color,
                marginBottom: 16,
                fontSize: 20,
              }}
            >
              {p.name === 'Gratuit'
                ? '🎁'
                : p.name.includes('Premium')
                ? '⚡'
                : '🏆'}
            </div>
            <h2
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: '#1f2937',
                marginBottom: 4,
              }}
            >
              {p.name}
            </h2>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: p.color }}>
                {annual && p.price !== '0€'
                  ? (parseFloat(p.price) * 0.8).toFixed(2).replace('.', ',') +
                    '€'
                  : p.price}
              </span>
              <span style={{ fontSize: 14, color: '#9ca3af' }}>{p.period}</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginBottom: 24,
              }}
            >
              {p.features.map((f) => (
                <div
                  key={f}
                  style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}
                >
                  <span style={{ color: SUCCESS, fontSize: 14, flexShrink: 0 }}>
                    ✓
                  </span>
                  <span style={{ fontSize: 13, color: '#374151' }}>{f}</span>
                </div>
              ))}
            </div>
            <Btn
              full
              variant={p.highlight ? 'primary' : 'secondary'}
              onClick={() => setPage('onboarding')}
            >
              {p.cta}
            </Btn>
          </Card>
        ))}
      </div>
      <div
        style={{
          marginTop: 32,
          background: '#faf9ff',
          borderRadius: 16,
          padding: 24,
          border: '1px solid #ede9fe',
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 16,
          textAlign: 'center',
        }}
      >
        {[
          ['🔒 Paiement sécurisé', 'Stripe • HTTPS'],
          ['🔄 Sans engagement', 'Résiliation à tout moment'],
          ['🧑‍🎓 Tarif étudiant', 'Carte étudiant acceptée'],
        ].map(([t, s]) => (
          <div key={t}>
            <div style={{ fontWeight: 700, color: '#1f2937', marginBottom: 4 }}>
              {t}
            </div>
            <div style={{ fontSize: 13, color: '#9ca3af' }}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePage({ user }) {
  const [name, setName] = useState(user?.name || 'Alice Martin');
  const [notifs, setNotifs] = useState(true);
  const [darkmode, setDarkmode] = useState(false);

  return (
    <div>
      <h1
        style={{
          fontSize: 26,
          fontWeight: 800,
          color: '#1f2937',
          marginBottom: 24,
        }}
      >
        Mon profil
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#1f2937',
              marginBottom: 16,
            }}
          >
            👤 Informations
          </h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#6C63FF,#a78bfa)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {name[0]}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#1f2937' }}>
                {name}
              </div>
              <Badge color={ACCENT}>Premium ✦</Badge>
            </div>
          </div>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 6,
            }}
          >
            Nom complet
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 10,
              border: '1.5px solid #ede9fe',
              fontSize: 14,
              marginBottom: 12,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              display: 'block',
              marginBottom: 6,
            }}
          >
            Email
          </label>
          <input
            defaultValue="alice@etudiant.fr"
            type="email"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 10,
              border: '1.5px solid #ede9fe',
              fontSize: 14,
              marginBottom: 16,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <Btn>Enregistrer les modifications</Btn>
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: '#1f2937',
                marginBottom: 16,
              }}
            >
              🎓 Mon cursus
            </h2>
            {[
              ['Niveau', user?.level || 'Licence 2'],
              [
                'Matières',
                (user?.subjects || ['Biochimie', 'Psychologie']).join(', '),
              ],
              ['Objectif', user?.goal || 'Révision quotidienne'],
              ['Format préféré', user?.format || 'Mix complet'],
            ].map(([l, v]) => (
              <div
                key={l}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid #f5f3ff',
                }}
              >
                <span style={{ fontSize: 13, color: '#9ca3af' }}>{l}</span>
                <span
                  style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}
                >
                  {v}
                </span>
              </div>
            ))}
          </Card>
          <Card>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: '#1f2937',
                marginBottom: 16,
              }}
            >
              ⚙️ Préférences
            </h2>
            {[
              ['Notifications push', notifs, setNotifs],
              ['Mode sombre', darkmode, setDarkmode],
            ].map(([l, v, sv]) => (
              <div
                key={l}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid #f5f3ff',
                }}
              >
                <span style={{ fontSize: 14, color: '#374151' }}>{l}</span>
                <div
                  onClick={() => sv((x) => !x)}
                  style={{
                    width: 40,
                    height: 22,
                    background: v ? ACCENT : '#e5e7eb',
                    borderRadius: 99,
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background .2s',
                  }}
                >
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      background: '#fff',
                      borderRadius: '50%',
                      position: 'absolute',
                      top: 3,
                      left: v ? 21 : 3,
                      transition: 'left .2s',
                    }}
                  />
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: '#1f2937',
                marginBottom: 12,
              }}
            >
              🏆 Abonnement actuel
            </h2>
            <div
              style={{
                background: 'linear-gradient(135deg,#f3f0ff,#faf9ff)',
                borderRadius: 12,
                padding: 16,
                border: '1px solid #ede9fe',
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 18,
                  color: ACCENT,
                  marginBottom: 4,
                }}
              >
                Premium Étudiant
              </div>
              <div style={{ fontSize: 13, color: '#9ca3af' }}>
                9,99€/mois • Renouvellement le 15/01/2025
              </div>
            </div>
            <Btn variant="secondary" full style={{ marginTop: 12 }}>
              Gérer mon abonnement
            </Btn>
          </Card>
        </div>
      </div>

      {/* Supabase schema info */}
      <Card style={{ marginTop: 20 }}>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: 12,
          }}
        >
          🗄️ Architecture Supabase (pour les développeurs)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 8,
          }}
        >
          {[
            'profiles',
            'subjects',
            'courses',
            'summaries',
            'podcasts',
            'quizzes',
            'quiz_attempts',
            'mnemonic_tips',
            'exam_resources',
            'subscriptions',
          ].map((t) => (
            <div
              key={t}
              style={{
                background: '#1f2937',
                color: '#a78bfa',
                borderRadius: 8,
                padding: '8px 12px',
                fontSize: 12,
                fontFamily: 'monospace',
                fontWeight: 600,
              }}
            >
              📋 {t}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 10 }}>
          Auth Supabase • Storage pour les PDF/DOCX/audio • Row Level Security
          (RLS) activé • Edge Functions pour la génération IA
        </p>
      </Card>
    </div>
  );
}

// ── APP ROOT ──
export default function App() {
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [activeCourse, setActiveCourse] = useState(null);

  const renderPage = () => {
    switch (page) {
      case 'landing':
        return <LandingPage setPage={setPage} />;
      case 'login':
        return <LoginPage setPage={setPage} />;
      case 'onboarding':
        return <OnboardingPage setPage={setPage} setUser={setUser} />;
      case 'dashboard':
        return (
          <DashboardPage setPage={setPage} setActiveCourse={setActiveCourse} />
        );
      case 'courses':
        return (
          <CoursesPage setPage={setPage} setActiveCourse={setActiveCourse} />
        );
      case 'course-detail':
        return (
          <CourseDetailPage
            course={activeCourse || DEMO_COURSES[0]}
            setPage={setPage}
          />
        );
      case 'quiz':
        return (
          <CourseDetailPage
            course={activeCourse || DEMO_COURSES[0]}
            setPage={setPage}
          />
        );
      case 'annales':
        return <AnnalesPage />;
      case 'pricing':
        return <PricingPage setPage={setPage} />;
      case 'profile':
        return <ProfilePage user={user} />;
      default:
        return (
          <DashboardPage setPage={setPage} setActiveCourse={setActiveCourse} />
        );
    }
  };

  return (
    <Layout page={page} setPage={setPage} user={user}>
      {renderPage()}
    </Layout>
  );
}
