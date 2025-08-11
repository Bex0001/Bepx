import Link from "next/link";
import { Button, Card, Badge } from "@ui";
export default function Home() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">الأساس جاهز — مصادقة + صلاحيات + RTL/LTR + CI/CD.</h1>
        <p className="text-gray-700">نبدأ من هنا إلى الإطلاق العام.</p>
        <div className="flex gap-3">
          <Link href="/deals"><Button>تصفّح الصفقات</Button></Link>
          <Link href="/dashboard"><Button variant="outline">لوحة التحكم</Button></Link>
        </div>
        <div className="flex gap-2"><Badge>JWT+Refresh</Badge><Badge>RBAC</Badge><Badge>Staging CI</Badge></div>
      </div>
      <Card><h3 className="mb-3 text-lg font-semibold">ماذا يتضمن هذا الإصدار؟</h3>
        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2">
          <li>مصادقة كاملة مع Refresh Tokens (Cookies).</li>
          <li>أدوار وصلاحيات متعددة.</li>
          <li>حماية مسارات على مستوى الواجهة.</li>
        </ul>
      </Card>
    </section>
  );
}
