import type { ArchitectureNode, CryptoSpec, FeatureItem } from '../data/cript';

export type Locale = 'es' | 'en';

export interface ComparisonRow {
  criterion: string;
  cloud: string;
  cript: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingCopy {
  locale: Locale;
  altLocale: Locale;
  altHref: string;
  altLabel: string;
  seo: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    features: string;
    comparison: string;
    downloads: string;
    info: string;
    faq: string;
    githubAria: string;
    infoBtn: string;
    downloadBtn: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadPrefix: string;
    subheadStrong: string;
    subheadSuffix: string;
    downloadCta: string;
    infoCta: string;
    statPlatformsLabel: string;
    statPlatformsValue: string;
    statEngineLabel: string;
    statReleaseLabel: string;
    discStatus: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    items: FeatureItem[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    colCriterion: string;
    colCloud: string;
    colCript: string;
    rows: ComparisonRow[];
  };
  downloads: {
    eyebrow: string;
    title: string;
    subtitle: string;
    historyBtn: string;
    detectedBadge: string;
    windowsSub: string;
    windowsPoints: string[];
    windowsPrimaryCta: string;
    windowsSecondaryCta: string;
    windowsSourceCta: string;
    linuxSub: string;
    aptHeading: string;
    copyAria: string;
    copySuccess: string;
    copyFallback: string;
    linuxDirectTitle: string;
    linuxDebLabel: string;
    linuxRpmLabel: string;
    linuxAppImageLabel: string;
    gpgBtn: string;
    sigLabel: string;
    releaseBannerTag: string;
    releaseBannerBody: string;
    releaseNotesBtn: string;
  };
  info: {
    eyebrow: string;
    title: string;
    subtitle: string;
    archTitle: string;
    archBtn: string;
    layers: ArchitectureNode[];
    specs: CryptoSpec[];
    govEyebrow: string;
    govTitle: string;
    govBody: string;
    whitepaperBtn: string;
    securityBtn: string;
    advisoryBtn: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
    shareTitle: string;
    shareBody: string;
    shareBtn: string;
    shareSuccess: string;
    starBtn: string;
  };
  footer: {
    tagline: string;
    privacy: string;
    terms: string;
    download: string;
  };
}

const COPY_ES: LandingCopy = {
  locale: 'es',
  altLocale: 'en',
  altHref: '/en/',
  altLabel: 'EN',
  seo: {
    title: 'Cript — Gestor Local de Contraseñas | Windows y Linux',
    description:
      'Gestor local de contraseñas, PINs, notas cifradas y 2FA TOTP para Windows y Linux. Cifrado SQLCipher, ChaCha20-Poly1305 y Argon2id en Rust sin nube por defecto.',
    ogLocale: 'es_ES',
  },
  nav: {
    features: 'Funciones',
    comparison: 'Comparativa',
    downloads: 'Descargas',
    info: 'Info',
    faq: 'FAQ',
    githubAria: 'Ver código fuente en GitHub',
    infoBtn: 'Info',
    downloadBtn: 'Descargar',
  },
  hero: {
    badge: 'Seguridad mediante aislamiento · GPL-3.0',
    headlineLine1: 'Tus claves en la',
    headlineLine2: 'bóveda local.',
    subheadPrefix: 'es un gestor de credenciales de escritorio para',
    subheadStrong: 'Windows y Linux',
    subheadSuffix:
      'Tus contraseñas, PINs, notas y códigos 2FA permanecen exclusivamente en tu sistema bajo cifrado multicapa, sin nube por defecto.',
    downloadCta: 'Descargar Cript',
    infoCta: 'Info y Arquitectura',
    statPlatformsLabel: 'Plataformas',
    statPlatformsValue: 'Windows · Linux',
    statEngineLabel: 'Motor',
    statReleaseLabel: 'Versión actual',
    discStatus: 'OFFLINE-FIRST',
  },
  features: {
    eyebrow: 'Módulos de la Bóveda // Capacidades',
    title: 'Control total sin salir de tu equipo',
    subtitleBefore: 'Cada herramienta dentro de Cript opera sobre tu base de datos local',
    subtitleAfter: 'sin telemetría ni servidores intermediarios.',
    items: [
      {
        id: 'vault',
        code: 'MOD-01',
        title: 'Bóveda de Credenciales',
        description:
          'Almacena sitios, usuarios, contraseñas, códigos de recuperación y notas con generador integrado, medidor de fortaleza y autolimpieza del portapapeles.',
        accent: 'purple',
      },
      {
        id: 'pins',
        code: 'MOD-02',
        title: 'PINs y Códigos de Acceso',
        description:
          'Resguarda tarjetas bancarias, claves de acceso rápido y PINs de aplicaciones dentro de la misma bóveda cifrada local.',
        accent: 'cyan',
      },
      {
        id: 'notes',
        code: 'MOD-03',
        title: 'Notas Cifradas y Adjuntos',
        description:
          'Editor de tablero en texto enriquecido con importación de archivos adjuntos (.docx, .pdf, .xlsx, .txt y .md).',
        accent: 'magenta',
      },
      {
        id: 'totp',
        code: 'MOD-04',
        title: 'Autenticación 2FA (TOTP)',
        description:
          'Soporte RFC 6238 con configuración mediante código QR, verificación en tiempo real y códigos de recuperación de un solo uso.',
        accent: 'purple',
      },
      {
        id: 'portable',
        code: 'MOD-05',
        title: 'Paquetes .crp.pack y CSV',
        description:
          'Exporta e importa bóvedas en paquetes nativos .crp.pack protegidos por contraseña, o migra desde CSV externos como Chrome.',
        accent: 'cyan',
      },
      {
        id: 'hardening',
        code: 'MOD-06',
        title: 'Terminal y Endurecimiento',
        description:
          'Consulta la bóveda desde su terminal integrada con autobloqueo por inactividad, detección de conexiones remotas y UI en Español/Inglés.',
        accent: 'magenta',
      },
    ],
  },
  comparison: {
    eyebrow: 'Soberanía Digital // Local vs Nube',
    title: 'Por qué aislar tu bóveda',
    subtitle:
      'Cuando tus secretos no viajan a servidores de terceros, desaparece la exposición remota de tu archivo cifrado.',
    colCriterion: 'Dimensión',
    colCloud: 'Gestor en la nube',
    colCript: 'Cript (Local)',
    rows: [
      {
        criterion: 'Ubicación de la bóveda',
        cloud: 'Replicada en servidores externos de terceros',
        cript: 'Exclusivamente en tu disco local (.crp), sin nube por defecto',
      },
      {
        criterion: 'Superficie de ataque',
        cloud: 'Cuentas online, APIs de sincronización y brechas masivas',
        cript: 'Aislamiento de red y separación UI / motor Rust Criptor',
      },
      {
        criterion: 'Cifrado y derivación',
        cloud: 'Depende del proveedor y su modelo de sincronización',
        cript: 'SQLCipher AES-256 + ChaCha20-Poly1305 + Argon2id (64 MB)',
      },
      {
        criterion: 'Memoria RAM',
        cloud: 'Gestión estándar del navegador o cliente',
        cript: 'Zeroize físico, mlock / VirtualLock y bloqueo de core dumps',
      },
      {
        criterion: 'Auditoría y licencia',
        cloud: 'Frecuentemente propietario o con funciones bloqueadas',
        cript: 'Código abierto verificable bajo GNU GPL-3.0',
      },
    ],
  },
  downloads: {
    eyebrow: 'Despliegue Binario // Multiplataforma',
    title: 'Descarga directa para tu sistema',
    subtitle:
      'Instaladores oficiales firmados y repositorio APT operativo para Debian/Ubuntu, paquetes .deb, .rpm y AppImage universal.',
    historyBtn: 'Ver todas las releases',
    detectedBadge: 'Sistema detectado',
    windowsSub: 'x86_64 · Instaladores .exe y .msi',
    windowsPoints: [
      'Instalador directo NSIS (.exe) o Windows Installer (.msi) compilado en GitHub Actions.',
      'Asociación de archivos .crp y protección de memoria con VirtualLock.',
      'Actualizaciones verificadas mediante firma pública en latest.json.',
    ],
    windowsPrimaryCta: 'Descargar .exe',
    windowsSecondaryCta: 'Descargar .msi',
    windowsSourceCta: 'Código fuente en GitHub',
    linuxSub: 'APT · .deb · .rpm · .AppImage',
    aptHeading: 'Repositorio APT (Debian / Ubuntu)',
    copyAria: 'Copiar comandos APT al portapapeles',
    copySuccess: 'Comandos APT copiados al portapapeles.',
    copyFallback: 'No se pudo copiar automáticamente; selecciona los comandos manualmente.',
    linuxDirectTitle: 'Descarga directa de paquetes',
    linuxDebLabel: 'Debian / Ubuntu (.deb)',
    linuxRpmLabel: 'Fedora / RHEL (.rpm)',
    linuxAppImageLabel: 'Portable (.AppImage)',
    gpgBtn: 'Descargar clave pública GPG (.gpg)',
    sigLabel: 'firma .sig',
    releaseBannerTag: 'Release activa',
    releaseBannerBody: 'Instaladores verificados y repositorio APT sincronizado en aaronlomas.github.io/cript.',
    releaseNotesBtn: 'Notas y hashes en GitHub',
  },
  info: {
    eyebrow: 'Info Técnica // Seguridad y Transparencia',
    title: 'Motor Criptor y Aislamiento de Procesos',
    subtitle:
      'Cript separa la interfaz visual del núcleo criptográfico en Rust para minimizar la superficie de exposición y proteger los secretos en disco y memoria RAM.',
    archTitle: 'Arquitectura en 4 Capas',
    archBtn: 'Explorar SDK Criptor en GitHub',
    layers: [
      {
        step: '01',
        name: 'Interfaz Svelte 5',
        role: 'Capa visual desacoplada sin acceso directo al almacenamiento sin cifrar.',
        tech: 'Svelte 5 + TypeScript',
      },
      {
        step: '02',
        name: 'Orquestación Tauri 2',
        role: 'IPC seguro entre webview y sistema operativo, con soporte de auto-actualización.',
        tech: 'Tauri 2 (src-tauri)',
      },
      {
        step: '03',
        name: 'Motor Criptor SDK',
        role: 'Núcleo criptográfico independiente escrito en Rust que ejecuta cifrado y limpieza de RAM.',
        tech: 'Rust · aaronlomas/criptor',
      },
      {
        step: '04',
        name: 'Bóveda Local .crp',
        role: 'Persistencia exclusiva en tu dispositivo sin nube por defecto.',
        tech: 'SQLCipher + ChaCha20',
      },
    ],
    specs: [
      {
        layer: 'Almacenamiento',
        algorithm: 'SQLite + SQLCipher (AES-256-CBC)',
        detail:
          'Integridad por página con HMAC-SHA512 (encrypt-then-MAC) y clave derivada con PBKDF2-HMAC-SHA512 (256,000 iteraciones) sobre datos, esquema e índices.',
      },
      {
        layer: 'Secretos por Entrada',
        algorithm: 'ChaCha20-Poly1305 (AEAD)',
        detail:
          'Cada registro sensible recibe una capa adicional de cifrado autenticado con datos asociados.',
      },
      {
        layer: 'Anti Fuerza Bruta',
        algorithm: 'Argon2id (64 MB / 3 iter / 4 hilos)',
        detail:
          'Estándar PHC ajustado para encarecer ataques paralelos en GPU o ASIC.',
      },
      {
        layer: 'Resistencia Forense en RAM',
        algorithm: 'Zeroization + mlock / VirtualLock',
        detail:
          'Sobrescritura física con ceros al liberar secretos, memoria no paginable a disco swap y bloqueo de core dumps.',
      },
    ],
    govEyebrow: 'Gobernanza y Seguridad',
    govTitle: 'Documentación Pública y Reporte Privado',
    govBody:
      'Código abierto bajo licencia GPL-3.0. Consulta el White Paper técnico o reporta vulnerabilidades mediante GitHub Private Security Advisory.',
    whitepaperBtn: 'Security White Paper',
    securityBtn: 'Política SECURITY.md',
    advisoryBtn: 'Reportar vulnerabilidad',
  },
  faq: {
    eyebrow: 'Preguntas Frecuentes // FAQ',
    title: 'Dudas clave antes de migrar',
    subtitle: 'Respuestas directas basadas en el funcionamiento real de Cript.',
    items: [
      {
        question: '¿Cómo migro mis contraseñas desde Chrome u otro gestor?',
        answer:
          'Cript permite importar credenciales desde archivos CSV externos (como los exportados por Chrome) y mover bóvedas completas entre equipos usando paquetes nativos .crp.pack protegidos con contraseña.',
      },
      {
        question: '¿Qué pasa si cambio de computadora o reinstalo mi sistema?',
        answer:
          'Tus datos residen en tu archivo de bóveda local (.crp) o en un paquete de respaldo .crp.pack. Al no depender de una nube propietaria, basta con resguardar tu archivo cifrado y abrirlo en tu nueva instalación.',
      },
      {
        question: '¿Qué distribuciones de Linux son compatibles?',
        answer:
          'En Debian y Ubuntu puedes instalarlo directamente con APT usando la clave GPG oficial o descargando el paquete .deb. Para Fedora, RHEL u openSUSE está disponible el paquete .rpm, y para cualquier otra distribución el binario portable .AppImage.',
      },
      {
        question: '¿Cómo se actualiza Cript al salir nuevas versiones?',
        answer:
          'En Debian/Ubuntu se actualiza junto al sistema mediante apt update && apt upgrade. En escritorio, Cript integra tauri-plugin-updater apuntando a latest.json con verificación criptográfica de firma.',
      },
      {
        question: '¿Puedo auditar el código fuente o compilarlo por mi cuenta?',
        answer:
          'Sí. Tanto la aplicación Cript como su motor criptográfico Criptor en Rust son software libre bajo licencia GNU GPL-3.0 disponibles públicamente en GitHub.',
      },
    ],
    shareTitle: 'Comparte Cript o revisa el repositorio',
    shareBody:
      'Si buscas independencia digital real, comparte esta página o deja una estrella en GitHub para apoyar el proyecto.',
    shareBtn: 'Copiar enlace para compartir',
    shareSuccess: 'Enlace copiado al portapapeles.',
    starBtn: 'Estrella en GitHub',
  },
  footer: {
    tagline: 'Seguridad mediante aislamiento · Licencia GNU GPL-3.0 · Windows y Linux',
    privacy: 'Privacidad',
    terms: 'Términos',
    download: 'Descargar',
  },
};

const COPY_EN: LandingCopy = {
  locale: 'en',
  altLocale: 'es',
  altHref: '/',
  altLabel: 'ES',
  seo: {
    title: 'Cript — Local Password Manager | Windows & Linux',
    description:
      'Local-first credential manager for Windows and Linux. Store passwords, PINs, encrypted notes, and RFC 6238 2FA with SQLCipher, ChaCha20-Poly1305, and Argon2id in Rust.',
    ogLocale: 'en_US',
  },
  nav: {
    features: 'Features',
    comparison: 'Compare',
    downloads: 'Downloads',
    info: 'Info',
    faq: 'FAQ',
    githubAria: 'View source code on GitHub',
    infoBtn: 'Info',
    downloadBtn: 'Download',
  },
  hero: {
    badge: 'Security through Isolation · GPL-3.0',
    headlineLine1: 'Your secrets in a',
    headlineLine2: 'local vault.',
    subheadPrefix: 'is a desktop credential manager built for',
    subheadStrong: 'Windows & Linux',
    subheadSuffix:
      'Passwords, PINs, encrypted notes, and 2FA codes stay exclusively on your machine with multi-layer encryption and no cloud by default.',
    downloadCta: 'Download Cript',
    infoCta: 'Architecture & Info',
    statPlatformsLabel: 'Platforms',
    statPlatformsValue: 'Windows · Linux',
    statEngineLabel: 'Engine',
    statReleaseLabel: 'Latest release',
    discStatus: 'OFFLINE-FIRST',
  },
  features: {
    eyebrow: 'Vault Modules // Capabilities',
    title: 'Full control on your own hardware',
    subtitleBefore: 'Every tool inside Cript operates on your local encrypted',
    subtitleAfter: 'database with zero telemetry or relay servers.',
    items: [
      {
        id: 'vault',
        code: 'MOD-01',
        title: 'Credential Vault',
        description:
          'Store sites, usernames, passwords, recovery codes, and notes with a built-in generator, strength meter, and clipboard auto-clear.',
        accent: 'purple',
      },
      {
        id: 'pins',
        code: 'MOD-02',
        title: 'PINs & Access Codes',
        description:
          'Keep bank cards, quick access codes, and application PINs inside the same local encrypted vault.',
        accent: 'cyan',
      },
      {
        id: 'notes',
        code: 'MOD-03',
        title: 'Encrypted Notes & Files',
        description:
          'Rich-text board editor with attachment import support (.docx, .pdf, .xlsx, .txt, and .md).',
        accent: 'magenta',
      },
      {
        id: 'totp',
        code: 'MOD-04',
        title: '2FA Authenticator (TOTP)',
        description:
          'RFC 6238 support with QR code setup, live verification, and single-use recovery codes.',
        accent: 'purple',
      },
      {
        id: 'portable',
        code: 'MOD-05',
        title: '.crp.pack & CSV Import',
        description:
          'Move vaults via password-protected .crp.pack packages or import directly from external CSV exports like Chrome.',
        accent: 'cyan',
      },
      {
        id: 'hardening',
        code: 'MOD-06',
        title: 'Built-in Terminal & Hardening',
        description:
          'Query the vault from an integrated command shell with idle auto-lock, remote-connection detection, and EN/ES themes.',
        accent: 'magenta',
      },
    ],
  },
  comparison: {
    eyebrow: 'Digital Sovereignty // Local vs Cloud',
    title: 'Why keep your vault isolated',
    subtitle:
      'When your encrypted vault never leaves your system, remote breach vectors on third-party servers are eliminated.',
    colCriterion: 'Dimension',
    colCloud: 'Cloud Password Manager',
    colCript: 'Cript (Local)',
    rows: [
      {
        criterion: 'Vault storage',
        cloud: 'Replicated on third-party remote servers',
        cript: 'Stored exclusively on your local disk (.crp), no cloud by default',
      },
      {
        criterion: 'Attack surface',
        cloud: 'Online accounts, sync APIs, and centralized vault targets',
        cript: 'Network-isolated design decoupling UI from the Rust Criptor core',
      },
      {
        criterion: 'Encryption & KDF',
        cloud: 'Varies by vendor sync architecture',
        cript: 'SQLCipher AES-256 + ChaCha20-Poly1305 + Argon2id (64 MB)',
      },
      {
        criterion: 'RAM protection',
        cloud: 'Standard browser or client memory handling',
        cript: 'Physical zeroization, mlock / VirtualLock, and disabled core dumps',
      },
      {
        criterion: 'Auditability & license',
        cloud: 'Often proprietary or gated behind paid tiers',
        cript: 'Open-source under GNU GPL-3.0',
      },
    ],
  },
  downloads: {
    eyebrow: 'Binary Distribution // Cross-Platform',
    title: 'Direct download for your OS',
    subtitle:
      'Signed installers for Windows and Linux, plus an active APT repository for Debian/Ubuntu alongside .deb, .rpm, and AppImage packages.',
    historyBtn: 'All GitHub Releases',
    detectedBadge: 'Detected OS',
    windowsSub: 'x86_64 · .exe & .msi installers',
    windowsPoints: [
      'Direct NSIS (.exe) or Windows Installer (.msi) built via GitHub Actions.',
      'Native .crp file association and VirtualLock non-swappable memory protection.',
      'Signed desktop updates delivered via latest.json.',
    ],
    windowsPrimaryCta: 'Download .exe',
    windowsSecondaryCta: 'Download .msi',
    windowsSourceCta: 'Source code on GitHub',
    linuxSub: 'APT · .deb · .rpm · .AppImage',
    aptHeading: 'APT Repository (Debian / Ubuntu)',
    copyAria: 'Copy APT commands to clipboard',
    copySuccess: 'APT commands copied to clipboard.',
    copyFallback: 'Automatic copy failed; please select the commands manually.',
    linuxDirectTitle: 'Direct package downloads',
    linuxDebLabel: 'Debian / Ubuntu (.deb)',
    linuxRpmLabel: 'Fedora / RHEL (.rpm)',
    linuxAppImageLabel: 'Portable (.AppImage)',
    gpgBtn: 'Download GPG Public Key (.gpg)',
    sigLabel: '.sig signature',
    releaseBannerTag: 'Live Release',
    releaseBannerBody: 'Signed installers published and APT repository synced at aaronlomas.github.io/cript.',
    releaseNotesBtn: 'Release notes on GitHub',
  },
  info: {
    eyebrow: 'Technical Info // Security & Transparency',
    title: 'Criptor Engine & Process Isolation',
    subtitle:
      'Cript decouples the frontend UI from its Rust cryptographic core to reduce exposure and protect secrets at rest and in RAM.',
    archTitle: '4-Layer Architecture',
    archBtn: 'Explore Criptor SDK on GitHub',
    layers: [
      {
        step: '01',
        name: 'Svelte 5 Interface',
        role: 'Decoupled presentation layer with no direct access to unencrypted storage.',
        tech: 'Svelte 5 + TypeScript',
      },
      {
        step: '02',
        name: 'Tauri 2 Orchestration',
        role: 'Secure IPC bridge between the webview and host OS, with built-in self-updater.',
        tech: 'Tauri 2 (src-tauri)',
      },
      {
        step: '03',
        name: 'Criptor SDK Engine',
        role: 'Standalone Rust cryptographic core handling encryption and memory zeroization.',
        tech: 'Rust · aaronlomas/criptor',
      },
      {
        step: '04',
        name: 'Local .crp Vault',
        role: 'Persisted exclusively on your device with no cloud by default.',
        tech: 'SQLCipher + ChaCha20',
      },
    ],
    specs: [
      {
        layer: 'Storage',
        algorithm: 'SQLite + SQLCipher (AES-256-CBC)',
        detail:
          'Page integrity via HMAC-SHA512 (encrypt-then-MAC) and PBKDF2-HMAC-SHA512 (256,000 iterations) protecting entries, schema, and indexes.',
      },
      {
        layer: 'Per-Entry Secrets',
        algorithm: 'ChaCha20-Poly1305 (AEAD)',
        detail:
          'Each individual sensitive entry is additionally protected with Authenticated Encryption with Associated Data.',
      },
      {
        layer: 'Brute-Force Resistance',
        algorithm: 'Argon2id (64 MB / 3 iter / 4 threads)',
        detail:
          'Password Hashing Competition standard tuned to resist GPU and ASIC cracking.',
      },
      {
        layer: 'Forensic RAM Hardening',
        algorithm: 'Zeroization + mlock / VirtualLock',
        detail:
          'Secrets are overwritten with zeros immediately after use, pinned out of swap, and shielded against core dumps.',
      },
    ],
    govEyebrow: 'Governance & Security',
    govTitle: 'Public Docs & Private Vulnerability Reports',
    govBody:
      'Open-source under GNU GPL-3.0. Read the technical Security White Paper or report flaws privately via GitHub Security Advisory.',
    whitepaperBtn: 'Security White Paper',
    securityBtn: 'SECURITY.md Policy',
    advisoryBtn: 'Report vulnerability',
  },
  faq: {
    eyebrow: 'Frequently Asked Questions // FAQ',
    title: 'Key answers before switching',
    subtitle: 'Straight technical answers grounded in how Cript actually works.',
    items: [
      {
        question: 'How do I migrate my passwords from Chrome or another manager?',
        answer:
          'Cript imports credentials from external CSV files (such as Chrome exports) and lets you move entire vaults between machines using password-protected .crp.pack packages.',
      },
      {
        question: 'What happens if I switch computers or reinstall my OS?',
        answer:
          'Your data lives in your local .crp vault file or an exported .crp.pack backup. Because there is no proprietary cloud dependency, simply back up your encrypted file and unlock it on the new machine.',
      },
      {
        question: 'Which Linux distributions are supported?',
        answer:
          'Debian and Ubuntu users can install via the official APT repository or the .deb package. Fedora, RHEL, and openSUSE can use the .rpm package, and any other distro can run the universal .AppImage.',
      },
      {
        question: 'How does Cript handle updates?',
        answer:
          'APT users receive updates through apt update && apt upgrade. Desktop builds also include tauri-plugin-updater pointing to latest.json with signature verification.',
      },
      {
        question: 'Can I audit or build the source code myself?',
        answer:
          'Yes. Both the Cript desktop application and the Criptor Rust engine are open-source under GNU GPL-3.0 on GitHub.',
      },
    ],
    shareTitle: 'Spread the word or inspect the code',
    shareBody:
      'Share this page with anyone looking for a local-first password manager, or star the repository on GitHub.',
    shareBtn: 'Copy share link',
    shareSuccess: 'Link copied to clipboard.',
    starBtn: 'Star on GitHub',
  },
  footer: {
    tagline: 'Security through Isolation · GNU GPL-3.0 · Windows & Linux',
    privacy: 'Privacy',
    terms: 'Terms',
    download: 'Download',
  },
};

/* Devuelve el diccionario traducido segun idioma */
export function getLandingCopy(locale: Locale): LandingCopy {
  return locale === 'en' ? COPY_EN : COPY_ES;
}

