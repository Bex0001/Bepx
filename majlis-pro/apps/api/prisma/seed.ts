import { PrismaClient, Role } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  await prisma.user.upsert({
    where: { email: "admin@biz.net" },
    update: { role: Role.SUPERADMIN },
    create: { email: "admin@biz.net", password: await bcrypt.hash("admin123", 10), name: "Admin", role: Role.SUPERADMIN }
  });
}
main().finally(()=>prisma.$disconnect());
