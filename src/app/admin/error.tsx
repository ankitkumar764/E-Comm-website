"use client";
export default function AdminError({ reset }: { reset:()=>void }) { return <div className="rounded-xl border border-slate-200 bg-white p-8 text-center"><h1 className="text-xl font-bold">Could not load admin data</h1><button onClick={reset} className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-bold text-white">Retry</button></div>; }
