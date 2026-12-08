"use client";
import { useState } from "react";
import { deleteProductAction } from "@/actions/product.actions";
import { useRouter } from "next/navigation";
export default function DeleteProductButton({ id }: { id:string }) {
  const [message,setMessage]=useState("");
  const router = useRouter();
  return <div><button onClick={async()=>{if(!confirm("Delete or deactivate this product?"))return;const r=await deleteProductAction(id);setMessage(r.message);router.refresh();}} className="text-rose-600">Delete</button>{message&&<p role="alert" className="text-xs">{message}</p>}</div>;
}
