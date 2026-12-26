# Bechedaw.com

Bechedaw.com is a community marketplace for buying and selling pre-owned goods. Buyers can browse approved listings, search and filter by category, condition, location, and price, then start a checkout. Sellers can register for seller access, which requires approval.

## Project links

- Live URL: Not deployed yet.
- Client repository: Add the client repository URL before submission.
- Server repository: Add the server repository URL before submission.

## Features

- Responsive marketplace pages, category browsing, and listing details.
- Listing data, filters, sorting, and pagination loaded from the Express API (three listings per page).
- Better Auth email/password signup and login with buyer/seller role selection.
- Checkout orders use the listing price from MongoDB, not a client-supplied amount.
- SSLCommerz sandbox/live session initialization and server-side callback validation.
- Gemini-powered marketplace shopping suggestions with approved listing links.
- Six sample listings are seeded once into the listings collection.

## Local development

Use the same MongoDB URI and Better Auth secret in both apps. Copy each example file to `.env` and set your own values; do not commit `.env` or paste secrets into chat.

### Backend

```powershell
cd bechedaw-sever
npm install
Copy-Item .env.example .env
npm start
```

### Client

```powershell
cd bechedaw-client
npm install
Copy-Item .env.example .env
npm run dev
```

### Environment variables

The client uses `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL`, `MONGODB_URI`, and `BETTER_AUTH_SECRET`.

The server uses `PORT`, `CLIENT_URL`, `API_BASE_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `MONGODB_URI`, `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWORD`, `SSLCOMMERZ_IS_LIVE`, `GEMINI_API_KEY`, and `GEMINI_MODEL`. Keep the Gemini key and payment credentials only in the server `.env`. Start with `SSLCOMMERZ_IS_LIVE=false` and sandbox credentials. Set `API_BASE_URL` to a publicly reachable HTTPS server URL for deployed gateway callbacks. Use a MongoDB replica set for the transactional payment callback updates.

## Test accounts

No shared test credentials are included. Create buyer and seller accounts through signup. Seller accounts start pending. An admin test account must be provisioned securely in the database; no default admin password is stored in this repository.

## Packages

Client: Next.js, React, Tailwind CSS, Better Auth, Lucide React, and the Shadcn component packages listed in `package.json`.

Server: Express, MongoDB Node.js driver, Better Auth MongoDB adapter, CORS, and dotenv.

## Known assignment gaps

- JWT verification and complete role/ownership checks are not yet applied to every protected API.
- Admin/seller dashboards, user order history, reviews, seller applications, and management CRUD are incomplete.
- The live deployment URL and role-based test accounts still need to be created and documented.
