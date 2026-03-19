import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), electron([
    {
      entry: 'electron/main.ts',
      onstart(options) {
        options.startup()
      },
    },
    {
      entry: 'electron/preload.ts',
      onstart(options) {
        options.reload()
      },
    }
  ]), renderer(), tailwindcss()],
  server: {
    port: 3000,
  },
})
