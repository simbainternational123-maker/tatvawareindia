"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { MultiImageUpload } from "@/components/admin/ImageUpload";
import { createSlug } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(1, "Name required"),
  slug: z.string().min(1, "Slug required"),
  category: z.string().min(1, "Category required"),
  shortDescription: z.string().min(1, "Short description required").max(300),
  description: z.string().min(1, "Description required"),
  images: z.array(z.string()).default([]),
  specifications: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  features: z.array(z.string()).default([]),
  sizes: z.array(z.string()).default([]),
  customizable: z.boolean().default(true),
  inStock: z.boolean().default(true),
  status: z.enum(["draft", "published"]).default("draft"),
  order: z.number().default(0),
  seo: z.object({
    title: z.string().default(""),
    description: z.string().default(""),
    keywords: z.array(z.string()).default([]),
  }).default({}),
});

type FormData = z.infer<typeof schema>;

const CATEGORY_OPTIONS = [
  { value: "paper-cups", label: "Paper Cups" },
  { value: "boxes", label: "Boxes" },
  { value: "trays", label: "Trays" },
  { value: "containers", label: "Containers" },
  { value: "lids", label: "Cup Lids" },
  { value: "packaging", label: "Packaging" },
];

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductFormPage({ params }: Props) {
  const { id } = use(params);
  const isNew = id === "new";
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [featInput, setFeatInput] = useState("");
  const [sizeInput, setSizeInput] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: "draft", customizable: true, inStock: true },
  });

  const { fields: specs, append: appendSpec, remove: removeSpec } = useFieldArray({
    control,
    name: "specifications",
  });

  const nameValue = watch("name");
  useEffect(() => {
    if (isNew && nameValue) {
      setValue("slug", createSlug(nameValue));
    }
  }, [nameValue, isNew, setValue]);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/products/${id}`)
        .then((r) => r.json())
        .then(({ data }) => {
          if (data) {
            reset(data);
            setContent(data.description ?? "");
            setImages(data.images ?? []);
            setFeatures(data.features ?? []);
            setSizes(data.sizes ?? []);
          }
        });
    }
  }, [id, isNew, reset]);

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    try {
      const payload = { ...data, description: content, images, features, sizes };
      const url = isNew ? "/api/products" : `/api/products/${id}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message ?? "Save failed");

      toast.success(isNew ? "Product created" : "Product updated");
      if (isNew) router.push(`/admin/products/${json.data._id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">
            {isNew ? "Add Product" : "Edit Product"}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Basic info */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
            <h2 className="font-heading text-base font-semibold text-gray-900">Basic Information</h2>
            <Input label="Product Name" required error={errors.name?.message} {...register("name")} />
            <Input label="Slug" required error={errors.slug?.message} {...register("slug")} hint="URL-friendly identifier (auto-generated from name)" />
            <div className="grid grid-cols-2 gap-4">
              <Select label="Category" options={[{ value: "", label: "Select category" }, ...CATEGORY_OPTIONS]} error={errors.category?.message} {...register("category")} />
              <Input label="Display Order" type="number" {...register("order", { valueAsNumber: true })} />
            </div>
            <Textarea label="Short Description" required rows={3} error={errors.shortDescription?.message} {...register("shortDescription")} hint="Max 300 characters — shown in product cards" />
          </div>

          {/* Rich text description */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="font-heading text-base font-semibold text-gray-900 mb-4">Full Description</h2>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          {/* Images */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="font-heading text-base font-semibold text-gray-900 mb-4">Product Images (max 5)</h2>
            <MultiImageUpload values={images} onChange={setImages} max={5} />
          </div>

          {/* Specs */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold text-gray-900">Specifications</h2>
              <Button type="button" variant="outline" size="sm" leftIcon={<Plus size={14} />} onClick={() => appendSpec({ label: "", value: "" })}>
                Add Row
              </Button>
            </div>
            {specs.map((field, i) => (
              <div key={field.id} className="flex gap-3 items-start">
                <Input placeholder="Label" {...register(`specifications.${i}.label`)} />
                <Input placeholder="Value" {...register(`specifications.${i}.value`)} />
                <button type="button" onClick={() => removeSpec(i)} className="mt-2 rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Features & Sizes */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
            <h2 className="font-heading text-base font-semibold text-gray-900">Features & Sizes</h2>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Features</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={featInput}
                  onChange={(e) => setFeatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && featInput.trim()) {
                      e.preventDefault();
                      setFeatures((f) => [...f, featInput.trim()]);
                      setFeatInput("");
                    }
                  }}
                  placeholder="Type feature and press Enter"
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {features.map((f, i) => (
                  <span key={i} className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    {f}
                    <button type="button" onClick={() => setFeatures((fs) => fs.filter((_, idx) => idx !== i))} className="text-brand-400 hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Available Sizes</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={sizeInput}
                  onChange={(e) => setSizeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && sizeInput.trim()) {
                      e.preventDefault();
                      setSizes((s) => [...s, sizeInput.trim()]);
                      setSizeInput("");
                    }
                  }}
                  placeholder="e.g. 250ml — press Enter to add"
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s, i) => (
                  <span key={i} className="flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {s}
                    <button type="button" onClick={() => setSizes((ss) => ss.filter((_, idx) => idx !== i))} className="text-gray-400 hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">SEO Metadata</h2>
            <Input label="Meta Title" {...register("seo.title")} hint="Defaults to product name if empty" />
            <Textarea label="Meta Description" rows={2} {...register("seo.description")} hint="160 characters recommended" />
          </div>
        </div>

        {/* Sidebar column */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">Publish</h2>
            <Select label="Status" options={STATUS_OPTIONS} {...register("status")} />
            <div className="flex items-center gap-3">
              <input type="checkbox" id="customizable" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" {...register("customizable")} />
              <label htmlFor="customizable" className="text-sm text-gray-700">Customizable (branding)</label>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="inStock" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" {...register("inStock")} />
              <label htmlFor="inStock" className="text-sm text-gray-700">In Stock</label>
            </div>
            <Button type="submit" loading={saving} className="w-full">
              {isNew ? "Create Product" : "Save Changes"}
            </Button>
            {!isNew && (
              <Link href={`/products/${watch("slug")}`} target="_blank" className="block text-center text-sm text-brand-600 hover:underline">
                Preview →
              </Link>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
