import * as React from "react"
import { Slot } from "radix-ui"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/utils"

const buttonVariants = tv(
  {
    base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 active:translate-y-px [&_svg]:size-4",
    variants: {
      variant: {
        primary: "border-black bg-black text-white hover:bg-zinc-800",
        secondary: "border-black bg-white text-black hover:bg-zinc-100",
        ghost: "border-transparent bg-transparent text-black hover:bg-black/5",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-12 px-8",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
  {
    twMerge: true,
  }
)

function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props} />
  );
}

export { Button }
