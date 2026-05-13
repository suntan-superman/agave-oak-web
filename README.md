# Agave & Oak

Public sample restaurant/event venue website for the Merxus AI booking workflow.

## Local Development

```powershell
cd C:\Users\sjroy\Source\Merxus\agave-oak-web
npm install
npm run dev
```

Copy `.env.example` to `.env` and adjust values as needed:

```txt
VITE_MERXUS_API_BASE_URL=http://localhost:4000
VITE_TENANT_SLUG=agave-oak
VITE_SITE_NAME=Agave & Oak
VITE_PUBLIC_ADDRESS=1711 18th Street, Bakersfield, CA 93301
```

## Backend Connection

The public site calls the existing Merxus AI backend:

```txt
GET  /api/public/venues/agave-oak/config
GET  /api/public/venues/agave-oak/availability
POST /api/public/venues/agave-oak/event-requests
```

Set `AGAVE_OAK_TENANT_ID` or create `publicVenueConfigs/agave-oak` with a `tenantId` that points to the restaurant tenant used by the Merxus AI web app.

## Menu

The public menu is loaded from:

```txt
public/data/agave_and_oak_latin_american_menu.csv
```

The CSV is demo/sample data. For the full Merxus AI admin experience, import the same CSV into the tenant menu in the Merxus AI web app.

## Build

```powershell
npm run build
```

Netlify uses `netlify.toml` and publishes `dist`.
