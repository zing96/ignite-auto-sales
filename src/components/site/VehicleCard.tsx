import { Link } from "@tanstack/react-router";
import { Gauge, Calendar, Palette } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatMiles, formatPrice, type Vehicle } from "@/data/vehicles";

export function VehicleCard({ v, layout = "grid" }: { v: Vehicle; layout?: "grid" | "list" }) {
  const statusBadge = () => {
    if (v.status === "sold") return <Badge className="bg-foreground text-background">Sold</Badge>;
    if (v.status === "pending") return <Badge className="bg-warning text-warning-foreground">Sale Pending</Badge>;
    if (v.newArrival) return <Badge className="bg-accent-blue text-primary-foreground">New Arrival</Badge>;
    return null;
  };

  if (layout === "list") {
    return (
      <Link
        to="/vehicles/$stock"
        params={{ stock: v.stock }}
        className="block group"
      >
        <Card className="overflow-hidden hover-lift p-0 grid sm:grid-cols-[260px_1fr]">
          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden bg-muted">
            <img
              src={v.photos[0]}
              alt={`${v.year} ${v.make} ${v.model}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3">{statusBadge()}</div>
          </div>
          <div className="p-5 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold leading-tight">
                  {v.year} {v.make} {v.model}
                </h3>
                {v.trim && <p className="text-sm text-muted-foreground">{v.trim}</p>}
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold text-primary">{formatPrice(v.price)}</div>
                <div className="text-xs text-muted-foreground">Stock #{v.stock}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{v.description}</p>
            <div className="mt-auto pt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" />{formatMiles(v.mileage)}</span>
              <span className="inline-flex items-center gap-1.5"><Palette className="h-3.5 w-3.5" />{v.exteriorColor}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{v.condition}</span>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link to="/vehicles/$stock" params={{ stock: v.stock }} className="block group">
      <Card className="overflow-hidden hover-lift p-0 h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={v.photos[0]}
            alt={`${v.year} ${v.make} ${v.model}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3">{statusBadge()}</div>
          <div className="absolute right-3 top-3 rounded-full bg-background/90 backdrop-blur px-2.5 py-1 text-[11px] font-medium text-foreground shadow-sm">
            #{v.stock}
          </div>
        </div>
        <div className="p-4 flex flex-col gap-3 flex-1">
          <div>
            <h3 className="font-display text-base font-semibold leading-tight line-clamp-1">
              {v.year} {v.make} {v.model}
            </h3>
            {v.trim && <p className="text-xs text-muted-foreground mt-0.5">{v.trim}</p>}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Gauge className="h-3 w-3" />{formatMiles(v.mileage)}</span>
            <span className="inline-flex items-center gap-1"><Palette className="h-3 w-3" />{v.exteriorColor}</span>
          </div>
          <div className="mt-auto pt-2 flex items-end justify-between border-t border-border/60">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Price</div>
              <div className="text-lg font-semibold text-primary">{formatPrice(v.price)}</div>
            </div>
            <span className="text-xs font-medium text-primary group-hover:underline">View Details →</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
