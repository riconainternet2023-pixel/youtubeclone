export interface VideoItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  duration: number; // in seconds
  durationFormatted: string;
  resolution: string;
  accessLevel: 'PUBLIC' | 'PREMIUM' | 'VIP';
  status: 'PUBLISHED' | 'DRAFT' | 'PROCESSING' | 'SCHEDULED';
  thumbnailUrl: string;
  candidateThumbnails?: string[];
  videoUrl: string;
  hlsUrl: string;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  isFeatured?: boolean;
  isShort?: boolean;
  channel: {
    id: string;
    name: string;
    slug: string;
    avatarUrl: string;
    isVerified: boolean;
    subscriberCount: number;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface ShortItem {
  id: string;
  slug: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  channel: {
    name: string;
    avatarUrl: string;
    isVerified: boolean;
  };
}

export interface ChannelItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  avatarUrl: string;
  bannerUrl: string;
  isVerified: boolean;
  isOfficial: boolean;
  subscriberCount: number;
  videoCount: number;
}

export interface GalleryItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  accessLevel: 'PUBLIC' | 'PREMIUM' | 'VIP';
  coverUrl: string;
  images: {
    id: string;
    url: string;
    title: string;
    width: number;
    height: number;
  }[];
  channel: {
    name: string;
    avatarUrl: string;
    isVerified: boolean;
  };
  viewCount: number;
  createdAt: string;
}

export interface PlanItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  period: string;
  tier: 'FREE' | 'PREMIUM' | 'VIP';
  isPopular?: boolean;
  features: string[];
}

export interface AdItem {
  id: string;
  title: string;
  clientName: string;
  type: 'BANNER_TOP' | 'BANNER_FOOTER' | 'SIDEBAR' | 'IN_FEED' | 'PRE_ROLL' | 'MID_ROLL' | 'POST_ROLL' | 'OVERLAY';
  mediaUrl: string;
  linkUrl: string;
  skipAfterSeconds?: number;
  startTimeSeconds?: number;
  isActive: boolean;
}

