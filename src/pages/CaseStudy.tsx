import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Leaf,
  Menu,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Sprout,
  Truck,
  UsersRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import clientPortrait from "@/assets/client-portrait.jpg";
import heroImage from "@/assets/hero-organic-harvest.jpg";
import produceBaskets from "@/assets/organic-produce-baskets.jpg";

const navSections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "features", label: "Features" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "result", label: "Result" },
] as const;

const heroMetrics = [
  {
    value: "37%",
    label: "Increase in online revenue",
    detail: "within 6 months",
    icon: CircleDollarSign,
  },
  {
    value: "28%",
    label: "Reduction in inventory waste",
    detail: "through freshness intelligence",
    icon: PackageCheck,
  },
  {
    value: "2.4x",
    label: "Subscription revenue growth",
    detail: "month over month",
    icon: RefreshCw,
  },
  {
    value: "94%",
    label: "Customer satisfaction",
    detail: "across delivery touchpoints",
    icon: UsersRound,
  },
] as const;

const caseStudyCards = [
  {
    id: "overview",
    title: "Overview",
    icon: Leaf,
    accent: "text-primary",
    copy:
      "Organic Harvest Market delivers fresh, organic groceries to health-conscious households. The business needed a digital platform that could keep fresh inventory, flexible delivery, and recurring subscriptions working together at scale.",
  },
  {
    id: "problem",
    title: "The Problem",
    icon: Clock3,
    accent: "text-tomato",
    copy:
      "Their legacy workflow could not keep up with real-time inventory changes, short shelf lives, scheduled deliveries, and repeat orders. The result was oversold produce, missed slots, manual support work, and avoidable waste.",
  },
  {
    id: "solution",
    title: "Our Solution",
    icon: Sparkles,
    accent: "text-primary",
    copy:
      "We designed a custom Magento commerce platform with freshness-aware inventory, delivery slot planning, subscription management, and a dashboard that made operational decisions visible before issues reached customers.",
  },
  {
    id: "features",
    title: "Key Features",
    icon: ClipboardList,
    accent: "text-foreground",
    copy:
      "The final experience combined real-time product availability, delivery zone logic, customer account tools, recurring boxes, fulfilment reporting, and alerting for produce at risk of waste.",
  },
] as const;

const featureGroups = [
  {
    title: "Freshness-led commerce",
    copy:
      "Stock, shelf life, and demand signals update the customer experience before the basket is placed.",
    items: ["Live availability", "Freshness risk alerts", "Demand forecasting"],
  },
  {
    title: "Delivery operations",
    copy:
      "Customers book reliable slots while the operations team protects capacity by zone, route, and cut-off time.",
    items: ["Delivery slot booking", "Route capacity rules", "Customer notifications"],
  },
  {
    title: "Recurring revenue",
    copy:
      "Subscription boxes turn one-off grocery purchases into predictable weekly and monthly revenue.",
    items: ["Flexible subscriptions", "Pause and swap controls", "Retention analytics"],
  },
] as const;

const techStack = [
  "Magento Commerce",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "AWS",
  "Stripe",
  "Mapbox",
  "Analytics dashboard",
] as const;

const designDecisions = [
  "Used fresh produce photography as proof of category, while keeping critical UI and metrics in real HTML for clarity and responsiveness.",
  "Shifted the hero from centered marketing copy to a split editorial/product layout so visitors understand both the business and the platform quickly.",
  "Kept the palette warm and natural, then added sharper tomato and charcoal accents to avoid a generic green grocery theme.",
  "Structured the page as a portfolio case study with outcomes, decisions, and business value before the final CTA.",
] as const;

const businessValue = [
  {
    title: "Less avoidable waste",
    copy: "Inventory risk indicators helped the team promote, re-route, or remove perishable items before spoilage.",
  },
  {
    title: "More predictable revenue",
    copy: "Subscription flows created recurring purchasing habits and reduced reliance on one-off seasonal demand.",
  },
  {
    title: "Higher fulfilment confidence",
    copy: "Delivery capacity and cut-off rules reduced support tickets caused by unavailable time slots.",
  },
] as const;

const demoTabs = [
  {
    id: "inventory",
    label: "Inventory",
    icon: PackageCheck,
    score: 92,
    stat: "1,248",
    status: "healthy items",
    change: "+18.6%",
  },
  {
    id: "deliveries",
    label: "Deliveries",
    icon: Truck,
    score: 86,
    stat: "184",
    status: "orders today",
    change: "+12.4%",
  },
  {
    id: "subscriptions",
    label: "Subscriptions",
    icon: RefreshCw,
    score: 78,
    stat: "842",
    status: "active plans",
    change: "+25.7%",
  },
] as const;

