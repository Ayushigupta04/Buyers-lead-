import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.buyer.createMany({
    data: [
      {
        fullName: "Alice Johnson",
        email: "alice@example.com",
        phone: "9876543210",
        city: "Chandigarh",
        propertyType: "Apartment",
        bhk: "Two",
        purpose: "Buy",
        budgetMin: 5000000,
        budgetMax: 8000000,
        timeline: "_0_3m",
        source: "Website",
        notes: "Looking for 2BHK near IT Park",
        tags: ["hot", "priority"],
        ownerId: "demo-user"
      },
      {
        fullName: "Bob Singh",
        phone: "9876512345",
        city: "Mohali",
        propertyType: "Plot",
        purpose: "Invest",
        timeline: "Exploring",
        source: "Referral",
        ownerId: "demo-user"
      }
    ]
  });
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
