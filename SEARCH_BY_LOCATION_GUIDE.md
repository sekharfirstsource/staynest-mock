# Search Properties by Location - Zendesk Integration Guide

## Overview

This feature allows customers to search for available properties in specific cities. The API returns a list of properties with availability dates for the next 7 days, rates, and room information.

---

## API Endpoints

### 1. List All Supported Cities
**Endpoint:** `GET /api/v1/properties/search.json`

**Response:**
```json
{
  "supported_cities": [
    {
      "city": "Hyderabad",
      "country": "India",
      "endpoint": "/api/v1/properties/search/Hyderabad.json",
      "properties_count": 1
    },
    {
      "city": "Mumbai",
      "country": "India",
      "endpoint": "/api/v1/properties/search/Mumbai.json",
      "properties_count": 1
    },
    {
      "city": "Barcelona",
      "country": "Spain",
      "endpoint": "/api/v1/properties/search/Barcelona.json",
      "properties_count": 1
    }
  ]
}
```

---

### 2. Search Properties by City
**Endpoint:** `GET /api/v1/properties/search/{city}.json`

**Supported Cities:**
- `Hyderabad` → https://[your-domain]/api/v1/properties/search/Hyderabad.json
- `Mumbai` → https://[your-domain]/api/v1/properties/search/Mumbai.json
- `Barcelona` → https://[your-domain]/api/v1/properties/search/Barcelona.json

**Example Response (Hyderabad):**
```json
{
  "city": "Hyderabad",
  "country": "India",
  "count": 1,
  "properties": [
    {
      "property_id": "PR-5001",
      "name": "Taj Residency Heights",
      "location": "Banjara Hills, Hyderabad, India",
      "nightly_rate": 50,
      "cleaning_fee": 15,
      "max_guests": 4,
      "number_of_rooms": 2,
      "available_dates": [
        "2026-12-18", "2026-12-19", "2026-12-20",
        "2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24"
      ],
      "available_dates_display": "Dec 18 - Dec 24, 2026 (7 days)",
      "host_id": "HST-5001",
      "rating": 4.8,
      "reviews": 142
    }
  ],
  "search_timestamp": "2026-12-18T10:00:00Z"
}
```

---

## Zendesk Workflow Integration

### Step 1: Bot Asks for City
```
Bot: "Which city are you interested in?
     🇮🇳 Hyderabad
     🇮🇳 Mumbai
     🇪🇸 Barcelona"

Customer selects: "Hyderabad"
→ Store in: {city}
```

### Step 2: Create Custom Action - "Search Properties by City"

In Zendesk, create a custom action with these settings:

**Action Name:** "Search Properties by City"

**Inputs:**
- `city` (text, required) — The city name selected by customer

**Request Configuration:**
- **Method:** GET
- **Endpoint URL:** 
  ```
  https://your-domain/api/v1/properties/search/{city}.json
  ```
  Use the `{ }` button to insert `{city}` as a dynamic variable.

**Authentication:** None

**Body:** Empty (GET request)

**Outputs to map:**
- `properties` → Array of available properties
- `city` → City name
- `count` → Number of properties found

---

### Step 3: Display Properties to Customer

**Bot displays:**
```
Found {count} properties in {city}:

For each property:
  🏠 {property_name}
     📍 {location}
     💰 £{nightly_rate}/night + £{cleaning_fee} cleaning
     🛏️  {number_of_rooms} room(s), up to {max_guests} guests
     📅 Available: {available_dates_display}
     ⭐ {rating}/5 ({reviews} reviews)
     [SELECT THIS PROPERTY]
```

### Step 4: User Selects Property
```
Customer clicks: "SELECT THIS PROPERTY"
→ Store: {property_id} = "PR-5001"
```

### Step 5: Ask for Check-in & Check-out Dates
```
Bot: "Which dates would you like? 
      Available dates: Dec 18 - Dec 24, 2026"

Bot: "Check-in date? (YYYY-MM-DD)"
Customer: "2026-12-20"
→ Store in: {check_in}

Bot: "Check-out date? (YYYY-MM-DD)"
Customer: "2026-12-23"
→ Store in: {check_out}
```

