import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export const StoreNotFound = () => (
  <section className="px-4 py-24 text-center sm:px-8 lg:px-12">
    <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">404 · Off the route</p>
    <h1 className="mx-auto mt-4 max-w-2xl font-display text-5xl font-semibold sm:text-6xl">This path has gone back to seed.</h1>
    <p className="mt-5 text-lg text-muted-foreground">The page you were looking for is not part of this week’s harvest.</p>
    <Button asChild size="lg" className="mt-8 rounded-full px-7"><Link to="/">Return home</Link></Button>
  </section>
);
