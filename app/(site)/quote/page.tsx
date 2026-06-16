"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  Trash2,
  Minus,
  Plus,
  ClipboardList,
  Send,
  ArrowLeft,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PageBanner } from "@/components/site/PageBanner";
import {
  quoteStore,
  useQuoteItems,
  formatQuoteMessage,
  quoteItemKey,
} from "@/lib/quote-store";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function QuotePage() {
  const items = useQuoteItems();
  const [emailLoading, setEmailLoading] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleSendWhatsApp = async () => {
    if (items.length === 0) {
      toast.error("Your quote list is empty");
      return;
    }
    const valid = await trigger();
    if (!valid) {
      toast.error("Please fill in your contact details");
      return;
    }
    const data = getValues();
    const message = formatQuoteMessage(items, data);
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919267984500";
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    toast.success("Opening WhatsApp…");
  };

  const handleSendEmail = async (data: FormData) => {
    if (items.length === 0) {
      toast.error("Your quote list is empty");
      return;
    }
    setEmailLoading(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, items }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast.success(json.message);
      quoteStore.clear();
      reset();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to send quote request"
      );
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Quote Builder"
        title="Your Quote List"
        crumbs={[{ label: "Home", href: "/" }, { label: "Quote List" }]}
      />

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {items.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Items list */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-semibold text-gray-900">
                    Selected Products ({items.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        confirm("Remove all items from your quote list?")
                      ) {
                        quoteStore.clear();
                        toast.success("Quote list cleared");
                      }
                    }}
                    className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors"
                  >
                    Clear all
                  </button>
                </div>

                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={quoteItemKey(item.slug, item.size)}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-100"
                    >
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-3xl">
                        {item.emoji ?? "📦"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-semibold text-gray-900 hover:text-brand-600 transition-colors line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <p className="text-xs text-gray-500">
                            {item.category}
                          </p>
                          {item.size && (
                            <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                              Size: {item.size}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-lg border border-gray-200 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              quoteStore.updateQuantity(
                                item.slug,
                                item.size,
                                Math.max(1, item.quantity - 500)
                              )
                            }
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center text-gray-500 hover:text-brand-600 transition-colors"
                          >
                            <Minus size={13} />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              quoteStore.updateQuantity(
                                item.slug,
                                item.size,
                                parseInt(e.target.value, 10) || 1
                              )
                            }
                            aria-label="Quantity"
                            className="h-9 w-20 border-x border-gray-200 text-center text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              quoteStore.updateQuantity(
                                item.slug,
                                item.size,
                                item.quantity + 500
                              )
                            }
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center text-gray-500 hover:text-brand-600 transition-colors"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            quoteStore.removeItem(item.slug, item.size);
                            toast.success(
                              `Removed ${item.name}${item.size ? ` (${item.size})` : ""}`
                            );
                          }}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-gray-100 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Total products</span>
                    <span className="font-semibold text-gray-900">
                      {items.length}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-gray-500">Total units</span>
                    <span className="font-semibold text-gray-900">
                      {totalItems.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  <ArrowLeft size={14} />
                  Continue browsing
                </Link>
              </div>

              {/* Contact form */}
              <div className="lg:col-span-1">
                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:sticky lg:top-24">
                  <h2 className="font-heading text-lg font-semibold text-gray-900">
                    Your Details
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    We&apos;ll respond with pricing and lead times within 2 business hours.
                  </p>

                  <form
                    onSubmit={handleSubmit(handleSendEmail)}
                    className="mt-5 space-y-4"
                  >
                    <Input
                      label="Your Name"
                      placeholder="John Doe"
                      required
                      error={errors.name?.message}
                      {...register("name")}
                    />
                    <Input
                      label="Company"
                      placeholder="ACME Foods"
                      error={errors.company?.message}
                      {...register("company")}
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="john@acme.com"
                      required
                      error={errors.email?.message}
                      {...register("email")}
                    />
                    <Input
                      label="Phone / WhatsApp"
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      error={errors.phone?.message}
                      {...register("phone")}
                    />
                    <Textarea
                      label="Notes"
                      placeholder="Custom branding, delivery date, etc."
                      rows={3}
                      error={errors.notes?.message}
                      {...register("notes")}
                    />

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={handleSendWhatsApp}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
                      >
                        <SiWhatsapp size={16} />
                        Send via WhatsApp
                      </button>
                      <Button
                        type="submit"
                        loading={emailLoading}
                        rightIcon={<Send size={15} />}
                        className="w-full"
                        size="lg"
                        variant="outline"
                      >
                        Send via Email
                      </Button>
                    </div>
                  </form>

                  <p className="mt-4 text-[11px] text-gray-400 leading-relaxed">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy-policy" className="underline">
                      privacy policy
                    </Link>
                    . No spam — we&apos;ll only use your details to share the quote.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-gray-100">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <ClipboardList size={28} />
      </div>
      <h2 className="mt-5 font-heading text-xl font-semibold text-gray-900">
        Your quote list is empty
      </h2>
      <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
        Browse our products and click <span className="font-medium">&quot;Add to Quote&quot;</span> on
        anything that catches your eye. Bundle items and send the full list to our team.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
      >
        Browse Products
      </Link>
    </div>
  );
}
