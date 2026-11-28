import { compare, hash } from "bcryptjs";

export const PASSWORD_COST = 12;

/**
 * A valid bcrypt hash used to keep failed-login timing consistent when the
 * username does not exist. It never matches a real password.
 */
const DUMMY_HASH = "$2b$12$MZKbIpV5.sLf8GoZ2eoj2ekMyF/LbGXnQ.skiVGrV5rAIBwruWA/e";

export async function hashPassword(password: string) {
  return hash(password, PASSWORD_COST);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return compare(password, passwordHash);
}

export async function verifyDummyPassword(password: string) {
  await compare(password, DUMMY_HASH);
  return false;
}
