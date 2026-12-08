"use client";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations/schemas";

type LoginValues = { email: string; password: string };

export default function LoginPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState("");
  const callbackUrl = sp.get("callbackUrl") ?? "/";
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  async function submit(values: LoginValues) {
    setError("");
    const result = await signIn("credentials", { ...values, callbackUrl, redirect: false });
    if (result?.error) setError("Invalid email or password");
    else if (result?.url) router.replace(result.url);
  }

  return (
    <div className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-neutral-100 px-4 py-12 sm:py-16">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative mx-auto max-w-md">
      <div className="rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-8">
        <div className="mb-7 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-neutral-950 text-xl font-black text-white">N</div>
          <h1 className="mt-4 text-3xl font-black text-neutral-950">Welcome back</h1>
          <p className="mt-2 text-sm text-neutral-500">Login to continue shopping</p>
        </div>
        {error && <p role="alert" className="mt-3 rounded bg-rose-50 p-2 text-sm text-rose-700">{error}</p>}
        <form onSubmit={handleSubmit(submit)} className="mt-5 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email</label>
            <input id="email" type="email" {...register("email")} aria-describedby="email-error" className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" />
            {errors.email && <p id="email-error" role="alert" className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold">Password</label>
            <input id="password" type="password" {...register("password")} aria-describedby="password-error" className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" />
            {errors.password && <p id="password-error" role="alert" className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="w-full rounded-xl bg-neutral-950 py-3.5 font-bold text-white disabled:opacity-60">
            {isSubmitting ? "Logging in…" : "Login"}
          </button>
        </form>
        <button onClick={() => signIn("google", { callbackUrl })} className="mt-3 w-full rounded-xl border border-neutral-200 py-3 font-bold text-neutral-700 hover:bg-neutral-50">Continue with Google</button>
        <p className="mt-5 text-center text-sm text-neutral-500">New to NexCart? <a href="/register" className="font-bold text-neutral-950 underline underline-offset-4">Create account</a></p>
      </div>
      </div>
    </div>
  );
}
