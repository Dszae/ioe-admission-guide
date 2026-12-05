import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ioe-admission.dipeshsapkota7.com.np',
  integrations: [
    react(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.8,
      serialize(item) {
        if (item.url === 'https://ioe-admission.dipeshsapkota7.com.np/' || item.url.endsWith('/predictor/')) {
          item.changefreq = 'daily';
          item.priority = 1.0;
        } else if (item.url.endsWith('/profile/')) {
          item.changefreq = 'weekly';
          item.priority = 0.95;
        } else if (item.url.endsWith('/calculator/') || item.url.endsWith('/syllabus/')) {
          item.changefreq = 'daily';
          item.priority = 0.95;
        }
        return item;
      }
    })
  ],
  output: 'static',
  build: {
    format: 'directory'
  },
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data:",
        "connect-src 'self' https://cloudflareinsights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'"
      ],
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com']
      },
      styleDirective: {
        resources: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com']
      }
    }
  }
});
