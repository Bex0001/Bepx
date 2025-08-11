import * as React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary"|"ghost"|"outline"};
export function Button({ className = "", variant="primary", ...rest }: Props) {
  const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 transition";
  const styles = { primary:"bg-black text-white hover:opacity-90 focus:ring-black/30",
    ghost:"bg-transparent text-black hover:bg-black/5 focus:ring-black/20",
    outline:"border border-black/20 text-black hover:bg-black/5" }[variant];
  return <button className={`${base} ${styles} disabled:opacity-50 ${className}`} {...rest} />;
}
