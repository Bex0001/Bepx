import { Controller, Get, UseGuards, Req } from "@nestjs/common";
import { UsersService } from "./users.service";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { Request } from "express";
import * as jwt from "jsonwebtoken";

@Controller("users")
export class UsersController {
  constructor(private users: UsersService) {}
  @Get("me")
  async me(@Req() req: Request) {
    // Extract access token from cookies for simplicity
    const token = req.cookies?.access_token;
    if (!token) return null;
    try{
      const payload:any = jwt.verify(token, process.env.JWT_SECRET!);
      return this.users.me({ id: payload.sub });
    }catch{ return null; }
  }
}