### Step 6: Ask for Number of Rooms
```
Bot: "How many rooms do you need?"
     "Available: {number_of_rooms} room(s)"
     [1] [2] [3]...

Customer selects: 2
→ Store in: {number_of_rooms}
```

### Step 7: Create Custom Action - "Create Booking"

**Action Name:** "Create Booking"

**Inputs:**
- `property_id` = {property_id}
- `check_in` = {check_in}
- `check_out` = {check_out}
- `number_of_rooms` = {number_of_rooms}

**Request Configuration:**
- **Method:** POST
- **Endpoint URL:** `https://your-domain/api/v1/bookings.json`
- **Body (JSON):**
  ```json
  {
    "property_id": "{property_id}",
    "check_in": "{check_in}",
    "check_out": "{check_out}",
    "number_of_rooms": "{number_of_rooms}",
    "guest_email": "{customer.email}",
    "guest_name": "{customer.name}"
  }
  ```

**Outputs to map:**
- `booking_id` → Booking confirmation ID
- `status` → Booking status
- `total` → Total cost in GBP

---

### Step 8: Show Confirmation

```
✅ Booking Confirmed!

Booking ID: {booking_id}
Property: {property_name}
City: {city}
Check-in: {check_in}
Check-out: {check_out}
Rooms: {number_of_rooms}
Total: £{total} GBP
Status: {status}

📧 Confirmation email sent to: {customer.email}
The host will confirm within 24 hours.
```

---

## Example Price Calculation

**Property:** Taj Residency Heights (PR-5001)
- Nightly rate: £50
- Cleaning fee: £15
- Requested dates: Dec 20-23, 2026 (3 nights)
- Rooms: 2

**Calculation:**
```
Total = (nights × nightly_rate × rooms) + cleaning_fee
      = (3 × 50 × 2) + 15
      = 315 GBP
```

---

## Available Properties Summary

| City | Property | Location | Rate/Night | Rooms | Availability |
|---|---|---|---|---|---|
| Hyderabad | Taj Residency Heights | Banjara Hills | £50 | 2 | Dec 18-24 |
| Mumbai | Marina Bay Suites | Worli | £60 | 1 | Dec 18-24 |
| Barcelona | Gothic Quarter Apartment | Gothic Quarter | £75 | 1 | Dec 18-24 |

---

## Testing in Zendesk

1. **Test Search Action:**
   ```
   Input: Hyderabad
   Expected Output: 1 property found (Taj Residency Heights)
   ```

2. **Test Create Booking:**
   ```
   Inputs:
   - property_id: PR-5001
   - check_in: 2026-12-20
   - check_out: 2026-12-23
   - number_of_rooms: 2
   
   Expected Output:
   - booking_id: SN + 6 random digits
   - status: Pending
   - total: 315
   ```

---

## Notes

- Each city JSON file contains all properties available in that location
- Available dates are updated for the next 7 days (you can modify them in the JSON files)
- Booking IDs are automatically generated as `SN + 6 random digits`
- Cleaning fee is added only once per booking, not per room
- Host confirmation status will be "Pending" until host accepts

---

## Adding More Cities & Properties

To add a new city with properties:

1. Add properties to `data/staynest_synthetic_data.json` with the city name
2. Create a new JSON file: `api/v1/properties/search/{CityName}.json`
3. Update `api/v1/properties/search.json` to include the new city
4. Update README with the new city in the supported list
5. Push to GitHub

---

## Troubleshooting

| Issue | Solution |
|---|---|
| "City not found" | Check the city name matches exactly (Hyderabad, Mumbai, Barcelona) |
| Properties not showing | Verify the city JSON file exists in `api/v1/properties/search/` |
| Booking fails | Check all required fields are provided (property_id, check_in, check_out, number_of_rooms) |
| Incorrect pricing | Verify the nightly_rate and cleaning_fee in the property details |