type DemoTabId = (typeof demoTabs)[number]["id"];

const demoDetails: Record<
  DemoTabId,
  {
    title: string;
    insight: string;
    riskItems: { name: string; detail: string; level: string; tone: string }[];
    deliveryRows: { time: string; orders: string; status: string }[];
  }
> = {
  inventory: {
    title: "Inventory Health",
    insight: "Freshness risk is down 28% this week.",
    riskItems: [
      { name: "Avocados", detail: "12% at risk", level: "High", tone: "bg-tomato/10 text-tomato" },
      { name: "Berries", detail: "8% at risk", level: "Medium", tone: "bg-apricot/20 text-earth" },
      { name: "Leafy greens", detail: "4% at risk", level: "Low", tone: "bg-primary/10 text-primary" },
    ],
    deliveryRows: [
      { time: "10:00 AM - 12:00 PM", orders: "24 orders", status: "On track" },
      { time: "2:00 PM - 4:00 PM", orders: "31 orders", status: "On track" },
      { time: "Tomorrow morning", orders: "28 orders", status: "Filling" },
    ],
  },
  deliveries: {
    title: "Delivery Capacity",
    insight: "Three routes have spare capacity.",
    riskItems: [
      { name: "North route", detail: "82% capacity", level: "Full soon", tone: "bg-apricot/20 text-earth" },
      { name: "East route", detail: "64% capacity", level: "Open", tone: "bg-primary/10 text-primary" },
      { name: "City centre", detail: "91% capacity", level: "Tight", tone: "bg-tomato/10 text-tomato" },
    ],
    deliveryRows: [
      { time: "Today, 10:00 AM", orders: "18 stops", status: "Ready" },
      { time: "Today, 1:00 PM", orders: "22 stops", status: "Picking" },
      { time: "Today, 5:00 PM", orders: "16 stops", status: "Open" },
    ],
  },
  subscriptions: {
    title: "Subscription Mix",
    insight: "Seasonal boxes are driving retention.",
    riskItems: [
      { name: "Family box", detail: "352 active", level: "Growing", tone: "bg-primary/10 text-primary" },
      { name: "Juice box", detail: "126 active", level: "Stable", tone: "bg-apricot/20 text-earth" },
      { name: "Chef box", detail: "84 active", level: "New", tone: "bg-tomato/10 text-tomato" },
    ],
    deliveryRows: [
      { time: "Weekly renewals", orders: "612 plans", status: "Automated" },
      { time: "Paused orders", orders: "38 plans", status: "Review" },
      { time: "Swaps requested", orders: "74 items", status: "Synced" },
    ],
  },
};

const scrollToSection = (sectionId: string) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
};

const BrandMark = () => (
  <div className="flex items-center gap-3">
    <div className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-organic">
      <Sprout className="size-6" aria-hidden="true" />
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-base font-semibold text-foreground">Organic Harvest</span>
      <span className="text-xs font-medium text-muted-foreground">Agency case study</span>
    </div>
  </div>
);

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <Badge variant="secondary" className="w-fit gap-2 rounded-full border border-border bg-card px-3 py-1 text-primary shadow-soft">
    <Leaf className="size-3.5" aria-hidden="true" />
    {children}
  </Badge>
);

