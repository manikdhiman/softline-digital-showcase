import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getProduct, products, type Product } from "@/data/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Product not found — Softline Industries" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} — Softline Industries` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — Softline Industries` },
        { property: "og:description", content: product.tagline },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${params.slug}` },
        { property: "og:image", content: product.image },
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
    };
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-page py-32 text-center">
        <h1 className="text-4xl font-bold">Product not found</h1>
        <p className="mt-3 text-muted-foreground">The product you're looking for doesn't exist.</p>
        <Link to="/products" className="btn-primary mt-6 inline-flex">
          Back to products
        </Link>
      </div>
    </SiteLayout>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <SiteLayout>
      <section className="container-page pt-10">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> All products
        </Link>
      </section>

      <section className="container-page pt-8 pb-16 grid lg:grid-cols-2 gap-10 items-start">
        <div className="relative">
          <div className="absolute inset-0 -m-4 bg-gradient-to-br from-primary/20 to-accent/40 rounded-[2rem] blur-2xl" />
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary-soft to-surface-soft border border-border">
            <img
              src={product.image}
              alt={product.name}
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Softline · Home Appliances
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">{product.name}</h1>
          <p className="mt-4 text-xl text-primary/90 font-medium">{product.tagline}</p>
          <p className="mt-5 text-muted-foreground text-lg">{product.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {product.specs.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card px-4 py-3">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                <div className="text-sm font-semibold mt-1">{s.value}</div>
              </div>
            ))}
          </div>


          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Enquire now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-ghost">
              Find a dealer
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Models</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">Choose your {product.name.toLowerCase().replace(/s$/, "")}</h2>
            <p className="mt-2 text-muted-foreground max-w-xl">Pick the model that fits your home. Enquire and our team will connect you with the nearest dealer.</p>
          </div>
          <div className="text-sm text-muted-foreground hidden sm:block">{product.variants.length} models available</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {product.variants.map((v) => (
            <div key={v.name} className="group flex flex-col rounded-3xl border border-border bg-card overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] hover:-translate-y-1 transition-all">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary-soft to-surface-soft">
                <img
                  src={v.image ?? product.image}
                  alt={v.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />

                {v.capacity && (
                  <div className="absolute top-3 left-3 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold border border-border">
                    {v.capacity}
                  </div>
                )}
                {v.power && (
                  <div className="absolute top-3 right-3 rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold">
                    {v.power}
                  </div>
                )}
              </div>
              <div className="flex flex-col flex-1 p-5">
                <div className="text-lg font-bold">{v.name}</div>
                <div className="text-sm text-primary/90 mt-1">{v.highlight}</div>
                <ul className="mt-4 space-y-1.5 flex-1">
                  {v.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 mt-0.5 text-primary flex-shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  search={{ product: product.name, model: v.name }}
                  className="btn-primary mt-5 w-full justify-center"
                >
                  Enquire now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-[var(--shadow-soft)]">
          <h2 className="text-2xl md:text-3xl font-bold">Key features</h2>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-3">

                <div className="h-8 w-8 rounded-lg bg-primary-soft text-primary grid place-items-center flex-shrink-0">
                  <Check className="h-4 w-4" />
                </div>
                <span className="pt-1.5 text-sm font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Explore more</h2>
          <Link to="/products" className="btn-ghost">View all</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all"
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
              <div className="mt-4">
                <div className="font-bold">{p.name}</div>
                <div className="text-sm text-muted-foreground">{p.tagline}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
