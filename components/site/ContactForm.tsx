"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const subjects = [
  { value: "", label: "Select a subject" },
  { value: "Product Inquiry", label: "Product Inquiry" },
  { value: "Custom Order", label: "Custom Order" },
  { value: "Bulk Pricing", label: "Bulk Pricing" },
  { value: "Sample Request", label: "Sample Request" },
  { value: "General Inquiry", label: "General Inquiry" },
];

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast.success(json.message);
      reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Input
          label="Your Name"
          placeholder="Enter Your Name"
          required
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter Your Email Address"
          required
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+91 98765 43210"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Select
          label="Subject"
          options={subjects}
          error={errors.subject?.message}
          {...register("subject")}
        />
      </div>
      <Textarea
        label="Message"
        placeholder="Tell us about your requirement..."
        required
        rows={5}
        error={errors.message?.message}
        {...register("message")}
      />
      <Button type="submit" loading={loading} rightIcon={<Send size={16} />} size="lg" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
