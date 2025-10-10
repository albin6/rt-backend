import { JwtPayload } from "jsonwebtoken";

export interface IJwtService {
  generateToken(payload: { id: string; role: string }): string;
  verifyToken(token: string): JwtPayload | string;
  decodeToken(token: string): null | JwtPayload | string;
}
