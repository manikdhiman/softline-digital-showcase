import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { LifeBuoy, FileText, Wrench, Phone, ShieldCheck, Download } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support & Service — Softline Industries" },
      {
        name: "description",
        content:
          "Warranty registration, service requests, product manuals, and FAQs for Softline home appliances.",
      },
      { property: "og:title", content: "Softline Support & Service" },
      { property: "og:description", content: "Help, warranty, and service for Softline products." },
      { property: "og:url", content: "/support" },
    ],
    links: [{ rel: "canonical", href: "/support" }],
  }),
  component: SupportPage,
});

const faqs = [
  {
    q: "How do I register my product warranty?",
    a: "You can register your warranty through the form on this page or by calling our helpline within 15 days of purchase. Keep your invoice and product serial number handy.",
  },
  {
    q: "What is the standard warranty period?",
    a: "Warranty varies by category — 1 year for coolers and fans, 2 years for TVs and mixer grinders, and up to 5 years on geyser tanks. Product-specific terms are on each product page.",
  },
  {
    q: "How can I book a service request?",
    a: "Call our helpline at +91 98765 43210, WhatsApp us on the same number, or email service@softlineindustries.com with your product model and issue.",
  },
  {
    q: "Do you offer installation for washing machines and geysers?",
    a: "Yes. Free first-time installation is included with every fully automatic washing machine and storage geyser. Bookings can be made after purchase.",
  },
  {
    q: "Where can I download product manuals?",
    a: "Manuals for every product are available in the Resources section below. Reach out if you need one for a discontinued model.",
  },
  {
    q: "How do I check if a repair is covered under warranty?",
    a: "Our technician will inspect the product on-site. Manufacturing defects are fully covered; damage from misuse, voltage surges without a stabiliser, or unauthorised repairs is not.",
  },
];

function SupportPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout>
      <section className="container-page pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Support & Service
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
            We stand behind every unit we ship.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Fast service, wide coverage, and honest warranty terms. Everything you need after
            you bring a Softline product home.
          </p>
        </div>
      </section>

      <section className="container-page grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-14">
        {[
          { icon: Phone, title: "24/7 Helpline", body: "+91 98765 43210" },
          { icon: Wrench, title: "Service Request", body: "Book on-site visit" },
          { icon: ShieldCheck, title: "Warranty", body: "Up to 5 years" },
          { icon: FileText, title: "Manuals", body: "Download PDFs" },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
            <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-3 font-semibold">{title}</div>
            <div className="text-sm text-muted-foreground">{body}</div>
          </div>
        ))}
      </section>

      <section className="container-page pb-16 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
          <div className="flex items-center gap-3">
            <LifeBuoy className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">Frequently asked questions</h2>
          </div>
          <div className="mt-6 divide-y divide-border">
            {faqs.map((f, i) => (
              <div key={f.q} className="py-4">
                <button
                  className="w-full text-left flex items-center justify-between gap-4"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-semibold">{f.q}</span>
                  <span className="text-primary text-xl">{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-gradient-to-br from-primary-soft to-surface-soft p-8 shadow-[var(--shadow-soft)]">
          <Download className="h-6 w-6 text-primary" />
          <h3 className="mt-3 text-xl font-bold">Resources</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {["Air Cooler Manual", "LED TV User Guide", "Washing Machine Guide", "Geyser Installation Guide", "Ceiling Fan Manual", "Mixer Grinder Guide"].map((r) => (
              <li key={r} className="flex items-center justify-between rounded-xl bg-card border border-border px-4 py-3">
                <span>{r}</span>
                <span className="text-xs text-primary font-semibold">PDF</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-primary w-full mt-6">Request a resource</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