export const MOCK_CHANNELS: ChannelItem[] = [
  {
    id: 'ch-1',
    name: 'CineFlow Originals',
    slug: 'cineflow-originals',
    description: 'Canal oficial de grandes produções, séries épicas e longas-metragens originais CineFlow com masterização 4K HDR.',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1600&auto=format&fit=crop&q=80',
    isVerified: true,
    isOfficial: true,
    subscriberCount: 245800,
    videoCount: 42,
  },
  {
    id: 'ch-2',
    name: 'Apex Studios 4K',
    slug: 'apex-cinema',
    description: 'Cinema de ficção científica, trailers hiper-realistas e produções visuais de tirar o fôlego.',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    isVerified: true,
    isOfficial: true,
    subscriberCount: 189200,
    videoCount: 36,
  },
  {
    id: 'ch-3',
    name: 'Vision VIP Exclusive',
    slug: 'vision-vip',
    description: 'Conteúdos ultrasseletos, ensaios fotográficos de alto padrão e bastidores exclusivos para assinantes VIP Master.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    isVerified: true,
    isOfficial: true,
    subscriberCount: 95400,
    videoCount: 28,
  },
  {
    id: 'ch-4',
    name: 'Nexus Tech & Science',
    slug: 'nexus-future',
    description: 'Explorações sobre o futuro da inteligência artificial, computação quântica, cosmos e tecnologia avançada.',
    avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80',
    isVerified: true,
    isOfficial: true,
    subscriberCount: 132400,
    videoCount: 51,
  },
];

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    slug: 'aetheria-o-renascimento-do-amanha',
    title: 'Aetheria: O Renascimento do Amanhã (Filme Original 4K)',
    description: 'Em um mundo onde a luz do sol é controlada por uma megacorporação orbital, uma astrofísica descobre a frequência capaz de restaurar a atmosfera natural da Terra antes do colapso global.',
    duration: 7240,
    durationFormatted: '2:00:40',
    resolution: '4K Ultra HD',
    accessLevel: 'VIP',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1280&auto=format&fit=crop&q=80',
    candidateThumbnails: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1280&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1280&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1280&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=80',
    ],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 452900,
    likesCount: 38200,
    commentsCount: 1420,
    createdAt: '2026-08-10T14:30:00Z',
    isFeatured: true,
    channel: MOCK_CHANNELS[0],
    category: { id: 'cat-1', name: 'Filmes & Cinema', slug: 'movies' },
  },
  {
    id: 'vid-2',
    slug: 'neon-odyssey-corrida-nas-sombras',
    title: 'Neon Odyssey: Corrida nas Sombras de Neo-Kyoto',
    description: 'Adrenalina pura e perseguições eletrizantes pelas ruas chuvosas e iluminadas por neon da megalópole de Neo-Kyoto em 2088.',
    duration: 3450,
    durationFormatted: '57:30',
    resolution: '1080p 60fps',
    accessLevel: 'PREMIUM',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=80',
    candidateThumbnails: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?w=1280&auto=format&fit=crop&q=80',
    ],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 289400,
    likesCount: 24100,
    commentsCount: 840,
    createdAt: '2026-08-12T18:00:00Z',
    isFeatured: true,
    channel: MOCK_CHANNELS[1],
    category: { id: 'cat-2', name: 'Em Alta', slug: 'trending' },
  },
  {
    id: 'vid-3',
    slug: 'inteligencia-quantica-fronteira-da-consciencia',
    title: 'Inteligência Quântica: A Fronteira da Consciência Sintética',
    description: 'Como os processadores quânticos estão decodificando os mistérios fundamentais da biologia e gerando as primeiras centelhas de autoconsciência de máquina.',
    duration: 2890,
    durationFormatted: '48:10',
    resolution: '1080p',
    accessLevel: 'PUBLIC',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 165000,
    likesCount: 15800,
    commentsCount: 390,
    createdAt: '2026-08-14T09:15:00Z',
    channel: MOCK_CHANNELS[3],
    category: { id: 'cat-3', name: 'Tecnologia & Futuro', slug: 'tech' },
  },
  {
    id: 'vid-4',
    slug: 'velvet-horizon-ensaio-cinematografico-vip',
    title: 'Velvet Horizon: Ensaio Cinematográfico & Bastidores VIP',
    description: 'Uma experiência audiovisual hipnotizante capturada com lentes anamórficas de 70mm nas praias isoladas e falésias da Costa Amalfitana.',
    duration: 1840,
    durationFormatted: '30:40',
    resolution: '4K Dolby Vision',
    accessLevel: 'VIP',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 389000,
    likesCount: 42000,
    commentsCount: 960,
    createdAt: '2026-08-13T20:30:00Z',
    isFeatured: true,
    channel: MOCK_CHANNELS[2],
    category: { id: 'cat-4', name: 'Conteúdo VIP', slug: 'vip-exclusive' },
  },
  {
    id: 'vid-5',
    slug: 'cronicas-de-valquiria-ep-1',
    title: 'Crônicas de Valquíria: Temporada 1 - Episódio Piloto',
    description: 'A épica jornada de guerreiras ancestrais protegendo o portal dos deuses nórdicos contra invasores do vazio dimensional.',
    duration: 3600,
    durationFormatted: '1:00:00',
    resolution: '4K HDR',
    accessLevel: 'PREMIUM',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 198000,
    likesCount: 18400,
    commentsCount: 520,
    createdAt: '2026-08-08T11:00:00Z',
    channel: MOCK_CHANNELS[0],
    category: { id: 'cat-5', name: 'Séries Exclusivas', slug: 'series' },
  },
  {
    id: 'vid-6',
    slug: 'horizonte-estelar-primeiro-contato',
    title: 'Horizonte Estelar: O Primeiro Contato Intergaláctico',
    description: 'Uma sonda espacial deep-space capta um sinal misterioso vindo das profundezas da Nebulosa de Órion.',
    duration: 4120,
    durationFormatted: '1:08:40',
    resolution: '1080p',
    accessLevel: 'PUBLIC',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 512000,
    likesCount: 49000,
    commentsCount: 1180,
    createdAt: '2026-08-05T16:20:00Z',
    channel: MOCK_CHANNELS[1],
    category: { id: 'cat-2', name: 'Em Alta', slug: 'trending' },
  },
  {
    id: 'vid-7',
    slug: 'sintonia-das-estrelas-concerto-ao-vivo',
    title: 'Sintonia das Estrelas: Concerto Sinfônico 8K Live',
    description: 'Orquestra Filarmônica executando as trilhas sonoras mais emblemáticas da história do cinema moderno em um anfiteatro futurista.',
    duration: 5400,
    durationFormatted: '1:30:00',
    resolution: '4K Dolby Atmos',
    accessLevel: 'PREMIUM',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 142000,
    likesCount: 16900,
    commentsCount: 310,
    createdAt: '2026-08-02T19:00:00Z',
    channel: MOCK_CHANNELS[0],
    category: { id: 'cat-6', name: 'Música & Shows', slug: 'music' },
  },
  {
    id: 'vid-8',
    slug: 'segredos-do-abismo-oceanico',
    title: 'Segredos do Abismo Oceânico: Fossa das Marianas em 4K',
    description: 'Mergulho tripulado a mais de 11.000 metros de profundidade revelando ecossistemas bioluminescentes nunca antes documentados.',
    duration: 3180,
    durationFormatted: '53:00',
    resolution: '1080p 60fps',
    accessLevel: 'PUBLIC',
    status: 'PUBLISHED',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1280&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    viewsCount: 320000,
    likesCount: 28500,
    commentsCount: 640,
    createdAt: '2026-08-01T12:00:00Z',
    channel: MOCK_CHANNELS[3],
    category: { id: 'cat-7', name: 'Documentários', slug: 'docs' },
  },
];

