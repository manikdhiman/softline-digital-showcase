import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { MapPin, Store, Wrench, Truck, Users, Building2 } from "lucide-react";

export const Route = createFileRoute("/network")({
  head: () => ({
    meta: [
      { title: "Dealer & Service Network — Softline Industries" },
      {
        name: "description",
        content:
          "500+ dealers and 150+ service centers across India. Explore Softline's distribution and after-sales network.",
      },
      { property: "og:title", content: "Softline Industries Network" },
      { property: "og:description", content: "Pan-India dealer and service network." },
      { property: "og:url", content: "/network" },
    ],
    links: [{ rel: "canonical", href: "/network" }],
  }),
  component: NetworkPage,
});

const regions = [
  { name: "North India", cities: "Delhi NCR, Haryana, Punjab, Himachal, J&K, Uttarakhand, UP", dealers: "220+" },
  { name: "West India", cities: "Maharashtra, Gujarat, Rajasthan, Goa", dealers: "120+" },
  { name: "Central India", cities: "MP, Chhattisgarh", dealers: "60+" },
  { name: "East India", cities: "Bihar, Jharkhand, West Bengal, Odisha", dealers: "70+" },
  { name: "South India", cities: "Karnataka, Telangana, Andhra, Tamil Nadu, Kerala", dealers: "30+" },
];

function NetworkPage() {
  return (
    <SiteLayout>
      <section className="container-page pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">
            Pan-India presence
          </div>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
            A network built on trust.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            From metros to small towns, Softline products reach customers through a strong dealer
            and service network — so help is never far away.
          </p>
        </div>
      </section>

      <section className="container-page grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-10">
        {[
          { icon: Store, value: "500+", label: "Dealers" },
          { icon: Wrench, value: "150+", label: "Service Centers" },
          { icon: Truck, value: "28", label: "States Reached" },
          { icon: Users, value: "2M+", label: "Homes Served" },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <div className="h-11 w-11 rounded-xl bg-primary-soft text-primary grid place-items-center">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-4 text-4xl font-bold font-display text-primary">{value}</div>
            <div className="text-sm text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </section>

      <section className="container-page pb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Regional distribution</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {regions.map((r) => (
            <div key={r.name} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold text-lg">{r.name}</div>
                  <div className="text-xs uppercase tracking-widest text-primary">{r.dealers} dealers</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{r.cities}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-primary-soft to-surface-soft p-8 md:p-10">
            <Building2 className="h-8 w-8 text-primary" />
            <h3 className="mt-4 text-2xl md:text-3xl font-bold">Become a dealer</h3>
            <p className="mt-3 text-muted-foreground">
              Join a network of 500+ successful partners with high-demand products, competitive
              margins, and marketing support.
            </p>
            <Link to="/contact" className="btn-primary mt-6">Apply now</Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
            <Wrench className="h-8 w-8 text-primary" />
            <h3 className="mt-4 text-2xl md:text-3xl font-bold">Service request</h3>
            <p className="mt-3 text-muted-foreground">
              Need help with a Softline product? Our service center network covers 28 states with
              trained technicians and genuine spare parts.
            </p>
            <Link to="/support" className="btn-ghost mt-6">Visit support</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
