import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn("h-9 w-full border border-keel-lime/30 bg-keel-void px-3 font-mono text-sm text-keel-lime focus:outline-none", className)} {...props} />
  )
);
Input.displayName = "Input";
