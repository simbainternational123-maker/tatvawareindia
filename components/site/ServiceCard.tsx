import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  variant?: "light" | "dark";
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  className,
  variant = "light",
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group rounded-2xl p-6 transition-all duration-300",
        variant === "light"
          ? "bg-white shadow-sm ring-1 ring-gray-100 hover:shadow-md hover:ring-brand-100"
          : "bg-brand-800/50 border border-brand-700/50 hover:bg-brand-700/50",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl",
          variant === "light"
            ? "bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white"
            : "bg-brand-600/30 text-brand-300",
          "transition-all duration-300"
        )}
      >
        <Icon size={24} />
      </div>
      <h3
        className={cn(
          "font-heading text-base font-semibold",
          variant === "light" ? "text-gray-900" : "text-white"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          variant === "light" ? "text-gray-500" : "text-brand-300"
        )}
      >
        {description}
      </p>
    </div>
  );
}
