import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Calendar,
  Gauge,
  Palette,
  Wrench,
  Fuel,
  Cog,
  Phone,
  Share2,
  Printer,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { formatMiles, formatPrice } from "@/data/vehicles";
import { fetchVehicleByStock } from "@/lib/vehicles-api";
import { toast } from "sonner";

export const Route = createFileRoute("/vehicles/$stock")({
  loader: async ({ params }) => {
    const v = await fetchVehicleByStock(params.stock);
    if (!v) throw notFound();
    return { vehicle: v };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.vehicle;
    if (!v) return { meta: [{ title: "Vehicle not found" }] };
    const title = `${v.year} ${v.make} ${v.model}${v.trim ? " " + v.trim : ""} — Tank's Timeless Classics`;
    const desc = `${v.year} ${v.make} ${v.model} • ${formatMiles(v.mileage)} • ${formatPrice(v.price)} • Stock #${v.stock}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: v.photos[0] ?? "" },
        { name: "twitter:image", content: v.photos[0] ?? "" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Vehicle not found</h1>
      <p className="mt-2 text-muted-foreground">This vehicle may have been sold.</p>
      <Button asChild className="mt-6"><Link to="/inventory">Back to inventory</Link></Button>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-2xl font-semibold">Couldn't load this vehicle</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: VehicleDetail,
});

function VehicleDetail() {
  const { stock } = Route.useParams();
  const initial = Route.useLoaderData();
  const { data: v = initial.vehicle } = useQuery({
    queryKey: ["vehicle-public", stock],
    queryFn: () => fetchVehicleByStock(stock),
    initialData: initial.vehicle,
  });
  const [active, setActive] = useState(0);

  if (!v) return null;

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const data = { title: `${v.year} ${v.make} ${v.model}`, text: "Check out this classic at Tank's", url };
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share(data); } catch {}
    } else if (typeof navigator !== "undefined") {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };

  const print = () => typeof window !== "undefined" && window.print();

  return (
    <div className="bg-secondary/30">
      <div className="container-page pt-6 pb-3">
        <Link to="/inventory" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>
      </div>

      <div className="container-page pb-16 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Card className="overflow-hidden p-0">
            <div className="relative aspect-[16/10] bg-muted">
              {v.photos[active] && (
                <img src={v.photos[active]} alt={`${v.year} ${v.make} ${v.model}`} className="h-full w-full object-cover" />
              )}
              <div className="absolute left-4 top-4 flex gap-2">
                {v.status === "sold" && <Badge className="bg-foreground text-background">Sold</Badge>}
                {v.status === "pending" && <Badge className="bg-warning text-warning-foreground">Sale Pending</Badge>}
                {v.newArrival && v.status === "available" && <Badge className="bg-accent-blue text-primary-foreground">New Arrival</Badge>}
              </div>
            </div>
            {v.photos.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto">
                {v.photos.map((p: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${i === active ? "border-primary" : "border-transparent"}`}
                  >
                    <img src={p} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </Card>

          <div className="mt-6 flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-semibold">
                {v.year} {v.make} {v.model}
              </h1>
              {v.trim && <p className="mt-1 text-muted-foreground">{v.trim}</p>}
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold text-primary">{formatPrice(v.price)}</div>
              <div className="text-xs text-muted-foreground mt-1">Stock #{v.stock} · VIN {v.vin}</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={share} className="gap-2"><Share2 className="h-4 w-4" />Share</Button>
            <Button variant="outline" size="sm" onClick={print} className="gap-2"><Printer className="h-4 w-4" />Print</Button>
          </div>

          <Card className="mt-6 p-6">
            <h2 className="font-display text-xl font-semibold">Specifications</h2>
            <dl className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <Spec Icon={Calendar} label="Year" value={String(v.year)} />
              <Spec Icon={Gauge} label="Mileage" value={formatMiles(v.mileage)} />
              <Spec Icon={Palette} label="Exterior" value={v.exteriorColor} />
              <Spec Icon={Palette} label="Interior" value={v.interiorColor} />
              <Spec Icon={Cog} label="Transmission" value={v.transmission} />
              <Spec Icon={Wrench} label="Engine" value={v.engine} />
              <Spec Icon={Fuel} label="Fuel" value={v.fuelType} />
              <Spec Icon={Cog} label="Drive" value={v.driveType} />
              <Spec Icon={Wrench} label="Condition" value={v.condition} />
            </dl>
          </Card>

          <Card className="mt-6 p-6">
            <h2 className="font-display text-xl font-semibold">Description</h2>
            <p className="mt-3 text-sm text-foreground/90 leading-relaxed">{v.description}</p>
          </Card>

          <Card className="mt-6 p-6">
            <h2 className="font-display text-xl font-semibold">Features & options</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {v.features.map((f: string) => (
                <li key={f} className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-success shrink-0" />{f}</li>
              ))}
            </ul>
          </Card>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-20 self-start">
          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold">Schedule a test drive</h2>
            <LeadForm kind="test-drive" stock={v.stock} />
          </Card>
          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold">Financing inquiry</h2>
            <LeadForm kind="financing" stock={v.stock} />
          </Card>
          <Card className="p-6 bg-primary text-primary-foreground">
            <h3 className="font-display text-lg font-semibold">Talk to a specialist</h3>
            <p className="mt-1 text-sm text-primary-foreground/80">Mon–Fri 9–7 · Sat 10–6</p>
            <a
              href="tel:+15555550199"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary-foreground text-primary py-2.5 font-medium hover:bg-primary-foreground/90 transition-colors"
            >
              <Phone className="h-4 w-4" /> (555) 555-0199
            </a>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Spec({ Icon, label, value }: { Icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium text-sm">{value}</div>
      </div>
    </div>
  );
}

function LeadForm({ kind, stock }: { kind: "test-drive" | "financing"; stock: string }) {
  const [submitting, setSubmitting] = useState(false);
  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitting(true);
        setTimeout(() => {
          setSubmitting(false);
          toast.success(
            kind === "test-drive"
              ? "Test drive request sent! We'll be in touch shortly."
              : "Financing inquiry sent! A specialist will reach out."
          );
          (e.target as HTMLFormElement).reset();
        }, 600);
      }}
    >
      <Input name="name" placeholder="Full name" required />
      <Input name="email" type="email" placeholder="Email" required />
      <Input name="phone" type="tel" placeholder="Phone" />
      {kind === "test-drive" && <Input name="date" type="date" />}
      <Textarea name="message" placeholder={kind === "test-drive" ? "Anything we should know?" : "Tell us about your situation"} rows={3} />
      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? "Sending…" : kind === "test-drive" ? "Request Test Drive" : "Get Pre-Qualified"}
      </Button>
      <p className="text-[11px] text-muted-foreground text-center">Re: Stock #{stock}. We respect your privacy.</p>
    </form>
  );
}
