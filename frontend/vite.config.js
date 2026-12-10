import {env} from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {defineConfig} from 'vite'

const apiTarget = env.VITE_API_PROXY_TARGET ?? 'http://localhost:8091'

export default defineConfig({
    base: "/",
    plugins: [react(), tailwindcss()],
    preview: {
        port: 8080,
        strictPort: true,
    },
    server: {
        port: 8080,
        strictPort: true,
        host: true,
        proxy: {
            '/api': {
                target: apiTarget,
                changeOrigin: true,
            },
        },
    },
})
