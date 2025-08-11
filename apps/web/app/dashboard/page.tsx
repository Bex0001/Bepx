"use client";
import { useEffect } from "react"; import api from "../_lib/api"; import { useAuth } from "../_lib/auth";
import { Card, Button } from "@ui";
export default function Dashboard(){ const { user,setUser } = useAuth();
  useEffect(()=>{ (async()=>{ try{ const r=await api.get("/users/me"); setUser(r.data);}catch{}})(); },[]);
  async function logout(){ await api.post("/auth/logout"); location.href="/"; }
  return (<Card><h2 className="text-2xl font-bold">لوحة التحكم</h2>
    <pre className="rounded-xl bg-gray-900 p-4 text-gray-100 overflow-auto mt-4">{JSON.stringify(user ?? {hint:"سجّل الدخول."}, null, 2)}</pre>
    <div className="mt-4"><Button variant="outline" onClick={logout}>تسجيل الخروج</Button></div>
  </Card>);
}
