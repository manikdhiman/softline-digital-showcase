import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { products } from "@/data/products";

type NavLink = { to: "/" | "/about" | "/products" | "/network" | "/support" | "/contact"; label: string; hasDropdown?: boolean };
const navLinks: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products", hasDropdown: true },
  { to: "/network", label: "Network" },
  { to: "/support", label: "Support" },
  { to: "/contact", label: "Contact" },
];


export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur-xl bg-background/80 border-b border-border shadow-[0_1px_0_rgba(15,76,129,0.04)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[oklch(0.78_0.18_55)] to-[oklch(0.6_0.22_40)] grid place-items-center text-white font-bold shadow-[var(--shadow-glow)]">
            S
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-tight">SOFTLINE</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Industries
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) =>
            l.hasDropdown ? (
              <div
                key={l.to}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <Link
                  to={l.to}
                  className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-primary-soft flex items-center gap-1"
                  activeProps={{ className: "text-primary bg-primary-soft" }}
                >
                  {l.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {productsOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px]">
                    <div className="products-dropdown rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] p-3 grid grid-cols-2 gap-1">
                      {products.map((p) => (
                        <Link
                          key={p.slug}
                          to="/products/$slug"
                          params={{ slug: p.slug }}
                          className="flex items-center gap-3 rounded-xl p-2 hover:bg-primary-soft transition-colors"
                        >
                          <img
                            src={p.image}
                            alt=""
                            className="h-11 w-11 rounded-lg object-cover bg-surface-soft"
                            loading="lazy"
                          />
                          <div>
                            <div className="text-sm font-semibold">{p.name}</div>
                            <div className="text-xs text-muted-foreground line-clamp-1">
                              {p.tagline}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-primary-soft"
                activeProps={{ className: "text-primary bg-primary-soft" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link to="/contact" className="btn-primary text-sm">
            Get in touch
          </Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-md hover:bg-primary-soft"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu-panel lg:hidden border-t border-border bg-background">
          <div className="container-page py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-soft"
                activeProps={{ className: "text-primary bg-primary-soft" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 pl-3 border-l-2 border-primary/30 flex flex-col">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground py-1">
                Products
              </div>
              {products.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-sm rounded-lg hover:bg-primary-soft"
                >
                  {p.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
