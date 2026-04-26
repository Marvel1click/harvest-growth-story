import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-organic hover:-translate-y-0.5 hover:bg-primary/92 hover:shadow-card",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background text-foreground hover:-translate-y-0.5 hover:border-primary/35 hover:bg-secondary",
        secondary:
          "bg-secondary text-secondary-foreground hover:-translate-y-0.5 hover:bg-secondary/80",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        organic:
          "bg-primary text-primary-foreground shadow-organic hover:-translate-y-0.5 hover:bg-primary/92 hover:shadow-card",
        "organic-outline":
          "border border-primary/35 bg-card text-primary hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground",
        hero:
          "border border-primary/10 bg-primary text-primary-foreground shadow-organic hover:-translate-y-0.5 hover:bg-primary/92 hover:shadow-card",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-lg px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonVariant = typeof buttonVariants;
