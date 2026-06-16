"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { Upload, X, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import { cn, formatFileSize } from "@/lib/utils";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  className?: string;
  aspect?: "square" | "wide" | "free";
}

export function ImageUpload({
  value,
  onChange,
  folder = "nascentkraft/uploads",
  className,
  aspect = "free",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(value ?? null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be under 10MB");
        return;
      }

      setUploading(true);
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("alt", file.name);

        const res = await fetch("/api/media", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.message ?? "Upload failed");
        }

        const { data } = await res.json();
        onChange(data.url);
        toast.success("Image uploaded");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Upload failed");
        setPreview(value ?? null);
      } finally {
        setUploading(false);
      }
    },
    [onChange, value]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp", ".gif"] },
    maxFiles: 1,
    disabled: uploading,
  });

  const remove = () => {
    setPreview(null);
    onChange("");
  };

  const aspectClasses = {
    square: "aspect-square",
    wide: "aspect-video",
    free: "min-h-[160px]",
  };

  return (
    <div className={cn("w-full", className)}>
      {preview ? (
        <div className={cn("relative overflow-hidden rounded-xl bg-gray-100", aspectClasses[aspect])}>
          <Image
            src={preview}
            alt="Preview"
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <div className="text-white text-sm font-medium">Uploading…</div>
            </div>
          )}
          {!uploading && (
            <button
              type="button"
              onClick={remove}
              className="absolute right-2 top-2 rounded-full bg-red-600 p-1 text-white shadow-lg hover:bg-red-700"
              aria-label="Remove image"
            >
              <X size={14} />
            </button>
          )}
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
            isDragActive
              ? "border-brand-500 bg-brand-50"
              : "border-gray-300 bg-gray-50 hover:border-brand-400 hover:bg-brand-50/50",
            uploading && "pointer-events-none opacity-60",
            aspectClasses[aspect]
          )}
        >
          <input {...getInputProps()} />
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-200 text-gray-400">
            {uploading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
            ) : (
              <ImageIcon size={22} />
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">
              {uploading ? "Uploading…" : isDragActive ? "Drop image here" : "Click or drag image here"}
            </p>
            <p className="mt-1 text-xs text-gray-400">JPG, PNG, WebP, GIF — max 10MB</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Multi-image upload variant
interface MultiImageUploadProps {
  values: string[];
  onChange: (urls: string[]) => void;
  max?: number;
}

export function MultiImageUpload({ values, onChange, max = 5 }: MultiImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(
    async (files: File[]) => {
      if (values.length + files.length > max) {
        toast.error(`Maximum ${max} images allowed`);
        return;
      }
      setUploading(true);
      const uploaded: string[] = [];
      for (const file of files) {
        try {
          const formData = new FormData();
          formData.append("file", file);
          const res = await fetch("/api/media", { method: "POST", body: formData });
          const { data } = await res.json();
          uploaded.push(data.url);
        } catch {
          toast.error(`Failed to upload ${file.name}`);
        }
      }
      onChange([...values, ...uploaded]);
      setUploading(false);
    },
    [values, onChange, max]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    disabled: uploading || values.length >= max,
  });

  const remove = (idx: number) => {
    onChange(values.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-3">
        {values.map((url, i) => (
          <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
            <Image src={url} alt={`Image ${i + 1}`} fill className="object-cover" sizes="150px" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute right-1 top-1 rounded-full bg-red-600 p-0.5 text-white"
            >
              <X size={12} />
            </button>
          </div>
        ))}
        {values.length < max && (
          <div
            {...getRootProps()}
            className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 hover:border-brand-400 transition-colors"
          >
            <input {...getInputProps()} />
            <Upload size={22} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">Add</span>
          </div>
        )}
      </div>
      {uploading && (
        <p className="text-xs text-brand-600 animate-pulse">Uploading images…</p>
      )}
    </div>
  );
}
