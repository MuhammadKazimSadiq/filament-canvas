import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: resolve(__dirname, 'resources/dist'),
        emptyDirBeforeWrite: true,
        manifest: false,
        lib: {
            entry: resolve(__dirname, 'resources/js/tldraw-editor/main.tsx'),
            name: 'FilamentCanvas',
            formats: ['iife'],
            fileName: () => 'filament-canvas.js',
            cssFileName: 'filament-canvas',
        },
        rollupOptions: {
            output: {
                assetFileNames: 'filament-canvas.[ext]',
            },
        },
    },
    define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
    },
})
