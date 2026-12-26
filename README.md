# WeatherSphere 2.0

Weather and local time dashboard, defaulting to a Nigeria-wide overview.

## Features
- Nigeria overview for all 36 states and the FCT, with clickable capital-city weather markers.
- Worldwide city/country search and optional browser location lookup.
- Current conditions, feels-like temperature, humidity, wind, pressure, visibility, UV and rainfall.
- Live local clock and timezone for the selected place.
- 24-hour outlook and 7-day forecast.
- Optional PM2.5/PM10 air-quality snapshot when provider coverage is available.
- Cautious weather heads-up cards for high heat, likely rain and strong winds.
- Celsius/Fahrenheit toggle and saved places (in-memory only; no account or personal details).
- Responsive layout for desktop and mobile.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL printed by Vite.

## Data and limitations
Weather, geocoding and air-quality data are provided by [Open-Meteo](https://open-meteo.com/). The Nigeria overview uses the coordinates of each state capital as representative points. The map is a schematic locator rather than an official state-boundary or precipitation-radar layer; it is not a gridded, boundary-level weather analysis of every local government area. The Nigeria headline temperature and humidity are averages across the available state-capital points, while some detailed metrics are shown for the national reference coordinate. Forecasts are model estimates and should not replace official emergency alerts. Browser location is optional and is requested only when the visitor presses “Use my location”. No account, email, name or contact details are requested. Saved places are kept only in the current page session.

The free Open-Meteo API is intended for non-commercial use; check its current terms before commercial deployment. Attribution is included in the footer.


## Public GitHub and deployment security
- `.gitignore` excludes dependencies, build output, local environment files and common secrets.
- `.env.example` documents environment-file handling. This app currently needs no private API key.
- `SECURITY.md` explains vulnerability reporting and the release security checklist.
- Dependabot is configured to check npm dependencies weekly.
- `netlify.toml` and `vercel.json` provide HTTPS-host security headers and a restrictive Content Security Policy for those hosts. Use the matching file for your host; do not deploy both configurations blindly.
- GitHub Pages does not let a repository configure arbitrary HTTP response headers. If deploying there, use a host/CDN that supports security headers for stronger browser protections.

Before each public release, run `npm install`, `npm audit`, and `npm run build`. Review audit findings rather than blindly applying breaking updates. Enable GitHub secret scanning and push protection in the repository's Security settings if available.

**Important:** This is a public frontend. All code and browser-visible configuration can be inspected. Never add passwords, private tokens, or secret API keys to source files or `VITE_*` variables. Security headers reduce browser-side risks but do not replace server-side controls. No authentication or personal-data collection is implemented or needed for the current feature set.


## Recent interface updates
- Light and dark appearance modes with a saved preference in the browser.
- Motion details, animated map markers, hover feedback and reduced-motion support.
- Weather conditions refresh automatically every 15 minutes; Nigeria state-capital snapshots refresh every 30 minutes.
- Location lookup remains optional and uses the browser's geolocation permission only when a visitor selects "Use my location".

Weather and air-quality information is provided by Open-Meteo. Keep the provider credit in the footer in accordance with the provider's attribution requirements. Forecasts are estimates and are not official emergency alerts.
