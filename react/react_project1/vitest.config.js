import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        coverage: {
            // Directs the coverage module to look specifically inside src
            include: ['src/**/*.{js,jsx}'],
            exclude: ['src/main.jsx', 'public','node_modules'],
        },
    },
}) 