import { Body, Controller, Get, Post, Res } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { IsEmail, IsString, MinLength } from "class-validator";
import { Response } from "express";
import * as cookie from "cookie";

class RegisterDto { @IsEmail() email: string; @MinLength(6) password: string; @IsString() @MinLength(2) name: string; }
class LoginDto { @IsEmail() email: string; @MinLength(6) password: string; }

@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}
  @Post("register") async register(@Body() body: RegisterDto, @Res() res: Response) {
    const { access, refresh, user } = await this.auth.register(body.email, body.password, body.name);
    res.setHeader("Set-Cookie", [
      cookie.serialize("access_token", access, { httpOnly: true, sameSite: "lax", path: "/" }),
      cookie.serialize("refresh_token", refresh, { httpOnly: true, sameSite: "lax", path: "/" })
    ]);
    res.json({ user });
  }
  @Post("login") async login(@Body() body: LoginDto, @Res() res: Response) {
    const { access, refresh, user } = await this.auth.login(body.email, body.password);
    res.setHeader("Set-Cookie", [
      cookie.serialize("access_token", access, { httpOnly: true, sameSite: "lax", path: "/" }),
      cookie.serialize("refresh_token", refresh, { httpOnly: true, sameSite: "lax", path: "/" })
    ]);
    res.json({ user });
  }
  @Post("refresh") async refresh(@Res() res: Response, @Body() _: any) {
    // read cookie
    const refreshtoken = (res.req as any)?.cookies?.refresh_token;
    const { access, refresh, user } = await this.auth.refresh(refreshtoken);
    res.setHeader("Set-Cookie", [
      cookie.serialize("access_token", access, { httpOnly: true, sameSite: "lax", path: "/" }),
      cookie.serialize("refresh_token", refresh, { httpOnly: true, sameSite: "lax", path: "/" })
    ]);
    res.json({ user });
  }
  @Post("logout") async logout(@Res() res: Response) {
    const userId = (res.req as any)?.user?.id; // optional
    if (userId) await this.auth.logout(userId);
    res.setHeader("Set-Cookie", [
      cookie.serialize("access_token","",{ httpOnly:true, sameSite:"lax", path:"/", maxAge:0 }),
      cookie.serialize("refresh_token","",{ httpOnly:true, sameSite:"lax", path:"/", maxAge:0 })
    ]);
    res.json({ ok: true });
  }
}
