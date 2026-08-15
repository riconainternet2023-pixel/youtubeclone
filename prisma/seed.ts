import { PrismaClient, Role, Tier, AccessLevel, ContentStatus, AdType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed for CineFlow...');

  // 1. Password hash
  const adminPassword = await bcrypt.hash('admin123456', 10);
  const userPassword = await bcrypt.hash('user123456', 10);

  // 2. Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cineflow.com' },
    update: {},
    create: {
      email: 'admin@cineflow.com',
      name: 'Diretor Supremo CineFlow',
      passwordHash: adminPassword,
      role: Role.ADMIN,
      tier: Tier.VIP,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      twoFactorEnabled: false,
    },
  });

  const vipUser = await prisma.user.upsert({
    where: { email: 'vip@cineflow.com' },
    update: {},
    create: {
      email: 'vip@cineflow.com',
      name: 'Lucas Brandão (Assinante VIP)',
      passwordHash: userPassword,
      role: Role.USER,
      tier: Tier.VIP,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    },
  });

  const premiumUser = await prisma.user.upsert({
    where: { email: 'premium@cineflow.com' },
    update: {},
    create: {
      email: 'premium@cineflow.com',
      name: 'Mariana Duarte (Assinante Premium)',
      passwordHash: userPassword,
      role: Role.USER,
      tier: Tier.PREMIUM,
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    },
  });

  const freeUser = await prisma.user.upsert({
    where: { email: 'user@cineflow.com' },
    update: {},
    create: {
      email: 'user@cineflow.com',
      name: 'Gabriel Costa (Visitante)',
      passwordHash: userPassword,
      role: Role.USER,
      tier: Tier.FREE,
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    },
  });

  console.log('✅ Users created: Admin, VIP, Premium, Free');

  // 3. Plans
  await prisma.plan.upsert({
    where: { slug: 'free' },
    update: {},
    create: {
      name: 'Plano Gratuito',
      slug: 'free',
      description: 'Acesso a todo o conteúdo público da plataforma com suporte a anúncios.',
      price: 0.0,
      intervalMonths: 1,
      tier: Tier.FREE,
      features: [
        'Acesso a vídeos públicos',
        'Comentários e favoritos',
        'Qualidade de vídeo até 720p',
        'Reprodução com anúncios'
      ],
      isActive: true,
      sortOrder: 1,
    },
  });

  const premiumPlan = await prisma.plan.upsert({
    where: { slug: 'premium' },
    update: {},
    create: {
      name: 'Plano Premium',
      slug: 'premium',
      description: 'Experiência completa em alta definição com acesso a produções exclusivas.',
      price: 29.90,
      intervalMonths: 1,
      tier: Tier.PREMIUM,
      isPopular: true,
      features: [
        'Acesso total aos vídeos Premium',
        'Qualidade máxima Full HD 1080p e 4K',
        'Zero anúncios extras no player',
        'Download para assistir offline',
        'Mini-player flutuante e modo teatro',
        'Suporte prioritário via chat'
      ],
      isActive: true,
      sortOrder: 2,
    },
  });

  const vipPlan = await prisma.plan.upsert({
    where: { slug: 'vip-master' },
    update: {},
    create: {
      name: 'Plano VIP Master',
      slug: 'vip-master',
      description: 'Passe definitivo com acesso ilimitado a todos os vídeos VIP, galerias de fotos 4K e pré-estreias.',
      price: 59.90,
      intervalMonths: 1,
      tier: Tier.VIP,
      features: [
        'Acesso irrestrito a conteúdos VIP + Premium',
        'Pré-estreias e lançamentos antecipados',
        'Galerias fotográficas exclusivas em altíssima resolução',
        'Badge dourada VIP no perfil e comentários',
        'Experiência 100% livre de anúncios',
        'Acesso direto aos bastidores dos canais oficiais',
        'Atendimento VIP dedicado 24/7'
      ],
      isActive: true,
      sortOrder: 3,
    },
  });

  console.log('✅ Subscription Plans created');

  // 4. Subscriptions for test users
  await prisma.subscription.create({
    data: {
      userId: vipUser.id,
      planId: vipPlan.id,
      status: 'ACTIVE',
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.subscription.create({
    data: {
      userId: premiumUser.id,
      planId: premiumPlan.id,
      status: 'ACTIVE',
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  // 5. Official Channels
  const chCineflow = await prisma.channel.upsert({
    where: { slug: 'cineflow-originals' },
    update: {},
    create: {
      name: 'CineFlow Originals',
      slug: 'cineflow-originals',
      description: 'O canal oficial de produções originais CineFlow. Filmes, séries exclusivas e documentários de alto impacto visual.',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1600&auto=format&fit=crop&q=80',
      isVerified: true,
      isOfficial: true,
      subscriberCount: 245000,
    },
  });

  const chApex = await prisma.channel.upsert({
    where: { slug: 'apex-cinema' },
    update: {},
    create: {
      name: 'Apex Studios 4K',
      slug: 'apex-cinema',
      description: 'Cinema de ficção científica, trailers hiper-realistas e produções visuais cinematográficas.',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
      isVerified: true,
      isOfficial: true,
      subscriberCount: 189000,
    },
  });

  const chVisionVIP = await prisma.channel.upsert({
    where: { slug: 'vision-vip' },
    update: {},
    create: {
      name: 'Vision VIP Exclusive',
      slug: 'vision-vip',
      description: 'Conteúdos ultrasseletos, ensaios fotográficos de luxo e gravações exclusivas para membros VIP Master.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
      isVerified: true,
      isOfficial: true,
      subscriberCount: 95400,
    },
  });

  const chNexus = await prisma.channel.upsert({
    where: { slug: 'nexus-future' },
    update: {},
    create: {
      name: 'Nexus Tech & Doc',
      slug: 'nexus-future',
      description: 'Explorações sobre o futuro da inteligência artificial, espaço, computação quântica e arquitetura moderna.',
      avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80',
      isVerified: true,
      isOfficial: true,
      subscriberCount: 132000,
    },
  });

  console.log('✅ Channels created');

  // 6. Categories
  const categoriesData = [
    { name: 'Em Alta', slug: 'trending', icon: 'Flame', sortOrder: 1 },
    { name: 'Filmes & Cinema', slug: 'movies', icon: 'Film', sortOrder: 2 },
    { name: 'Séries Exclusivas', slug: 'series', icon: 'Tv', sortOrder: 3 },
    { name: 'Conteúdo VIP', slug: 'vip-exclusive', icon: 'Crown', sortOrder: 4 },
    { name: 'Premium Specials', slug: 'premium-specials', icon: 'Sparkles', sortOrder: 5 },
    { name: 'Documentários', slug: 'docs', icon: 'Compass', sortOrder: 6 },
    { name: 'Música & Shows', slug: 'music', icon: 'Music', sortOrder: 7 },
    { name: 'Tecnologia & Futuro', slug: 'tech', icon: 'Cpu', sortOrder: 8 },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const c = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categories[cat.slug] = c.id;
  }

  console.log('✅ Categories created');

  // 7. Seed Videos (with multi-thumbnails and HLS/MP4 streams)
  const videoSeedData = [
    {
      channelId: chCineflow.id,
      categoryId: categories['movies'],
      title: 'Aetheria: O Renascimento do Amanhã (Filme Original 4K)',
      slug: 'aetheria-o-renascimento-do-amanha',
      description: 'Em um mundo onde a luz do sol é controlada por uma megacorporação orbital, uma cientista descobre a frequência capaz de restaurar a atmosfera natural da Terra.',
      duration: 7240, // 2h 00m
      resolution: '4K Ultra HD',
      accessLevel: AccessLevel.VIP,
      isFeatured: true,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 452900,
      likesCount: 38200,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/aetheria/thumb-1.webp',
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/aetheria/thumb-2.webp',
          isPrimary: false,
        },
        {
          url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/aetheria/thumb-3.webp',
          isPrimary: false,
        },
      ],
    },
    {
      channelId: chApex.id,
      categoryId: categories['trending'],
      title: 'Neon Odyssey: Corrida nas Sombras de Neo-Kyoto',
      slug: 'neon-odyssey-corrida-nas-sombras',
      description: 'Adrenalina pura pelas ruas chuvosas e iluminadas por neon da megalópole de Neo-Kyoto em 2088.',
      duration: 3450,
      resolution: '1080p 60fps',
      accessLevel: AccessLevel.PREMIUM,
      isFeatured: true,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 289400,
      likesCount: 24100,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/neon/thumb-1.webp',
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/neon/thumb-2.webp',
          isPrimary: false,
        },
      ],
    },
    {
      channelId: chNexus.id,
      categoryId: categories['tech'],
      title: 'Inteligência Quântica: A Fronteira da Consciência Sintética',
      slug: 'inteligencia-quantica-fronteira-da-consciencia',
      description: 'Como supercomputadores quânticos estão decodificando os mistérios fundamentais da biologia e da mente humana.',
      duration: 2890,
      resolution: '1080p',
      accessLevel: AccessLevel.PUBLIC,
      isFeatured: false,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 165000,
      likesCount: 15800,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/quantum/thumb-1.webp',
          isPrimary: true,
        },
      ],
    },
    {
      channelId: chVisionVIP.id,
      categoryId: categories['vip-exclusive'],
      title: 'Velvet Horizon: Ensaio Cinematográfico & Bastidores Exclusivos',
      slug: 'velvet-horizon-ensaio-cinematografico-vip',
      description: 'Uma experiência audiovisual hipnotizante capturada com lentes anamórficas de 70mm nas praias isoladas de Amalfi.',
      duration: 1840,
      resolution: '4K Dolby Vision',
      accessLevel: AccessLevel.VIP,
      isFeatured: true,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 389000,
      likesCount: 42000,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/velvet/thumb-1.webp',
          isPrimary: true,
        },
      ],
    },
    {
      channelId: chCineflow.id,
      categoryId: categories['series'],
      title: 'Crônicas de Valquíria: Temporada 1 - Episódio Piloto',
      slug: 'cronicas-de-valquiria-ep-1',
      description: 'A épica jornada de guerreiras ancestrais protegendo o portal dos deuses nórdicos contra invasores do vazio dimensional.',
      duration: 3600,
      resolution: '4K',
      accessLevel: AccessLevel.PREMIUM,
      isFeatured: false,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 198000,
      likesCount: 18400,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/valkiria/thumb-1.webp',
          isPrimary: true,
        },
      ],
    },
    {
      channelId: chApex.id,
      categoryId: categories['trending'],
      title: 'Horizonte Estelar: O Primeiro Contato Intergaláctico',
      slug: 'horizonte-estelar-primeiro-contato',
      description: 'Uma sonda espacial deep-space envia um sinal misterioso vindo das profundezas da Nebulosa de Órion.',
      duration: 4120,
      resolution: '1080p',
      accessLevel: AccessLevel.PUBLIC,
      isFeatured: false,
      isShort: false,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      viewsCount: 512000,
      likesCount: 49000,
      thumbnails: [
        {
          url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1280&auto=format&fit=crop&q=80',
          storageKey: 'thumbnails/videos/star/thumb-1.webp',
          isPrimary: true,
        },
      ],
    },
  ];

  for (const v of videoSeedData) {
    const video = await prisma.video.upsert({
      where: { slug: v.slug },
      update: {},
      create: {
        channelId: v.channelId,
        categoryId: v.categoryId,
        title: v.title,
        slug: v.slug,
        description: v.description,
        duration: v.duration,
        resolution: v.resolution,
        accessLevel: v.accessLevel,
        status: ContentStatus.PUBLISHED,
        isFeatured: v.isFeatured,
        isShort: v.isShort,
        videoUrl: v.videoUrl,
        hlsUrl: v.hlsUrl,
        viewsCount: v.viewsCount,
        likesCount: v.likesCount,
        commentsCount: 14,
      },
    });

    // Create thumbnails for the video
    for (const t of v.thumbnails) {
      await prisma.videoThumbnail.create({
        data: {
          videoId: video.id,
          url: t.url,
          storageKey: t.storageKey,
          width: 1280,
          height: 720,
          format: 'webp',
          isPrimary: t.isPrimary,
        },
      });
    }

    // Add comments to the video
    await prisma.comment.create({
      data: {
        videoId: video.id,
        userId: vipUser.id,
        content: 'Produção espetacular! A qualidade de imagem em 4K e a mixagem de áudio estão no padrão de Hollywood. Vale cada centavo do VIP!',
        isPinned: true,
        likesCount: 89,
      },
    });

    await prisma.comment.create({
      data: {
        videoId: video.id,
        userId: premiumUser.id,
        content: 'Fiquei impressionada com o desenrolar da trama no final. Ansiosa pelos próximos episódios!',
        isPinned: false,
        likesCount: 34,
      },
    });
  }

  console.log('✅ Standard Videos & Multi-Thumbnails created');

  // 8. Seed Shorts (Vertical Videos)
  const shortsSeedData = [
    {
      channelId: chApex.id,
      title: 'Bastidores dos Efeitos Visuais de Neon Odyssey 🔥 #VFX #Cinema',
      slug: 'short-vfx-neon-odyssey',
      duration: 35,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      viewsCount: 89000,
      likesCount: 12400,
      thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=720&auto=format&fit=crop&q=80',
    },
    {
      channelId: chCineflow.id,
      title: 'O momento em que a luz cósmica desperta em Aetheria ⚡',
      slug: 'short-aetheria-despertar',
      duration: 28,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      viewsCount: 145000,
      likesCount: 23100,
      thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=720&auto=format&fit=crop&q=80',
    },
    {
      channelId: chVisionVIP.id,
      title: 'Teaser VIP Exclusivo: O Ensaio de Amalfi 🌟 #VIP',
      slug: 'short-teaser-vip-amalfi',
      duration: 22,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      viewsCount: 310000,
      likesCount: 45000,
      thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=720&auto=format&fit=crop&q=80',
    },
    {
      channelId: chNexus.id,
      title: 'Será que a IA já possui intuição? Veja esse experimento! 🤖',
      slug: 'short-ia-intuicao-quantum',
      duration: 45,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      viewsCount: 67000,
      likesCount: 8900,
      thumbnailUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=720&auto=format&fit=crop&q=80',
    },
  ];

  for (const s of shortsSeedData) {
    const shortVideo = await prisma.video.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        channelId: s.channelId,
        title: s.title,
        slug: s.slug,
        duration: s.duration,
        accessLevel: AccessLevel.PUBLIC,
        status: ContentStatus.PUBLISHED,
        isShort: true,
        videoUrl: s.videoUrl,
        viewsCount: s.viewsCount,
        likesCount: s.likesCount,
      },
    });

    await prisma.videoThumbnail.create({
      data: {
        videoId: shortVideo.id,
        url: s.thumbnailUrl,
        storageKey: `thumbnails/shorts/${s.slug}.webp`,
        width: 720,
        height: 1280,
        isPrimary: true,
      },
    });
  }

  console.log('✅ Shorts created');

  // 9. Galleries & Photos (VIP & Premium Photo Sets)
  const gal1 = await prisma.gallery.upsert({
    where: { slug: 'ensaio-amalfi-vip-exclusive' },
    update: {},
    create: {
      channelId: chVisionVIP.id,
      title: 'Ensaio Amalfi Coast: Coleção VIP 4K',
      slug: 'ensaio-amalfi-vip-exclusive',
      description: 'Sessão fotográfica de alta costura e cinematografia capturada ao entardecer na Costa Amalfitana.',
      accessLevel: AccessLevel.VIP,
      coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=80',
      viewCount: 45000,
      isPublished: true,
    },
  });

  const galImages = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1600&auto=format&fit=crop&q=80',
  ];

  for (let i = 0; i < galImages.length; i++) {
    await prisma.galleryImage.create({
      data: {
        galleryId: gal1.id,
        url: galImages[i],
        storageKey: `galleries/amalfi/photo-${i + 1}.webp`,
        title: `Amalfi Golden Hour - Fotografia #${i + 1}`,
        sortOrder: i + 1,
      },
    });
  }

  console.log('✅ VIP Photo Galleries created');

  // 10. Ads & Campaigns
  await prisma.adCampaign.create({
    data: {
      title: 'Upgrade VIP Master - 50% de Desconto no Plano Anual',
      clientName: 'CineFlow Promos',
      type: AdType.PRE_ROLL,
      mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      linkUrl: '/plans',
      startTimeSeconds: 0,
      skipAfterSeconds: 5,
      maxImpressions: 500000,
      currentImpressions: 48200,
      currentClicks: 4230,
      isActive: true,
    },
  });

  await prisma.adCampaign.create({
    data: {
      title: 'CineFlow Sound: A Melhor Experiência de Áudio Spatial 3D',
      clientName: 'Aura Sound',
      type: AdType.BANNER_TOP,
      mediaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
      linkUrl: 'https://cineflow.com',
      maxImpressions: 200000,
      currentImpressions: 29800,
      currentClicks: 1450,
      isActive: true,
    },
  });

  await prisma.adCampaign.create({
    data: {
      title: 'Novo Lançamento VIP: Aetheria nos Cinemas Globais',
      clientName: 'Apex Film Distribuidora',
      type: AdType.OVERLAY,
      mediaUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
      linkUrl: '/watch/aetheria-o-renascimento-do-amanha',
      maxImpressions: 150000,
      currentImpressions: 18200,
      currentClicks: 2100,
      isActive: true,
    },
  });

  console.log('✅ Ad Campaigns created');

  // 11. Site Settings (No-Code editable settings)
  const defaultSettings = [
    { key: 'site_name', value: 'CineFlow', group: 'branding', description: 'Nome da plataforma' },
    { key: 'site_tagline', value: 'Streaming de Alta Performance & Conteúdo VIP', group: 'branding', description: 'Slogan principal' },
    { key: 'site_logo', value: '/logo.svg', group: 'branding', description: 'URL do logo' },
    { key: 'site_accent_color', value: '#e50914', group: 'branding', description: 'Cor de destaque principal' },
    { key: 'site_gold_color', value: '#f59e0b', group: 'branding', description: 'Cor de destaque VIP' },
    { key: 'hero_title', value: 'EXPERIÊNCIA CINEMATOGRÁFICA DEFINITIVA', group: 'general', description: 'Título principal da Home' },
    { key: 'hero_subtitle', value: 'Assista a filmes 4K exclusivos, séries originais e ensaios VIP sem limites.', group: 'general', description: 'Subtítulo da Home' },
    { key: 'hero_badge', value: 'LANÇAMENTO EXCLUSIVO VIP', group: 'general', description: 'Texto do selo do banner' },
    { key: 'hero_trailer_url', value: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', group: 'general', description: 'Vídeo de background do Hero' },
    { key: 'wasabi_bucket', value: 'cineflow-media', group: 'wasabi', description: 'Bucket do Wasabi' },
    { key: 'wasabi_region', value: 'us-east-1', group: 'wasabi', description: 'Região Wasabi' },
    { key: 'wasabi_endpoint', value: 'https://s3.wasabisys.com', group: 'wasabi', description: 'Endpoint Wasabi' },
    { key: 'mp_public_key', value: 'TEST-00000000-0000-0000-0000-000000000000', group: 'mercadopago', description: 'Public Key Mercado Pago' },
    { key: 'seo_meta_title', value: 'CineFlow | Plataforma de Streaming & Conteúdo VIP', group: 'seo', description: 'Título SEO padrão' },
    { key: 'seo_meta_description', value: 'Assista a vídeos 4K, séries, shorts e ensaios exclusivos com streaming de alta fidelidade e tecnologia HLS.', group: 'seo', description: 'Descrição SEO' },
    { key: 'footer_text', value: '© 2026 CineFlow Inc. Todos os direitos reservados. Plataforma de Streaming de Alta Performance.', group: 'general', description: 'Texto de rodapé' },
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  console.log('✅ Site Settings (No-Code) seeded');
  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
