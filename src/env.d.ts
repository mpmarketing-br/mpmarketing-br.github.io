/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_NEWSLETTER_ENDPOINT?: string;
  readonly PUBLIC_QUIZ_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
