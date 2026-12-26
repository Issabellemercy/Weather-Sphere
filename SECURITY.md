# Security Policy

## Scope
WeatherSphere is currently a browser-only React application. It does not have a
server, user accounts, authentication, a database, or a private API-key store.
Weather and geocoding requests are made from the visitor's browser to Open-Meteo.

## Reporting a vulnerability
Please do not publish details of an exploitable vulnerability in a public issue.
Contact the repository maintainer privately through the GitHub profile/contact
method listed in the repository. Include the affected file, steps to reproduce,
and potential impact. Do not include real passwords, tokens, or personal data.

## Maintainer release checklist
- Keep `.env`, `.env.*` and credential files out of Git; commit only `.env.example`.
- Never put secrets in React code or `VITE_*` variables. Browser-bundled values
  are public and can be read by anyone.
- Review dependency alerts and run `npm audit` before releases; update dependencies
  and test `npm run build`.
- Enable GitHub secret scanning and push protection where available.
- Enable Dependabot security updates and review pull requests before merging.
- Use HTTPS on the production host and configure the security headers supplied
  in `netlify.toml` or `vercel.json` for the matching host.
- Restrict deployment permissions and protect the production branch.
- Re-check the data provider's terms, rate limits, attribution and commercial-use
  rules before launch.

## Current limitations
This frontend-only project cannot securely enforce server-side rate limits,
hide API credentials, validate trusted data on a server, or protect a private
backend because it currently has no backend. Add a server/API proxy only if
future requirements need private credentials or server-side controls.
