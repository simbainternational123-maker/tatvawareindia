import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  image?: string;
  productCount: number;
  className?: string;
}

export function CategoryCard({
  name,
  slug,
  shortDescription,
  icon,
  image,
  productCount,
  className,
}: CategoryCardProps) {
  return (
    <Link
      href={`/products/category/${slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100",
        "hover:shadow-xl hover:ring-brand-200 hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-brand-50 to-brand-100">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-6xl">
            {icon}
          </div>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
          {productCount} {productCount === 1 ? "product" : "products"}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-bold leading-snug text-gray-900 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500 line-clamp-3">
          {shortDescription}
        </p>

        <div className="mt-5 inline-flex items-center gap-1.5 self-start rounded-lg bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700 group-hover:bg-brand-600 group-hover:text-white transition-colors">
          Explore Category
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
