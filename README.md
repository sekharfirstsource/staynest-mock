# StayNest Mock API (static)

Synthetic data only. Each endpoint is a static JSON file served by GitHub Pages.

## Endpoints

| Step | Method | URL path |
|---|---|---|
| Availability | GET | /api/v1/properties/PR-1001/availability.json |
| Quote | POST | /api/v1/quotes.json |
| Create booking | POST | /api/v1/bookings.json |
| Booking status lookup | GET | /api/v1/bookings/{booking_id}.json |
| Host profile | GET | /api/v1/hosts/{host_id}.json |

Synthetic host IDs: `HST-2001` (Approved), `HST-2002` (In review), `HST-2003` (Needs more information).

Booking status values: `Host should accept`, `Booking confirmed`, `Not yet confirmed`, `Declined`.

Synthetic booking IDs available: `SN629104` (Not yet confirmed), `SN482913` (Booking confirmed), `SN731558` (Host should accept), `SN604237` (Not yet confirmed), `SN915406` (Declined).

Static hosting ignores request bodies, query strings and the X-API-Key header, so every call returns the same response for a given URL. An unknown booking ID returns a 404 from GitHub Pages.

## Publish with GitHub Pages

1. Push this folder to the main branch of sekharfirstsource/staynest-mock.
2. In the repo, go to Settings, then Pages. Set Source to Deploy from a branch, branch main, folder / (root).
3. Base URL: https://sekharfirstsource.github.io/staynest-mock

Example: https://sekharfirstsource.github.io/staynest-mock/api/v1/quotes.json
