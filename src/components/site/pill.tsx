import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

/** Pill buttons from the UI reference: green primary, white secondary, lemon and ink navbar pills. */
export const pillVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        green: "bg-primary text-primary-foreground hover:bg-[#178f4c]",
        white: "bg-white text-ink hover:bg-[#fbfaf6]",
        lemon: "bg-lemon text-ink hover:bg-[#e6e64a]",
        ink: "bg-ink text-white hover:bg-black",
      },
      size: {
        lg: "h-12 px-7 text-[17px]",
        md: "h-10 px-5 text-[15px]",
      },
    },
    defaultVariants: { tone: "green", size: "lg" },
  },
);

export type PillVariants = VariantProps<typeof pillVariants>;

export const pill = (v: PillVariants & { className?: string }): string =>
  cn(pillVariants({ tone: v.tone, size: v.size }), v.className);
