import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const prisma = new PrismaClient();

async function main() {
  // Example: create a new user
  const newUser = await prisma.users.create({
    data: { name: "Vijay Dabkara" },
  });
  console.log("✅ Inserted:", newUser);

  // Fetch all users
  const allUsers = await prisma.users.findMany();
  console.log("📋 All Users:", allUsers);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
