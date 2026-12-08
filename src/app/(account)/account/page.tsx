import { auth } from "@/auth";
export default async function AccountPage() {
  const session = await auth();
  return <div className="rounded-xl border bg-white p-6"><h1 className="text-2xl font-bold">Profile</h1><dl className="mt-5 space-y-3 text-sm"><div><dt className="text-slate-500">Name</dt><dd className="font-semibold">{session?.user.name}</dd></div><div><dt className="text-slate-500">Email</dt><dd className="font-semibold">{session?.user.email}</dd></div></dl></div>;
}
