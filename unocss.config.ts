/** @format */

import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetUno,
  presetWebFonts,
  presetWind,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  shortcuts: [
    // 自定义快捷方式
    ['btn-primary', 'bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition-colors'],
    ['card', 'bg-white rounded-lg shadow-md p-6'],
    ['text-title', 'text-2xl font-bold text-gray-800'],
    ['text-subtitle', 'text-lg text-gray-600'],
  ],
  rules: [
    [
      /^view-transition-([\w-]+)$/,
      ([, name]) => ({ 'view-transition-name': name }),
    ],
  ],
  theme: {
    colors: {
      primary: '#8d63e6',
      primaryHover: '#C3ABF6',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
      brand: {
        main: '#8d63e6',
        font: '#333',
      },
    },
  },
  presets: [
    presetUno(),
    presetWind(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
    }),
    presetTypography(),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
})
