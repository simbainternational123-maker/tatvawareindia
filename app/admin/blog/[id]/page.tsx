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
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { createSlug } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(1, "Title required"),
  slug: z.string().min(1, "Slug required"),
  excerpt: z.string().min(1, "Excerpt required").max(500),
  coverImage: z.string().default(""),
  category: z.string().default("Uncategorized"),
  tags: z.string().default(""),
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

export default function BlogPostFormPage({ params }: Props) {
  const { id } = use(params);
  const isNew = id === "new";
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: "draft" },
  });

  const titleValue = watch("title");
  useEffect(() => {
    if (isNew && titleValue) setValue("slug", createSlug(titleValue));
  }, [titleValue, isNew, setValue]);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/blog/${id}`)
        .then((r) => r.json())
        .then(({ data }) => {
          if (data) {
            reset({
              ...data,
              tags: Array.isArray(data.tags) ? data.tags.join(", ") : data.tags ?? "",
            });
            setContent(data.content ?? "");
            setCoverImage(data.coverImage ?? "");
          }
        });
    }
  }, [id, isNew, reset]);

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    try {
      const tags = data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        ...data,
        tags,
        content,
        coverImage,
      };

      const url = isNew ? "/api/blog" : `/api/blog/${id}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message ?? "Save failed");

      toast.success(isNew ? "Post created!" : "Post updated!");
      if (isNew) router.push(`/admin/blog/${json.data._id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/blog" className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          {isNew ? "New Blog Post" : "Edit Post"}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
            <Input label="Post Title" required error={errors.title?.message} {...register("title")} />
            <Input label="Slug" required error={errors.slug?.message} {...register("slug")} />
            <Textarea label="Excerpt" required rows={3} error={errors.excerpt?.message} {...register("excerpt")} hint="Brief summary shown in post lists (max 500 chars)" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Category" {...register("category")} />
              <Input label="Tags" {...register("tags")} hint="Comma separated" />
            </div>
          </div>

          {/* Cover image */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="font-heading text-base font-semibold text-gray-900 mb-4">Cover Image</h2>
            <ImageUpload value={coverImage} onChange={setCoverImage} aspect="wide" />
          </div>

          {/* Content */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="font-heading text-base font-semibold text-gray-900 mb-4">Post Content</h2>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          {/* SEO */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">SEO</h2>
            <Input label="Meta Title" {...register("seo.title")} />
            <Textarea label="Meta Description" rows={2} {...register("seo.description")} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">Publish</h2>
            <Select
              label="Status"
              options={[
                { value: "draft", label: "Draft" },
                { value: "published", label: "Published" },
              ]}
              {...register("status")}
            />
            <Button type="submit" loading={saving} className="w-full">
              {isNew ? "Create Post" : "Save Changes"}
            </Button>
            {!isNew && (
              <Link
                href={`/blog/${watch("slug")}`}
                target="_blank"
                className="block text-center text-sm text-brand-600 hover:underline"
              >
                Preview →
              </Link>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
