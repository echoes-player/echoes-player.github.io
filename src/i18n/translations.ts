export type Lang = 'en' | 'pt';

export const translations = {
  en: {
    nav: {
      features: 'Features',
      gallery: 'Screens',
      openSource: 'Open Source',
      support: 'Support',
      privacy: 'Privacy',
      github: 'GitHub',
    },
    hero: {
      badge: 'v0.1.2 Available • 100% Offline • GNU GPLv3',
      titleLine1: 'Your local music.',
      titleLine2: 'Minimalist, atmospheric, and free.',
      subtitle:
        'A native Android music player crafted with Kotlin, Jetpack Compose, and AndroidX Media3. Zero ads, zero trackers, zero internet permission — just pure focus on your offline library.',
      downloadApk: 'Download FOSS APK',
      obtainium: 'Get via Obtainium',
      viewSource: 'Source on GitHub',
      fdroidStatus: 'F-Droid RFP #5144',
      playgroundLabel: 'Try Echoes’ dynamic atmosphere live:',
      amoledLabel: 'Pure Black AMOLED',
    },
    features: {
      eyebrow: 'DESIGNED WITH INTENTION',
      heading: 'Everything a local music player should be. Nothing it shouldn’t.',
      subheading:
        'Built from the ground up for listeners who curate their own MP3, FLAC, WAV, OGG, and M4A collections.',
      cards: [
        {
          title: 'Verifiably 100% Offline',
          body: 'Echoes does not even declare android.permission.INTERNET in its manifest. Zero telemetry, zero analytics beacons, zero ads — forever.',
          tag: 'Zero INTERNET Permission',
        },
        {
          title: 'AndroidX Media3 Engine',
          body: 'Gapless background playback via MediaSessionService with lock-screen controls, Bluetooth/AVRCP commands, audio focus, and auto-pause on headphone unplug.',
          tag: 'ExoPlayer + MediaSession',
        },
        {
          title: 'Dynamic Cover Atmosphere',
          body: 'Extracts subtle, contrast-normalized HSL accents from the active album cover, with two distinct Now Playing layouts: Atmospheric Classic & Minimal Editorial.',
          tag: 'Coil + AndroidX Palette',
        },
        {
          title: 'Practical Library & Formats',
          body: 'Instant search and sorting across Songs, Albums, Artists, and Folders — playing MP3, lossless FLAC, M4A, WAV, and OGG straight from MediaStore.',
          tag: 'FLAC • MP3 • WAV • OGG • M4A',
        },
        {
          title: 'Pure Black AMOLED & Icons',
          body: 'True #000000 OLED mode, five curated accent palettes, and three switchable launcher icons, plus bilingual English & Portuguese UI.',
          tag: 'Material 3 Dark',
        },
        {
          title: 'Strict FOSS & Play Isolation',
          body: 'The FOSS edition ships 100% unlocked with zero proprietary dependencies and no Google DEPENDENCY_INFO_BLOCK, ready for F-Droid & IzzyOnDroid.',
          tag: 'GNU GPLv3',
        },
      ],
    },
    gallery: {
      eyebrow: 'INTERFACE SHOWCASE',
      heading: 'Crafted to disappear behind your album art.',
      tabs: [
        {
          id: 'now_playing',
          label: 'Now Playing',
          caption:
            'Dynamic cover-derived ambient glow, smooth drag-free interactive seekbar, and switchable Atmospheric Classic or Minimal Editorial layouts.',
          img: 'screenshot_now_playing.png',
        },
        {
          id: 'library',
          label: 'Library & Mini Player',
          caption:
            'Browse Songs, Albums, Artists, and Folders with real-time search, instant A–Z or Recent sorting, and a floating persistent Mini Player.',
          img: 'screenshot_library.png',
        },
        {
          id: 'albums',
          label: 'Albums Grid',
          caption:
            'Responsive Material 3 cover art grid with smooth Coil crossfades and one-tap collection playback or shuffle.',
          img: 'screenshot_albums.png',
        },
        {
          id: 'queue',
          label: 'Playback Queue',
          caption:
            'Quick ModalBottomSheet queue inspection highlighting the active track with instant tap-to-jump and queue item removal.',
          img: 'screenshot_queue.png',
        },
        {
          id: 'settings',
          label: 'Customization & Support',
          caption:
            'Switch languages (EN / PT-BR), toggle Pure Black AMOLED, pick custom palettes or app icons, and support open-source development transparently.',
          img: 'screenshot_supporter.png',
        },
      ],
    },
    opensource: {
      eyebrow: 'REPRODUCIBLE & TRANSPARENT',
      heading: '100% Open Source under GNU GPLv3.',
      body: 'Every build, test, and lint check runs reproducibly inside an isolated Docker container with JDK 17 and Android SDK 35. No hidden keys, no proprietary blobs in FOSS builds.',
      copyCmd: 'Copy commands',
      copiedCmd: 'Copied!',
    },
    support: {
      eyebrow: 'INDEPENDENT & AD-FREE',
      heading: 'Support Echoes',
      body: 'Every audio feature in Echoes is 100% free for everyone, forever — and the FOSS edition ships with all cosmetic extras unlocked out of the box. If Echoes makes your daily listening better, voluntary support helps fund ongoing maintenance and new features.',
      kofi: 'Support on Ko-fi',
      kofiSub: 'One-time or monthly tip',
      sponsors: 'GitHub Sponsors',
      sponsorsSub: 'Sponsor open-source work',
      pixTitle: 'Pix (Brazil)',
      pixCopy: 'Copy Pix key',
      pixCopied: 'Pix key copied!',
    },
    footer: {
      tagline: 'Minimalist, atmospheric offline music player for Android.',
      home: 'Home',
      releases: 'Releases',
      privacy: 'Privacy Policy',
      fdroid: 'F-Droid RFP',
      license: 'Licensed under GNU GPLv3 • Built by Axl Andrade',
    },
    privacyPage: {
      backHome: 'Back to Home',
      title: 'Privacy Policy',
      updated: 'Last updated: December 27, 2026',
      intro:
        'Echoes (com.echoes.music) is a free and open-source Android music player licensed under GNU GPLv3, built strictly to play local audio files stored on your device.',
      sections: [
        {
          heading: '1. Zero Data Collection & Zero Network Access',
          paragraphs: [
            'Echoes does not collect, transmit, store on external servers, or share any personal or usage data.',
            'The application operates 100% offline and does not declare the android.permission.INTERNET permission in its AndroidManifest.xml. There are zero advertising SDKs, trackers, crash beacons, or analytics scripts.',
          ],
        },
        {
          heading: '2. Device Permissions Used',
          paragraphs: [
            'Local Audio Storage (READ_MEDIA_AUDIO on Android 13+ / READ_EXTERNAL_STORAGE up to Android 12): used strictly on-device to list and play your local audio files (MP3, FLAC, M4A, WAV, OGG) via Android MediaStore. No library metadata ever leaves your phone.',
            'Media Playback Foreground Service (FOREGROUND_SERVICE / FOREGROUND_SERVICE_MEDIA_PLAYBACK / WAKE_LOCK): used exclusively to keep user-initiated music playing smoothly in the background with notification and lock-screen controls.',
          ],
        },
        {
          heading: '3. Local Preferences & Optional Store Purchases',
          paragraphs: [
            'Visual preferences (theme, layout style, language, and sort order) are saved locally on your device via Android Jetpack DataStore.',
            'In the Google Play Store (play) edition, optional one-time supporter purchases are handled exclusively by Google Play Billing under Google’s Privacy Policy. The developer never accesses your payment card or personal billing data. The FOSS (foss) edition contains no billing libraries whatsoever.',
          ],
        },
        {
          heading: '4. Public Source Audit & Contact',
          paragraphs: [
            'You can inspect the entire Echoes codebase publicly at https://github.com/axlandrade/echoes. For questions, contact dev.axlandrade@proton.me.',
          ],
        },
      ],
    },
  },
  pt: {
    nav: {
      features: 'Recursos',
      gallery: 'Telas',
      openSource: 'Código Aberto',
      support: 'Apoiar',
      privacy: 'Privacidade',
      github: 'GitHub',
    },
    hero: {
      badge: 'v0.1.2 Disponível • 100% Offline • GNU GPLv3',
      titleLine1: 'Sua música local.',
      titleLine2: 'Minimalista, atmosférica e livre.',
      subtitle:
        'Player de música nativo para Android criado com Kotlin, Jetpack Compose e AndroidX Media3. Zero anúncios, zero rastreadores e sem permissão de internet — foco absoluto na sua coleção offline.',
      downloadApk: 'Baixar APK FOSS',
      obtainium: 'Instalar via Obtainium',
      viewSource: 'Código no GitHub',
      fdroidStatus: 'F-Droid RFP #5144',
      playgroundLabel: 'Experimente a atmosfera dinâmica do Echoes ao vivo:',
      amoledLabel: 'Preto Puro AMOLED',
    },
    features: {
      eyebrow: 'CRIADO COM PROPÓSITO',
      heading: 'Tudo o que um player local deve ser. Nada de poluição.',
      subheading:
        'Projetado do zero para quem valoriza sua própria coleção de arquivos MP3, FLAC, WAV, OGG e M4A.',
      cards: [
        {
          title: '100% Offline Verificável',
          body: 'O Echoes sequer declara a permissão android.permission.INTERNET no manifesto. Zero telemetria, zero analytics, zero anúncios — para sempre.',
          tag: 'Sem Permissão INTERNET',
        },
        {
          title: 'Motor AndroidX Media3',
          body: 'Reprodução contínua em segundo plano com MediaSessionService, controles na tela de bloqueio, Bluetooth/AVRCP, foco de áudio e pausa ao desconectar o fone.',
          tag: 'ExoPlayer + MediaSession',
        },
        {
          title: 'Atmosfera Dinâmica da Capa',
          body: 'Extrai tons sutis com contraste HSL normalizado da capa do álbum atual, com dois estilos distintos para a tela Tocando Agora: Clássico Atmosférico e Editorial Minimalista.',
          tag: 'Coil + AndroidX Palette',
        },
        {
          title: 'Biblioteca Prática & Formatos',
          body: 'Busca em tempo real e ordenação rápida por Músicas, Álbuns, Artistas e Pastas — reproduzindo MP3, FLAC lossless, M4A, WAV e OGG via MediaStore.',
          tag: 'FLAC • MP3 • WAV • OGG • M4A',
        },
        {
          title: 'AMOLED Puro & Ícones Extras',
          body: 'Modo #000000 absoluto para telas OLED, cinco paletas selecionadas, três ícones alternativos do app e interface bilíngue em Português e Inglês.',
          tag: 'Material 3 Dark',
        },
        {
          title: 'Isolamento Estrito FOSS & Play',
          body: 'A edição FOSS já vem 100% desbloqueada de fábrica, sem bibliotecas proprietárias e sem DEPENDENCY_INFO_BLOCK, pronta para F-Droid e IzzyOnDroid.',
          tag: 'GNU GPLv3',
        },
      ],
    },
    gallery: {
      eyebrow: 'VITRINE DA INTERFACE',
      heading: 'Feita para desaparecer atrás da arte dos seus álbuns.',
      tabs: [
        {
          id: 'now_playing',
          label: 'Tocando Agora',
          caption:
            'Brilho atmosférico dinâmico extraído da capa, seekbar interativa fluida e alternância entre os estilos Clássico Atmosférico e Editorial Minimalista.',
          img: 'screenshot_now_playing.png',
        },
        {
          id: 'library',
          label: 'Biblioteca & Mini Player',
          caption:
            'Navegue por Músicas, Álbuns, Artistas e Pastas com busca instantânea, ordenação A–Z ou Recentes e Mini Player flutuante.',
          img: 'screenshot_library.png',
        },
        {
          id: 'albums',
          label: 'Grade de Álbuns',
          caption:
            'Grade adaptativa Material 3 destacando suas capas com transições suaves via Coil e reprodução rápida.',
          img: 'screenshot_albums.png',
        },
        {
          id: 'queue',
          label: 'Fila de Reprodução',
          caption:
            'BottomSheet rápido destacando a faixa ativa, permitindo pular diretamente para qualquer música ou remover itens da fila.',
          img: 'screenshot_queue.png',
        },
        {
          id: 'settings',
          label: 'Personalização & Apoio',
          caption:
            'Troque o idioma (PT-BR / EN), ative o Preto Puro AMOLED, escolha paletas ou ícones e apoie o projeto de forma transparente.',
          img: 'screenshot_supporter.png',
        },
      ],
    },
    opensource: {
      eyebrow: 'REPRODUZÍVEL & TRANSPARENTE',
      heading: '100% Código Aberto sob GNU GPLv3.',
      body: 'Cada compilação, teste unitário e análise de Lint roda de forma reproduzível dentro de um container Docker isolado com JDK 17 e Android SDK 35. Sem chaves ocultas e sem binários fechados.',
      copyCmd: 'Copiar comandos',
      copiedCmd: 'Copiado!',
    },
    support: {
      eyebrow: 'INDEPENDENTE & SEM ANÚNCIOS',
      heading: 'Apoiar o Echoes',
      body: 'Todos os recursos de áudio do Echoes são 100% gratuitos para sempre — e a edição FOSS já traz todos os extras cosméticos liberados de fábrica. Se o app faz diferença no seu dia, doações voluntárias ajudam a manter o desenvolvimento vivo.',
      kofi: 'Apoiar no Ko-fi',
      kofiSub: 'Contribuição única ou mensal',
      sponsors: 'GitHub Sponsors',
      sponsorsSub: 'Patrocine o código aberto',
      pixTitle: 'Pix (Brasil)',
      pixCopy: 'Copiar chave Pix',
      pixCopied: 'Chave Pix copiada!',
    },
    footer: {
      tagline: 'Player de música offline minimalista e atmosférico para Android.',
      home: 'Início',
      releases: 'Releases',
      privacy: 'Política de Privacidade',
      fdroid: 'F-Droid RFP',
      license: 'Licenciado sob GNU GPLv3 • Criado por Axl Andrade',
    },
    privacyPage: {
      backHome: 'Voltar para o Início',
      title: 'Política de Privacidade',
      updated: 'Última atualização: 27 de dezembro de 2026',
      intro:
        'O Echoes (com.echoes.music) é um player de música livre e de código aberto para Android licenciado sob GNU GPLv3, criado exclusivamente para reproduzir arquivos de áudio locais do seu dispositivo.',
      sections: [
        {
          heading: '1. Zero Coleta de Dados e Zero Acesso à Internet',
          paragraphs: [
            'O Echoes não coleta, não transmite, não armazena em servidores externos e não compartilha nenhum dado pessoal ou de uso.',
            'O aplicativo funciona 100% offline e sequer declara a permissão android.permission.INTERNET em seu manifesto. Não há SDKs de anúncios, rastreadores ou telemetria.',
          ],
        },
        {
          heading: '2. Permissões Utilizadas no Dispositivo',
          paragraphs: [
            'Leitura de Áudio Local (READ_MEDIA_AUDIO no Android 13+ / READ_EXTERNAL_STORAGE até o Android 12): usada exclusivamente no aparelho para listar e tocar suas músicas locais (MP3, FLAC, M4A, WAV, OGG) via MediaStore.',
            'Serviço de Mídia em Primeiro Plano (FOREGROUND_SERVICE / FOREGROUND_SERVICE_MEDIA_PLAYBACK / WAKE_LOCK): usado apenas para manter a música tocando em segundo plano com controles na notificação e tela de bloqueio.',
          ],
        },
        {
          heading: '3. Preferências Locais e Compras Opcionais',
          paragraphs: [
            'Suas preferências visuais (tema, estilo de layout, idioma e ordenação) ficam salvas apenas localmente no aparelho via Jetpack DataStore.',
            'Na edição da Google Play Store (play), a compra única opcional de apoio é processada integralmente pelo Google Play Billing. O desenvolvedor nunca tem acesso aos seus dados de pagamento. A edição FOSS (foss) não inclui nenhuma biblioteca de cobrança.',
          ],
        },
        {
          heading: '4. Auditoria de Código Aberto & Contato',
          paragraphs: [
            'Todo o código-fonte do Echoes pode ser auditado publicamente em https://github.com/axlandrade/echoes. Em caso de dúvidas, entre em contato pelo e-mail dev.axlandrade@proton.me.',
          ],
        },
      ],
    },
  },
} as const;
