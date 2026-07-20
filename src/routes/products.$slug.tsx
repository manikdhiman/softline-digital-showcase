import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getProduct, products } from "@/data/products";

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
  const { product } = Route.useLoaderData();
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

          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Available variants
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.variants.map((v: string) => (
                <span
                  key={v}
                  className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium"
                >
                  {v}
                </span>
              ))}
            </div>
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
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-[var(--shadow-soft)]">
          <h2 className="text-2xl md:text-3xl font-bold">Key features</h2>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.features.map((f: string) => (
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
