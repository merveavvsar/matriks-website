import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// shadcn Button — renkler projenin token'larına uyarlandı
const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-1 rounded-[10px] text-sm leading-[22px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-strong disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        // Ana buton: koyu temada açık gri, açık temada --primary (globals.css'teki --button)
        default: "bg-button text-on-button hover:bg-button-hover",
        // Görselin üzerinde yarı saydam, çerçeveli ikincil buton
        secondary:
          "border border-primary-border bg-background-translucent text-strong backdrop-blur-md hover:bg-background-muted",
        outline: "border border-primary-border bg-transparent text-strong hover:bg-strong/10",
        ghost: "text-strong hover:bg-strong/10",
        link: "text-strong underline-offset-4 hover:underline",
        // Açık (inverse) bölümlerde marka mavisiyle vurgulu buton
        accent: "bg-primary text-white hover:bg-blue-700",
      },
      // Figma (Matriks Store): _basesmall / _basemedium — Body M/Medium (Inter 14/22, 500)
      size: {
        sm: "h-[34px] px-[14px]",
        default: "h-10 px-4",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

// Link olarak kullanılan buton (navbar, hero CTA'ları)
type ButtonLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof buttonVariants>;

function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, ButtonLink, buttonVariants };
