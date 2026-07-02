import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "secondary";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export function Button({
  className,
  variant = "default",
  size = "md",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        {
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/20":
            variant === "default",
          "border border-border bg-transparent text-foreground hover:bg-secondary hover:border-primary/30":
            variant === "outline",
          "bg-transparent text-muted-foreground hover:text-foreground hover:bg-secondary":
            variant === "ghost",
          "bg-secondary text-secondary-foreground hover:bg-secondary/80":
            variant === "secondary",
        },
        {
          "text-xs px-3 py-1.5": size === "sm",
          "text-sm px-4 py-2": size === "md",
          "text-base px-6 py-3": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
