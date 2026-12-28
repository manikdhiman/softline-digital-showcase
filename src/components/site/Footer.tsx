import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { products } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-gradient-to-b from-transparent to-primary-soft/40">
      <div className="container-page py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-primary grid place-items-center text-white font-bold shadow-[var(--shadow-glow)]">
              S
            </div>
            <div>
              <div className="font-display font-bold">SOFTLINE</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Industries
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Engineering quality home electronics since 2009 — trusted by millions across India.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="hover:text-primary"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/products" className="hover:text-primary">All Products</Link></li>
            <li><Link to="/network" className="hover:text-primary">Dealer Network</Link></li>
            <li><Link to="/support" className="hover:text-primary">Support & Service</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Become a Dealer</Link></li>
          </ul>

        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Assandh, Haryana, India</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" /> +91 98765 43210</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" /> info@softlineindustries.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Softline Industries. All rights reserved.</p>
          <p>Built with care. Engineered for India.</p>
        </div>
      </div>
    </footer>
  );
}
