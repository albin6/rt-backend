const REQUIRED_ENVS = ["MONGO_URI", "JWT_SECRET", "CORS_ORIGIN", "NODE_ENV"];

type NodeEnv = "development" | "production" | "test" | "local";

function getEnvStr(key: string, fallback = ""): string {
  const value = process.env[key] ?? fallback;
  return value;
}

function getEnvNum(key: string, fallback: number): number {
  const raw = process.env[key];
  const value = Number(raw);
  if (!raw || isNaN(value)) return fallback;
  return value;
}

export const env = {
  NODE_ENV: getEnvStr("NODE_ENV", "development") as NodeEnv,
  PORT: getEnvNum("PORT", 5000),
  MONGO_URI: getEnvStr("MONGO_URI"),
  JWT_SECRET: getEnvStr("JWT_SECRET"),
  RATE_LIMIT_WINDOW_MS: getEnvNum("RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000),
  RATE_LIMIT_MAX: getEnvNum("RATE_LIMIT_MAX", 100),
  CORS_ORIGIN: getEnvStr("CORS_ORIGIN", "*"),
};

export const isProduction = env.NODE_ENV === "production";
export const isDevelopment = env.NODE_ENV === "development";
export const isTest = env.NODE_ENV === "test";
export const isLocal = env.NODE_ENV === "local";

// Helper for range validation
function ensureInRange(name: string, v: number, min: number, max: number) {
  if (v < min || v > max) {
    throw new Error(`${name} must be between ${min} and ${max}, received ${v}`);
  }
}

// Helper for string length validation
function ensureLength(name: string, str: string, min: number, max: number) {
  if (str.length < min) {
    throw new Error(`${name} must be at least ${min} characters`);
  }
  if (str.length > max) {
    throw new Error(`${name} must be at most ${max} characters`);
  }
}

// Validate presence
for (const key of REQUIRED_ENVS) {
  if (!env[key as keyof typeof env]) {
    throw new Error(`${key} is not defined in environment variables`);
  }
}

// Main validations
ensureInRange("PORT", env.PORT, 1, 65535);
ensureInRange("RATE_LIMIT_WINDOW_MS", env.RATE_LIMIT_WINDOW_MS, 1, Infinity);
ensureInRange("RATE_LIMIT_MAX", env.RATE_LIMIT_MAX, 1, Infinity);

ensureLength("JWT_SECRET", env.JWT_SECRET, 32, 256);
ensureLength("MONGO_URI", env.MONGO_URI, 10, 2048);
ensureLength("CORS_ORIGIN", env.CORS_ORIGIN, 1, 2048);
ensureLength("NODE_ENV", env.NODE_ENV, 1, 32);

const allowedEnvs: NodeEnv[] = ["development", "production", "test", "local"];
if (!allowedEnvs.includes(env.NODE_ENV)) {
  throw new Error(`NODE_ENV must be one of: ${allowedEnvs.join(", ")}`);
}

// Per-environment strict checks
if (
  (isProduction || isDevelopment || isTest || isLocal) &&
  env.CORS_ORIGIN === "*"
) {
  throw new Error(
    `CORS_ORIGIN must be defined (not '*') in ${env.NODE_ENV} environment`
  );
}

if (isProduction) {
  if (env.RATE_LIMIT_MAX < 50)
    throw new Error("RATE_LIMIT_MAX must be at least 50 in production");
  if (env.RATE_LIMIT_WINDOW_MS < 60000)
    throw new Error(
      "RATE_LIMIT_WINDOW_MS must be at least 60000 in production"
    );
}
if (isTest) {
  if (env.PORT === 5000)
    throw new Error("PORT must not be 5000 in test environment");
  if (env.RATE_LIMIT_MAX < 10)
    throw new Error("RATE_LIMIT_MAX must be at least 10 in test");
  if (env.RATE_LIMIT_WINDOW_MS < 10000)
    throw new Error("RATE_LIMIT_WINDOW_MS must be at least 10000 in test");
}
if (isLocal) {
  if (env.PORT === 5000)
    throw new Error("PORT must not be 5000 in local environment");
  if (env.RATE_LIMIT_MAX < 20)
    throw new Error("RATE_LIMIT_MAX must be at least 20 in local");
  if (env.RATE_LIMIT_WINDOW_MS < 20000)
    throw new Error("RATE_LIMIT_WINDOW_MS must be at least 20000 in local");
}
if (isDevelopment) {
  if (env.PORT === 5000)
    throw new Error("PORT must not be 5000 in development environment");
  if (env.RATE_LIMIT_MAX < 20)
    throw new Error("RATE_LIMIT_MAX must be at least 20 in development");
  if (env.RATE_LIMIT_WINDOW_MS < 20000)
    throw new Error(
      "RATE_LIMIT_WINDOW_MS must be at least 20000 in development"
    );
}

console.log("Environment variables validated successfully");
