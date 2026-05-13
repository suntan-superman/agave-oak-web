# Agave & Oak — Latin-American Restaurant + Private Event Venue Website
## Codex-Ready Implementation Specification

## Project Summary

Create a second sample Merxus AI restaurant/event-center tenant with a connected public website and a matching Merxus AI booking workflow.

The sample tenant is:

**Agave & Oak**  
Latin-American Cuisine • Events • Cocktails  
1711 18th Street  
Bakersfield, CA 93301

This site should demonstrate how Merxus AI can support a restaurant/event venue that has:

- a public marketing website
- a public private-event booking calendar
- Syncfusion Scheduler availability display
- private event inquiry form
- staff confirmation workflow
- public/private calendar privacy modes
- SMS and email notifications
- optional projected rental revenue
- menu support
- seamless sync with the Merxus AI web app booking system

This is not for simple dinner reservations. The primary booking flow is for private events.

---

# Business Concept

## Name

Agave & Oak

## Location

1711 18th Street  
Bakersfield, CA 93301

## Theme

Latin-American cuisine with a polished event-venue experience.

The visual language should feel:

- warm
- modern
- upscale but approachable
- Latin-American inspired
- agave green and oak/gold accented
- appropriate for private events, birthdays, corporate parties, fundraisers, weddings, and cocktail receptions

## Suggested Brand Positioning

Agave & Oak is a modern Latin-American restaurant and event venue in downtown Bakersfield, combining vibrant cuisine, craft cocktails, warm hospitality, and private-event flexibility.

---

# Deliverables Required

Build the following:

1. New public React JavaScript website
2. Syncfusion-powered private event booking calendar
3. Public event request form
4. Menu page using provided/generated CSV data
5. Admin-safe booking integration with the Merxus AI backend
6. SMS/email notification workflow for new booking requests
7. Tenant configuration for Agave & Oak
8. Public/private booking visibility controls
9. Optional projected revenue fields
10. Netlify-ready deployment configuration
11. Logo asset integration
12. Documentation for local development and deployment

---

# Files Provided With This Spec

Use these generated assets:

```txt
agave_and_oak_latin_american_menu.csv
agave_and_oak_logo.svg
```

The CSV follows the same field structure as the uploaded Outback reference file:

```txt
name,description,price,category,isAvailable,tags,includedSides,extraChargeSides,Unnamed: 8,Unnamed: 9,Unnamed: 10
```

The final three unnamed columns are preserved for compatibility with the source import format but do not need to be displayed publicly unless the current menu import system expects them.

---

# Recommended Repository / Folder Structure

## Recommendation

Create the Agave & Oak website as a standalone frontend app inside the existing Merxus repository root.

Recommended location:

```txt
C:\Users\sjroy\Source\Merxus\agave-oak-web
```

Do NOT place the website inside:

```txt
C:\Users\sjroy\Source\Merxus\merxus-ai-backend
```

## Reasoning

The website is a public frontend. It should call backend APIs but should not live inside the backend source folder.

This keeps:

- Netlify deployment clean
- build settings isolated
- environment variables clear
- backend code protected
- future venue templates easier to replicate

## Target Structure

```txt
C:\Users\sjroy\Source\Merxus\
  merxus-ai-backend\
  web\
  mobile\
  legends-venue-web\
  agave-oak-web\
    public\
      images\
        logo\
        gallery\
      data\
        agave_and_oak_latin_american_menu.csv
    src\
      assets\
      components\
      config\
      pages\
      services\
      styles\
      utils\
    .env.example
    netlify.toml
    package.json
    vite.config.js
    README.md
```

---

# Technology Stack

Use:

- React JavaScript
- Vite
- Syncfusion Scheduler / Calendar
- React Router
- Netlify deployment
- Existing Merxus AI backend
- CSS modules, plain CSS, or Tailwind if already standard in this repo

Avoid:

