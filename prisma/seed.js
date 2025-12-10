const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database with past data...");

  // Helper to subtract days from today
  const daysAgo = (days) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
  };

  // 1. Create (or update) a Demo User
  // REPLACE 'user_demo_12345' with your REAL Clerk ID if needed
  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      clerkUserId: "user_36LSLv6bciO7Y3l5pqtrGvNoRPy",
      email: "abhiiishek7518@gmail.com",
      name: "Abhishek null",
      imageUrl: "https://github.com/shadcn.png",
    },
  });

  console.log(`👤 User found/created: ${user.name}`);

  // 2. Create "Main Wallet" Account
  let account = await prisma.account.findFirst({
    where: { userId: user.id },
  });

  if (!account) {
    account = await prisma.account.create({
      data: {
        name: "Main Wallet",
        type: "CURRENT",
        balance: 5000.00,
        isDefault: true,
        userId: user.id,
      },
    });
    console.log(`💳 Account created: ${account.name}`);
  }

  // 3. Clear old transactions to avoid duplicates
  await prisma.transaction.deleteMany({
    where: { accountId: account.id },
  });

  // 4. Create Transactions in the PAST
  await prisma.transaction.createMany({
    data: [
      {
        type: "INCOME",
        amount: 3500.00,
        description: "Monthly Salary (Nov)",
        date: daysAgo(30),
        category: "Salary",
        status: "COMPLETED",
        userId: user.id,
        accountId: account.id,
      },
      {
        type: "INCOME",
        amount: 500.00,
        description: "Freelance Project",
        date: daysAgo(15),
        category: "Freelance",
        status: "COMPLETED",
        userId: user.id,
        accountId: account.id,
      },
      {
        type: "EXPENSE",
        amount: 120.50,
        description: "Grocery Shopping",
        date: daysAgo(2),
        category: "Food",
        status: "COMPLETED",
        userId: user.id,
        accountId: account.id,
      },
      {
        type: "EXPENSE",
        amount: 15.99,
        description: "Netflix Subscription",
        date: daysAgo(32),
        category: "Entertainment",
        status: "COMPLETED",
        isRecurring: true,
        recurringInterval: "MONTHLY",
        userId: user.id,
        accountId: account.id,
      },
      {
        type: "EXPENSE",
        amount: 450.00,
        description: "Car Insurance",
        date: daysAgo(60),
        category: "Bills",
        status: "COMPLETED",
        userId: user.id,
        accountId: account.id,
      },
      {
        type: "EXPENSE",
        amount: 8.50,
        description: "Morning Coffee",
        date: daysAgo(1),
        category: "Food",
        status: "COMPLETED",
        userId: user.id,
        accountId: account.id,
      },
    ],
  });

  console.log("✅ Added 6 past transactions.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });