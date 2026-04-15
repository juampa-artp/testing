import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'

export default defineConfig({
  plugins: [
    react(),
    basicSsl() // This generates the fake HTTPS certificate
  ],
  server: {
    host: true // This broadcasts the app across your Wi-Fi network
  }
})
