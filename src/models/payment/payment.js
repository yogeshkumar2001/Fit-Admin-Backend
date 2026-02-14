module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    "Payment",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

      gymId: { type: DataTypes.INTEGER, allowNull: false },
      memberId: { type: DataTypes.INTEGER, allowNull: false },

      amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      paymentDate: { type: DataTypes.DATEONLY, allowNull: false },

      method: {
        type: DataTypes.ENUM("cash", "upi", "card", "bank"),
        allowNull: false,
      },

      remark: DataTypes.STRING,
    },
    {
      tableName: "payments",
      timestamps: true,
    }
  );

  return Payment;
};
