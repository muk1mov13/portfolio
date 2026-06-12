import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Build vaqtida VITE_SITE_URL bo'lsa OG/Twitter rasmlarini absolute URL qiladi.
function siteMetaPlugin(siteUrl) {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const base = siteUrl.replace(/\/$/, '');
      return html
        .replace('content="/og-image.jpg"', `content="${base}/og-image.jpg"`)
        .replace('name="twitter:image" content="/og-image.jpg"', `name="twitter:image" content="${base}/og-image.jpg"`)
        .replace(
          '<!-- SITE_URL -->',
          `<meta property="og:url" content="${base}" />\n    <link rel="canonical" href="${base}" />`,
        );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || '';

  return {
    plugins: [react(), tailwindcss(), siteMetaPlugin(siteUrl)],
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.js',
    },
  };
});
