import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Tank's Timeless Classics" },
      {
        name: "description",
        content:
          "Visit our Charlotte, NC showroom, call (555) 555-0199, or send a message. We respond within one business day.",
      },
      { property: "og:title", content: "Contact Tank's Timeless Classics" },
      {
        property: "og:description",
        content: "Reach our team in Charlotte, NC. Showroom open six days a week.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  return (
    <>
      <section className="bg-[var(--gradient-hero)] text-primary-foreground">
        <div className="container-page py-14 md:py-20">
          <div className="text-xs uppercase tracking-[0.22em] font-semibold text-primary-foreground/70">Contact</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold">Let's talk classics.</h1>
          <p className="mt-3 max-w-xl text-primary-foreground/85">
            Questions about a specific vehicle, financing, or hunting for
            something you don't see on the lot? We're here.
          </p>
        </div>
      </section>

      <section className="container-page py-12 md:py-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-display text-xl font-semibold">Showroom</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="h-5 w-5 mt-0.5 text-primary shrink-0" /><div><div className="font-medium">1420 Heritage Blvd</div><div className="text-muted-foreground">Charlotte, NC 28202</div></div></li>
              <li className="flex gap-3"><Phone className="h-5 w-5 mt-0.5 text-primary shrink-0" /><a href="tel:+15555550199" className="font-medium hover:text-primary">(555) 555-0199</a></li>
              <li className="flex gap-3"><Mail className="h-5 w-5 mt-0.5 text-primary shrink-0" /><a href="mailto:hello@tanksclassics.com" className="font-medium hover:text-primary">hello@tanksclassics.com</a></li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                <div className="w-full">
                  <div className="font-medium mb-1">Hours</div>
                  <ul className="space-y-1 text-muted-foreground">
                    <li className="flex justify-between"><span>Mon – Fri</span><span>9a – 7p</span></li>
                    <li className="flex justify-between"><span>Saturday</span><span>10a – 6p</span></li>
                    <li className="flex justify-between"><span>Sunday</span><span>By Appt</span></li>
                  </ul>
                </div>
              </li>
            </ul>
          </Card>
          <Card className="overflow-hidden p-0">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-80.85%2C35.21%2C-80.79%2C35.25&amp;layer=mapnik"
              className="w-full h-72 border-0"
              loading="lazy"
            />
          </Card>
        </div>

        <Card className="p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We respond within one business day.</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
                toast.success("Thanks! We'll be in touch within one business day.");
                (e.target as HTMLFormElement).reset();
              }, 700);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name"><Input name="first" required /></Field>
              <Field label="Last name"><Input name="last" required /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email"><Input name="email" type="email" required /></Field>
              <Field label="Phone"><Input name="phone" type="tel" /></Field>
            </div>
            <Field label="I'm interested in">
              <select
                name="topic"
                defaultValue="general"
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="general">General question</option>
                <option value="vehicle">A specific vehicle</option>
                <option value="financing">Financing</option>
                <option value="trade">Trade-in or consignment</option>
                <option value="finders">Finder's service</option>
              </select>
            </Field>
            <Field label="Message"><Textarea name="message" rows={5} required /></Field>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Sending…" : "Send Message"}
            </Button>
          </form>
        </Card>
      </section>
    </>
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
