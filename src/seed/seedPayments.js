require("dotenv").config();
const { sequelize, Member, Payment } = require("../models");

async function seedPayments() {
  try {
    await sequelize.authenticate();

    const members = await Member.findAll({ where: { gymId: 1 } });

    if (!members.length) {
      throw new Error("No members found. Seed members first.");
    }

    const payments = [
      {
        memberPhone: "9876543210",
        amount: 1500,
        paymentDate: "2025-01-01",
        method: "upi",
      },
      {
        memberPhone: "9876543211",
        amount: 1200,
        paymentDate: "2025-01-05",
        method: "cash",
      },
      {
        memberPhone: "9876543212",
        amount: 1000,
        paymentDate: "2024-12-01",
        method: "card",
      },
      {
        memberPhone: "9876543213",
        amount: 900,
        paymentDate: "2024-12-10",
        method: "upi",
      },
      {
        memberPhone: "9876543210",
        amount: 1500,
        paymentDate: "2025-02-01",
        method: "upi",
      },
    ];

    for (const p of payments) {
      const member = members.find((m) => m.phone === p.memberPhone);
      if (!member) continue;

      await Payment.findOrCreate({
        where: {
          memberId: member.id,
          paymentDate: p.paymentDate,
        },
        defaults: {
          gymId: member.gymId,
          memberId: member.id,
          amount: p.amount,
          paymentDate: p.paymentDate,
          method: p.method,
        },
      });
    }

    console.log("Payments seeded");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedPayments().catch(console.error);
