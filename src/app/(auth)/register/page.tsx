"use client";
import { useState } from "react";
import { registerAction } from "@/actions/auth.actions";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(formData: FormData) {
    setPending(true);
    const result = await registerAction(formData);
    setPending(false);
    setMessage(result.message);
    if (result.success) await signIn("credentials", { email: String(formData.get("email")), password: String(formData.get("password")), callbackUrl: "/checkout" });
  }
  return <div className="mx-auto max-w-md px-4 py-16"><div className="rounded-2xl border bg-white p-6"><h1 className="text-2xl font-bold">Create account</h1>{message && <p role="alert" className="mt-3 text-sm">{message}</p>}<form action={submit} className="mt-5 space-y-4"><div><label htmlFor="name" className="block text-sm font-semibold">Name</label><input id="name" name="name" required className="mt-1 w-full rounded-lg border px-3 py-2" /></div><div><label htmlFor="email" className="block text-sm font-semibold">Email</label><input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border px-3 py-2" /></div><div><label htmlFor="password" className="block text-sm font-semibold">Password</label><input id="password" name="password" type="password" required className="mt-1 w-full rounded-lg border px-3 py-2" /></div><button disabled={pending} className="w-full rounded-lg bg-indigo-600 py-2.5 font-bold text-white disabled:opacity-60">{pending ? "Creating…" : "Create account"}</button></form></div></div>;
}
