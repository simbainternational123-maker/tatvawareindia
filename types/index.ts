import type { Types } from "mongoose";

// ─── Shared ───────────────────────────────────────────────────────────────────

export type Status = "draft" | "published";

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export type UserRole = "admin" | "editor";

export interface IUser {
  _id: Types.ObjectId | string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PublicUser = Omit<IUser, "password">;

// ─── Page ─────────────────────────────────────────────────────────────────────

export interface IPage {
  _id: Types.ObjectId | string;
  title: string;
  slug: string;
  sections: ISection[];
  seo: SeoMeta;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISection {
  _id?: Types.ObjectId | string;
  type: SectionType;
  order: number;
  data: Record<string, unknown>;
}

export type SectionType =
  | "hero"
  | "about"
  | "products"
  | "services"
  | "testimonials"
  | "faq"
  | "cta"
  | "richtext"
  | "contact"
  | "gallery";

// ─── Product ──────────────────────────────────────────────────────────────────

export interface IProduct {
  _id: Types.ObjectId | string;
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  images: string[];
  specifications: ProductSpec[];
  features: string[];
  sizes: string[];
  customizable: boolean;
  inStock: boolean;
  status: Status;
  seo: SeoMeta;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory =
  | "Beverage Packaging"
  | "Takeaway Food Containers - Paper"
  | "Takeaway Food Containers - Plastic"
  | "Bakery Packaging"
  | "Fast Food Packaging"
  | "Bowls and Plates"
  | "Aluminum Packaging"
  | "Food Wrapping Materials"
  | "Bags & Carry Packaging"
  | "Cutlery & Accessories"
  | "Portion & Condiment Packaging"
  | "Specialty Food Packaging"
  | "Sustainable / Eco-friendly Packaging"
  | "Delivery & Cloud Kitchen Packaging"
  | "Standy Pouches"
  | "Tin Containers";

export interface ProductSpec {
  label: string;
  value: string;
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export interface IBlogPost {
  _id: Types.ObjectId | string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: Types.ObjectId | string | IUser;
  status: Status;
  publishedAt?: Date;
  seo: SeoMeta;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Testimonial ──────────────────────────────────────────────────────────────

export interface ITestimonial {
  _id: Types.ObjectId | string;
  name: string;
  company?: string;
  role?: string;
  avatar?: string;
  content: string;
  rating: number;
  status: Status;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export interface IFAQ {
  _id: Types.ObjectId | string;
  question: string;
  answer: string;
  category?: string;
  order: number;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Media ────────────────────────────────────────────────────────────────────

export interface IMedia {
  _id: Types.ObjectId | string;
  filename: string;
  originalName: string;
  url: string;
  publicId: string;
  type: "image" | "video" | "document";
  size: number;
  width?: number;
  height?: number;
  alt?: string;
  uploadedBy: Types.ObjectId | string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Site Setting ─────────────────────────────────────────────────────────────

export interface ISiteSetting {
  _id: Types.ObjectId | string;
  key: string;
  value: unknown;
  group: SettingGroup;
  label: string;
  type: "text" | "textarea" | "image" | "json" | "boolean" | "number";
  updatedAt: Date;
}

export type SettingGroup =
  | "general"
  | "contact"
  | "social"
  | "seo"
  | "appearance";

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
  pagination?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ─── Admin ─────────────────────────────────────────────────────────────────────

export interface DashboardStats {
  products: number;
  blogPosts: number;
  testimonials: number;
  media: number;
  publishedProducts: number;
  publishedPosts: number;
}
