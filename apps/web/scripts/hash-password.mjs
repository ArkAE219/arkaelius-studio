#!/usr/bin/env node
import crypto from "node:crypto";

const password = process.argv[2];

if (!password || password.length < 8) {
  console.error(
    "Usage: node apps/web/scripts/hash-password.mjs <password-min-8-chars>"
  );
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const hash = crypto.scryptSync(password, salt, 64).toString("hex");
const authSecret = crypto.randomBytes(32).toString("hex");

console.log("\nAdd these values to apps/web/.env.local or Vercel Environment Variables:\n");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${hash}`);
console.log(`AUTH_SECRET=${authSecret}\n`);
