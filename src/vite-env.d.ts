/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AI_API_URL: string;
  readonly VITE_AI_DEFAULT_USER_ID: string;
  readonly VITE_AI_MAX_CONTEXT_CHARS: string;
  readonly VITE_AI_TOP_K: string;
  readonly VITE_FRUITASK_API_URL: string;
  readonly VITE_FRUITASK_API_KEY: string;
  readonly VITE_ATTORNEYS_TABLE_ID: string;
  readonly VITE_PRACTICE_AREAS_TABLE_ID: string;
  readonly VITE_CONTACT_INFO_TABLE_ID: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_COMPANY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
