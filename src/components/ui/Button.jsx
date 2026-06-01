import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const Button = forwardRef(({ className, variant = "primary", size = "md", children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "font-semibold rounded transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-primary-400 hover:bg-primary-500 text-white": variant === "primary",
          "bg-gray-800 hover:bg-gray-700 text-white": variant === "secondary",
          "border border-gray-300 hover:bg-gray-50 text-gray-700": variant === "outline",
          "hover:bg-gray-100 text-gray-700": variant === "ghost",
        },
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";
export default Button;
