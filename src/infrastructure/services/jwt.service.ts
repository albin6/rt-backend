import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";
import { injectable } from "tsyringe";
import { env } from "../../config/env";
import { IJwtService } from "../../core/interfaces/service-interfaces/jwt.service.interface";

@injectable()
export class JwtService implements IJwtService {
  private readonly secret: string;

  constructor() {
    if (!env.JWT_SECRET) {
      throw new Error("JWT_SECRET not defined in environment variables");
    }
    this.secret = env.JWT_SECRET;
  }

  generateToken(payload: { id: string; role: string }): string {
    const options: SignOptions = {
      expiresIn: "1d",
    };

    return jwt.sign(payload, this.secret, options);
  }

  verifyToken(token: string): JwtPayload | string {
    return jwt.verify(token, this.secret);
  }

  decodeToken(token: string): null | JwtPayload | string {
    return jwt.decode(token);
  }
}
