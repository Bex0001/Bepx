import * as React from "react";
export function Toast({children}:{children:React.ReactNode}){
  return <div className="fixed bottom-4 right-4 rounded-xl bg-black text-white px-4 py-2 text-sm shadow-lg">{children}</div>;
}
