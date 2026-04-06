import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean up existing data (order matters due to FK constraints)
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // --- Users ---
  const alice = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice",
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob",
    },
  });

  // --- Posts ---
  await prisma.post.createMany({
    data: [
      {
        title: "Hello from Alice",
        content: "This is Alice's first post.",
        published: true,
        publishedAt: new Date(),
        authorId: alice.id,
      },
      {
        title: "Draft post by Alice",
        content: "Work in progress...",
        published: false,
        authorId: alice.id,
      },
      {
        title: "Bob's thoughts",
        content: "Bob here, sharing some thoughts.",
        published: true,
        publishedAt: new Date(),
        authorId: bob.id,
      },
    ],
  });

  console.log("✅ Seeding complete.");
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
