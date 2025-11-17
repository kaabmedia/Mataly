## Mataly

Next.js + React + Tailwind + shadcn/ui + WooCommerce API

### Installatie

1. Maak `.env.local` met je WooCommerce gegevens:

```
WOO_BASE_URL=https://jouwdomein.nl
WOO_CONSUMER_KEY=ck_...
WOO_CONSUMER_SECRET=cs_...
```

2. Installeer dependencies en start dev server:

```
npm install
npm run dev
```

3. Open `http://localhost:3000`. Ga naar `/products` om Woo-producten te laden.

### shadcn/ui

De basis is geconfigureerd (Tailwind tokens en util). Je kunt extra componenten toevoegen met de CLI:

```
npx shadcn@latest add avatar card input
```

### Structuur

- `src/app` — App Router pagina's
- `src/components/ui` — shadcn/ui componenten (Button toegevoegd)
- `src/lib/woo.ts` — WooCommerce REST API client