- MongoDB
- Next.js unless required later
- direct Firebase writes from the public website
- exposing internal reservation/customer data publicly
- exposing Twilio/email/API secrets in the frontend

---

# Website Routes

## `/`

Home page.

Purpose:
Market the venue and drive users to private event booking.

Sections:

1. Hero
2. Venue highlights
3. Event types
4. Featured menu preview
5. Event spaces preview
6. Availability CTA
7. Contact/location CTA

Suggested hero copy:

```txt
Host your next event at Agave & Oak.
Latin-American cuisine, craft cocktails, warm hospitality, and flexible private-event space in downtown Bakersfield.
```

Primary CTA:

```txt
Check Event Availability
```

Secondary CTA:

```txt
View Menu
```

---

## `/menu`

Menu page.

Purpose:
Show the Latin-American menu generated from the CSV.

Required behavior:

- Load menu items from the CSV or imported menu JSON generated from the CSV.
- Group by category.
- Display name, description, price, tags, included sides, and extra-charge sides.
- Hide unavailable items.
- Provide category navigation/filtering.
- Make the menu mobile-friendly.

Suggested categories:

- Appetizers
- Salads
- Soups
- Tacos
- Entrees
- Burgers & Sandwiches
- Shareables
- Sides
- Desserts
- Cocktails
- Non-Alcoholic
- Event Packages

Important:
The "Event Packages" category should be clearly labeled as sample/private event package pricing that staff confirms.

Display disclaimer:

```txt
Menu items, pricing, and event packages are sample data for this demo tenant and may be updated by staff.
```

---

## `/event-spaces`

Show available private-event venue areas.

For this sample tenant, create these areas:

```js
[
  {
    id: "main_dining_room",
    label: "Main Dining Room",
    shortLabel: "Dining Room",
    description: "A warm indoor space for dinners, birthdays, business gatherings, receptions, and private celebrations."
  },
  {
    id: "agave_room",
    label: "Agave Room",
    shortLabel: "Agave Room",
    description: "A semi-private event room ideal for birthdays, retirement parties, corporate events, and group dining."
  },
  {
    id: "oak_patio",
    label: "Oak Patio",
    shortLabel: "Patio",
    description: "An outdoor patio-style space for social events, cocktail receptions, fundraisers, and relaxed gatherings."
  }
]
```

Each space card should include:

- image placeholder
- description
- ideal event types
- "Request This Space" button

---

## `/events`

Show private event types:

- Weddings and receptions
- Birthday parties
- Corporate events
- Fundraisers
- Retirement parties
- Holiday parties
- Cocktail receptions
- Sports watch parties
- Private dining events

Each event type should have:

- short description
- CTA to request availability

---

## `/availability`

Core booking calendar page.

Use Syncfusion Scheduler.

Visitors should be able to:

- view public availability
- filter by venue area
- see color-coded reservation/request statuses
- submit a private event request
- select a venue area/date/time and launch a request form
- understand that requests are not confirmed until staff confirms

Required notice:

```txt
Private event requests are reviewed by Agave & Oak staff. Your reservation is not confirmed until you receive confirmation.
```

---

## `/request-event`

Dedicated request form page.

Also allow the same form to be opened as a modal from the calendar.

Fields:

### Contact

- full name
- phone number
- email

### Event Details

- event type
- requested date
- start time
- end time
- venue area requested
- estimated guest count
- food service needed
- bar service needed
- event package interest
- budget range
- notes/special requests
- alternate date
- callback requested

Required fields:

- name
- phone
- event type
- requested date
- start time
- estimated guest count
- venue area

Email is strongly encouraged but optional if phone is present.

---

## `/contact`

Include:

- restaurant name
- address
- embedded map link
- phone placeholder if added later
- CTA to check availability
- CTA to view menu
- social links placeholders
- Netlify-friendly static content

---

## `/admin`

Protected admin booking view.

This can either be:

1. inside this public website behind protected auth, or
2. linked to the existing Merxus AI web app booking admin.

