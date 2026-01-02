import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

import tailwindcss from '@tailwindcss/vite'



export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    
    
    // PWA configuration
    // This plugin enables PWA features like service workers and manifest
    // It allows the app to be installed on devices and work offline
    // The configuration includes assets like icons and a manifest file
    // The manifest defines the app's name, theme color, and icons for different devices
    // The theme color is set to a specific red, and the background color is a dark brown
    // The app will open in standalone mode, similar to a native app
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',               // Tab icon
        'apple-touch-icon.png',      // iOS shortcut icon
        'masked-icon.svg' ,
        'assets/fonts/Manrope/Manrope-VariableFont_wght.ttf',
        'assets/fonts/OleoScript/OleoScript-Regular.ttf', // Custom font
        'assets/images/logo.png',     // Logo image
        'assets/images/login-banner.png', // Login banner image
        'assets/images/login2.png',   // Login overlay image
                   // Optional SVG
      ],
      manifest: {
        name: 'Colala Store',
        short_name: 'Colala',
        description: 'A modern e-commerce platform',
        theme_color: '#ec1616',              // Updated theme color
        background_color: '#3d1c1c',         // Background color for splash screen
        display: 'standalone',               // PWA opens like a native app
        icons: [
          {
            src: '/web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: '/web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      }
    })
  ]
});
