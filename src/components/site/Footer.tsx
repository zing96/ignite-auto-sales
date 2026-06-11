import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/50">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-display font-bold">T</div>
            <span className="font-display text-lg font-semibold">Tank's Timeless Classics</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Curating investment-grade vintage and collector automobiles since 1998. Each vehicle hand-selected, inspected, and documented.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/inventory" className="hover:text-primary">Inventory</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><a href="#financing" className="hover:text-primary">Financing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Visit Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> 1420 Heritage Blvd, Charlotte, NC 28202</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> (555) 555-0199</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> hello@tanksclassics.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Hours</h4>
          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <li className="flex justify-between"><span>Mon – Fri</span><span>9a – 7p</span></li>
            <li className="flex justify-between"><span>Saturday</span><span>10a – 6p</span></li>
            <li className="flex justify-between"><span>Sunday</span><span>By Appt</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Tank's Timeless Classics. All rights reserved.</p>
          <p>Crafted for collectors and enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
}
