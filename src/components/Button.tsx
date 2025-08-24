import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  OnClick?:() => void;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "light", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-full font-medium transition-colors cursor-pointer " +
      "focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

    const variants = {
      light: "bg-white text-black border border-neutral-300 hover:bg-neutral-100 focus:ring-neutral-300",
      dark: "bg-black text-white hover:bg-black/90 focus:ring-black",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