Preferred:
Use the existing Merxus AI web app admin booking system if it already supports tenant bookings well.

This website can include an admin route only if authentication and authorization are already available.

Admin users should be able to:

- view full reservation/customer details
- see internal notes
- confirm reservation
- reject reservation
- mark deposit pending
- mark deposit received
- mark completed
- mark cancelled
- edit booking times
- update public visibility
- enter projected revenue
- send follow-up notifications

---

# Tenant Configuration

Create tenant slug:

```txt
agave-oak
```

Recommended tenant display name:

```txt
Agave & Oak
```

Recommended business type:

```txt
restaurant_event_venue
```

Recommended timezone:

```txt
America/Los_Angeles
```

Recommended sample capacity:

```txt
250
```

This capacity is only a demo placeholder. Make it configurable.

---

# Venue Area Config

Create:

```js
export const VENUE_AREAS = [
  {
    id: "main_dining_room",
    label: "Main Dining Room",
    shortLabel: "Dining Room",
    description: "A warm indoor space for dinners, birthdays, business gatherings, receptions, and private celebrations.",
    suggestedCapacity: 120
  },
  {
    id: "agave_room",
    label: "Agave Room",
    shortLabel: "Agave Room",
    description: "A semi-private event room ideal for birthdays, retirement parties, corporate events, and group dining.",
    suggestedCapacity: 80
  },
  {
    id: "oak_patio",
    label: "Oak Patio",
    shortLabel: "Patio",
    description: "An outdoor patio-style space for social events, cocktail receptions, fundraisers, and relaxed gatherings.",
    suggestedCapacity: 100
  }
];
```

---

# Reservation Status Model

Use the same reservation model and workflow as Legends wherever possible.

## Public-Facing Statuses

```js
[
  "available",
  "request_received",
  "pending_review",
  "confirmed",
  "deposit_pending",
  "blocked",
  "private_event"
]
```

## Internal Statuses

```js
[
  "request_received",
  "pending_review",
  "confirmed",
  "deposit_pending",
  "deposit_received",
  "cancelled",
  "rejected",
  "completed",
  "blocked",
  "hold"
]
```

## Recommended Status Colors

```js
export const STATUS_COLORS = {
  request_received: "#60A5FA",
  pending_review: "#F59E0B",
  confirmed: "#10B981",
  deposit_pending: "#8B5CF6",
  deposit_received: "#059669",
  cancelled: "#6B7280",
  rejected: "#EF4444",
  completed: "#14B8A6",
  blocked: "#111827",
  hold: "#F97316",
  private_event: "#10B981"
};
```

---

# Public Calendar Privacy Modes

The owner should be able to choose how much booking detail is visible publicly.

Implement:

```js
publicCalendarVisibility: "status_only" | "event_type_only" | "public_title"
```

## status_only

Public title examples:

```txt
Agave Room - Pending
Oak Patio - Confirmed
```

## event_type_only

Public title examples:

```txt
Birthday Party - Pending
Corporate Event - Confirmed
```

## public_title

Public title examples:

```txt
Garcia Wedding Reception
Company Holiday Party
```

Only show public title if staff explicitly configured one.

Default:

```txt
status_only
```

---

# Backend API Integration

The website must integrate with the existing Merxus AI backend reservation system.

Do not write directly to Firebase from the public frontend.

Use or extend these endpoints:

```txt
GET  /public/venues/:tenantSlug/config
GET  /public/venues/:tenantSlug/availability
POST /public/venues/:tenantSlug/event-requests
```

Admin endpoints can reuse the existing Merxus AI web app booking admin endpoints from Legends if available.

If not, create:

```txt
GET    /admin/venues/:tenantId/event-requests
GET    /admin/venues/:tenantId/event-requests/:id
PATCH  /admin/venues/:tenantId/event-requests/:id/status
PATCH  /admin/venues/:tenantId/event-requests/:id
POST   /admin/venues/:tenantId/event-requests/:id/notes
```

