import "./globals.css";
import React from "react";
import Link from "next/link";
import { APP_NAME } from "@config/index";
export const metadata = { title: APP_NAME, description: "Business social network" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-900">
        <header className="sticky top-0 z-50 border-b bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold">{APP_NAME}</Link>
            <nav className="flex gap-4">
              <Link href="/deals">الصفقات</Link>
              <Link href="/deal/new">صفقة جديدة</Link>
              <Link href="/messages">الرسائل</Link>
              <Link href="/verify">التوثيق</Link>
              <Link href="/dashboard">لوحة التحكم</Link>
              <Link href="/auth/login">دخول</Link>
              <Link href="/auth/register">حساب جديد</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
