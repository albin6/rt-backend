import { container } from "tsyringe";
import { IJwtService } from "../core/interfaces/service-interfaces/jwt.service.interface";
import { JwtService } from "../infrastructure/services/jwt.service";

export function registerServices() {
  container.register<IJwtService>("IJwtService", {
    useClass: JwtService,
  });
}
