"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createSlug } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(1, "Title required"),
  slug: z.string().min(1, "Slug required"),
  status: z.enum(["draft", "published"]).default("draft"),
  seo: z.object({
    title: z.string().default(""),
    description: z.string().default(""),
  }).default({}),
});

type FormData = z.infer<typeof schema>;

interface Props {
  params: Promise<{ id: string }>;
}

export default function PageFormPage({ params }: Props) {
  const { id } = use(params);
  const isNew = id === "new";
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: "draft" },
  });

  const titleValue = watch("title");
  useEffect(() => {
    if (isNew && titleValue) setValue("slug", createSlug(titleValue));
  }, [titleValue, isNew, setValue]);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/pages/${id}`)
        .then((r) => r.json())
        .then(({ data }) => { if (data) reset(data); });
    }
  }, [id, isNew, reset]);

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    try {
      const url = isNew ? "/api/pages" : `/api/pages/${id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast.success(isNew ? "Page created!" : "Page updated!");
      if (isNew) router.push(`/admin/pages/${json.data._id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/pages" className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><ArrowLeft size={18} /></Link>
        <h1 className="font-heading text-2xl font-bold text-gray-900">{isNew ? "New Page" : "Edit Page"}</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
            <Input label="Page Title" required error={errors.title?.message} {...register("title")} />
            <Input label="Slug" required error={errors.slug?.message} {...register("slug")} hint="URL path for this page (e.g. 'about-us')" />
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">SEO</h2>
            <Input label="Meta Title" {...register("seo.title")} />
            <Textarea label="Meta Description" rows={2} {...register("seo.description")} />
          </div>
        </div>

        <div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">Publish</h2>
            <Select label="Status" options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }]} {...register("status")} />
            <Button type="submit" loading={saving} className="w-full">{isNew ? "Create Page" : "Save Changes"}</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
