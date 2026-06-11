import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Award,
  Wrench,
  FileCheck,
  ArrowRight,
  Search,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { VehicleCard } from "@/components/site/VehicleCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { fetchFeaturedVehicles, fetchVehicles } from "@/lib/vehicles-api";
import heroImage from "@/assets/hero-classic.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tank's Timeless Classics — Curated Vintage & Collector Cars" },
      {
        name: "description",
        content:
          "Browse curated vintage and collector automobiles at Tank's Timeless Classics. Muscle cars, sports cars, and rare classics — inspected, documented, and road-ready.",
      },
      { property: "og:title", content: "Tank's Timeless Classics" },
      {
        property: "og:description",
        content: "Curated vintage and collector automobiles in Charlotte, NC.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: fetchVehicles });
  const { data: featured = [] } = useQuery({ queryKey: ["vehicles", "featured"], queryFn: fetchFeaturedVehicles });
  const makes = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.make))).sort(),
    [vehicles],
  );
  const featuredVehicles = (featured.length ? featured : vehicles).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImage}
            alt="Classic muscle car in a sunlit showroom"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/20" />
        </div>
        <div className="container-page py-20 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 backdrop-blur px-3 py-1 text-xs font-medium text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Hand-picked vintage & collector cars
            </div>
            <h1 className="mt-5 font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-foreground text-balance leading-[1.05]">
              Timeless machines.{" "}
              <span className="text-primary">Hand-selected.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Tank's Timeless Classics curates investment-grade vintage and
              collector automobiles. Each vehicle is inspected, documented, and
              ready for its next chapter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/inventory">
                  Browse Inventory <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Visit the Showroom</Link>
              </Button>
            </div>

            {/* Quick search */}
            <Card className="mt-10 p-4 md:p-5 shadow-[var(--shadow-elevated)]">
              <form
                className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const make = (form.elements.namedItem("make") as HTMLSelectElement).value;
                  const q = (form.elements.namedItem("q") as HTMLInputElement).value;
                  const params = new URLSearchParams();
                  if (make) params.set("make", make);
                  if (q) params.set("q", q);
                  window.location.href = `/inventory?${params.toString()}`;
                }}
              >
                <select
                  name="make"
                  className="h-11 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  defaultValue=""
                >
                  <option value="">All Makes</option>
                  {makes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                <Input name="q" placeholder="Search model, year, color…" className="h-11" />
                <Button type="submit" size="lg" className="gap-2">
                  <Search className="h-4 w-4" /> Search
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-secondary/50">
        <div className="container-page py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: "25+", l: "Years curating" },
            { n: "500+", l: "Classics delivered" },
            { n: "150-pt", l: "Inspection" },
            { n: "All 50", l: "States shipped" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-2xl md:text-3xl font-semibold text-primary">{s.n}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featuredVehicles.length > 0 && (
        <section className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Featured"
            title="This week's headliners"
            subtitle="A rotating selection of our finest current arrivals."
            action={
              <Button asChild variant="ghost" className="gap-1">
                <Link to="/inventory">View all <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((v) => (
              <VehicleCard key={v.stock} v={v} />
            ))}
          </div>
        </section>
      )}

      {/* Financing CTA */}
      <section id="financing" className="container-page pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-[var(--gradient-hero)] text-primary-foreground p-8 md:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-10 -bottom-10 h-60 w-60 rounded-full bg-white/5 blur-2xl" />
          <div className="relative grid md:grid-cols-[1.5fr_1fr] gap-8 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-primary-foreground/70 font-semibold">
                Collector Financing
              </div>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-balance">
                Drive the dream — terms built for collectors.
              </h2>
              <p className="mt-3 text-primary-foreground/80 max-w-xl">
                Specialty lenders, rates from 6.49% APR*, and terms up to 144
                months. Pre-qualify in minutes with a soft credit pull.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/contact">Pre-Qualify Now</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Link to="/inventory">Browse Inventory</Link>
                </Button>
              </div>
            </div>
            <Card className="p-5 text-foreground">
              <h3 className="font-display text-lg font-semibold">Payment estimator</h3>
              <p className="text-xs text-muted-foreground mt-1">Approximate, for illustration.</p>
              <PaymentEstimator />
            </Card>
          </div>
        </div>
      </section>

      {/* Why Buy */}
      <section className="container-page pb-16 md:pb-24">
        <SectionHeading
          eyebrow="Why Tank's"
          title="The way buying a classic should feel"
          subtitle="No pressure. No surprises. Just honest cars and straight answers."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: ShieldCheck, t: "150-Point Inspection", d: "Every vehicle inspected by an in-house master technician." },
            { Icon: FileCheck, t: "Verified History", d: "Documentation, ownership chain, and service records." },
            { Icon: Wrench, t: "Ready to Enjoy", d: "Sorted, serviced, and road-tested before delivery." },
            { Icon: Award, t: "25+ Years Trusted", d: "A reputation built one handshake at a time." },
          ].map(({ Icon, t, d }) => (
            <Card key={t} className="p-6 hover-lift">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/50 border-y border-border">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by collectors across the country"
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                q: "Tank delivered exactly the Camaro he described — better, honestly. Smoothest classic-car purchase I've ever made.",
                a: "Mark D.",
                l: "Austin, TX",
              },
              {
                q: "Documentation was meticulous. The car arrived on the dot, on the truck, with a binder full of history.",
                a: "Sandra P.",
                l: "Portland, OR",
              },
              {
                q: "Real enthusiasts who actually care about the cars. I'll be a customer for life.",
                a: "James L.",
                l: "Chicago, IL",
              },
            ].map((t) => (
              <Card key={t.a} className="p-6">
                <div className="flex gap-0.5 text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-foreground leading-relaxed">"{t.q}"</p>
                <div className="mt-4 text-sm">
                  <div className="font-semibold">{t.a}</div>
                  <div className="text-xs text-muted-foreground">{t.l}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Map */}
      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Visit"
          title="Come see them in person"
          subtitle="Our Charlotte showroom is open six days a week. We'd love to meet you."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden p-0">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-80.85%2C35.21%2C-80.79%2C35.25&amp;layer=mapnik"
              className="w-full h-72 md:h-full min-h-[300px] border-0"
              loading="lazy"
            />
          </Card>
          <Card className="p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold">Tank's Timeless Classics</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> 1420 Heritage Blvd, Charlotte, NC 28202</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary" /> (555) 555-0199</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary" /> hello@tanksclassics.com</li>
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Hours</h4>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li className="flex justify-between"><span>Mon – Fri</span><span>9a – 7p</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>10a – 6p</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>By Appointment</span></li>
              </ul>
            </div>
            <Button asChild className="mt-6 w-full">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </Card>
        </div>
      </section>
    </>
  );
}

