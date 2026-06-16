import { Package, FileText, MessageSquare, Image, TrendingUp, Eye } from "lucide-react";
import { StatusBadge } from "@/components/ui/Spinner";
import { formatDate } from "@/lib/utils";

async function getDashboardData() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/api/dashboard`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export default async function AdminDashboard() {
  const data = await getDashboardData();
  const stats = data?.stats ?? {
    products: 0, publishedProducts: 0,
    blogPosts: 0, publishedPosts: 0,
    testimonials: 0, media: 0,
  };

  const statCards = [
    { label: "Total Products", value: stats.products, sub: `${stats.publishedProducts} published`, icon: Package, color: "bg-blue-50 text-blue-600" },
    { label: "Blog Posts", value: stats.blogPosts, sub: `${stats.publishedPosts} published`, icon: FileText, color: "bg-purple-50 text-purple-600" },
    { label: "Testimonials", value: stats.testimonials, sub: "customer reviews", icon: MessageSquare, color: "bg-amber-50 text-amber-600" },
    { label: "Media Files", value: stats.media, sub: "uploaded files", icon: Image, color: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back. Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="mt-1 font-heading text-3xl font-bold text-gray-900">{value}</p>
                <p className="mt-0.5 text-xs text-gray-400">{sub}</p>
              </div>
              <div className={`rounded-xl p-2.5 ${color}`}>
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Products */}
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">Recent Products</h2>
            <a href="/admin/products" className="text-xs text-brand-600 hover:text-brand-700 font-medium">
              View all →
            </a>
          </div>
          {data?.recentProducts?.length > 0 ? (
            <div className="space-y-3">
              {data.recentProducts.map((p: { _id: string; name: string; status: string; createdAt: string }) => (
                <div key={p._id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-800">{p.name}</p>
                    <p className="text-xs text-gray-400">{formatDate(p.createdAt)}</p>
                  </div>
                  <StatusBadge status={p.status as "draft" | "published"} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 py-4 text-center">No products yet</p>
          )}
        </div>

        {/* Recent Posts */}
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-semibold text-gray-900">Recent Blog Posts</h2>
            <a href="/admin/blog" className="text-xs text-brand-600 hover:text-brand-700 font-medium">
              View all →
            </a>
          </div>
          {data?.recentPosts?.length > 0 ? (
            <div className="space-y-3">
              {data.recentPosts.map((p: { _id: string; title: string; status: string; createdAt: string }) => (
                <div key={p._id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-800 line-clamp-1">{p.title}</p>
                    <p className="text-xs text-gray-400">{formatDate(p.createdAt)}</p>
                  </div>
                  <StatusBadge status={p.status as "draft" | "published"} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 py-4 text-center">No blog posts yet</p>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <h2 className="font-heading text-base font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Add Product", href: "/admin/products/new" },
            { label: "Write Blog Post", href: "/admin/blog/new" },
            { label: "Add Testimonial", href: "/admin/testimonials" },
            { label: "Upload Media", href: "/admin/media" },
            { label: "Site Settings", href: "/admin/settings" },
            { label: "View Website", href: "/", external: true },
          ].map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
