import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";
@Injectable() export class UsersService {
  constructor(private prisma: PrismaService) {}
  me(user: {id:string}) { return this.prisma.user.findUnique({ where: { id: user.id }, select: { id:true, email:true, name:true, role:true } }); }
}