function PaymentEstimator() {
  const [price, setPrice] = useState(55000);
  const [down, setDown] = useState(10000);
  const [rate, setRate] = useState(6.49);
  const [term, setTerm] = useState(72);
  const payment = useMemo(() => {
    const p = Math.max(0, price - down);
    const r = rate / 100 / 12;
    const n = term;
    if (!r) return p / n;
    return (p * r) / (1 - Math.pow(1 + r, -n));
  }, [price, down, rate, term]);
  return (
    <form className="mt-4 space-y-3 text-sm" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs">
          Vehicle price
          <Input type="number" value={price} onChange={(e) => setPrice(+e.target.value)} />
        </label>
        <label className="text-xs">
          Down payment
          <Input type="number" value={down} onChange={(e) => setDown(+e.target.value)} />
        </label>
        <label className="text-xs">
          Rate (APR %)
          <Input type="number" step="0.01" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </label>
        <label className="text-xs">
          Term (months)
          <Input type="number" value={term} onChange={(e) => setTerm(+e.target.value)} />
        </label>
      </div>
      <div className="rounded-lg bg-primary-soft p-4 flex items-baseline justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">Est. monthly</span>
        <span className="font-display text-2xl font-semibold text-primary">
          ${payment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </span>
      </div>
    </form>
  );
}
