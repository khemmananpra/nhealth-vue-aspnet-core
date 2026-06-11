/// <reference types="vite/client" />

// เพิ่มประเภทที่คุณต้องการ
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_APP_VERSION: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}