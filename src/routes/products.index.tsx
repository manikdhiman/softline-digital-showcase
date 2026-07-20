import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { products } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Softline Industries" },
      {
        name: "description",
        content:
          "Explore Softline Industries' full range: air coolers, LED TVs, washing machines, water geysers, ceiling fans, and juicer mixer grinders.",
      },
      { property: "og:title", content: "Softline Industries — Product Range" },
      { property: "og:description", content: "Home appliances built for every Indian home." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <SiteLayout>
      <section className="container-page pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Product Range
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
            Every appliance, engineered right.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Six categories. Countless variants. All built with the same commitment to quality,
            reliability, and everyday value.
          </p>
        </div>
      </section>

      <section className="container-page pb-20 space-y-8">
        {products.map((p, i) => (
          <Link
            key={p.slug}
            to="/products/$slug"
            params={{ slug: p.slug }}
            className={`group grid lg:grid-cols-2 gap-8 rounded-3xl border border-border bg-card p-6 md:p-10 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all ${
              i % 2 ? "lg:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-soft to-surface-soft">
              <img
                src={p.image}
                alt={p.name}
                width={1024}
                height={1024}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-xs uppercase tracking-widest text-primary font-semibold">
                0{i + 1}
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold">{p.name}</h2>
              <p className="mt-3 text-muted-foreground">{p.description}</p>
              <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 mt-0.5 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center text-sm font-semibold text-primary">
                View details <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </SiteLayout>
  );
}
