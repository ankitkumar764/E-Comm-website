import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-bold">Access denied</h1><p className="mt-3 text-slate-600">This area is available to administrators only.</p><Link href="/" className="mt-5 inline-block text-indigo-600">Return home</Link></div>;
  return <div className="min-h-[70vh] bg-slate-950 text-slate-100"><div className="mx-auto grid max-w-[1500px] md:grid-cols-[220px_1fr]"><aside className="border-r border-slate-800 p-5"><Link href="/admin" className="text-xl font-bold text-white">NexCart Admin</Link><nav className="mt-8 space-y-2 text-sm"><Link className="block rounded-lg px-3 py-2 hover:bg-slate-800" href="/admin">Dashboard</Link><Link className="block rounded-lg px-3 py-2 hover:bg-slate-800" href="/admin/orders">Orders</Link><Link className="block rounded-lg px-3 py-2 hover:bg-slate-800" href="/admin/products">Products</Link><Link className="block rounded-lg px-3 py-2 hover:bg-slate-800" href="/admin/users">Users</Link><Link className="block rounded-lg px-3 py-2 hover:bg-slate-800" href="/">View storefront</Link></nav></aside><main className="min-w-0 p-6 text-slate-900">{children}</main></div></div>;
}
