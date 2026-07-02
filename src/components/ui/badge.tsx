import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        {
          "bg-primary/10 text-primary ring-primary/20": variant === "default",
          "bg-secondary text-secondary-foreground ring-border": variant === "secondary",
          "bg-transparent text-muted-foreground ring-border": variant === "outline",
          "bg-accent/10 text-accent ring-accent/20": variant === "accent",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
