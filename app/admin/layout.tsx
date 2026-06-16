import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/admin/Sidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

export const metadata = {
  title: { default: "Admin | Tatvaware", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // No session means this is the login page (middleware already redirects
  // unauthenticated requests to /admin/login before they reach other routes).
  if (!session?.user) {
    return <>{children}</>;
  }

  return (
    <SessionProvider session={session}>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        {/* Sidebar — desktop only */}
        <aside className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex w-64 flex-col border-r border-gray-100 bg-white">
            <Sidebar />
          </div>
        </aside>

        {/* Main */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <AdminHeader />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
