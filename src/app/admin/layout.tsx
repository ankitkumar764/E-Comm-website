import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-semibold">Access denied</h1><p className="mt-3 text-neutral-500">This area is available to administrators only.</p><Link href="/" className="mt-5 inline-block font-bold underline underline-offset-4">Return home</Link></div>;
  return <div className="min-h-[75vh] bg-[#ededeb]"><div className="mx-auto grid max-w-[1500px] md:grid-cols-[230px_1fr]"><aside className="border-r border-neutral-200 bg-white p-5"><Link href="/admin" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-neutral-950 text-sm font-bold text-white">N</span><span className="font-bold">Admin</span></Link><nav className="mt-8 space-y-1 text-sm"><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/admin">Overview</Link><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/admin/orders">Orders</Link><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/admin/products">Products</Link><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/admin/users">Users</Link><Link className="mt-5 block rounded-lg border border-neutral-200 px-3 py-2.5 font-medium text-neutral-950" href="/">View storefront</Link></nav></aside><main className="min-w-0 p-5 sm:p-8">{children}</main></div></div>;
}
