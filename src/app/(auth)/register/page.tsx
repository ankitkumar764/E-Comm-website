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
  return (
    <div className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-neutral-100 px-4 py-12 sm:py-16">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative mx-auto max-w-md">
        <div className="rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-8">
          <div className="mb-7 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-neutral-950 text-xl font-black text-white">N</div>
            <h1 className="mt-4 text-3xl font-black text-neutral-950">Create account</h1>
            <p className="mt-2 text-sm text-neutral-500">Join NexCart and start shopping</p>
          </div>
          {message && <p role="alert" className="mb-4 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-medium text-neutral-800">{message}</p>}
          <form action={submit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-bold text-neutral-700">Name</label>
              <input id="name" name="name" required placeholder="Your full name" className="mt-1 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold text-neutral-700">Email</label>
              <input id="email" name="email" type="email" required placeholder="you@example.com" className="mt-1 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-bold text-neutral-700">Password</label>
              <input id="password" name="password" type="password" required minLength={8} placeholder="Minimum 8 characters" className="mt-1 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" />
            </div>
            <button disabled={pending} className="w-full rounded-xl bg-neutral-950 px-4 py-3.5 font-bold text-white transition hover:bg-neutral-800 disabled:opacity-60">
              {pending ? "Creating account…" : "Create account"}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-neutral-500">Already have an account? <a href="/login" className="font-bold text-neutral-950 underline underline-offset-4">Login</a></p>
        </div>
      </div>
    </div>
  );
}