const DashboardPreview = () => {
  const [activeDemo, setActiveDemo] = useState<DemoTabId>("inventory");
  const active = demoTabs.find((tab) => tab.id === activeDemo) ?? demoTabs[0];
  const details = demoDetails[active.id];

  return (
    <div className="relative">
      <div className="absolute -right-6 top-10 hidden h-72 w-28 overflow-hidden rounded-l-lg border border-border bg-card shadow-card lg:block">
        <img
          src={heroImage}
          alt="Fresh produce display"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative rounded-lg border border-border bg-card p-3 shadow-dashboard">
        <div className="grid gap-3 rounded-lg border border-border/80 bg-background p-3 lg:min-h-[450px] lg:grid-cols-[150px_1fr]">
          <aside className="hidden rounded-lg border border-border bg-card p-4 lg:block">
            <div className="mb-8 text-lg font-semibold leading-tight text-primary">
              Organic
              <span className="block">Harvest</span>
              <span className="block text-foreground">Market</span>
            </div>
            <div className="flex flex-col gap-2">
              {demoTabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDemo(tab.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-medium transition-all",
                      activeDemo === tab.id
                        ? "bg-primary text-primary-foreground shadow-organic"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Overview</div>
                <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Fresh operations dashboard</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {demoTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDemo(tab.id)}
                    className={cn(
                      "rounded-md border px-3 py-2 text-xs font-semibold transition-all lg:hidden",
                      activeDemo === tab.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="hidden items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground sm:flex">
                Apr 20 - Apr 26, 2026
                <CalendarClock className="size-4" aria-hidden="true" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {demoTabs.map((tab) => (
                <div
                  key={tab.id}
                  className={cn(
                    "rounded-lg border bg-card p-4 transition-all",
                    activeDemo === tab.id ? "border-primary/40 shadow-soft" : "border-border"
                  )}
                >
                  <div className="text-xs font-medium text-muted-foreground">{tab.label}</div>
                  <div className="mt-2 text-2xl font-semibold text-foreground">{tab.stat}</div>
                  <div className="mt-1 flex items-center gap-1 text-xs font-medium text-primary">
                    <ArrowRight className="size-3 rotate-[-45deg]" aria-hidden="true" />
                    {tab.change} vs last week
                  </div>
                </div>
              ))}
            </div>

            <div className="grid flex-1 gap-3 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-lg border border-border bg-card p-4">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-foreground">{details.title}</h3>
                    <p className="text-sm text-muted-foreground">{details.insight}</p>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Live
                  </Badge>
                </div>
                <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                  <div className="flex items-center justify-center">
                    <div
                      className="flex size-32 items-center justify-center rounded-full"
                      style={{
                        background: `conic-gradient(hsl(var(--primary)) ${active.score * 3.6}deg, hsl(var(--secondary)) 0deg)`,
                      }}
                      aria-label={`${active.score}% ${active.status}`}
                    >
                      <div className="flex size-24 flex-col items-center justify-center rounded-full bg-card text-center">
                        <span className="text-3xl font-semibold text-foreground">{active.score}%</span>
                        <span className="text-xs text-muted-foreground">{active.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-3">
                    {details.riskItems.map((item) => (
                      <div key={item.name} className="flex items-center justify-between gap-3 rounded-md bg-background p-3">
                        <div className="min-w-0">
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.detail}</div>
                        </div>
                        <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", item.tone)}>
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-foreground">Upcoming deliveries</h3>
                    <Truck className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-3">
                    {details.deliveryRows.map((row) => (
                      <div key={row.time} className="flex items-center justify-between gap-3 text-sm">
                        <div>
                          <div className="font-medium text-foreground">{row.time}</div>
                          <div className="text-xs text-muted-foreground">{row.orders}</div>
                        </div>
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground">Active subscriptions</div>
                      <div className="text-3xl font-semibold text-foreground">842</div>
                    </div>
                    <svg className="h-16 w-32" viewBox="0 0 160 70" role="img" aria-label="Subscription trend rising">
                      <path
                        d="M4 58 C 20 42, 28 46, 42 50 S 66 64, 80 42 S 104 28, 120 34 S 142 32, 156 12"
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 left-8 hidden max-w-xs overflow-hidden rounded-lg border border-border bg-card shadow-card xl:block">
        <img src={produceBaskets} alt="Organic produce baskets" className="h-28 w-full object-cover" />
        <div className="p-4">
          <div className="text-sm font-semibold text-foreground">Category proof</div>
          <div className="text-xs text-muted-foreground">Real produce imagery grounds the platform in freshness.</div>
        </div>
      </div>
    </div>
  );
};

const MetricStrip = () => (
  <section className="border-y border-border bg-card">
    <div className="mx-auto grid max-w-7xl gap-0 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
      {heroMetrics.map((metric, index) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.label}
            className={cn(
              "flex items-center gap-5 py-6 lg:py-8",
              index !== 0 && "lg:border-l lg:border-border lg:pl-8"
            )}
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </div>
            <div>
              <div className="text-3xl font-semibold text-primary">{metric.value}</div>
              <div className="text-sm font-medium text-foreground">{metric.label}</div>
              <div className="text-xs text-muted-foreground">{metric.detail}</div>
            </div>
          </div>
        );
      })}
    </div>
  </section>
);

const CaseStudySnapshot = () => (
  <section id="overview" className="scroll-mt-24 border-b border-border bg-background py-16 lg:py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <SectionLabel>Case study section</SectionLabel>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
            A commerce platform built around perishable operations.
          </h2>
        </div>
        <p className="max-w-xl text-base leading-7 text-muted-foreground">
          The redesign presents the project like an agency portfolio piece: clear context, a specific operational problem, a crafted solution, and outcomes that a buyer can understand quickly.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {caseStudyCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.id}
              id={item.id === "problem" ? "problem" : undefined}
              className="scroll-mt-28 border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <CardHeader className="gap-4 p-6">
                <div className={cn("flex size-11 items-center justify-center rounded-lg bg-secondary", item.accent)}>
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-xl font-semibold tracking-normal text-foreground">{item.title}</CardTitle>
                  <CardDescription className="text-sm leading-6 text-muted-foreground">{item.copy}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);

const SolutionSection = () => (
  <section id="solution" className="scroll-mt-24 bg-card py-16 lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div className="flex flex-col justify-center gap-6">
        <SectionLabel>Solution architecture</SectionLabel>
        <h2 className="font-display text-4xl leading-tight text-foreground md:text-5xl">
          From disconnected grocery tools to one reliable operating system.
        </h2>
        <p className="text-base leading-7 text-muted-foreground">
          We shaped the platform around the moments where perishable commerce usually breaks: inventory accuracy, delivery capacity, substitution rules, and repeat purchase management.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Real-time stock logic", "Delivery slot governance", "Subscription lifecycle tools", "Executive reporting"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-lg border border-border bg-background p-4">
              <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-border bg-background shadow-card">
        <img src={produceBaskets} alt="Fresh produce prepared for customer orders" className="h-80 w-full object-cover md:h-[520px]" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-6 text-primary-foreground md:p-8">
          <div className="max-w-lg">
            <div className="mb-3 text-sm font-semibold uppercase">Freshness meets fulfilment</div>
            <p className="text-xl font-medium leading-8">
              The platform connects what is available, what can be delivered, and what customers are subscribed to receive.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section id="features" className="scroll-mt-24 bg-background py-16 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <SectionLabel>Key features</SectionLabel>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
          Practical features for a business where timing matters.
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {featureGroups.map((group) => (
          <Card key={group.title} className="border-border bg-card shadow-soft">
            <CardHeader className="gap-4 p-6">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShoppingBasket className="size-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <CardTitle className="text-xl font-semibold tracking-normal">{group.title}</CardTitle>
                <CardDescription className="leading-6">{group.copy}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const TechAndDesignSection = () => (
  <section id="tech-stack" className="scroll-mt-24 bg-ink py-16 text-primary-foreground lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div className="flex flex-col gap-6">
        <Badge className="w-fit bg-primary-foreground/10 text-primary-foreground">Tech stack</Badge>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">
          A stable commerce stack with room for operational intelligence.
        </h2>
        <p className="leading-7 text-primary-foreground/75">
          The technical choices balance an ecommerce foundation with custom workflow logic for freshness, delivery capacity, subscription behaviour, and reporting.
        </p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((item) => (
            <span key={item} className="rounded-full border border-primary-foreground/15 bg-primary-foreground/8 px-4 py-2 text-sm font-medium text-primary-foreground/90">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div id="design" className="scroll-mt-24 rounded-lg border border-primary-foreground/12 bg-primary-foreground/6 p-6 lg:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-lg bg-primary">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">Design decisions</h3>
            <p className="text-sm text-primary-foreground/65">How the final interface became portfolio-ready.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {designDecisions.map((item) => (
            <div key={item} className="rounded-lg border border-primary-foreground/12 bg-background/5 p-5">
              <p className="text-sm leading-6 text-primary-foreground/82">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const BusinessValueSection = () => (
  <section id="value" className="scroll-mt-24 bg-secondary py-16 lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <SectionLabel>Business value</SectionLabel>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
          Designed to improve margins, retention, and customer trust.
        </h2>
      </div>
      <div className="grid gap-4">
        {businessValue.map((item, index) => (
          <div key={item.title} className="grid gap-5 rounded-lg border border-border bg-card p-5 shadow-soft sm:grid-cols-[72px_1fr] sm:items-start">
            <div className="flex size-14 items-center justify-center rounded-lg bg-primary text-xl font-semibold text-primary-foreground">
              0{index + 1}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{item.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalResultSection = () => (
  <section id="result" className="scroll-mt-24 bg-background py-16 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-lg border border-border bg-card shadow-card lg:grid-cols-[0.95fr_1.05fr]">
        <div className="p-6 sm:p-8 lg:p-10">
          <SectionLabel>Final result</SectionLabel>
          <h2 className="mt-5 font-display text-4xl leading-tight text-foreground md:text-5xl">
            A sharper case study for a stronger portfolio impression.
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            The final presentation turns the original Organic Harvest idea into a premium client-ready project page: strategic hero, live product signals, outcome metrics, complete case-study narrative, responsive sections, and clearer CTAs.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Premium UI", "Clear story", "Business proof"].map((item) => (
              <div key={item} className="rounded-lg border border-border bg-background p-4 text-sm font-semibold text-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-border bg-secondary p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
          <div className="mb-8 flex items-center gap-4">
            <img
              src={clientPortrait}
              alt="Jack Benson, founder of Organic Harvest Market"
              className="size-16 rounded-lg object-cover"
            />
            <div>
              <div className="font-semibold text-foreground">Jack Benson</div>
              <div className="text-sm text-muted-foreground">Founder, Organic Harvest Market</div>
            </div>
          </div>
          <blockquote className="text-2xl font-medium leading-9 text-foreground">
            "The new platform gave our team the confidence to scale fresh grocery delivery without losing control of stock, routes, or customer expectations."
          </blockquote>
        </div>
      </div>
    </div>
  </section>
);

const CaseStudy = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    navSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <button type="button" onClick={() => scrollToSection("top")} className="text-left">
            <BrandMark />
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {navSections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={cn(
                  "relative py-2 text-sm font-semibold transition-colors",
                  activeSection === section.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {section.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary transition-transform",
                    activeSection === section.id ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <Button asChild variant="organic-outline" size="lg" className="hidden xl:inline-flex">
              <a href="https://www.digitalmarvels.tech/portfolio" target="_blank" rel="noopener noreferrer">
                View All Projects
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="hero" size="lg">
              <a href="https://www.digitalmarvels.tech" target="_blank" rel="noopener noreferrer">
                Work With Us
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="sm:hidden">
                <Menu aria-hidden="true" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 border-border">
              <SheetTitle className="sr-only">Organic Harvest navigation</SheetTitle>
              <div className="flex flex-col gap-8 pt-8">
                <BrandMark />
                <div className="flex flex-col gap-2">
                  {navSections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => {
                        scrollToSection(section.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={cn(
                        "rounded-lg px-4 py-3 text-left text-base font-semibold transition-colors",
                        activeSection === section.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      )}
                    >
                      {section.label}
                    </button>
                  ))}
                </div>
                <Button asChild variant="hero" size="lg" className="w-full">
                  <a href="https://www.digitalmarvels.tech" target="_blank" rel="noopener noreferrer">
                    Work With Us
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(circle_at_15%_20%,hsl(var(--primary)_/_0.10),transparent_34%),linear-gradient(180deg,hsl(var(--background)),hsl(var(--secondary)))]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 md:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-16">
            <div className="max-w-3xl animate-enter">
              <SectionLabel>Premium portfolio case study</SectionLabel>
              <h1 className="mt-6 font-display text-5xl leading-[1.02] text-foreground md:text-6xl">
                Organic groceries.
                <span className="block">Smarter operations.</span>
                <span className="block text-primary">Measurable growth.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                We built Organic Harvest Market a custom Magento platform for perishable inventory, delivery scheduling, and subscription experiences that scale with demand.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button variant="hero" size="lg" onClick={() => scrollToSection("solution")}>
                  Explore The Solution
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
                <Button variant="organic-outline" size="lg" onClick={() => scrollToSection("result")}>
                  View Final Result
                  <ChevronRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Built for scale.</span>
                <span className="h-5 w-px bg-border" aria-hidden="true" />
                <span>Magento Commerce</span>
                <span>AWS infrastructure</span>
                <span>Subscription operations</span>
              </div>
            </div>

            <div className="animate-enter-delayed">
              <DashboardPreview />
            </div>
          </div>
        </section>

        <MetricStrip />
        <CaseStudySnapshot />
        <SolutionSection />
        <FeaturesSection />
        <TechAndDesignSection />
        <BusinessValueSection />
        <FinalResultSection />

        <section className="bg-primary py-16 text-primary-foreground lg:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl leading-tight md:text-5xl">Have a project that needs this level of polish?</h2>
              <p className="mt-4 text-primary-foreground/80">
                Turn your next build into a portfolio-worthy customer experience with strategy, interface design, and production-ready front-end execution.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary" size="lg" className="bg-card text-foreground hover:bg-card/90">
                <a href="https://www.digitalmarvels.tech" target="_blank" rel="noopener noreferrer">
                  Start A Project
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="https://www.digitalmarvels.tech/portfolio" target="_blank" rel="noopener noreferrer">
                  View Portfolio
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CaseStudy;
