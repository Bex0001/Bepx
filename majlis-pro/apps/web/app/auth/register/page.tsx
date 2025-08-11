"use client";
import { useState } from "react"; import api from "../../_lib/api";
import { Input, Button, Card } from "@ui"; import { useRouter } from "next/navigation"; import { useAuth } from "../../_lib/auth";
export default function Register(){ const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [name,setName]=useState(""); const [err,setErr]=useState<string|null>(null);
  const router=useRouter(); const { setUser } = useAuth();
  async function submit(e:React.FormEvent){ e.preventDefault(); setErr(null);
    try{ const r=await api.post("/auth/register",{ email, password, name }); setUser(r.data.user); router.push("/dashboard"); }
    catch{ setErr("حدث خطأ. جرّب بريدًا آخر."); } }
  return (<Card><h2 className="text-2xl font-bold mb-4">إنشاء حساب</h2>
    <form className="grid gap-3" onSubmit={submit}>
      <Input placeholder="الاسم" value={name} onChange={e=>setName(e.target.value)} />
      <Input placeholder="البريد" value={email} onChange={e=>setEmail(e.target.value)} />
      <Input placeholder="كلمة المرور" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      {err && <div className="text-red-600 text-sm">{err}</div>}
      <Button type="submit">تسجيل</Button>
    </form></Card>);
}
