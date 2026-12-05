# Security and privacy notes

- No authentication, user accounts, database, payments, file uploads, or server API endpoints exist in this application.
- Predictor, calculator, and priority optimizer state remain browser-local; no submitted form values are sent to a server.
- The Astro build is static (`output: 'static'`) and bundles no server credentials or secrets.
- `.gitignore` excludes `.env`, `.env.*`, `.dev.vars`, `*.pem`, `*.key`, and `.astro/`.
- Strict SHA-256 `Content-Security-Policy` (`security.csp`) is generated per static route in `astro.config.mjs`, complemented by `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, and `frame-ancestors 'self'` in `public/_headers` (and mirrored in `vercel.json`).
- JSON-LD output in `Layout.astro` escapes `<` characters (`\u003c`), and all external links use `HTTPS` and `noopener noreferrer` when opened in a new tab.
- CI (`ci.yml`) pins GitHub Actions by commit SHA with `contents: read` permissions and runs `npm audit --audit-level=high`, `npm run lint`, `npm test`, and `npm run build`.
- `npm audit` currently reports `0` vulnerabilities across the dependency tree. Review with `npm audit` after dependency updates before deployment.
