import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline";
type Size = "sm" | "md";

const variants: Record<Variant, { root: string; icon: string }> = {
  gold: {
    root: "border-gold bg-gold text-white hover:border-[#DBBA73] hover:bg-[#DBBA73] hover:text-white",
    icon: "bg-primary text-white",
  },
  outline: {
    root: "border-primary bg-primary text-white hover:bg-[#24386e]",
    icon: "bg-transparent text-white",
  },
};

const sizes: Record<Size, { root: string; icon: string }> = {
  sm: {
    root: "h-10 ps-5 pe-12 hover:ps-12 hover:pe-5",
    icon: "size-8 group-hover:right-[calc(100%_-_36px)]",
  },
  md: {
    root: "h-12 ps-6 pe-14 max-sm:h-10 max-sm:pe-4 max-sm:ps-4 max-sm:hover:pe-4 max-sm:hover:ps-4 hover:ps-14 hover:pe-6",
    icon: "size-10 group-hover:right-[calc(100%_-_44px)] max-sm:hidden",
  },
};

export function AnimatedButton({ href, children, variant = "gold", size = "md", className }: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  return <Link href={href} className={cn(
    "group relative inline-flex w-fit shrink-0 items-center overflow-hidden rounded-full border p-1 font-sans text-[15px] font-semibold whitespace-nowrap transition-all duration-500",
    variants[variant].root, sizes[size].root, className,
  )}>
    <span className="relative z-10 transition-all duration-500">{children}</span>
    <span className={cn(
      "absolute right-1 flex items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45",
      variants[variant].icon, sizes[size].icon,
    )}>
      <ArrowUpRight size={16} aria-hidden />
    </span>
  </Link>;
}
