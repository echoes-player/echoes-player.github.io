export type Lang = 'en' | 'pt';

export const translations = {
  en: {
    nav: {
      features: 'Features',
      windows: 'Windows & CD',
      gallery: 'Android Screens',
      openSource: 'Open Source',
      support: 'Support',
      privacy: 'Privacy',
      github: 'GitHub',
    },
    hero: {
      badge: 'Android v0.1.3 & Windows v0.1.0 • 100% Open Source • GNU GPLv3',
      titleLine1: 'Your local music & CDs.',
      titleLine2: 'Minimalist, atmospheric, and free.',
      subtitle:
        'A native music player for Android and Windows Desktop crafted with Kotlin & Compose Material 3. Play your MP3, FLAC, WAV, OGG, M4A library and physical Audio CDs with Light & Dark themes, zero ads, and zero trackers.',
      downloadApk: 'Android APK (v0.1.3)',
      downloadWindows: 'Windows x64 (v0.1.0)',
      obtainium: 'Obtainium',
      viewAndroidSource: 'Android Repo',
      viewWindowsSource: 'Windows Repo',
      fdroidStatus: 'F-Droid RFP #5144',
      playgroundLabel: 'Try Echoes’ dynamic atmosphere & themes live:',
      themeDark: 'Dark',
      themeLight: 'Light',
      amoledLabel: 'AMOLED',
    },
    windowsSection: {
      eyebrow: 'NEW • ECHOES FOR WINDOWS DESKTOP v0.1.0',
      heading: 'Widescreen atmosphere. Full physical Audio CD support.',
      subheading:
        'Built with Kotlin & Compose Multiplatform for Desktop and bundled with libVLC — works out of the box on Windows 10 & 11 with zero external dependencies.',
      downloadExe: 'Download Installer (.exe)',
      downloadMsi: 'MSI Package (.msi)',
      downloadZip: 'Portable (.zip)',
      viewRepo: 'View echoes-desktop on GitHub',
      bundledNote: 'Includes bundled JVM + libVLC 3.0.21 (64-bit) • 100% FOSS (all themes unlocked)',
      highlights: [
        {
          title: 'Physical Audio CD (CD-DA)',
          body: 'Automatic optical drive detection, raw Win32 DeviceIoControl TOC & on-disc CD-Text reading, gapless playback, and one-click Eject CD.',
        },
        {
          title: 'MusicBrainz DiscID & Covers',
          body: 'Computes SHA-1 DiscIDs to fetch album metadata and high-res Cover Art Archive artwork, cached locally for instant offline reloads (togglable in Settings).',
        },
        {
          title: 'Native Windows SMTC & Keys',
          body: 'Responds globally to hardware media keys, publishes metadata to Windows 10/11 System Media Transport Controls, and supports full keyboard navigation.',
        },
        {
          title: 'Light, Dark & Dual Layouts',
          body: 'Atmospheric Dark, Minimalist Light, Follow Windows System, Pure Black AMOLED, library filters, Album Order sorting, and Classic + Editorial Now Playing.',
        },
      ],
      mockup: {
        sidebarSongs: 'Songs',
        sidebarAlbums: 'Albums',
        sidebarArtists: 'Artists',
        sidebarFolders: 'Folders',
        sidebarCd: 'Audio CD',
        sidebarSettings: 'Settings',
        driveBadge: 'Drive D: • Red Book CD-DA',
        sourceBadge: 'MusicBrainz + CD-Text Cached',
        eject: 'Eject CD',
        playDisc: 'Play Disc',
        shuffle: 'Shuffle',
      },
    },
    features: {
      eyebrow: 'DESIGNED WITH INTENTION',
      heading: 'Everything a local music player should be. Nothing it shouldn’t.',
      subheading:
        'Consistent design tokens, smart library filters, and accurate album ordering across Android (v0.1.3) and Windows (v0.1.0).',
      cards: [
        {
          title: 'Privacy First & Offline',
          body: 'The Android app does not even declare android.permission.INTERNET. On Windows, optional MusicBrainz CD lookup is the only network feature and can be disabled anytime.',
          tag: 'Zero Telemetry',
        },
        {
          title: 'Smart Library Setup & Filters',
          body: 'First-launch setup and Settings let you pick which folders to include and filter out short clips (15s / 30s / 60s) so WhatsApp voice notes and ringtones never pollute your music.',
          tag: 'Clean Collection',
        },
        {
          title: 'True Album Order Sorting',
          body: 'Reads disc and track numbers (including Android DTTT tags and ID3/Vorbis metadata) to order albums naturally by disc → track, alongside A–Z and Most recent.',
          tag: 'Disc & Track Tags',
        },
        {
          title: 'Light, Dark & Pure AMOLED',
          body: 'Choose Dark (Atmospheric Graphite), Light (Soft Alabaster), Follow System, or true #000000 Pure Black AMOLED — with cover accents contrast-adapted for every surface.',
          tag: 'Light & Dark Modes',
        },
        {
          title: 'Media3 & Bundled libVLC',
          body: 'Powered by AndroidX Media3 (ExoPlayer + MediaSessionService) on Android 8–16 (API 36) and vlcj + bundled libVLC on Windows for FLAC, MP3, M4A, WAV, OGG, and CD-DA.',
          tag: 'FLAC • MP3 • WAV • CD-DA',
        },
        {
          title: '100% Free Software (GPLv3)',
          body: 'FOSS Android and Windows builds ship 100% unlocked with zero proprietary libraries and reproducible Gradle/Docker pipelines, ready for F-Droid, IzzyOnDroid, and GitHub Releases.',
          tag: 'GNU GPLv3',
        },
      ],
    },
    gallery: {
      eyebrow: 'ANDROID INTERFACE SHOWCASE',
      heading: 'Crafted to disappear behind your album art.',
      tabs: [
        {
          id: 'now_playing',
          label: 'Now Playing',
          caption:
            'Dynamic cover-derived ambient glow, smooth interactive seekbar, and switchable Atmospheric Classic or Minimal Editorial layouts in Dark and Light modes.',
          img: 'screenshot_now_playing.png',
        },
        {
          id: 'library',
          label: 'Library & Mini Player',
          caption:
            'Browse Songs, Albums, Artists, and Folders with real-time search, A–Z / Recent / Album Order sorting, folder filters, and a persistent Mini Player.',
          img: 'screenshot_library.png',
        },
        {
          id: 'albums',
          label: 'Albums Grid',
          caption:
            'Responsive Material 3 cover art grid opening into disc-and-track ordered album views with one-tap playback or shuffle.',
          img: 'screenshot_albums.png',
        },
        {
          id: 'queue',
          label: 'Playback Queue',
          caption:
            'Quick queue inspection highlighting the active track with instant tap-to-jump and queue item removal.',
          img: 'screenshot_queue.png',
        },
        {
          id: 'settings',
          label: 'Themes, Filters & Support',
          caption:
            'Switch languages (EN / PT-BR), toggle Dark / Light / System / AMOLED themes, manage library folders & minimum duration, and support open-source development.',
          img: 'screenshot_supporter.png',
        },
      ],
    },
    opensource: {
      eyebrow: 'REPRODUCIBLE & TRANSPARENT',
      heading: '100% Open Source under GNU GPLv3.',
      body: 'Audit and build both repositories from source: reproducible Docker builds with JDK 17 + Android SDK 36 for Android, and one-command Gradle packaging with SHA-256 verified libVLC for Windows.',
      tabAndroid: 'Android (Docker • SDK 36)',
      tabWindows: 'Windows (JDK 17 • MSI/EXE)',
      copyCmd: 'Copy commands',
      copiedCmd: 'Copied!',
    },
    support: {
      eyebrow: 'INDEPENDENT & AD-FREE',
      heading: 'Support Echoes',
      body: 'Every audio feature in Echoes is 100% free for everyone, forever — and both the Android FOSS and Windows Desktop editions ship with all cosmetic extras unlocked out of the box. Voluntary donations help fund ongoing maintenance and new features.',
      kofi: 'Support on Ko-fi',
      kofiSub: 'One-time or monthly tip',
      sponsors: 'GitHub Sponsors',
      sponsorsSub: 'Sponsor open-source work',
      pixTitle: 'Pix (Brazil)',
      pixCopy: 'Copy Pix key',
      pixCopied: 'Pix key copied!',
    },
    footer: {
      tagline: 'Minimalist, atmospheric local music & Audio CD player for Android and Windows.',
      home: 'Home',
      androidReleases: 'Android Releases',
      windowsReleases: 'Windows Releases',
      privacy: 'Privacy Policy',
      fdroid: 'F-Droid RFP',
      license: 'Licensed under GNU GPLv3 • Built by Axl Andrade',
    },
    privacyPage: {
      backHome: 'Back to Home',
      title: 'Privacy Policy',
      updated: 'Last updated: December 28, 2026',
      intro:
        'Echoes is a free and open-source music player ecosystem for Android (com.echoes.music) and Windows Desktop licensed under GNU GPLv3, built to play your local audio files and physical Audio CDs with total respect for your privacy.',
      sections: [
        {
          heading: '1. Zero Data Collection & Telemetry',
          paragraphs: [
            'Echoes does not collect, transmit to developer servers, sell, or share any personal data, listening history, or analytics on either Android or Windows.',
            ' Echoes for Android operates 100% offline and does not even declare android.permission.INTERNET in its AndroidManifest.xml. There are zero advertising SDKs, trackers, or crash beacons.',
          ],
        },
        {
          heading: '2. Windows Desktop Physical Audio CD Metadata Lookup (Optional)',
          paragraphs: [
            'Echoes for Windows Desktop indexes local PC music folders 100% offline. When a physical Audio CD (CD-DA) is inserted, if the "Online CD metadata lookup" setting is enabled, Echoes computes the non-identifying MusicBrainz DiscID from the disc Table of Contents (TOC) and queries the open MusicBrainz API and Cover Art Archive to display album/track names and cover art, caching results locally in %APPDATA%\\Echoes\\cd-cache.',
            'You can disable online CD metadata lookup at any time in Settings, in which case Echoes operates completely offline using on-disc CD-Text or standard track numbering.',
          ],
        },
        {
          heading: '3. Device Permissions, Local Storage & Store Purchases',
          paragraphs: [
            'On Android, READ_MEDIA_AUDIO (or READ_EXTERNAL_STORAGE on Android 12 and older) and FOREGROUND_SERVICE_MEDIA_PLAYBACK are used strictly on-device to list local tracks and maintain background playback. Preferences are stored locally via Jetpack DataStore (Android) or %APPDATA%\\Echoes\\settings.json (Windows).',
            'In the Google Play Store (play) Android edition, optional one-time supporter purchases are processed exclusively by Google Play Billing under Google’s Privacy Policy. The Android FOSS edition and Windows Desktop edition contain zero billing libraries.',
          ],
        },
        {
          heading: '4. Public Source Audit & Contact',
          paragraphs: [
            'You can inspect the full source code publicly at https://github.com/axlandrade/echoes (Android) and https://github.com/axlandrade/echoes-desktop (Windows). For questions, contact dev.axlandrade@proton.me.',
          ],
        },
      ],
    },
  },
  pt: {
    nav: {
      features: 'Recursos',
      windows: 'Windows & CD',
      gallery: 'Telas Android',
      openSource: 'Código Aberto',
      support: 'Apoiar',
      privacy: 'Privacidade',
      github: 'GitHub',
    },
    hero: {
      badge: 'Android v0.1.3 & Windows v0.1.0 • 100% Código Aberto • GNU GPLv3',
      titleLine1: 'Suas músicas locais e CDs.',
      titleLine2: 'Minimalista, atmosférico e livre.',
      subtitle:
        'Player de música nativo para Android e Windows Desktop criado com Kotlin e Compose Material 3. Ouça sua coleção MP3, FLAC, WAV, OGG, M4A e CDs físicos de áudio com Modo Claro e Escuro, zero anúncios e zero rastreadores.',
      downloadApk: 'Android APK (v0.1.3)',
      downloadWindows: 'Windows x64 (v0.1.0)',
      obtainium: 'Obtainium',
      viewAndroidSource: 'Repo Android',
      viewWindowsSource: 'Repo Windows',
      fdroidStatus: 'F-Droid RFP #5144',
      playgroundLabel: 'Experimente a atmosfera dinâmica e os temas ao vivo:',
      themeDark: 'Escuro',
      themeLight: 'Claro',
      amoledLabel: 'AMOLED',
    },
    windowsSection: {
      eyebrow: 'NOVO • ECHOES PARA WINDOWS DESKTOP v0.1.0',
      heading: 'Atmosfera widescreen. Suporte completo a CDs físicos de áudio.',
      subheading:
        'Construído em Kotlin + Compose Multiplatform for Desktop com libVLC embutido — roda direto no Windows 10 e 11 sem precisar instalar nada externo.',
      downloadExe: 'Baixar Instalador (.exe)',
      downloadMsi: 'Instalador MSI (.msi)',
      downloadZip: 'Portável (.zip)',
      viewRepo: 'Ver echoes-desktop no GitHub',
      bundledNote: 'Inclui JVM + libVLC 3.0.21 (64-bit) embutidos • 100% FOSS (todos os temas liberados)',
      highlights: [
        {
          title: 'CDs Físicos de Áudio (CD-DA)',
          body: 'Detecção automática do drive óptico, leitura nativa da TOC e CD-Text via Win32 DeviceIoControl, reprodução contínua e botão para Ejetar CD.',
        },
        {
          title: 'MusicBrainz DiscID & Capas',
          body: 'Calcula o DiscID SHA-1 para buscar nomes das faixas no MusicBrainz e capa em alta resolução no Cover Art Archive, salvando tudo em cache offline (opcional nas Configurações).',
        },
        {
          title: 'SMTC Nativo & Atalhos',
          body: 'Integração com teclas globais de mídia do teclado/fone, overlay nativo do Windows 10/11 (System Media Transport Controls) e navegação completa por atalhos.',
        },
        {
          title: 'Modo Claro, Escuro & 2 Estilos',
          body: 'Escuro Atmosférico, Claro Minimalista, Seguir o sistema, Preto Puro AMOLED, filtro de biblioteca, Ordem do Álbum e telas Clássica e Editorial.',
        },
      ],
      mockup: {
        sidebarSongs: 'Músicas',
        sidebarAlbums: 'Álbuns',
        sidebarArtists: 'Artistas',
        sidebarFolders: 'Pastas',
        sidebarCd: 'CD de Áudio',
        sidebarSettings: 'Configurações',
        driveBadge: 'Drive D: • Red Book CD-DA',
        sourceBadge: 'MusicBrainz + CD-Text em Cache',
        eject: 'Ejetar CD',
        playDisc: 'Reproduzir CD',
        shuffle: 'Aleatório',
      },
    },
    features: {
      eyebrow: 'CRIADO COM PROPÓSITO',
      heading: 'Tudo o que um player local deve ser. Nada de poluição.',
      subheading:
        'Mesma identidade visual, filtros inteligentes de biblioteca e ordenação fiel aos álbuns no Android (v0.1.3) e no Windows (v0.1.0).',
      cards: [
        {
          title: 'Privacidade Real & Offline',
          body: 'No Android, o app sequer declara a permissão android.permission.INTERNET. No Windows, a consulta opcional ao MusicBrainz para CDs é o único acesso externo e pode ser desativada.',
          tag: 'Zero Telemetria',
        },
        {
          title: 'Filtro de Biblioteca & Setup',
          body: 'Logo no primeiro acesso e nas Configurações, escolha quais pastas incluir e ignore áudios curtos (15s / 30s / 60s) para que áudios de WhatsApp e toques não poluam sua coleção.',
          tag: 'Coleção Limpa',
        },
        {
          title: 'Ordenação pela Ordem do Álbum',
          body: 'Leitura precisa de número do disco e da faixa (incluindo formato DTTT no Android e tags ID3/Vorbis) nos detalhes do álbum e na aba Músicas, além de A–Z e Mais recentes.',
          tag: 'Disco & Faixa',
        },
        {
          title: 'Modo Claro, Escuro & AMOLED',
          body: 'Alterne entre Escuro (Grafite Atmosférico), Claro (Alabastro Suave), Seguir o sistema e Preto Puro AMOLED #000000, com cores da capa adaptadas para alto contraste.',
          tag: 'Modo Claro & Escuro',
        },
        {
          title: 'Media3 & libVLC Embutido',
          body: 'AndroidX Media3 (ExoPlayer + MediaSessionService) no Android 8–16 (API 36) e vlcj + libVLC embutido no Windows para FLAC, MP3, M4A, WAV, OGG e CD-DA.',
          tag: 'FLAC • MP3 • WAV • CD-DA',
        },
        {
          title: '100% Software Livre (GPLv3)',
          body: 'As edições FOSS Android e Windows já vêm 100% completas de fábrica, sem bibliotecas proprietárias e com builds reproduzíveis para GitHub Releases, F-Droid e IzzyOnDroid.',
          tag: 'GNU GPLv3',
        },
      ],
    },
    gallery: {
      eyebrow: 'VITRINE DA INTERFACE ANDROID',
      heading: 'Feita para desaparecer atrás da arte dos seus álbuns.',
      tabs: [
        {
          id: 'now_playing',
          label: 'Tocando Agora',
          caption:
            'Brilho atmosférico dinâmico extraído da capa, seekbar fluida e alternância entre os estilos Clássico Atmosférico e Editorial Minimalista nos modos Escuro e Claro.',
          img: 'screenshot_now_playing.png',
        },
        {
          id: 'library',
          label: 'Biblioteca & Mini Player',
          caption:
            'Navegue por Músicas, Álbuns, Artistas e Pastas com busca instantânea, ordenação por Ordem do Álbum / A–Z / Recentes e filtro de pastas.',
          img: 'screenshot_library.png',
        },
        {
          id: 'albums',
          label: 'Grade de Álbuns',
          caption:
            'Grade Material 3 destacando suas capas e abrindo as faixas na ordem oficial de disco e faixa do álbum.',
          img: 'screenshot_albums.png',
        },
        {
          id: 'queue',
          label: 'Fila de Reprodução',
          caption:
            'Visualização rápida da fila destacando a música atual, permitindo pular para qualquer posição ou remover itens.',
          img: 'screenshot_queue.png',
        },
        {
          id: 'settings',
          label: 'Temas, Filtros & Apoio',
          caption:
            'Troque o idioma (PT-BR / EN), escolha entre tema Escuro / Claro / Sistema / AMOLED, filtre pastas e apoie o desenvolvimento aberto.',
          img: 'screenshot_supporter.png',
        },
      ],
    },
    opensource: {
      eyebrow: 'REPRODUZÍVEL & TRANSPARENTE',
      heading: '100% Código Aberto sob GNU GPLv3.',
      body: 'Audite e compile ambos os repositórios do zero: ambiente Docker reproduzível com JDK 17 + Android SDK 36 para Android, e empacotamento Gradle com verificação SHA-256 do libVLC para Windows.',
      tabAndroid: 'Android (Docker • SDK 36)',
      tabWindows: 'Windows (JDK 17 • MSI/EXE)',
      copyCmd: 'Copiar comandos',
      copiedCmd: 'Copiado!',
    },
    support: {
      eyebrow: 'INDEPENDENTE & SEM ANÚNCIOS',
      heading: 'Apoiar o Echoes',
      body: 'Todos os recursos de áudio do Echoes são 100% gratuitos para sempre — e tanto a edição Android FOSS quanto a versão Windows Desktop trazem todos os temas liberados de fábrica. Doações voluntárias ajudam a manter o projeto evoluindo.',
      kofi: 'Apoiar no Ko-fi',
      kofiSub: 'Contribuição única ou mensal',
      sponsors: 'GitHub Sponsors',
      sponsorsSub: 'Patrocine o código aberto',
      pixTitle: 'Pix (Brasil)',
      pixCopy: 'Copiar chave Pix',
      pixCopied: 'Chave Pix copiada!',
    },
    footer: {
      tagline: 'Player minimalista e atmosférico de músicas locais e CDs de áudio para Android e Windows.',
      home: 'Início',
      androidReleases: 'Releases Android',
      windowsReleases: 'Releases Windows',
      privacy: 'Política de Privacidade',
      fdroid: 'F-Droid RFP',
      license: 'Licenciado sob GNU GPLv3 • Criado por Axl Andrade',
    },
    privacyPage: {
      backHome: 'Voltar para o Início',
      title: 'Política de Privacidade',
      updated: 'Última atualização: 28 de dezembro de 2026',
      intro:
        'O Echoes é um ecossistema livre e de código aberto de reprodução musical para Android (com.echoes.music) e Windows Desktop licenciado sob GNU GPLv3, criado para tocar seus arquivos locais e CDs físicos de áudio com respeito total à sua privacidade.',
      sections: [
        {
          heading: '1. Zero Coleta de Dados e Telemetria',
          paragraphs: [
            'O Echoes não coleta, não envia para servidores próprios, não vende e não compartilha nenhum dado pessoal, histórico musical ou telemetria, tanto no Android quanto no Windows.',
            'No Android, o aplicativo opera 100% offline e sequer declara a permissão android.permission.INTERNET em seu manifesto. Não existem anúncios, rastreadores ou SDKs de analytics.',
          ],
        },
        {
          heading: '2. Busca Opcional de Metadados de CD de Áudio no Windows Desktop',
          paragraphs: [
            'No Windows Desktop, a indexação das pastas de música do PC é 100% offline. Ao inserir um CD de áudio físico (CD-DA), caso a opção "Busca online de metadados de CD" esteja ativada, o Echoes calcula o MusicBrainz DiscID a partir da TOC do disco e consulta apenas as APIs públicas do MusicBrainz e do Cover Art Archive para obter nomes das faixas e capa, salvando o resultado em cache local (%APPDATA%\\Echoes\\cd-cache).',
            'Você pode desativar essa opção a qualquer momento nas Configurações para operar 100% offline utilizando CD-Text gravado no disco ou numeração padrão.',
          ],
        },
        {
          heading: '3. Permissões, Armazenamento Local e Compras Opcionais',
          paragraphs: [
            'No Android, READ_MEDIA_AUDIO (ou READ_EXTERNAL_STORAGE até o Android 12) e FOREGROUND_SERVICE_MEDIA_PLAYBACK são usados exclusivamente no aparelho para listar músicas locais e manter a reprodução em segundo plano. As preferências ficam salvas apenas localmente via Jetpack DataStore (Android) ou %APPDATA%\\Echoes\\settings.json (Windows).',
            'Na edição Android da Google Play Store (play), a compra única opcional de apoio é processada exclusivamente pelo Google Play Billing. A edição Android FOSS e a versão Windows Desktop não possuem nenhuma biblioteca de cobrança.',
          ],
        },
        {
          heading: '4. Auditoria de Código Aberto & Contato',
          paragraphs: [
            'Todo o código-fonte pode ser auditado publicamente em https://github.com/axlandrade/echoes (Android) e https://github.com/axlandrade/echoes-desktop (Windows). Dúvidas: dev.axlandrade@proton.me.',
          ],
        },
      ],
    },
  },
} as const;
