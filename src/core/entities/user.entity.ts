export type UserRole =
  | "set-executive"
  | "rnd-associate"
  | "head"
  | "lead"
  | "admin";

export class UserEntity {
  private id: string;
  private name: string;
  private email: string;
  private role: UserRole;
  private passwordHash: string;
  private createdAt: Date;
  private updatedAt: Date;

  constructor(props: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.role = props.role;
    this.passwordHash = props.passwordHash;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }

  getRole(): UserRole {
    return this.role;
  }

  getPasswordHash(): string {
    return this.passwordHash;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }
}
