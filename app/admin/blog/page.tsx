"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search, Eye } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { StatusBadge } from "@/components/ui/Spinner";
import { ConfirmDialog } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import type { IBlogPost } from "@/types";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<IBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/blog?limit=100");
      const json = await res.json();
      setPosts(json.data ?? []);
    } catch {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await fetch(`/api/blog/${deleteId}`, { method: "DELETE" });
      toast.success("Post deleted");
      setDeleteId(null);
      fetchPosts();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const toggleStatus = async (id: string, current: string) => {
    try {
      await fetch(`/api/blog/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: current === "published" ? "draft" : "published" }),
      });
      toast.success("Status updated");
      fetchPosts();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Blog Posts</h1>
          <p className="text-sm text-gray-500">{posts.length} total posts</p>
        </div>
        <Link href="/admin/blog/new">
          <Button leftIcon={<Plus size={16} />}>New Post</Button>
        </Link>
      </div>

      <div className="max-w-sm">
        <Input placeholder="Search posts…" leftElement={<Search size={16} />} value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-gray-400">
            <p className="text-4xl mb-3">📝</p>
            <p className="text-sm">No posts found</p>
            <Link href="/admin/blog/new" className="mt-3 text-xs text-brand-600 hover:underline">Write your first post →</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3 text-left">Title</th>
                  <th className="px-5 py-3 text-left">Category</th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-left">Views</th>
                  <th className="px-5 py-3 text-left">Published</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((p) => (
                  <tr key={String(p._id)} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-gray-900 line-clamp-1 max-w-xs">{p.title}</p>
                      <p className="text-xs text-gray-400">{p.slug}</p>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">{p.category}</td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => toggleStatus(String(p._id), p.status)}>
                        <StatusBadge status={p.status} />
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">{p.views ?? 0}</td>
                    <td className="px-5 py-3.5 text-gray-400">{p.publishedAt ? formatDate(p.publishedAt) : "—"}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        {p.status === "published" && (
                          <Link href={`/blog/${p.slug}`} target="_blank" className="rounded-lg p-1.5 text-gray-400 hover:bg-green-50 hover:text-green-600">
                            <Eye size={15} />
                          </Link>
                        )}
                        <Link href={`/admin/blog/${String(p._id)}`} className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600">
                          <Pencil size={15} />
                        </Link>
                        <button onClick={() => setDeleteId(String(p._id))} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Post" message="Are you sure you want to delete this blog post?" loading={deleting} />
    </div>
  );
}
