import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { config as loadEnv } from "dotenv";

loadEnv({ path: "server/.env" });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {
      name: "Alice",
      age: 24,
    },
    create: {
      name: "Alice",
      email: "alice@example.com",
      age: 24,
    },
  });

  await prisma.user.upsert({
    where: { email: "bob@example.com" },
    update: {
      name: "Bob",
      age: 28,
    },
    create: {
      name: "Bob",
      email: "bob@example.com",
      age: 28,
    },
  });
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
