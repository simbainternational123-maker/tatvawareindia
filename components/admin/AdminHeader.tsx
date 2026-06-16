"use client";

import { useState } from "react";
import { Menu, Bell, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { Sidebar } from "./Sidebar";

interface AdminHeaderProps {
  title?: string;
}

export function AdminHeader({ title }: AdminHeaderProps) {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          {title && (
            <h1 className="text-lg font-semibold text-gray-900 font-heading">{title}</h1>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100">
            <Bell size={18} />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white text-sm font-semibold">
              {session?.user?.name?.charAt(0).toUpperCase() ?? "A"}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900 leading-none">
                {session?.user?.name ?? "Admin"}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {(session?.user as { role?: string })?.role ?? "admin"}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full bg-white shadow-2xl">
            <div className="absolute right-3 top-4">
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar mobile onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
