export interface FeatureItem {
  id: string;
  code: string;
  title: string;
  description: string;
  accent: 'purple' | 'cyan' | 'magenta';
}

export interface CryptoSpec {
  layer: string;
  algorithm: string;
  detail: string;
}

export interface ArchitectureNode {
  step: string;
  name: string;
  role: string;
  tech: string;
}

/* Enlaces reales del proyecto Cript */
export const CRIPT_LINKS = {
  repo: 'https://github.com/aaronlomas/cript',
  criptorRepo: 'https://github.com/aaronlomas/criptor',
  releasesLatest: 'https://github.com/aaronlomas/cript/releases/latest',
  releasesAll: 'https://github.com/aaronlomas/cript/releases',
  securityAdvisory: 'https://github.com/aaronlomas/cript/security/advisories/new',
  gpgKeyUrl: 'https://aaronlomas.github.io/cript/cript-archive-keyring.gpg',
  aptRepoUrl: 'https://aaronlomas.github.io/cript',
} as const;

/* Rutas internas para los documentos Markdown del proyecto */
export function getLocalDocRoutes(locale: 'es' | 'en') {
  return locale === 'en'
    ? {
        privacy: '/en/privacy/',
        terms: '/en/terms/',
        security: '/en/security/',
        whitepaper: '/en/whitepaper/',
      }
    : {
        privacy: '/privacidad/',
        terms: '/terminos/',
        security: '/seguridad/',
        whitepaper: '/whitepaper/',
      };
}

/* Comandos APT oficiales documentados en el repositorio */
export const LINUX_APT_COMMANDS = [
  'curl -fsSL https://aaronlomas.github.io/cript/cript-archive-keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/cript-archive-keyring.gpg',
  'echo "deb [arch=amd64 signed-by=/usr/share/keyrings/cript-archive-keyring.gpg] https://aaronlomas.github.io/cript stable main" | sudo tee /etc/apt/sources.list.d/cript.list > /dev/null',
  'sudo apt update && sudo apt install cript',
] as const;

/* Capacidades verificadas en el README de Cript */
export const CRIPT_FEATURES: FeatureItem[] = [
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
];

/* Especificaciones criptográficas del motor Criptor SDK */
export const CRYPTO_SPECS: CryptoSpec[] = [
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
];

/* Arquitectura desacoplada de procesos */
export const ARCHITECTURE_LAYERS: ArchitectureNode[] = [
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
];

