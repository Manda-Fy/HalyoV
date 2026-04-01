/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  readonly VITE_EVENTBRITE_TOKEN?: string;
  readonly [key: string]: string | undefined;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}
