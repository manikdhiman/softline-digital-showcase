import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

type ContactSearch = { product?: string; model?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => ({
    product: typeof search.product === "string" ? search.product : undefined,
    model: typeof search.model === "string" ? search.model : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact Softline Industries" },
      {
        name: "description",
        content:
          "Reach out to Softline Industries for product enquiries, dealership opportunities, and service support.",
      },
      { property: "og:title", content: "Contact Softline Industries" },
      { property: "og:description", content: "Get in touch with our team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { product, model } = Route.useSearch();
  const [sent, setSent] = useState(false);

  const prefillMessage = product
    ? `Hi Softline team, I'd like to enquire about the ${product}${model ? ` — ${model}` : ""}. Please share pricing and nearest dealer details.`
    : "";

  return (
    <SiteLayout>
      <section className="container-page pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Get in touch
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
            Let's build something reliable together.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Product enquiries, dealership opportunities, or service support — our team is here to
            help.
          </p>
        </div>
      </section>

      <section className="container-page pb-24 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[
            { icon: MapPin, title: "Head Office", body: "Assandh, Haryana, India" },
            { icon: Phone, title: "Phone", body: "+91 98765 43210" },
            { icon: Mail, title: "Email", body: "info@softlineindustries.com" },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary-soft text-primary grid place-items-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{body}</div>
                </div>
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-border bg-gradient-to-br from-primary-soft to-accent/40 p-6">
            <div className="font-semibold">Become a dealer</div>
            <p className="text-sm text-muted-foreground mt-1">
              Join our 500+ dealer network across India and grow with a trusted brand.
            </p>
          </div>
        </div>

        <form
          className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {sent ? (
            <div className="py-16 text-center">
              <div className="h-14 w-14 mx-auto rounded-full bg-primary-soft text-primary grid place-items-center">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-2xl font-bold">Thanks — we'll be in touch.</h3>
              <p className="text-muted-foreground mt-2">
                Our team responds within one business day.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold">Send us a message</h2>
              {product && (
                <div className="mt-4 rounded-xl border border-primary/30 bg-primary-soft/60 px-4 py-3 text-sm">
                  <div className="text-xs uppercase tracking-widest text-primary font-semibold">Enquiring about</div>
                  <div className="mt-1 font-semibold">{product}{model ? ` — ${model}` : ""}</div>
                </div>
              )}
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Full name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" className="sm:col-span-2" />
                <Field label="City" name="city" />
                <Field
                  label="Enquiry type"
                  name="type"
                  placeholder="Product / Dealer / Service"
                  defaultValue={product ? "Product" : undefined}
                />
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  defaultValue={prefillMessage}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <button type="submit" className="btn-primary mt-6">
                Send message <Send className="h-4 w-4" />
              </button>
            </>
          )}
        </form>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  className,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  defaultValue?: string;
}) {
  return (
    <div className={className}>
      <label className="text-sm font-medium">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
