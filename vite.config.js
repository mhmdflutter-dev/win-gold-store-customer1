import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

/** Keep in sync with `src/utils/brandAssets.js` BRAND_VERSION when regenerating public/brand. */
const BRAND_VERSION = '10'
const brand = (file) => `/brand/${file}?v=${BRAND_VERSION}`

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: [
        'favicon.ico',
        'favicon-16x16.png',
        'favicon-32x32.png',
        'favicon-48x48.png',
        'apple-touch-icon.png',
        'brand/**/*',
        'fonts/**/*',
        'robots.txt',
        'og-image.jpg',
        'og-image.webp',
      ],
      manifest: {
        id: '/',
        name: 'WinGold Store | عالم التسوق غزة',
        short_name: 'WinGold Store',
        description:
          'WinGold Store | عالم التسوق غزة — أكثر من 20 نوعًا من المتاجر، عروض مميزة، سحوبات، نقاط وخدمة توصيل.',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/',
        start_url: '/',
        lang: 'ar',
        dir: 'rtl',
        categories: ['shopping', 'lifestyle'],
        shortcuts: [
          {
            name: 'إدخال الكود',
            short_name: 'الكود',
            description: 'افتح شاشة إدخال الكود مباشرة',
            url: '/?pwaAction=code',
            icons: [{ src: brand('logo-64.webp'), sizes: '64x64', type: 'image/webp' }],
          },
          {
            name: 'السوق العام',
            short_name: 'السوق',
            description: 'تصفّح السوق العام',
            url: '/marketplace',
            icons: [{ src: brand('logo-64.webp'), sizes: '64x64', type: 'image/webp' }],
          },
          {
            name: 'نقاطي',
            short_name: 'نقاطي',
            description: 'تابع نقاطك وفرص الفوز',
            url: '/center',
            icons: [{ src: brand('logo-64.webp'), sizes: '64x64', type: 'image/webp' }],
          },
        ],
        icons: [
          {
            src: brand('logo-64.webp'),
            sizes: '64x64',
            type: 'image/webp',
            purpose: 'any',
          },
          {
            src: brand('logo-128.webp'),
            sizes: '128x128',
            type: 'image/webp',
            purpose: 'any',
          },
          {
            src: brand('logo-192.webp'),
            sizes: '192x192',
            type: 'image/webp',
            purpose: 'any',
          },
          {
            src: brand('logo-256.webp'),
            sizes: '256x256',
            type: 'image/webp',
            purpose: 'any',
          },
          {
            src: brand('logo-384.webp'),
            sizes: '384x384',
            type: 'image/webp',
            purpose: 'any',
          },
          {
            src: brand('logo-512.webp'),
            sizes: '512x512',
            type: 'image/webp',
