import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  slug: string;
  shortDescription: string;
  image?: string;
  emoji?: string;
  category?: string;
  className?: string;
}

export function ProductCard({
  name,
  slug,
  shortDescription,
  image,
  emoji,
  category,
  className,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100",
        "hover:shadow-xl hover:ring-brand-200 transition-all duration-300",
        className
      )}
    >
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-gray-50">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100">
            <div className="text-6xl">{emoji ?? "📦"}</div>
          </div>
        )}
        {category && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white">
            {category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500 line-clamp-2">
          {shortDescription}
        </p>
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-600">
          View Details
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
