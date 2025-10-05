import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";

async function main() {
  const email = "admin@example.com";
  const name = "Admin User";
  const password = "admin123";
  const hashed = await bcrypt.hash(password, 10);

  const exists = await prisma.user.findUnique({ where: { email } });
  if (!exists) {
    await prisma.user.create({
      data: { name, email, password: hashed, role: Role.ADMIN },
    });
    console.log("Seeded admin user: admin@example.com / admin123");
  } else {
    console.log("Admin user already exists");
  }
}

main().then(() => process.exit(0)).catch((e) => {
  console.error(e);
  process.exit(1);
});
