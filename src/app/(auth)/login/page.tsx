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
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border bg-white p-6">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        {error && <p role="alert" className="mt-3 rounded bg-rose-50 p-2 text-sm text-rose-700">{error}</p>}
        <form onSubmit={handleSubmit(submit)} className="mt-5 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email</label>
            <input id="email" type="email" {...register("email")} aria-describedby="email-error" className="w-full rounded-lg border px-3 py-2" />
            {errors.email && <p id="email-error" role="alert" className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold">Password</label>
            <input id="password" type="password" {...register("password")} aria-describedby="password-error" className="w-full rounded-lg border px-3 py-2" />
            {errors.password && <p id="password-error" role="alert" className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="w-full rounded-lg bg-indigo-600 py-2.5 font-bold text-white disabled:opacity-60">
            {isSubmitting ? "Logging in…" : "Login"}
          </button>
        </form>
        <button onClick={() => signIn("google", { callbackUrl })} className="mt-3 w-full rounded-lg border py-2.5 font-semibold">Continue with Google</button>
      </div>
    </div>
  );
}
