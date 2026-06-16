import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center px-4">
      <p className="text-8xl font-bold text-brand-600">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-gray-900">Page Not Found</h1>
      <p className="mt-2 text-gray-500 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          Go Home
        </Link>
        <Link href="/products" className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
