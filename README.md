# Auto Ease

Build a modern, mobile-first used car dealership website with a clean, light, professional design focused on generating leads and making inventory management simple for the dealership owner.

Design Requirements

Bright, modern UI with plenty of white space

Responsive design optimized for desktop, tablet, and mobile

Fast-loading pages

Professional automotive styling similar to top online dealerships

Subtle animations and hover effects

Use a clean color palette (white, light gray, charcoal accents, and one configurable primary brand color)

SEO-friendly structure

Pages

Home Page

Hero section with dealership branding

Featured vehicles carousel

Search inventory section

Financing call-to-action

Why Buy From Us section

Customer testimonials

Contact information and map

Footer with social media links

Inventory Page

Grid and list view options

Vehicle cards with:

Main photo

Year

Make

Model

Mileage

Price

Exterior color

Stock number

"View Details" button

Search and filtering by:

Make

Model

Year

Price range

Mileage

Body style

Sort by:

Price

Mileage

Year

Recently added

Vehicle Detail Page

Large image gallery

Vehicle specifications

Features and options

Vehicle description

Financing inquiry form

Schedule test drive form

Contact dealer button

Share vehicle functionality

About Page

Dealership story

Team information

Why customers choose the dealership

Contact Page

Contact form

Phone number

Email

Address

Embedded map

Business hours

Admin Requirements

Create a secure admin dashboard that allows the dealership owner to manage inventory without technical knowledge.

Inventory management should include:

Add vehicle

Edit vehicle

Delete vehicle

Mark vehicle as sold

Duplicate vehicle listings

Upload multiple photos via drag-and-drop

Set featured vehicles

Bulk inventory updates

Inventory status:

Available

Pending

Sold

Vehicle fields:

VIN

Year

Make

Model

Trim

Mileage

Price

Exterior color

Interior color

Transmission

Engine

Fuel type

Drive type

Condition

Features

Description

Photos

Technical Requirements

Use Supabase for authentication, database, and storage

Admin login with role-based access

Store vehicle images in Supabase Storage

Real-time inventory updates

Optimized image loading

Form validation throughout

Accessible design

Clean component architecture

Ready for deployment

Lead Generation

Contact forms save directly to database

Financing inquiry forms save to database

Test drive requests save to database

Admin dashboard includes lead management section

Email notifications for new leads

Additional Features

Vehicle comparison tool

Save favorite vehicles

Recently viewed vehicles

Vehicle status badges (New Arrival, Sale Pending, Sold)

Financing calculator

Printable vehicle details page

Social sharing support

Goal

The website should feel like a modern independent dealership website that can compete visually with Carvana and AutoTrader while remaining extremely simple for the dealership owner to maintain. The owner should be able to add a new vehicle with photos in under 2 minutes and remove sold inventory with a single click.

 "Generate VIN decoding automatically from the VIN number using a public VIN API so most vehicle details auto-populate when adding inventory." That one feature alone can save hours of data entry.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ignite-auto-sales.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/049f76bd-edf6-429c-a30c-027a36d6d68b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