---

# Public Config Endpoint

## GET `/public/venues/agave-oak/config`

Expected response:

```json
{
  "tenantSlug": "agave-oak",
  "name": "Agave & Oak",
  "address": "1711 18th Street, Bakersfield, CA 93301",
  "timezone": "America/Los_Angeles",
  "businessType": "restaurant_event_venue",
  "publicCalendarVisibility": "status_only",
  "venueAreas": [
    {
      "id": "main_dining_room",
      "label": "Main Dining Room"
    },
    {
      "id": "agave_room",
      "label": "Agave Room"
    },
    {
      "id": "oak_patio",
      "label": "Oak Patio"
    }
  ],
  "operatingHours": {}
}
```

If operating hours are already in the Merxus AI backend tenant config, reuse them.

If not, do not block the booking system. Display:

```txt
Contact Agave & Oak for current event availability.
```

---

# Availability Endpoint

## GET `/public/venues/agave-oak/availability`

Query params:

```txt
start=2026-05-01
end=2026-06-01
venueAreaId=agave_room
```

Return only public-safe booking records:

```json
{
  "items": [
    {
      "id": "public_abc123",
      "venueAreaId": "agave_room",
      "venueAreaLabel": "Agave Room",
      "startTime": "2026-05-15T18:00:00-07:00",
      "endTime": "2026-05-15T23:00:00-07:00",
      "status": "confirmed",
      "publicTitle": "Private Event",
      "eventType": "Birthday Party",
      "isPublicDetailsVisible": false
    }
  ]
}
```

Do not include:

- customer name
- phone
- email
- private notes
- internal revenue
- staff notes

---

# Event Request Endpoint

## POST `/public/venues/agave-oak/event-requests`

Payload:

```json
{
  "venueAreaId": "agave_room",
  "eventType": "Birthday Party",
  "requestedDate": "2026-05-15",
  "startTime": "18:00",
  "endTime": "23:00",
  "estimatedGuestCount": 80,
  "customerName": "Jane Smith",
  "customerPhone": "+16615551234",
  "customerEmail": "jane@example.com",
  "foodServiceNeeded": true,
  "barServiceNeeded": true,
  "eventPackageInterest": "Event Taco Bar",
  "budgetRange": "$2,500 - $5,000",
  "alternateDate": "2026-05-22",
  "notes": "Interested in patio access and margarita bar.",
  "source": "agave_oak_website"
}
```

Response:

```json
{
  "success": true,
  "requestId": "booking_req_abc123",
  "status": "request_received",
  "message": "Your event request has been received. Agave & Oak staff will review and confirm availability."
}
```

---

# Firestore Document Shape

Use the same collection pattern created for Legends if available.

Recommended:

```txt
tenants/{tenantId}/eventReservations/{reservationId}
```

Document:

```js
{
  tenantId: "AGAVE_OAK_TENANT_ID",
  tenantSlug: "agave-oak",
  venueAreaId: "agave_room",
  venueAreaLabel: "Agave Room",
  eventType: "Birthday Party",
  requestedDate: "2026-05-15",
  startTime: "2026-05-15T18:00:00-07:00",
  endTime: "2026-05-15T23:00:00-07:00",
  timezone: "America/Los_Angeles",
  estimatedGuestCount: 80,

  customer: {
    name: "Jane Smith",
    phone: "+16615551234",
    email: "jane@example.com"
  },

  services: {
    foodServiceNeeded: true,
    barServiceNeeded: true,
    eventPackageInterest: "Event Taco Bar",
    patioRequested: true
  },

  pricing: {
    rentalFeeEstimate: null,
    foodEstimate: null,
    barEstimate: null,
    depositRequired: null,
    depositPaid: false,
    projectedRevenue: null,
    currency: "USD"
  },

  status: "request_received",

  publicDisplay: {
    visibility: "status_only",
    publicTitle: null,
    showEventType: false,
    showCustomerName: false
  },

  source: "agave_oak_website",

  internalNotes: [],
  customerNotes: "Interested in patio access and margarita bar.",

  notifications: {
    smsSentToStaff: false,
    emailSentToStaff: false,
    customerConfirmationSmsSent: false,
    customerConfirmationEmailSent: false
  },

  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp()
}
```

