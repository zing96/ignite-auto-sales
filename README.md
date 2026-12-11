# Tank's Timeless Classics (dealership demo)

A demo dealership inventory application for a fictional vintage and collector car dealer. The dealership, vehicles, prices, financing terms, testimonials, address, and phone number are all fictional.

Live demo: https://auto.gavinz.work

## What it covers

- **Public site.** Home, inventory with filters, vehicle detail pages by stock number, about, contact, and a sitemap.
- **Financing estimator.** A payment estimate based on price, down payment, rate, and term.
- **Owner admin.** Sign-in protected screens to add, edit, and manage vehicles and inventory.
- **VIN decoding.** The vehicle form fills in details from the NHTSA vPIC VIN decoding service.

## Status

A demo built with AI-assisted development. It is not production software.

## Stack

TanStack Start, React 19, TypeScript, Tailwind CSS, and Supabase.

## Run locally

```sh
npm install
npm run dev
```

A Supabase project is required. See `src/integrations/supabase`.
