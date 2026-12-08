import { auth } from "@/auth";
export default async function AccountPage() {
  const session = await auth();
  return <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Account</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Profile</h1><div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8"><dl className="grid gap-6 text-sm sm:grid-cols-2"><div><dt className="text-neutral-400">Name</dt><dd className="mt-2 font-semibold">{session?.user.name}</dd></div><div><dt className="text-neutral-400">Email</dt><dd className="mt-2 font-semibold">{session?.user.email}</dd></div></dl></div></div>;
}
