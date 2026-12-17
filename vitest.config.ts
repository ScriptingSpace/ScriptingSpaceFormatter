import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Matches the vitest setup used by every sibling distribution package
// (scribble, template, comfy-dashboard): happy-dom + globals + src glob.
// Uses the shared root happy-dom setup (vitest.setup.ts); this package does not
// mount CodeMirror, so the ResizeObserver / layout-geometry polyfills used by
// Scribble are not required.

// Same define as vite.config.ts: vitest.config.ts takes precedence over
// vite.config.ts, so without this the __APP_VERSION__ constant (footer
// version display) would be undefined inside tests.
const pkg = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf-8'),
) as { version: string };

export default defineConfig({
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
    },
    test: {
        setupFiles: [fileURLToPath(new URL('../../vitest.setup.ts', import.meta.url))],
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.{test,spec}.{ts,tsx}', 'bin/**/*.test.{ts,tsx}'],
        passWithNoTests: true,
    },
});
