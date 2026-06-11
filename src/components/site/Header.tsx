import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, LayoutDashboard, LogIn } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

const nav = [
  { to: "/", label: "Home" },
  { to: "/inventory", label: "Inventory" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-display text-lg font-bold">T</div>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold text-foreground">Tank's Timeless Classics</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Vintage & Collector Autos</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground rounded-md transition-colors hover:text-foreground hover:bg-accent"
              activeProps={{ className: "text-foreground bg-accent" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:+15555550199" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-foreground">
            <Phone className="h-4 w-4 text-primary" />
            (555) 555-0199
          </a>
          {isAdmin ? (
            <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
              <Link to="/admin"><LayoutDashboard className="h-4 w-4" /> Admin</Link>
            </Button>
          ) : !user ? (
            <Button asChild size="sm" variant="ghost" className="hidden md:inline-flex">
              <Link to="/auth"><LogIn className="h-4 w-4" /> Sign in</Link>
            </Button>
          ) : null}
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link to="/inventory">Browse Inventory</Link>
          </Button>
          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container-page py-3 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base font-medium rounded-md hover:bg-accent"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <a href="tel:+15555550199" className="px-3 py-3 text-base font-medium text-primary">Call (555) 555-0199</a>
            {isAdmin ? (
              <Link to="/admin" onClick={() => setOpen(false)} className="px-3 py-3 text-base font-medium rounded-md hover:bg-accent">Admin dashboard</Link>
            ) : !user ? (
              <Link to="/auth" onClick={() => setOpen(false)} className="px-3 py-3 text-base font-medium rounded-md hover:bg-accent">Sign in</Link>
            ) : null}
          </nav>
        </div>
      )}
    </header>
  );
}