---

# Conflict Handling

Use the same booking conflict logic as Legends.

Blocking statuses:

```js
[
  "confirmed",
  "deposit_pending",
  "deposit_received",
  "blocked",
  "hold"
]
```

Soft statuses:

```js
[
  "request_received",
  "pending_review"
]
```

If a visitor selects a time with a soft conflict:

```txt
There is already a pending request for this space and time. You may still submit your request, and Agave & Oak staff will review availability.
```

If a visitor selects a confirmed/blocked time:

```txt
This space appears unavailable at that time. Please select another date, time, or venue area.
```

---

# Notifications

Use the existing Merxus backend notification infrastructure built for Legends.

## Staff SMS

```txt
New Agave & Oak event request:
Birthday Party
Agave Room
May 15, 6:00 PM - 11:00 PM
Guests: 80
Customer: Jane Smith
Phone: (661) 555-1234
```

## Staff Email

Subject:

```txt
New Agave & Oak Event Request — Birthday Party on May 15
```

Include:

- event type
- venue area
- date/time
- guest count
- customer name
- phone
- email
- food/bar needs
- event package interest
- notes
- admin review link

## Customer SMS

```txt
Thanks for your event request at Agave & Oak. Our team will review availability and contact you to confirm. Your reservation is not confirmed yet.
```

## Customer Email

Same message with full request summary.

---

# Optional Rental Costs / Projected Revenue

Add optional admin-only pricing fields:

```js
pricing: {
  rentalFeeEstimate: number | null,
  foodEstimate: number | null,
  barEstimate: number | null,
  depositRequired: number | null,
  depositReceived: number | null,
  projectedRevenue: number | null,
  finalRevenue: number | null
}
```

Admin reporting can show:

- projected revenue by month
- projected revenue by venue area
- pending deposits
- confirmed event value
- lost/cancelled event value

Do not expose internal pricing publicly unless explicitly enabled later.

---

# Menu Import Requirements

Use:

```txt
agave_and_oak_latin_american_menu.csv
```

Recommended backend path:

```txt
tenants/{tenantId}/menuItems/{menuItemId}
```

Recommended menu item shape:

```js
{
  tenantId: "AGAVE_OAK_TENANT_ID",
  name: "Birria Tacos",
  description: "Three crispy cheese birria tacos with onions, cilantro, salsa, and consommé.",
  price: 19.99,
  category: "Tacos",
  isAvailable: true,
  tags: ["signature", "popular"],
  includedSides: "Rice and beans",
  extraChargeSides: "",
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp()
}
```

Codex should create either:

1. a menu CSV import script, or
2. a static frontend CSV parser for demo mode plus backend import instructions.

Preferred:
Use backend import so menu can later be managed inside Merxus AI.

---

# Menu Page UX

## Desktop

- category tabs on left or top
- menu cards grouped by category
- price visible on card
- tags as subtle chips
- event packages highlighted separately

## Mobile

- sticky category selector
- simple stacked cards
- minimal borders
- quick jump to Event Packages

## Menu Disclaimer

Display:

```txt
Menu and event package details are sample data for this demo tenant and may be updated by staff.
```

---

# Website Design Direction

## Brand Palette

```js
const BRAND_COLORS = {
  background: "#0F120C",
  surface: "#171B12",
  surfaceSoft: "#202719",
  agave: "#1C8D68",
  agaveLight: "#7ED7B5",
  oak: "#8B5A2B",
  gold: "#D4A017",
  clay: "#B4532A",
  cream: "#F7E9CF",
  white: "#FFFFFF",
  muted: "#C9BFA9",
  danger: "#EF4444",
  success: "#10B981",
  warning: "#F59E0B"
};
```

