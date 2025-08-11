"use client";
import { create } from "zustand";
type Role = "USER"|"COMPANY"|"ADMIN"|"SUPERADMIN";
type User = { id:string; email:string; name:string; role:Role } | null;
export const useAuth = create<{ user:User; setUser:(u:User)=>void; logout:()=>void }>((set)=> ({
  user: null, setUser:(u)=>set({user:u}), logout:()=>{ set({user:null}); }
}));
