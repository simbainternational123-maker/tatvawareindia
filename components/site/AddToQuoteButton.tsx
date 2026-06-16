"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ListPlus, Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { quoteStore, useQuoteItems, quoteItemKey } from "@/lib/quote-store";

interface AddToQuoteButtonProps {
  slug: string;
  name: string;
  category: string;
  emoji?: string;
  sizes?: string[];
  defaultQuantity?: number;
}

export function AddToQuoteButton({
  slug,
  name,
  category,
  emoji,
  sizes,
  defaultQuantity = 5000,
}: AddToQuoteButtonProps) {
  const items = useQuoteItems();
  const hasSizes = !!sizes && sizes.length > 0;
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    undefined
  );
  const [qty, setQty] = useState<number>(defaultQuantity);

  const currentItem = items.find(
    (i) => quoteItemKey(i.slug, i.size) === quoteItemKey(slug, selectedSize)
  );

  // total of this product across all sizes already in the list
  const totalForProduct = items
    .filter((i) => i.slug === slug)
    .reduce((sum, i) => sum + i.quantity, 0);

  const handleAdd = () => {
    if (hasSizes && !selectedSize) {
      toast.error("Please select a size first");
      return;
    }
    const safeQty = Math.max(1, Math.floor(qty || defaultQuantity));
    quoteStore.addItem({
      slug,
      name,
      category,
      emoji,
      size: selectedSize,
      quantity: safeQty,
    });
    const sizeLabel = selectedSize ? ` (${selectedSize})` : "";
    toast.success(
      currentItem
        ? `Updated — ${(currentItem.quantity + safeQty).toLocaleString("en-IN")} ${name}${sizeLabel} in quote list`
        : `Added — ${safeQty.toLocaleString("en-IN")} ${name}${sizeLabel} to quote list`
    );
  };

  const decrement = () => setQty((q) => Math.max(1, (q || 1) - 500));
  const increment = () => setQty((q) => (q || 0) + 500);

  return (
    <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
        Build a Quote
      </p>
      <p className="mt-1 text-xs text-gray-500">
        Add this product to your quote list — bundle multiple sizes and items, then send the full list to our team.
      </p>

      {/* Size picker */}
      {hasSizes && (
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-700 mb-2">
            Select Size <span className="text-red-500">*</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {sizes!.map((size) => {
              const isSelected = selectedSize === size;
              const inListQty = items.find(
                (i) =>
                  quoteItemKey(i.slug, i.size) === quoteItemKey(slug, size)
              )?.quantity;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "relative rounded-lg border px-3 py-1.5 text-sm font-medium transition-all",
                    isSelected
                      ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                      : "border-brand-200 bg-white text-brand-700 hover:border-brand-400 hover:bg-brand-50"
                  )}
                >
                  {size}
                  {inListQty && (
                    <span
                      className={cn(
                        "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                        isSelected
                          ? "bg-white text-brand-700"
                          : "bg-brand-100 text-brand-700"
                      )}
                    >
                      {inListQty.toLocaleString("en-IN")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity + Add */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-lg border border-gray-200 bg-white">
          <button
            type="button"
            onClick={decrement}
            aria-label="Decrease quantity"
            className="flex h-10 w-10 items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-brand-600 transition-colors"
          >
            <Minus size={14} />
          </button>
          <input
            type="number"
            min={1}
            step={500}
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value, 10) || 0)}
            aria-label="Quantity"
            className="h-10 w-20 border-x border-gray-200 bg-white text-center text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset"
          />
          <button
            type="button"
            onClick={increment}
            aria-label="Increase quantity"
            className="flex h-10 w-10 items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-brand-600 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={hasSizes && !selectedSize}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          {currentItem ? <Check size={16} /> : <ListPlus size={16} />}
          {currentItem ? "Add More" : "Add to Quote"}
        </button>

        {totalForProduct > 0 && (
          <Link
            href="/quote"
            className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            View list ({totalForProduct.toLocaleString("en-IN")} in cart)
          </Link>
        )}
      </div>

      {hasSizes && !selectedSize && (
        <p className="mt-2 text-xs text-gray-500">
          Tip: pick different sizes to add them as separate line items in your quote.
        </p>
      )}
    </div>
  );
}