## Visual Style

- dark warm background
- agave green accents
- oak/gold buttons
- elegant serif heading option
- clean sans-serif body text
- large food/event imagery
- modern cards
- subtle texture allowed, but not required

Avoid:
- cartoon cactus look
- clutter
- overly rustic theme
- low contrast text
- busy animations

---

# Logo Usage

Use the provided logo:

```txt
public/images/logo/agave_and_oak_logo.svg
```

Also create derived layout options if useful:

- full horizontal logo
- compact icon mark
- favicon

If generating favicon from SVG, keep it simple and recognizable.

---

# Frontend Environment Variables

Create `.env.example`:

```txt
VITE_MERXUS_API_BASE_URL=https://api.merxus.ai
VITE_TENANT_SLUG=agave-oak
VITE_SITE_NAME=Agave & Oak
VITE_PUBLIC_ADDRESS=1711 18th Street, Bakersfield, CA 93301
```

Local dev:

```txt
VITE_MERXUS_API_BASE_URL=http://localhost:4000
VITE_TENANT_SLUG=agave-oak
```

---

# Netlify Deployment

Create:

```txt
netlify.toml
```

Content:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

# Suggested Frontend File Structure

```txt
src/
  assets/
    logo/
    gallery/
  components/
    layout/
      Header.jsx
      Footer.jsx
      MobileNav.jsx
    calendar/
      VenueAvailabilityCalendar.jsx
      CalendarLegend.jsx
      VenueAreaFilter.jsx
      EventRequestModal.jsx
    forms/
      EventRequestForm.jsx
      FormField.jsx
      SubmitButton.jsx
    menu/
      MenuCategoryNav.jsx
      MenuItemCard.jsx
      MenuSection.jsx
      EventPackageCard.jsx
    venue/
      VenueSpaceCard.jsx
      EventTypeCard.jsx
      GalleryGrid.jsx
    common/
      CTAButton.jsx
      SectionHeader.jsx
      StatusBadge.jsx
  config/
    brand.js
    venueAreas.js
    statusColors.js
    siteConfig.js
    eventTypes.js
  pages/
    HomePage.jsx
    MenuPage.jsx
    EventSpacesPage.jsx
    EventsPage.jsx
    AvailabilityPage.jsx
    RequestEventPage.jsx
    ContactPage.jsx
    AdminPage.jsx
  services/
    apiClient.js
    publicVenueApi.js
    adminVenueApi.js
    menuApi.js
  utils/
    csvMenuParser.js
    dateTime.js
    calendarMapper.js
    validation.js
  styles/
    global.css
```

---

# Validation Rules

## Event Request Form

Validate:

- name required
- phone required
- event type required
- venue area required
- requested date required
- start time required
- end time required
- guest count required
- guest count > 0
- end time after start time
- email valid if provided
- warning if guest count exceeds configured venue capacity

---

# Event Type Enum

```js
export const EVENT_TYPES = [
  "Wedding",
  "Birthday Party",
  "Retirement Party",
  "Holiday Party",
  "Sports Watch Party",
  "Fundraiser",
  "Corporate Event",
  "Private Dining",
  "Cocktail Reception",
  "Rehearsal Dinner",
  "Banquet",
  "Other"
];
```

---

# Security Requirements

Public website must:

- never expose backend secrets
- never expose Firebase admin credentials
- never expose Twilio credentials
- never expose email credentials
- never expose customer details publicly
- call backend only through public-safe endpoints
- sanitize inputs
- rely on backend validation
- use backend rate limiting
- support CORS allowlist

Backend should include:

- rate limiting
- input validation
- origin allowlist
- spam protection
- optional CAPTCHA if needed

---

# CORS

Add allowed origins for:

