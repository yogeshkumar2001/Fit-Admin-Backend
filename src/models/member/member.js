module.exports = (sequelize, DataTypes) => {
  const Member = sequelize.define(
    "Member",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      gymId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING(15),
        allowNull: false,
      },
      joiningDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive"),
        allowNull: false,
      },
      feeAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      lastPaymentDate: {
        type: DataTypes.DATEONLY,
      },
    },
    {
      tableName: "members",
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ["gymId", "phone"],
        },
      ],
    }
  );

  return Member;
};