export const MOCK_SHORTS: ShortItem[] = [
  {
    id: 'short-1',
    slug: 'short-vfx-neon-odyssey',
    title: 'Bastidores dos Efeitos Visuais de Neon Odyssey 🔥 #VFX #Cinema4K',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=720&auto=format&fit=crop&q=80',
    duration: 35,
    viewsCount: 89400,
    likesCount: 12400,
    commentsCount: 230,
    channel: {
      name: 'Apex Studios 4K',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
  },
  {
    id: 'short-2',
    slug: 'short-aetheria-despertar',
    title: 'O momento em que a luz cósmica desperta em Aetheria ⚡ #SciFi #Filme',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=720&auto=format&fit=crop&q=80',
    duration: 28,
    viewsCount: 145200,
    likesCount: 23100,
    commentsCount: 450,
    channel: {
      name: 'CineFlow Originals',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
  },
  {
    id: 'short-3',
    slug: 'short-teaser-vip-amalfi',
    title: 'Teaser VIP Exclusivo: O Ensaio na Costa de Amalfi 🌟 #VIPMaster',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=720&auto=format&fit=crop&q=80',
    duration: 22,
    viewsCount: 310800,
    likesCount: 45200,
    commentsCount: 820,
    channel: {
      name: 'Vision VIP Exclusive',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
  },
  {
    id: 'short-4',
    slug: 'short-ia-intuicao-quantum',
    title: 'Será que a IA já possui intuição? Veja esse experimento! 🤖 #Tech #IA',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=720&auto=format&fit=crop&q=80',
    duration: 45,
    viewsCount: 67900,
    likesCount: 8900,
    commentsCount: 180,
    channel: {
      name: 'Nexus Tech & Science',
      avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
  },
];

export const MOCK_GALLERIES: GalleryItem[] = [
  {
    id: 'gal-1',
    slug: 'ensaio-amalfi-vip-exclusive',
    title: 'Ensaio Amalfi Coast: Coleção VIP 4K',
    description: 'Sessão fotográfica de alta costura e cinematografia capturada ao entardecer na Costa Amalfitana.',
    accessLevel: 'VIP',
    coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=80',
    viewCount: 45200,
    createdAt: '2026-08-11T16:00:00Z',
    channel: {
      name: 'Vision VIP Exclusive',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
    images: [
      {
        id: 'img-1',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600&auto=format&fit=crop&q=80',
        title: 'Amalfi Sunset - Retrato #1',
        width: 1600,
        height: 1067,
      },
      {
        id: 'img-2',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1600&auto=format&fit=crop&q=80',
        title: 'Luz Dourada - Composição #2',
        width: 1600,
        height: 1067,
      },
      {
        id: 'img-3',
        url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1600&auto=format&fit=crop&q=80',
        title: 'Horizonte Azul - Retrato #3',
        width: 1600,
        height: 1067,
      },
      {
        id: 'img-4',
        url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&auto=format&fit=crop&q=80',
        title: 'Elegância e Mar - Cena #4',
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: 'gal-2',
    slug: 'bastidores-aetheria-4k',
    title: 'Bastidores de Aetheria: Concept Art & Sets 4K',
    description: 'Designs de produção, cenários virtuais e fotografias de bastidores das filmagens principais de Aetheria.',
    accessLevel: 'PREMIUM',
    coverUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
    viewCount: 29800,
    createdAt: '2026-08-09T10:00:00Z',
    channel: {
      name: 'CineFlow Originals',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
      isVerified: true,
    },
    images: [
      {
        id: 'img-2-1',
        url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
        title: 'Aetheria Concept Art Principal',
        width: 1600,
        height: 900,
      },
      {
        id: 'img-2-2',
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
        title: 'Estação Orbital em Detalhes',
        width: 1600,
        height: 900,
      },
    ],
  },
];

export const MOCK_PLANS: PlanItem[] = [
  {
    id: 'plan-free',
    slug: 'free',
    name: 'Plano Gratuito',
    description: 'Acesso a todo o conteúdo público da plataforma com suporte a anúncios.',
    price: 0,
    period: 'Sempre Grátis',
    tier: 'FREE',
    features: [
      'Acesso a todos os vídeos públicos',
      'Comentários e salvar favoritos',
      'Qualidade até 720p HD',
      'Com anúncios no player',
    ],
  },
  {
    id: 'plan-premium',
    slug: 'premium',
    name: 'Plano Premium',
    description: 'Experiência imersiva em Full HD 1080p e 4K com catálogo de séries e filmes exclusivos.',
    price: 29.90,
    period: '/mês',
    tier: 'PREMIUM',
    isPopular: true,
    features: [
      'Acesso a todos os vídeos Premium',
      'Qualidade máxima Full HD 1080p & 4K',
      'Zero anúncios extras no player',
      'Download para assistir offline',
      'Mini-player flutuante e modo cinema',
      'Suporte prioritário',
    ],
  },
  {
    id: 'plan-vip',
    slug: 'vip-master',
    name: 'Plano VIP Master',
    description: 'Acesso ilimitado e irrestrito a todos os conteúdos VIP, galerias 4K e lançamentos antecipados.',
    price: 59.90,
    period: '/mês',
    tier: 'VIP',
    features: [
      'Acesso total a conteúdos VIP + Premium',
      'Lançamentos e pré-estreias antecipadas',
      'Galerias de fotos e ensaios exclusivos 4K',
      'Badge dourada VIP no perfil e comentários',
      'Experiência 100% livre de qualquer anúncio',
      'Acesso direto aos bastidores dos canais',
      'Atendimento VIP dedicado 24/7',
    ],
  },
];

export const MOCK_ADS: AdItem[] = [
  {
    id: 'ad-1',
    title: 'Assine o Plano VIP Master com 30% OFF',
    clientName: 'CineFlow Promos',
    type: 'PRE_ROLL',
    mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    linkUrl: '/plans',
    skipAfterSeconds: 5,
    isActive: true,
  },
  {
    id: 'ad-2',
    title: 'CineFlow Spatial Sound System',
    clientName: 'Aura Sound',
    type: 'BANNER_TOP',
    mediaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    linkUrl: 'https://cineflow.com',
    isActive: true,
  },
  {
    id: 'ad-3',
    title: 'Novo Lançamento VIP: Aetheria nos Cinemas',
    clientName: 'Apex Film Distribuidora',
    type: 'OVERLAY',
    mediaUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    linkUrl: '/watch/aetheria-o-renascimento-do-amanha',
    isActive: true,
  },
];

export const MOCK_ADMIN_METRICS = {
  totalRevenue: 184590.50,
  monthlyRevenueGrowth: 23.4,
  totalSubscribers: 4892,
  vipSubscribers: 1840,
  premiumSubscribers: 3052,
  totalViews: 3498200,
  totalVideos: 164,
  totalPhotos: 2420,
  totalChannels: 12,
  activeAds: 8,
  storageUsedTb: 1.84,
  videoStorageTb: 1.52,
  photoStorageGb: 320,
  chartData: [
    { month: 'Jan', receita: 112000, visualizacoes: 2100000, assinantes: 3100 },
    { month: 'Fev', receita: 124500, visualizacoes: 2350000, assinantes: 3420 },
    { month: 'Mar', receita: 139000, visualizacoes: 2600000, assinantes: 3800 },
    { month: 'Abr', receita: 152000, visualizacoes: 2890000, assinantes: 4150 },
    { month: 'Mai', receita: 168000, visualizacoes: 3150000, assinantes: 4510 },
    { month: 'Jun', receita: 184590, visualizacoes: 3498200, assinantes: 4892 },
  ],
};
