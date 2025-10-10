import bcrypt from "bcryptjs";

const DEFAULT_SALT_ROUNDS = 10;

export async function hashPassword(
  password: string,
  saltRounds?: number
): Promise<string> {
  if (!password) throw new Error("Password must be provided for hashing");
  const rounds =
    saltRounds ??
    (process.env.BCRYPT_SALT_ROUNDS
      ? Number(process.env.BCRYPT_SALT_ROUNDS)
      : DEFAULT_SALT_ROUNDS);

  if (Number.isNaN(rounds) || rounds <= 0) {
    throw new Error("Invalid salt rounds configured for bcrypt");
  }

  const salt = await bcrypt.genSalt(rounds);
  const hashed = await bcrypt.hash(password, salt);
  return hashed;
}

export async function comparePasswords(
  plain: string,
  hash: string
): Promise<boolean> {
  if (!plain || !hash) return false;
  try {
    return await bcrypt.compare(plain, hash);
  } catch (err) {
    return false;
  }
}
