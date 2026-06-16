"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star, X } from "lucide-react";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Spinner";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import type { ITestimonial } from "@/types";

const schema = z.object({
  name: z.string().min(1, "Name required"),
  company: z.string().optional(),
  role: z.string().optional(),
  content: z.string().min(10, "Content too short"),
  rating: z.number().min(1).max(5).default(5),
  status: z.enum(["draft", "published"]).default("published"),
  order: z.number().default(0),
});

type FormData = z.infer<typeof schema>;

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<ITestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ITestimonial | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { rating: 5, status: "published", order: 0 },
  });

  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/testimonials?limit=100");
      const json = await res.json();
      setTestimonials(json.data ?? []);
    } catch {
      toast.error("Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTestimonials(); }, [fetchTestimonials]);

  const openModal = (t?: ITestimonial) => {
    if (t) {
      setEditing(t);
      reset({ name: t.name, company: t.company, role: t.role, content: t.content, rating: t.rating, status: t.status, order: t.order });
    } else {
      setEditing(null);
      reset({ rating: 5, status: "published", order: 0 });
    }
    setModalOpen(true);
  };

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    try {
      const url = editing ? `/api/testimonials/${String(editing._id)}` : "/api/testimonials";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success(editing ? "Updated!" : "Created!");
      setModalOpen(false);
      fetchTestimonials();
    } catch {
      toast.error("Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await fetch(`/api/testimonials/${deleteId}`, { method: "DELETE" });
      toast.success("Deleted");
      setDeleteId(null);
      fetchTestimonials();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-sm text-gray-500">{testimonials.length} reviews</p>
        </div>
        <Button leftIcon={<Plus size={16} />} onClick={() => openModal()}>Add Testimonial</Button>
      </div>

      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={String(t._id)} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} className={i < t.rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"} />
                  ))}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openModal(t)} className="rounded p-1 text-gray-400 hover:bg-blue-50 hover:text-blue-600"><Pencil size={13} /></button>
                  <button onClick={() => setDeleteId(String(t._id))} className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={13} /></button>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic line-clamp-3 mb-3">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  {t.role && <p className="text-xs text-gray-400">{t.role}</p>}
                </div>
                <StatusBadge status={t.status} />
              </div>
            </div>
          ))}
          {testimonials.length === 0 && (
            <div className="col-span-3 flex h-48 flex-col items-center justify-center text-gray-400">
              <p className="text-4xl mb-3">💬</p>
              <p className="text-sm">No testimonials yet</p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Testimonial" : "Add Testimonial"}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Name" required error={errors.name?.message} {...register("name")} />
            <Input label="Rating (1-5)" type="number" min={1} max={5} {...register("rating", { valueAsNumber: true })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Company" {...register("company")} />
            <Input label="Role" {...register("role")} />
          </div>
          <Textarea label="Review Content" required rows={4} error={errors.content?.message} {...register("content")} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Status" options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} {...register("status")} />
            <Input label="Display Order" type="number" {...register("order", { valueAsNumber: true })} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>{editing ? "Save Changes" : "Add Testimonial"}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Testimonial" message="Are you sure you want to delete this testimonial?" loading={deleting} />
    </div>
  );
}
