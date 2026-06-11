import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { VehicleCard } from "@/components/site/VehicleCard";
import { fetchVehicles } from "@/lib/vehicles-api";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — Tank's Timeless Classics" },
      {
        name: "description",
        content:
          "Browse our full inventory of vintage and collector cars. Filter by make, model, year, price, mileage, and body style.",
      },
      { property: "og:title", content: "Inventory — Tank's Timeless Classics" },
      { property: "og:description", content: "Curated vintage and collector cars available now." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({
    make: typeof s.make === "string" ? s.make : "",
    q: typeof s.q === "string" ? s.q : "",
  }),
  component: Inventory,
});

type Sort = "price-asc" | "price-desc" | "year-desc" | "mileage-asc" | "recent";

function Inventory() {
  const initial = Route.useSearch();
  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["vehicles-public"],
    queryFn: fetchVehicles,
  });
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    q: initial.q,
    make: initial.make,
    bodyStyle: "",
    minPrice: "",
    maxPrice: "",
    maxMileage: "",
    minYear: "",
  });
  const [sort, setSort] = useState<Sort>("recent");

  const makes = useMemo(() => Array.from(new Set(vehicles.map((v) => v.make))).sort(), [vehicles]);
  const bodyStyles = useMemo(() => Array.from(new Set(vehicles.map((v) => v.bodyStyle).filter(Boolean))).sort(), [vehicles]);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    let list = vehicles.filter((v) => {
      if (q) {
        const hay = `${v.year} ${v.make} ${v.model} ${v.trim ?? ""} ${v.exteriorColor}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.make && v.make !== filters.make) return false;
      if (filters.bodyStyle && v.bodyStyle !== filters.bodyStyle) return false;
      if (filters.minPrice && v.price < +filters.minPrice) return false;
      if (filters.maxPrice && v.price > +filters.maxPrice) return false;
      if (filters.maxMileage && v.mileage > +filters.maxMileage) return false;
      if (filters.minYear && v.year < +filters.minYear) return false;
      return true;
    });
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "year-desc": list = [...list].sort((a, b) => b.year - a.year); break;
      case "mileage-asc": list = [...list].sort((a, b) => a.mileage - b.mileage); break;
    }
    return list;
  }, [filters, sort, vehicles]);

  const reset = () =>
    setFilters({ q: "", make: "", bodyStyle: "", minPrice: "", maxPrice: "", maxMileage: "", minYear: "" });

  return (
    <div className="bg-secondary/30 min-h-[80vh]">
      <div className="bg-[var(--gradient-hero)] text-primary-foreground">
        <div className="container-page py-12 md:py-16">
          <div className="text-xs uppercase tracking-[0.22em] font-semibold text-primary-foreground/70">Inventory</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold">Every car, every detail.</h1>
          <p className="mt-3 max-w-xl text-primary-foreground/80">
            {vehicles.length} curated classics in stock. Filter to find your match.
          </p>
        </div>
      </div>

      <div className="container-page py-8 md:py-12 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <Card className="p-5 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Filters</h2>
              <button onClick={reset} className="text-xs text-primary hover:underline">Reset</button>
            </div>
            <div className="mt-5 space-y-4">
              <Field label="Keyword">
                <Input
                  placeholder="Mustang, blue, fastback…"
                  value={filters.q}
                  onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                />
              </Field>
              <Field label="Make">
                <Select value={filters.make} onChange={(v) => setFilters({ ...filters, make: v })} options={[{ v: "", l: "All makes" }, ...makes.map((m) => ({ v: m, l: m }))]} />
              </Field>
              <Field label="Body style">
                <Select value={filters.bodyStyle} onChange={(v) => setFilters({ ...filters, bodyStyle: v })} options={[{ v: "", l: "All styles" }, ...bodyStyles.map((m) => ({ v: m, l: m }))]} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Min price">
                  <Input type="number" placeholder="$" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} />
                </Field>
                <Field label="Max price">
                  <Input type="number" placeholder="$" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
                </Field>
              </div>
              <Field label="Max mileage">
                <Input type="number" placeholder="100,000" value={filters.maxMileage} onChange={(e) => setFilters({ ...filters, maxMileage: e.target.value })} />
              </Field>
              <Field label="Year (from)">
                <Input type="number" placeholder="1960" value={filters.minYear} onChange={(e) => setFilters({ ...filters, minYear: e.target.value })} />
              </Field>
            </div>
          </Card>
        </aside>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {vehicles.length} vehicles
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="lg:hidden gap-2" onClick={() => setShowFilters((s) => !s)}>
                {showFilters ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
                Filters
              </Button>
              <Select
                value={sort}
                onChange={(v) => setSort(v as Sort)}
                options={[
                  { v: "recent", l: "Recently added" },
                  { v: "price-asc", l: "Price: Low → High" },
                  { v: "price-desc", l: "Price: High → Low" },
                  { v: "year-desc", l: "Year: Newest" },
                  { v: "mileage-asc", l: "Mileage: Lowest" },
                ]}
              />
              <div className="hidden sm:flex items-center rounded-md border border-border bg-background">
                <button
                  onClick={() => setLayout("grid")}
                  className={`h-9 w-9 inline-flex items-center justify-center rounded-l-md ${layout === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setLayout("list")}
                  className={`h-9 w-9 inline-flex items-center justify-center rounded-r-md ${layout === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <Card className="p-12 text-center text-muted-foreground">Loading inventory…</Card>
          ) : filtered.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No vehicles match your filters.</p>
              <Button variant="outline" className="mt-4" onClick={reset}>Reset filters</Button>
            </Card>
          ) : (
            <div className={layout === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-4"}>
              {filtered.map((v) => (
                <VehicleCard key={v.stock} v={v} layout={layout} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { v: string; l: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
    >
      {options.map((o) => (
        <option key={o.v} value={o.v}>{o.l}</option>
      ))}
    </select>
  );
}
