import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ShieldCheck, Factory, Award, Sparkles, Users, Globe } from "lucide-react";
import heroManufacturing from "@/assets/hero-manufacturing.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Softline Industries — Our Story" },
      {
        name: "description",
        content:
          "Founded in 2009 in Assandh, Haryana, Softline Industries has grown into a trusted manufacturer of home appliances across India.",
      },
      { property: "og:title", content: "About Softline Industries" },
      { property: "og:description", content: "Quality manufacturing since 2009." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="container-page pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Our Story
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
            Quality. Trust. India-first engineering.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Softline Industries started in 2009 with a single mission — build reliable, affordable
            appliances tailored for Indian homes. What began as iron air coolers is today a full
            portfolio of televisions, kitchen appliances, geysers, and fans reaching millions of
            households across the country.
          </p>
        </div>
      </section>

      <section className="container-page">
        <img
          src={heroManufacturing}
          alt="Softline Industries manufacturing facility"
          width={1600}
          height={1000}
          className="w-full rounded-3xl shadow-[var(--shadow-soft)] border border-border"
        />
      </section>

      <section className="container-page py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">A journey rooted in reliability</h2>
          <p className="mt-4 text-muted-foreground">
            Headquartered in Assandh, Haryana, our facilities combine modern manufacturing lines
            with rigorous quality checks. Every unit is tested for durability, safety, and
            performance before it leaves our floors.
          </p>
          <p className="mt-4 text-muted-foreground">
            We work closely with 500+ dealers and 150+ service centers across the country, so
            support is always close to home — because trust doesn't end at purchase.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { icon: Factory, title: "In-house manufacturing", body: "End-to-end control of quality and cost." },
            { icon: ShieldCheck, title: "Reliable components", body: "Sourced and tested for the long haul." },
            { icon: Award, title: "Customer-first design", body: "Built around Indian usage patterns." },
            { icon: Sparkles, title: "Eco-conscious", body: "Energy-efficient across the range." },
            { icon: Users, title: "500+ dealers", body: "Widespread distribution network." },
            { icon: Globe, title: "Pan-India service", body: "Support wherever you are." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-3 font-semibold">{title}</div>
              <div className="text-sm text-muted-foreground mt-1">{body}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Partner with Softline</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Whether you're a distributor, retailer, or a homeowner — we'd love to hear from you.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/contact" className="btn-primary">Get in touch</Link>
            <Link to="/products" className="btn-ghost">Browse products</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
