"use client";
import { useState } from "react"; import api from "../../_lib/api";
import { Input, Button, Card } from "@ui"; import { useRouter, useSearchParams } from "next/navigation"; import { useAuth } from "../../_lib/auth";
export default function Login(){ const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState<string|null>(null);
  const router=useRouter(); const sp = useSearchParams(); const next = sp.get("next") || "/dashboard"; const { setUser } = useAuth();
  async function submit(e:React.FormEvent){ e.preventDefault(); setErr(null);
    try{ const r = await api.post("/auth/login",{ email, password }); setUser(r.data.user); router.push(next); }
    catch{ setErr("بيانات الدخول غير صحيحة"); } }
  return (<Card><h2 className="text-2xl font-bold mb-4">تسجيل الدخول</h2>
    <form className="grid gap-3" onSubmit={submit}>
      <Input placeholder="البريد" value={email} onChange={e=>setEmail(e.target.value)} />
      <Input placeholder="كلمة المرور" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      {err && <div className="text-red-600 text-sm">{err}</div>}
      <Button type="submit">دخول</Button>
    </form></Card>);
}
