/// <reference types="astro/client" />

// Fotos con la extensión en mayúsculas.
declare module '*.JPG' {
  const metadata: import('astro').ImageMetadata;
  export default metadata;
}

interface ImportMetaEnv {
  readonly PUBLIC_ALLOW_INDEXING?: string;
}
