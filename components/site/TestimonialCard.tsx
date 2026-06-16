import Image from "next/image";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  name: string;
  company?: string;
  role?: string;
  avatar?: string;
  content: string;
  rating: number;
  className?: string;
}

export function TestimonialCard({
  name,
  company,
  role,
  avatar,
  content,
  rating,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100",
        "flex flex-col gap-4",
        className
      )}
    >
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={cn(
              i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"
            )}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="flex-1 text-sm leading-relaxed text-gray-600 italic">
        &ldquo;{content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
        <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-brand-100">
          {avatar ? (
            <Image src={avatar} alt={name} fill className="object-cover" sizes="40px" />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-semibold text-brand-600 text-sm">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          {(company || role) && (
            <p className="text-xs text-gray-500">
              {role}{company ? ` @ ${company}` : ""}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
