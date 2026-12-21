# StayNest Mock API

Synthetic data only. Two deployment options:

1. **Local Node.js Server** (for dynamic searches and bookings) — `npm start`
2. **GitHub Pages** (for static endpoints) — deployed via git push

This document covers the local server. See [SERVER_SETUP.md](SERVER_SETUP.md) for detailed API docs and Zendesk integration steps.

## Local Server Endpoints (Node.js Express)

**Base URL:** `http://localhost:3000`

| Feature | Method | Endpoint | Description |
|---|---|---|---|
| **Search properties by city** | GET | `/api/v1/properties/search/{city}.json` | Returns properties, rates, and availability (Dec 22-29) |
| **Get property details** | GET | `/api/v1/properties/{property_id}` | Full property information |
| **Confirm booking** | GET | `/api/v1/bookings/confirm.json` | Returns booking confirmation with success status |
| **Get booking status** | GET | `/api/v1/bookings/{booking_id}.json` | Retrieve booking details and status |

### Supported Cities (8 locations)
- `Hyderabad` (Taj Residency Heights) - £50/night
- `Mumbai` (Marina Bay Suites) - £60/night
- `Delhi` (Delhi Palace Resort) - £70/night
- `Bangalore` (Bangalore Tech Park Suites) - £55/night
- `Goa` (Goa Beach Paradise Villa) - £80/night
- `Jaipur` (Jaipur Heritage Haveli) - £45/night
- `Kolkata` (Kolkata Heritage House) - £48/night
- `Barcelona` (Gothic Quarter Apartment) - £75/night

**Availability:** December 22-29, 2026 (8 days)

### Create Booking Request Body
```json
{
  "property_id": "PR-5001",
  "check_in": "2026-12-20",
  "check_out": "2026-12-23",
  "number_of_rooms": 2,
  "guest_email": "guest@example.com",
  "guest_name": "John Doe"
}
```

### Response Example
```json
{
  "booking_id": "SN847392",
  "property_name": "Taj Residency Heights",
  "city": "Hyderabad",
  "check_in": "2026-12-20",
  "check_out": "2026-12-23",
  "number_of_rooms": 2,
  "total": 315,
  "currency": "GBP",
  "status": "Pending"
}
```

**Price calculation:** `(nights × rate/night × rooms) + cleaning_fee`

## Publish with GitHub Pages

1. Push this folder to the main branch of sekharfirstsource/staynest-mock.
2. In the repo, go to Settings, then Pages. Set Source to Deploy from a branch, branch main, folder / (root).
3. Base URL: https://sekharfirstsource.github.io/staynest-mock

Example: https://sekharfirstsource.github.io/staynest-mock/api/v1/quotes.json

## Host Cancellation Flow (Zendesk procedure)

Base URL: `https://sekharfirstsource.github.io/staynest-mock`

| # | Action | Endpoint (GET) | Input |
|---|---|---|---|
| 1 | Get host properties | `/api/v1/hosts/{host_id}/properties.json` | `host_id` |
| 2 | Get property bookings | `/api/v1/properties/{property_id}/bookings.json` | `property_id` |
| 3 | Cancel booking + notify guest | `/api/v1/bookings/{booking_id}/cancel.json` | `booking_id` |

Test data: HST-5001 (PR-5001, PR-5009, PR-5010), HST-5002 (PR-5002, PR-5011), HST-5003 (PR-5003, PR-5012). Bookings SN740101–SN740105, SN740201–SN740203, SN740301–SN740303.

Static mock: cancel always returns success; nothing is actually changed. Unknown IDs return 404.
