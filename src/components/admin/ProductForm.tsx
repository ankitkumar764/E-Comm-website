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
  async function submit(values:Values) {
    setMessage("");
    const result = await saveProductAction(id,values);
    setMessage(result.message);
  }
  return <form onSubmit={handleSubmit(submit)} className="rounded-xl border bg-white p-6"><h1 className="text-2xl font-bold">{id?"Edit product":"Add product"}</h1>{message && <p role="alert" className="mt-3 rounded bg-slate-100 p-3 text-sm">{message}</p>}<div className="mt-5 grid gap-4 sm:grid-cols-2">{(["name","description","price","stock","category","subCategory","brand","images","variants"] as const).map((field) => <div key={field} className={field==="description"||field==="images"?"sm:col-span-2":""}><label htmlFor={field} className="mb-1 block text-sm font-semibold capitalize">{field}</label>{field==="description"?<textarea id={field} {...register(field)} className="w-full rounded-lg border px-3 py-2" />:<input id={field} type={field==="price"||field==="stock"?"number":"text"} {...register(field,{valueAsNumber:field==="price"||field==="stock"})} className="w-full rounded-lg border px-3 py-2" />}{errors[field]&&<p role="alert" className="mt-1 text-xs text-rose-600">{String(errors[field]?.message)}</p>}</div>)}</div><button disabled={isSubmitting} className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 font-bold text-white disabled:opacity-60">{isSubmitting?"Saving…":"Save product"}</button></form>;
}
