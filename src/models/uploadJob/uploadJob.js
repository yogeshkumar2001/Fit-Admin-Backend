module.exports = (sequelize, DataTypes) => {
  const UploadJob = sequelize.define(
    "UploadJob",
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
      status: {
        type: DataTypes.ENUM(
          "pending",
          "processing",
          "completed",
          "failed"
        ),
        allowNull: false,
      },
      totalRows: DataTypes.INTEGER,
      successRows: DataTypes.INTEGER,
      failedRows: DataTypes.INTEGER,
      failedFilePath: DataTypes.STRING(255),
    },
    {
      tableName: "upload_jobs",
      timestamps: true,
      updatedAt: false,
    }
  );

  return UploadJob;
};
