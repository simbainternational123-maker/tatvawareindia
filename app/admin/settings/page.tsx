"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Save } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface SettingFields {
  siteName: string;
  tagline: string;
  email: string;
  phone1: string;
  phone2: string;
  address: string;
  facebook: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  youtube: string;
  whatsapp: string;
  metaTitle: string;
  metaDescription: string;
}

const defaultSettings: SettingFields = {
  siteName: "Tatvaware",
  tagline: "End-to-End Custom Packaging Solutions",
  email: "marketing@tatvaware.com",
  phone1: "0120-4257808",
  phone2: "+91-9267984500",
  address: "Office No. 1020 & 1021, Tower 1, 10th Floor, Assotech Business Cresterra, Sector 135, Noida",
  facebook: "",
  linkedin: "",
  instagram: "",
  twitter: "",
  youtube: "",
  whatsapp: "919267984500",
  metaTitle: "Tatvaware | End-to-End Custom Packaging Solutions",
  metaDescription: "Tatvaware delivers end-to-end packaging solutions — custom design, material sourcing, and production at scale — for hospitality brands and D2C businesses.",
};

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm<SettingFields>({
    defaultValues: defaultSettings,
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(({ data }) => {
        if (data?.length > 0) {
          const mapped: Partial<SettingFields> = {};
          data.forEach((s: { key: string; value: string }) => {
            (mapped as Record<string, string>)[s.key] = s.value;
          });
          reset({ ...defaultSettings, ...mapped });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (data: SettingFields) => {
    setSaving(true);
    try {
      const updates = Object.entries(data).map(([key, value]) => ({ key, value }));
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success("Settings saved!");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Site Settings</h1>
        <p className="text-sm text-gray-500">Global configuration for the website.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* General */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
          <h2 className="font-heading text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">General</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input label="Site Name" {...register("siteName")} />
            <Input label="Tagline" {...register("tagline")} />
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
          <h2 className="font-heading text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">Contact Information</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input label="Email" type="email" {...register("email")} />
            <Input label="WhatsApp Number" {...register("whatsapp")} hint="Include country code (e.g. 919267984500)" />
            <Input label="Phone 1" {...register("phone1")} />
            <Input label="Phone 2" {...register("phone2")} />
          </div>
          <Textarea label="Address" rows={2} {...register("address")} />
        </section>

        {/* Social */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
          <h2 className="font-heading text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">Social Media Links</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              { key: "facebook", label: "Facebook URL" },
              { key: "linkedin", label: "LinkedIn URL" },
              { key: "instagram", label: "Instagram URL" },
              { key: "twitter", label: "Twitter/X URL" },
              { key: "youtube", label: "YouTube URL" },
            ].map(({ key, label }) => (
              <Input key={key} label={label} type="url" {...register(key as keyof SettingFields)} />
            ))}
          </div>
        </section>

        {/* SEO */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 space-y-5">
          <h2 className="font-heading text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">Default SEO</h2>
          <Input label="Default Meta Title" {...register("metaTitle")} hint="Used when a page has no specific meta title" />
          <Textarea label="Default Meta Description" rows={3} {...register("metaDescription")} hint="160 characters recommended" />
        </section>

        <div className="flex justify-end">
          <Button type="submit" loading={saving} leftIcon={<Save size={16} />} size="lg">
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
