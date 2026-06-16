"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Trash2, Copy, Check, Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { ConfirmDialog } from "@/components/ui/Modal";
import { formatFileSize, formatDate } from "@/lib/utils";
import type { IMedia } from "@/types";

export default function AdminMediaPage() {
  const [media, setMedia] = useState<IMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/media?limit=100");
      const json = await res.json();
      setMedia(json.data ?? []);
    } catch {
      toast.error("Failed to load media");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  const onDrop = useCallback(async (files: File[]) => {
    setUploading(true);
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("alt", file.name);
        const res = await fetch("/api/media", { method: "POST", body: formData });
        if (!res.ok) throw new Error("Upload failed");
        toast.success(`Uploaded: ${file.name}`);
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    setUploading(false);
    fetchMedia();
  }, [fetchMedia]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "video/*": [] },
    disabled: uploading,
  });

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
    toast.success("URL copied!");
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await fetch(`/api/media/${deleteId}`, { method: "DELETE" });
      toast.success("Deleted");
      setDeleteId(null);
      fetchMedia();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Media Library</h1>
        <p className="text-sm text-gray-500">{media.length} files</p>
      </div>

      {/* Upload zone */}
      <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed py-10 text-center transition-colors ${isDragActive ? "border-brand-500 bg-brand-50" : "border-gray-300 bg-gray-50 hover:border-brand-400"} ${uploading ? "pointer-events-none opacity-60" : ""}`}
      >
        <input {...getInputProps()} />
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
          <Upload size={24} />
        </div>
        <div>
          <p className="font-medium text-gray-700">
            {uploading ? "Uploading…" : isDragActive ? "Drop files here" : "Click or drag files to upload"}
          </p>
          <p className="text-sm text-gray-400 mt-1">Images and videos — max 10MB each</p>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
        </div>
      ) : media.length === 0 ? (
        <div className="flex h-48 flex-col items-center justify-center text-gray-400">
          <p className="text-4xl mb-3">🖼</p>
          <p className="text-sm">No media uploaded yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {media.map((m) => (
            <div key={String(m._id)} className="group relative overflow-hidden rounded-xl bg-gray-100 ring-1 ring-gray-200">
              <div className="aspect-square">
                {m.type === "image" ? (
                  <Image
                    src={m.url}
                    alt={m.alt ?? m.originalName}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gray-800 text-gray-400 text-3xl">
                    🎬
                  </div>
                )}
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs text-white font-medium line-clamp-1">{m.originalName}</p>
                <p className="text-xs text-gray-300">{formatFileSize(m.size)}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => copyUrl(m.url, String(m._id))}
                    className="rounded p-1 bg-white/20 text-white hover:bg-white/30 transition-colors"
                    title="Copy URL"
                  >
                    {copied === String(m._id) ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                  <button
                    onClick={() => setDeleteId(String(m._id))}
                    className="rounded p-1 bg-red-600/80 text-white hover:bg-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Media" message="Delete this file from Cloudinary? This cannot be undone and may break pages using this image." loading={deleting} />
    </div>
  );
}
