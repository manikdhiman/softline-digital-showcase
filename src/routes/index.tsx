import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Factory, Award, Sparkles } from "lucide-react";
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
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/40 blur-3xl" />
        </div>
        <div className="container-page pt-14 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Since 2009 — 17+ years of excellence
            </div>
            <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Engineering{" "}
              <span className="bg-gradient-to-r from-[oklch(0.6_0.18_240)] to-[oklch(0.45_0.2_255)] bg-clip-text text-transparent">
                tomorrow's
              </span>{" "}
              home electronics.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              From air coolers to ceiling fans, Softline Industries delivers quality-engineered
              appliances trusted by millions of Indian homes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="btn-ghost">
                Our Story
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-3xl font-bold font-display text-primary">{s.value}</dt>
                  <dd className="text-xs text-muted-foreground mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -m-6 bg-gradient-to-br from-primary/20 to-accent/40 rounded-[2rem] blur-2xl" />
            <img
              src={heroProducts}
              alt="Softline Industries home appliance collection"
              width={1600}
              height={1200}
              className="relative rounded-3xl shadow-[var(--shadow-glow)] border border-border/60"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">
              Product Range
            </div>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">Built for every Indian home</h2>
          </div>
          <Link to="/products" className="btn-ghost">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary-soft to-surface-soft">
                <img
                  src={p.image}
                  alt={p.name}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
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

      {/* WHY */}
      <section className="container-page py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={heroManufacturing}
              alt="Softline Industries manufacturing facility"
              width={1600}
              height={1000}
              loading="lazy"
              className="rounded-3xl shadow-[var(--shadow-soft)] border border-border"
            />
            <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-glow)] p-5">
              <div className="text-4xl font-bold text-primary font-display">17+</div>
              <div className="text-xs text-muted-foreground">Years of excellence</div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">
              Since 2009
            </div>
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
                { icon: Sparkles, text: "Eco-friendly processes" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 h-9 w-9 grid place-items-center rounded-xl bg-primary-soft text-primary">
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
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            What our customers say
          </div>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold">Trusted across India</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              quote:
                "Softline's iron cooler has been running flawlessly for two summers now. The build quality is excellent and cooling is very effective.",
              name: "Rajesh Kumar",
              city: "Karnal",
              tag: "Air Cooler",
              initials: "RK",
            },
            {
              quote:
                "The LED TV picture quality is outstanding — colours are vivid and the display is very clear. Great value for money.",
              name: "Priya Sharma",
              city: "Panipat",
              tag: "LED Television",
              initials: "PS",
            },
            {
              quote:
                "As a Softline dealer, I can confidently say their appliances have the lowest return rate in my store. Customers stay happy.",
              name: "Amit Patel",
              city: "Ambala",
              tag: "Multiple Products",
              initials: "AP",
            },
          ].map((t) => (
            <div key={t.name} className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <p className="text-foreground/90 leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-[oklch(0.45_0.2_255)] grid place-items-center text-white font-semibold">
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
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[oklch(0.65_0.16_235)] to-[oklch(0.4_0.2_255)] p-10 md:p-16 text-center">
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px),radial-gradient(circle_at_80%_60%,white_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to experience quality?
            </h2>
            <p className="mt-4 text-white/85 max-w-xl mx-auto">
              Connect with our team to discuss your requirements or find a dealer near you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/contact" className="btn-ghost !bg-white !text-primary">
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost !border-white/40 !bg-white/10 !text-white hover:!bg-white/20">
                Find a dealer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
