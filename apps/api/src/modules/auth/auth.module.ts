import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { PrismaService } from "../../prisma.service";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { JwtStrategy } from "./jwt.strategy";
import { RolesGuard } from "./roles.guard";
import { APP_GUARD } from "@nestjs/core";

@Module({
  imports: [PassportModule, JwtModule.register({ global: true, secret: process.env.JWT_SECRET, signOptions: { expiresIn: "15m" } })],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtStrategy, { provide: APP_GUARD, useClass: RolesGuard }],
  exports: [AuthService]
})
export class AuthModule {}