```txt
http://localhost:5173
https://agave-oak.netlify.app
https://agave-and-oak.netlify.app
```

Update with production domain when known.

---

# Phased Implementation Plan

## Phase 1 — Tenant Setup

- create tenant config for `agave-oak`
- reuse Legends booking model where possible
- add Agave & Oak venue areas
- add public calendar visibility setting
- add menu feature flag

Acceptance:
- Agave & Oak appears as a tenant in Merxus AI
- booking endpoints resolve for `agave-oak`

---

## Phase 2 — Website Foundation

- create `agave-oak-web`
- install React/Vite dependencies
- setup routing
- setup global brand styling
- add logo
- add Home, Contact, Events, Event Spaces pages
- add Netlify config

Acceptance:
- app runs locally
- app builds
- pages are responsive
- logo displays correctly

---

## Phase 3 — Menu System

- place CSV in `public/data`
- create parser/importer
- render `/menu`
- group by category
- support availability filtering
- support tags/sides
- optionally import to backend menu collection

Acceptance:
- all generated menu rows display
- unavailable items are hidden
- mobile layout is clean
- event packages are clearly identified

---

## Phase 4 — Public Booking Calendar

- add Syncfusion Scheduler
- add venue resources
- fetch availability from backend
- apply status colors
- implement privacy-safe display
- add area filter
- mobile agenda/list behavior

Acceptance:
- bookings created in Merxus AI appear on website
- website requests appear in Merxus AI
- privacy rules are respected

---

## Phase 5 — Event Request Flow

- build request form
- launch from calendar and route page
- validate fields
- submit to backend
- display pending confirmation message

Acceptance:
- visitor can submit private event request
- backend creates reservation
- request status is `request_received`

---

## Phase 6 — Notifications

- reuse Legends notification services
- staff SMS
- staff email
- customer SMS
- customer email
- log notification status

Acceptance:
- staff receives SMS/email
- customer receives pending confirmation
- failures are logged

---

## Phase 7 — Admin / Merxus AI Integration

- ensure Merxus AI web app bookings page supports Agave & Oak
- full details visible to authorized users only
- status updates sync with public calendar
- pricing/projected revenue fields available internally

Acceptance:
- admin can confirm/reject/update
- website calendar updates after status changes
- private customer data remains protected

---

## Phase 8 — Netlify Deployment

- deploy to Netlify
- configure env vars
- verify CORS
- verify direct route refresh
- verify mobile

Acceptance:
- public site loads
- booking flow works in production
- calendar sync works in production

---

# Codex Execution Instructions

Before coding:

1. Inspect existing Legends implementation.
2. Identify reusable website patterns.
3. Identify existing public venue API endpoints.
4. Identify existing booking Firestore model.
5. Identify existing SMS/email notification services.
6. Identify Syncfusion usage.
7. Reuse the successful Legends architecture as the template.

Do not:

- create a new backend architecture
- create MongoDB
- bypass existing Merxus booking system
- expose private reservation data publicly
- hard-code production API URLs
- commit credentials
- break Legends

Do:

- create a reusable second tenant
- keep the site theme distinct
- preserve privacy controls
- include menu page
- make booking sync work both directions
- keep the website Netlify-ready
- keep all tenant-specific data config-driven

---

# Final Success Criteria

The project is successful when:

1. Agave & Oak has a polished Latin-American themed website.
2. The menu page displays the generated menu.
3. The website has private event-focused booking.
4. Syncfusion calendar shows public-safe availability.
5. Bookings sync with Merxus AI web app.
6. Bookings made in Merxus AI appear on the website.
7. Bookings made on the website appear in Merxus AI.
8. Email and SMS notifications are generated.
9. Admin users see full reservation/customer details.
10. Public users only see allowed calendar details.
11. Optional projected revenue fields exist internally.
12. The project deploys cleanly to Netlify.
13. The implementation can serve as a reusable Merxus restaurant/event tenant template.
