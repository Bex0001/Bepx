import * as React from "react";
export function Select({className="",children,...rest}:{className?:string;children:React.ReactNode} & React.SelectHTMLAttributes<HTMLSelectElement>){
  return <select className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20 ${className}`} {...rest}>{children}</select>
}
