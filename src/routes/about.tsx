import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Award, Heart, Wrench, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Tank's Timeless Classics — Our Story" },
      {
        name: "description",
        content:
          "Meet the team behind Tank's Timeless Classics. 25+ years curating vintage and collector automobiles for enthusiasts across the country.",
      },
      { property: "og:title", content: "About Tank's Timeless Classics" },
      { property: "og:description", content: "Our story, our team, and why collectors trust us." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="bg-[var(--gradient-hero)] text-primary-foreground">
        <div className="container-page py-16 md:py-24">
          <div className="text-xs uppercase tracking-[0.22em] font-semibold text-primary-foreground/70">About</div>
          <h1 className="mt-2 font-display text-4xl md:text-6xl font-semibold max-w-3xl text-balance">
            Twenty-five years of finding the right car for the right person.
          </h1>
          <p className="mt-5 max-w-2xl text-primary-foreground/85 text-lg">
            What started as a one-man garage in 1998 has grown into one of the
            Southeast's most trusted destinations for vintage and collector
            automobiles. The mission hasn't changed.
          </p>
        </div>
      </section>

      <section className="container-page py-16 md:py-24 grid gap-12 md:grid-cols-2 items-start">
        <div>
          <SectionHeading eyebrow="Our Story" title="Built on a love of the machine." />
          <div className="space-y-4 text-foreground/85 leading-relaxed">
            <p>
              Tank Mercer bought his first classic — a tired 1968 Mustang
              fastback — for $1,200 and a handshake. He spent two winters
              rebuilding it in a single-bay garage, sold it the next spring,
              and never looked back.
            </p>
            <p>
              Twenty-five years later, Tank's Timeless Classics has helped
              more than 500 collectors find the car they'd been chasing.
              We've grown, but we still buy every car the way Tank bought
              that Mustang: with our own eyes, our own hands, and an honest
              read of what's there.
            </p>
            <p>
              We don't sell projects dressed up as drivers. We don't pad
              descriptions. And we don't pressure anyone into anything.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { Icon: Award, t: "25+ years", d: "in business" },
            { Icon: Heart, t: "500+", d: "happy collectors" },
            { Icon: Wrench, t: "150-point", d: "inspection on every car" },
            { Icon: Users, t: "8", d: "specialists on the team" },
          ].map(({ Icon, t, d }) => (
            <Card key={t} className="p-6 hover-lift">
              <Icon className="h-6 w-6 text-primary" />
              <div className="mt-4 font-display text-2xl font-semibold">{t}</div>
              <div className="text-sm text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50 border-y border-border">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="The Team"
            title="People who actually care about the cars."
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { n: "Tank Mercer", r: "Founder & Lead Buyer", b: "Started it all in 1998. Knows where the bodies are buried on every '60s muscle car." },
              { n: "Maya Holloway", r: "Sales Director", b: "Walks every customer through the buy as if they were her own family." },
              { n: "Dale Whitfield", r: "Master Technician", b: "30 years under the hood. Performs every pre-purchase inspection in-house." },
            ].map((p) => (
              <Card key={p.n} className="p-6 text-center hover-lift">
                <div className="mx-auto h-20 w-20 rounded-full bg-primary-soft text-primary flex items-center justify-center font-display text-2xl font-semibold">
                  {p.n.split(" ").map((x) => x[0]).join("")}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{p.n}</h3>
                <p className="text-sm text-primary">{p.r}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.b}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold max-w-2xl mx-auto text-balance">
          Ready to find your next classic?
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Browse our current inventory or stop by the showroom. We'll put the kettle on.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link to="/inventory">Browse Inventory</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/contact">Get in Touch</Link></Button>
        </div>
      </section>
    </>
  );
}
