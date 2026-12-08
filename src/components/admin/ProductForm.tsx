"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { productSchema } from "@/lib/validations/schemas";
import { saveProductAction } from "@/actions/product.actions";

type Values = { name:string; description:string; price:number; stock:number; category:string; subCategory:string; brand:string; images:string; variants:string };

export default function ProductForm({ id=null, initial }: { id?: string|null; initial?: Partial<Values> }) {
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<Values>({ resolver:zodResolver(productSchema) as any, defaultValues:{ name:"",description:"",price:0,stock:0,category:"",subCategory:"General",brand:"",images:"",variants:"",...initial } });
  const [message,setMessage] = useState("");
  async function submit(values:Values) { setMessage(""); const result = await saveProductAction(id,values); setMessage(result.message); }
  return <form onSubmit={handleSubmit(submit)} className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Catalog</p><h1 className="mt-2 text-3xl font-semibold">{id?"Edit product":"Add product"}</h1>{message&&<p role="alert" className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-sm">{message}</p>}<div className="mt-7 grid gap-5 sm:grid-cols-2">{(["name","description","price","stock","category","subCategory","brand","images","variants"] as const).map((field)=><div key={field} className={field==="description"||field==="images"||field==="variants"?"sm:col-span-2":""}><label htmlFor={field} className="mb-2 block text-sm font-bold capitalize">{field}</label>{field==="description"?<textarea id={field} {...register(field)} className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3" />:<input id={field} type={field==="price"||field==="stock"?"number":"text"} {...register(field,{valueAsNumber:field==="price"||field==="stock"})} className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3" />}{errors[field]&&<p role="alert" className="mt-1 text-xs text-neutral-700">{String(errors[field]?.message)}</p>}</div>)}</div><button disabled={isSubmitting} className="mt-7 rounded-full bg-neutral-950 px-6 py-3 font-bold text-white disabled:opacity-60">{isSubmitting?"Saving…":"Save product"}</button></form>;
}
