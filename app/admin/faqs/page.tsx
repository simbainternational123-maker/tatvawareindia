"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/Spinner";
import type { IFAQ } from "@/types";

const schema = z.object({
  question: z.string().min(5, "Question required"),
  answer: z.string().min(10, "Answer required"),
  category: z.string().default("General"),
  status: z.enum(["draft", "published"]).default("published"),
  order: z.number().default(0),
});

type FormData = z.infer<typeof schema>;

export default function AdminFAQsPage() {
  const [faqs, setFAQs] = useState<IFAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<IFAQ | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: "published", order: 0, category: "General" },
  });

  const fetchFAQs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/faqs?limit=100");
      const json = await res.json();
      setFAQs(json.data ?? []);
    } catch {
      toast.error("Failed to load FAQs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchFAQs(); }, [fetchFAQs]);

  const openModal = (f?: IFAQ) => {
    if (f) {
      setEditing(f);
      reset({ question: f.question, answer: f.answer, category: f.category, status: f.status, order: f.order });
    } else {
      setEditing(null);
      reset({ status: "published", order: faqs.length, category: "General" });
    }
    setModalOpen(true);
  };

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    try {
      const url = editing ? `/api/faqs/${String(editing._id)}` : "/api/faqs";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success(editing ? "Updated!" : "FAQ added!");
      setModalOpen(false);
      fetchFAQs();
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
      await fetch(`/api/faqs/${deleteId}`, { method: "DELETE" });
      toast.success("FAQ deleted");
      setDeleteId(null);
      fetchFAQs();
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
          <h1 className="font-heading text-2xl font-bold text-gray-900">FAQs</h1>
          <p className="text-sm text-gray-500">{faqs.length} questions</p>
        </div>
        <Button leftIcon={<Plus size={16} />} onClick={() => openModal()}>Add FAQ</Button>
      </div>

      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
          </div>
        ) : faqs.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-gray-400">
            <p className="text-4xl mb-3">❓</p>
            <p className="text-sm">No FAQs yet</p>
            <button onClick={() => openModal()} className="mt-3 text-xs text-brand-600 hover:underline">Add first FAQ →</button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {faqs.map((faq, i) => (
              <div key={String(faq._id)} className="flex items-start gap-4 p-5 hover:bg-gray-50">
                <GripVertical size={18} className="mt-1 flex-shrink-0 text-gray-300" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{faq.question}</p>
                      <p className="mt-1 text-xs text-gray-500 line-clamp-2">{faq.answer}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <StatusBadge status={faq.status} />
                      <button onClick={() => openModal(faq)} className="rounded p-1 text-gray-400 hover:bg-blue-50 hover:text-blue-600"><Pencil size={14} /></button>
                      <button onClick={() => setDeleteId(String(faq._id))} className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit FAQ" : "Add FAQ"}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Question" required error={errors.question?.message} {...register("question")} />
          <Textarea label="Answer" required rows={4} error={errors.answer?.message} {...register("answer")} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Category" {...register("category")} />
            <Input label="Order" type="number" {...register("order", { valueAsNumber: true })} />
          </div>
          <Select label="Status" options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} {...register("status")} />
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>{editing ? "Save" : "Add FAQ"}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete FAQ" message="Delete this FAQ permanently?" loading={deleting} />
    </div>
  );
}
