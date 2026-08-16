import { Menu, ShoppingBag, Sprout } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { useStore } from "../useStore";

const navItems = [
  { to: "/shop", label: "Shop" },
  { to: "/boxes", label: "Veg boxes" },
  { to: "/delivery", label: "Delivery" },
] as const;

const Brand = () => (
  <Link to="/" className="flex items-center gap-3" aria-label="Organic Harvest home">
    <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
      <Sprout className="size-5" aria-hidden="true" />
    </span>
    <span className="font-display text-xl font-bold tracking-tight">Organic Harvest</span>
  </Link>
);

const BasketLink = ({ count }: { count: number }) => (
  <Button asChild variant="organic" className="rounded-full px-4 sm:px-5">
    <Link to="/basket" aria-label={`Basket with ${count} ${count === 1 ? "item" : "items"}`}>
      <ShoppingBag aria-hidden="true" />
      <span className="hidden sm:inline">Basket</span>
      <span className="grid size-5 place-items-center rounded-full bg-white/15 text-xs" data-testid="basket-count">
        {count}
      </span>
    </Link>
  </Button>
);

export const StoreLayout = () => {
  const { itemCount } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary px-4 py-2 text-center text-[0.7rem] font-bold tracking-[0.14em] text-primary-foreground sm:text-xs">
        FREE LOCAL DELIVERY ON ORDERS OVER £35
      </div>
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/92 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-8 lg:px-12">
          <Brand />
          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => cn(
                  "border-b-2 border-transparent py-2 transition-colors hover:text-primary",
                  isActive && "border-primary text-primary"
                )}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/#growers" className="border-b-2 border-transparent py-2 transition-colors hover:text-primary">
              Our growers
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <BasketLink count={itemCount} />
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[88vw] border-foreground/10 bg-background p-7 sm:max-w-sm">
                <SheetTitle className="sr-only">Organic Harvest navigation</SheetTitle>
                <Brand />
                <nav className="mt-12 flex flex-col gap-2" aria-label="Mobile navigation">
                  {[{ to: "/", label: "Home" }, ...navItems, { to: "/#growers", label: "Our growers" }].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) => cn(
                        "rounded-2xl px-4 py-4 font-display text-2xl font-semibold transition-colors",
                        isActive ? "bg-secondary text-primary" : "hover:bg-secondary"
                      )}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <div className="mt-10 rounded-2xl bg-primary p-5 text-primary-foreground">
                  <p className="font-display text-2xl font-semibold">Fresh from nearby fields.</p>
                  <p className="mt-2 text-sm text-primary-foreground/75">Our weekly harvest changes with the season.</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main><Outlet /></main>

      <footer className="border-t border-primary-foreground/10 bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-12">
          <div>
            <div className="flex items-center gap-3 font-display text-2xl font-semibold">
              <span className="grid size-10 place-items-center rounded-full bg-primary-foreground text-primary">
                <Sprout className="size-5" aria-hidden="true" />
              </span>
              Organic Harvest
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/70">
              Seasonal food from independent British growers, packed thoughtfully and delivered locally.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/55">Explore</h2>
            <div className="mt-5 flex flex-col gap-3 text-sm font-semibold">
              <Link to="/shop">Shop the harvest</Link>
              <Link to="/boxes">Build a veg box</Link>
              <Link to="/delivery">Delivery days</Link>
              <Link to="/basket">Your basket</Link>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/55">Good to know</h2>
            <div className="mt-5 flex flex-col gap-3 text-sm text-primary-foreground/75">
              <span>Plastic-light packing</span>
              <span>Flexible weekly boxes</span>
              <span>Small-grower pricing</span>
              <span>UK showcase prototype</span>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <span>© {new Date().getFullYear()} Organic Harvest. Prototype experience.</span>
            <span>
              Made by{" "}
              <a
                href="https://digitalmarvels.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary-foreground underline decoration-primary-foreground/35 underline-offset-4 hover:decoration-primary-foreground"
              >
                Digital Marvels
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
