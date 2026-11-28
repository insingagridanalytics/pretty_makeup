# Pretty Makeup Kigali

Mobile-first beauty salon & boutique website with a real, server-persisted staff admin panel (`/admin`) for **Pretty Makeup Kigali** (KG 11 Avenue, Ikaze House, Kigali, Rwanda). All appointments and product orders route directly to WhatsApp (`+250 786 206 852`) with no online payment required.

---

## Features
- **Public Storefront (`/`)**:
  - Black-to-light-grey luxury hero with bespoke gold/black beauty illustration (or staff-uploaded hero photo).
  - 4-tab printed salon menu (**Makeup & lessons**, **Nails & hair**, **Eyebrow tattoo**, **Facial & wax**) with one-tap **Book** pre-selection.
  - Responsive shop grid with category filters, `RWF` formatting (`Ask for price` for `0`), `Out of stock` state, and WhatsApp order buttons.
  - **Our Work** horizontal carousel plus a live **3×2 Instagram Grid** fetched via the Instagram Graph API (`IG_ACCESS_TOKEN`) and optional pinned Instagram post/Reel embeds (`/api/instagram-oembed`).
  - WhatsApp appointment form with live green chat-bubble preview, date/time validation, and direct call buttons.
  - Embedded Google Map (`-1.9589495, 30.1103091`) and Kigali studio hours.
- **Staff Admin Panel (`/admin`)**:
  - Real staff authentication using salted `scrypt` password hashing (`data/auth.json`) or `ADMIN_PASSCODE` / `ADMIN_EMAIL` environment variables, plus signed 24-hour Bearer sessions (`SESSION_SECRET`).
  - Server-persisted JSON store (`data/store.json`) and local image uploads (`public/uploads/{products,gallery,hero}`) with live SSE synchronization (`/api/events`) across open tabs.
  - Numbered 4-step product creator, live `12,000` RWF price formatting, 200-char description counter, client-side image compression (`max 1200px`, JPEG `0.8`), upload progress bars, drag/arrow reordering, and in-app delete confirmation dialogs.

---

## 1. Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## 2. Setting Up Staff Admin (`/admin`)

1. Visit `/admin`.
2. On first run (when `ADMIN_PASSCODE` is not set in `.env`), create your salon staff email and password (minimum 8 characters) to claim ownership of the admin portal.
3. Alternatively, set `ADMIN_EMAIL`, `ADMIN_PASSCODE`, and `SESSION_SECRET` in your environment variables / Secrets panel to enforce env-managed credentials.

---

## 3. Live Instagram Grid & Embeds Setup

See [SOCIAL_SETUP.md](./SOCIAL_SETUP.md) for instructions on configuring `IG_ACCESS_TOKEN` (for the live 3×2 Instagram grid) and optional `META_OEMBED_ACCESS_TOKEN` (for server-side oEmbed metadata).
