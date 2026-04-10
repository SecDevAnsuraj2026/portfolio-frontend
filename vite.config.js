import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiServer = env.API_SERVER || 'http://localhost:5000'
  const useHttps = env.VITE_DEV_HTTPS === 'true'

  return {
    plugins: [react(), ...(useHttps ? [basicSsl()] : [])],
    server: {
      host: '0.0.0.0',
      https: useHttps,
      proxy: {
        '/api': {
          target: apiServer,
          changeOrigin: true,
          secure: false,
        },
        '/uploads': {
          target: apiServer,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  }
})
