# StayNest Mock API (static)

Synthetic data only. Each endpoint is a static JSON file served by GitHub Pages.

## Endpoints

| Step | Method | URL path |
|---|---|---|
| Availability | GET | /api/v1/properties/PR-1001/availability.json |
| Quote | POST | /api/v1/quotes.json |
| Create booking | POST | /api/v1/bookings.json |
| Booking lookup | GET | /api/v1/bookings/SN629104.json |

Static hosting ignores request bodies, query strings and the X-API-Key header, so every call returns the same response.

## Publish with GitHub Pages

1. Push this folder to the main branch of sekharfirstsource/staynest-mock.
2. In the repo, go to Settings, then Pages. Set Source to Deploy from a branch, branch main, folder / (root).
3. Base URL: https://sekharfirstsource.github.io/staynest-mock

Example: https://sekharfirstsource.github.io/staynest-mock/api/v1/quotes.json
