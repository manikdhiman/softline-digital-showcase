import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  ShieldCheck, Factory, Award, Sparkles, Users, Globe,
  Target, Eye, Heart, Leaf, Cpu, TrendingUp,
} from "lucide-react";
import heroManufacturing from "@/assets/hero-manufacturing.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Softline Industries — Our Story, Values & Journey" },
      {
        name: "description",
        content:
          "Founded in 2009 in Assandh, Haryana, Softline Industries has grown from iron air coolers to a full-range home-appliance manufacturer trusted across India.",
      },
      { property: "og:title", content: "About Softline Industries" },
      { property: "og:description", content: "Quality manufacturing since 2009." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2009", title: "Founded in Assandh", body: "Softline Industries opens its first manufacturing unit in Assandh, Haryana, producing iron-body air coolers for the North Indian market." },
  { year: "2012", title: "Product range expands", body: "Introduction of desert coolers and personal coolers with honeycomb cooling technology and improved air delivery." },
  { year: "2015", title: "Entry into consumer electronics", body: "Launch of the LED television range and ceiling fans, expanding beyond seasonal cooling." },
  { year: "2018", title: "Kitchen appliances launched", body: "Juicer mixer grinders and washing machines added to the portfolio, backed by a 2-year motor warranty." },
  { year: "2020", title: "Nationwide distribution", body: "Dealer network crosses 300 partners; new water-geyser range with glass-lined tanks introduced." },
  { year: "2023", title: "Smart & BLDC upgrades", body: "Smart Android LED TVs and BLDC energy-saving ceiling fans debut across our top variants." },
  { year: "2026", title: "500+ dealers, 150+ service centers", body: "Softline serves over 2 million homes across 28 Indian states with a modern manufacturing floor and a dedicated service backbone." },
];

const values = [
  { icon: Heart, title: "Customer first", body: "Every design decision starts with a real Indian household in mind." },
  { icon: ShieldCheck, title: "Uncompromising quality", body: "Every product is stress-tested against Indian voltage, dust, and heat conditions." },
  { icon: Leaf, title: "Sustainability", body: "Energy-efficient motors, recyclable packaging, and eco-conscious sourcing." },
  { icon: Cpu, title: "Continuous innovation", body: "From honeycomb pads to BLDC motors — we invest in what actually improves everyday life." },
  { icon: Users, title: "Partner-led growth", body: "Our 500+ dealers are our co-founders in every city we operate in." },
  { icon: TrendingUp, title: "Long-term thinking", body: "We build products that outlast their warranty period, not just meet it." },
];

