import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Factory, Award, Sparkles, Zap, Wrench, HeadphonesIcon, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { products } from "@/data/products";
import heroProducts from "@/assets/hero-products.jpg";
import heroManufacturing from "@/assets/hero-manufacturing.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Softline Industries — Quality Home Electronics Since 2009" },
      {
        name: "description",
        content:
          "Softline Industries manufactures air coolers, LED TVs, washing machines, geysers, ceiling fans and juicer mixer grinders trusted by millions across India.",
      },
      { property: "og:title", content: "Softline Industries — Quality Home Electronics" },
      { property: "og:description", content: "Engineering tomorrow's home electronics. Trusted since 2009." },
      { property: "og:url", content: "/" },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "17+", label: "Years of Excellence" },
  { value: "500+", label: "Dealers Nationwide" },
  { value: "2M+", label: "Products Manufactured" },
  { value: "150+", label: "Service Centers" },
];

function HomePage() {
  const [hero, ...rest] = products;
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="home-hero relative overflow-hidden">
        {/* ambient glow layers */}
        <div className="absolute inset-0 -z-10">
          <div className="home-hero-orb absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-primary/25 blur-[120px]" />
          <div className="home-hero-orb home-hero-orb--second absolute top-40 -left-52 h-[520px] w-[520px] rounded-full bg-accent/40 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
        </div>

          <div className="container-page home-hero-copy pt-14 pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Since 2009 · 17+ years engineering Indian homes
            </div>
            <h1 className="mt-6 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl font-bold tracking-tight">
              Power.{" "}
              <span className="text-gradient-flow bg-gradient-to-r from-[oklch(0.82_0.17_65)] via-[oklch(0.7_0.2_50)] to-[oklch(0.6_0.22_35)] bg-clip-text text-transparent">
                Precision.
              </span>{" "}
              Built to last.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              From heavy-duty desert coolers to silent BLDC fans — Softline engineers appliances
              in India for India, with the strength of iron and the finish of a flagship.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Explore products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="btn-ghost">
                Our story
              </Link>
            </div>
            <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l border-border/70 pl-4">
                  <dt className="text-3xl font-bold font-display bg-gradient-to-br from-[oklch(0.78_0.18_60)] to-[oklch(0.6_0.22_35)] bg-clip-text text-transparent">
                    {s.value}
                  </dt>
                  <dd className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero product showcase */}
          <div className="home-hero-showcase relative">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-primary/40 via-accent/30 to-transparent blur-3xl" />
            <div className="relative rounded-[2rem] border border-border/70 bg-card/60 backdrop-blur-xl p-3 shadow-[var(--shadow-glow)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-surface to-background">
                <img
                  src={heroProducts}
                  alt="Softline Industries home appliance collection"
                  width={1200}
                  height={1500}
                  className="hero-product-image h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                {/* floating badges */}
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/90">
                  Flagship series
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60">Now shipping</div>
                    <div className="mt-1 text-2xl font-bold text-white">Vaayu 21 · Desert Cooler</div>
                  </div>
                  <Link
                    to="/products/$slug"
                    params={{ slug: "air-coolers" }}
                    className="h-11 w-11 grid place-items-center rounded-full bg-white text-[oklch(0.4_0.18_45)] hover:scale-105 transition-transform"
                    aria-label="See cooler"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* stat pills */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                {[
                  { k: "Air delivery", v: "4500 m³/hr" },
                  { k: "Tank", v: "90 L" },
                  { k: "Warranty", v: "1 Year" },
                ].map((p) => (
                  <div key={p.k} className="rounded-2xl border border-border bg-background/60 px-3 py-2.5 text-center">
                    <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{p.k}</div>
                    <div className="text-sm font-semibold mt-0.5">{p.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category marquee */}
        <div className="border-y border-border/60 bg-background/40 backdrop-blur">
          <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {products.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="hover:text-primary transition-colors"
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE HERO PRODUCT */}
      <section className="container-page pt-20">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center rounded-[2rem] border border-border bg-gradient-to-br from-card to-surface p-6 md:p-10 shadow-[var(--shadow-soft)]">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Signature Series</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">{hero.name}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{hero.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {hero.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-background/50 px-4 py-3">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                  <div className="text-sm font-semibold mt-1">{s.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/products/$slug" params={{ slug: hero.slug }} className="btn-primary">
                See the range <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -m-6 bg-gradient-to-br from-primary/30 to-accent/30 blur-3xl rounded-full" />
            <img
              src={hero.image}
              alt={hero.name}
              className="relative rounded-3xl border border-border w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="container-page py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Product Range</div>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">Six categories. One promise.</h2>
          </div>
          <Link to="/products" className="btn-ghost">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="motion-lift group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card to-surface p-5 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary-soft to-surface-soft">
                <img
                  src={p.image}
                  alt={p.name}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/40 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/90">
                  {p.variants.length} variants
                </div>
              </div>
              <div className="mt-5">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{p.tagline}</p>
                <div className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
                  View range <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY GRID */}
      <section className="container-page py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Factory, title: "Made in India", text: "In-house manufacturing in Assandh, Haryana." },
            { icon: ShieldCheck, title: "Built tough", text: "Iron bodies, copper motors, rust-proof drums." },
            { icon: Zap, title: "Energy smart", text: "BLDC fans, 5-star geysers, efficient motors." },
            { icon: HeadphonesIcon, title: "Real support", text: "150+ service centers across India." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="motion-lift rounded-2xl border border-border bg-card/60 backdrop-blur p-6 hover:border-primary/60 transition-colors">
              <div className="h-11 w-11 grid place-items-center rounded-xl bg-primary/15 text-primary border border-primary/30">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-bold text-lg">{title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="container-page py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/25 to-accent/25 blur-2xl" />
            <img
              src={heroManufacturing}
              alt="Softline Industries manufacturing facility"
              width={1600}
              height={1000}
              loading="lazy"
              className="relative rounded-3xl shadow-[var(--shadow-soft)] border border-border"
            />
            <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-glow)] p-5">
              <div className="text-4xl font-bold text-primary font-display">17+</div>
              <div className="text-xs text-muted-foreground">Years of excellence</div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Since 2009</div>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">
              Built on trust,<br /> driven by innovation.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Founded in 2009 in Assandh, Haryana, Softline Industries has grown from iron air
              coolers to a full range of home appliances. Quality manufacturing, reliable
              components, and customer-focused design sit at the heart of everything we build.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: Factory, text: "Quality manufacturing at every step" },
                { icon: ShieldCheck, text: "Durable & reliable components" },
                { icon: Award, text: "Customer-focused design" },
                { icon: Wrench, text: "Serviceable, repairable design" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 h-9 w-9 grid place-items-center rounded-xl bg-primary/15 text-primary border border-primary/30">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium pt-1.5">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-page py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">What our customers say</div>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold">Trusted across India</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { quote: "Softline's iron cooler has been running flawlessly for two summers now. The build quality is excellent and cooling is very effective.", name: "Rajesh Kumar", city: "Karnal", tag: "Air Cooler", initials: "RK" },
            { quote: "The LED TV picture quality is outstanding — colours are vivid and the display is very clear. Great value for money.", name: "Priya Sharma", city: "Panipat", tag: "LED Television", initials: "PS" },
            { quote: "As a Softline dealer, I can confidently say their appliances have the lowest return rate in my store. Customers stay happy.", name: "Amit Patel", city: "Ambala", tag: "Multiple Products", initials: "AP" },
          ].map((t) => (
            <div key={t.name} className="motion-lift rounded-3xl border border-border bg-card/70 backdrop-blur p-6 shadow-[var(--shadow-soft)]">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-foreground/90 leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground font-semibold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.city} · {t.tag}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-[oklch(0.75_0.18_55)] via-[oklch(0.65_0.21_45)] to-[oklch(0.55_0.22_35)] p-10 md:p-16 text-center">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px),radial-gradient(circle_at_80%_60%,white_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to experience quality?</h2>
            <p className="mt-4 text-white/80 max-w-xl mx-auto">
              Connect with our team to discuss your requirements or find a dealer near you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/contact" className="btn-primary">
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/network" className="btn-ghost !border-white/40 !bg-white/10 !text-white hover:!bg-white/20">
                Find a dealer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
