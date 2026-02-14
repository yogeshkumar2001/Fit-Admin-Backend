const { Op, fn, col, literal } = require("sequelize");
const { Member, Payment } = require("../../models");

module.exports.getDashboardSummary = async (
  gymId,
  { status, search, from, to }
) => {
  /* ---------------- DATE HANDLING ---------------- */

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const fromDate = from ? new Date(from) : null;
  const toDate = to ? new Date(to) : null;

  if (toDate) {
    toDate.setHours(23, 59, 59, 999);
  }

  const next7Days = new Date(today);
  next7Days.setDate(next7Days.getDate() + 7);

  /* ---------------- MEMBER BASE FILTER ---------------- */

  const memberWhere = { gymId };

  if (status) {
    memberWhere.status = status;
  }

  if (search) {
    memberWhere.name = {
      [Op.like]: `%${search}%`,
    };
  }

  /* ---------------- COUNTS ---------------- */

  const [
    totalMembers,
    activeMembers,
    inactiveMembers,
    pendingFeeMembers,
    upcomingFeeMembers,
    renewedThisPeriod,
  ] = await Promise.all([
    Member.count({ where: memberWhere }),

    Member.count({
      where: { ...memberWhere, status: "active" },
    }),

    Member.count({
      where: { ...memberWhere, status: "inactive" },
    }),

    Member.count({
      where: {
        ...memberWhere,
        status: "active",
        dueDate: { [Op.lt]: today },
      },
    }),

    Member.count({
      where: {
        ...memberWhere,
        status: "active",
        dueDate: { [Op.between]: [today, next7Days] },
      },
    }),

    Payment.count({
      where: {
        gymId,
        ...(fromDate &&
          toDate && {
            paymentDate: {
              [Op.between]: [fromDate, toDate],
            },
          }),
      },
    }),
  ]);

  /* ---------------- REVENUE (PAYMENT-BASED) ---------------- */

  const paymentWhere = { gymId };

  if (fromDate && toDate) {
    paymentWhere.paymentDate = {
      [Op.between]: [fromDate, toDate],
    };
  }

  const revenueMonthly = await Payment.findAll({
    where: paymentWhere,
    attributes: [
      [fn("YEAR", col("paymentDate")), "year"],
      [fn("MONTH", col("paymentDate")), "month"],
      [fn("SUM", col("amount")), "total"],
    ],
    group: ["year", "month"],
    order: [
      [literal("year"), "DESC"],
      [literal("month"), "DESC"],
    ],
  });

  /* ---------------- RESPONSE SHAPE ---------------- */

  return {
    counts: [
      { id:"total" , label: "Total Members", value: totalMembers ,  },
      { id:"active" , label: "Active Members", value: activeMembers },
      { id:"inactive" , label: "Inactive Members", value: inactiveMembers },
      { id:"pending" , label: "Pending Fee Members", value: pendingFeeMembers },
      { id:"upcoming" , label: "Upcoming Fee Members", value: upcomingFeeMembers },
      { id:"renewed" , label: "Renewed In Period", value: renewedThisPeriod },
    ],
    revenue: {
      monthly: revenueMonthly,
    },
  };
};