const leaders = [
  { name: "Rakesh Goyal", role: "Founder & Managing Director", bio: "Leads long-term strategy and manufacturing operations. Softline's founding vision remains his day-to-day north star." },
  { name: "Anil Verma", role: "Head of Manufacturing", bio: "Oversees the Assandh production floor, ensuring every unit meets our internal quality checklist before shipment." },
  { name: "Sneha Kapoor", role: "Head of Product", bio: "Drives new product lines with a focus on Indian usage patterns, from tier-1 metros to small-town homes." },
  { name: "Manoj Yadav", role: "Head of Service & Support", bio: "Runs the 150-strong service network and the 24/7 helpline that keeps customer trust intact." },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* HERO */}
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

      {/* STATS BAR */}
      <section className="container-page pt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: "17+", l: "Years of excellence" },
            { v: "2M+", l: "Homes served" },
            { v: "500+", l: "Dealers nationwide" },
            { v: "150+", l: "Service centers" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-soft)]">
              <div className="text-4xl font-bold font-display text-primary">{s.v}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HERITAGE */}
      <section className="container-page py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">Heritage</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">A journey rooted in reliability</h2>
          <p className="mt-4 text-muted-foreground">
            Headquartered in Assandh, Haryana, our facilities combine modern manufacturing lines
            with rigorous quality checks. Every unit is tested for durability, safety, and
            performance before it leaves our floors — from the first iron cooler we shipped in
            2009 to the latest 4K Smart TV rolling off the line today.
          </p>
          <p className="mt-4 text-muted-foreground">
            We work closely with 500+ dealers and 150+ service centers across the country, so
            support is always close to home — because trust doesn't end at purchase. Our promise
            is simple: build appliances that make Indian homes more comfortable, and stand behind
            every single one of them for years to come.
          </p>
          <p className="mt-4 text-muted-foreground">
            Every year, our engineering team meets dealers and technicians across the country to
            understand what real customers face — humidity in coastal cities, dust in the desert
            belt, voltage fluctuations in tier-3 towns. That feedback loop is why our products
            work when it matters most.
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

      {/* MISSION & VISION */}
      <section className="container-page pb-20 grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-primary-soft to-surface-soft p-8 md:p-10">
          <Target className="h-8 w-8 text-primary" />
          <h3 className="mt-4 text-2xl md:text-3xl font-bold">Our mission</h3>
          <p className="mt-3 text-muted-foreground">
            To make quality, energy-efficient home appliances accessible to every Indian family —
            engineered for our climate, our voltage, and our way of living.
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <Eye className="h-8 w-8 text-primary" />
          <h3 className="mt-4 text-2xl md:text-3xl font-bold">Our vision</h3>
          <p className="mt-3 text-muted-foreground">
            To be India's most trusted home-appliance brand — known equally for build quality,
            fair pricing, and the strongest after-sales network in the industry.
          </p>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="container-page pb-20">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Milestones</div>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">Our journey so far</h2>
        <div className="mt-10 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
          <ul className="space-y-8">
            {timeline.map((t, i) => (
              <li key={t.year} className={`relative grid md:grid-cols-2 md:gap-10 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-10" : "md:text-right md:pr-10"}`}>
                  <div className="text-primary font-display text-3xl font-bold">{t.year}</div>
                  <div className="mt-1 font-semibold">{t.title}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
                </div>
                <div className="hidden md:block" />
                <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VALUES */}
      <section className="container-page pb-20">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Values</div>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">What we stand for</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="h-11 w-11 rounded-xl bg-primary-soft text-primary grid place-items-center">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-bold text-lg">{title}</div>
              <div className="text-sm text-muted-foreground mt-1.5">{body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* QUALITY */}
      <section className="container-page pb-20">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-[var(--shadow-soft)] grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Quality</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">Tested against real Indian conditions</h2>
            <p className="mt-4 text-muted-foreground">
              Every product line goes through voltage-fluctuation testing, thermal cycling, dust
              ingress checks, and continuous 72-hour run-tests before it's cleared for production.
              Our quality lab holds each new SKU to the same bar as our top-selling flagship model.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            {[
              "Wide-voltage 140–290V operation",
              "IP-X4 splash resistance on wet-area products",
              "72-hour continuous run test",
              "Dust and humidity ingress checks",
              "100% incoming component inspection",
              "5-year tank warranty on storage geysers",
              "Copper motors on all fans and mixers",
              "Third-party BEE energy compliance",
            ].map((c) => (
              <li key={c} className="flex items-start gap-2 rounded-xl border border-border bg-background/50 px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="container-page pb-20">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Leadership</div>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">The team behind Softline</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {leaders.map((l) => (
            <div key={l.name} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.4_0.2_255)] grid place-items-center text-white font-bold text-lg">
                {l.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="mt-4 font-bold">{l.name}</div>
              <div className="text-xs text-primary">{l.role}</div>
              <p className="mt-3 text-sm text-muted-foreground">{l.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-[oklch(0.6_0.18_240)] to-[oklch(0.4_0.2_255)] p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Partner with Softline</h2>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">
            Whether you're a distributor, retailer, or a homeowner — we'd love to hear from you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-ghost !bg-white !text-primary">Get in touch</Link>
            <Link to="/products" className="btn-ghost !border-white/40 !bg-white/10 !text-white hover:!bg-white/20">Browse products</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
