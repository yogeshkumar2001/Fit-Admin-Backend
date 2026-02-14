const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Owner = require("./owners/owner")(sequelize, DataTypes);
const Gym = require("./gym/gym")(sequelize, DataTypes);
const Member = require("./member/member")(sequelize, DataTypes);
const UploadJob = require("./uploadJob/uploadJob")(sequelize, DataTypes);
const Payment = require("./payment/payment")(sequelize, DataTypes);
const MemberFitnessProfile = require("./memberFitnessProfile/memberFitnessProfile")(sequelize, DataTypes);

const WorkoutTemplate = require("./workoutTemplate/workoutTemplate")(sequelize, DataTypes);
const WorkoutTemplateDay = require("./workoutTemplateDay/workoutTemplateDay")(sequelize, DataTypes);
const WorkoutDayExercise = require("./workoutDayExercise/workoutDayExercise")(sequelize, DataTypes);

const DietTemplate = require("./dietTemplate/dietTemplate")(sequelize, DataTypes);
const DietTemplateMeal = require("./dietTemplateMeal/dietTemplateMeal")(sequelize, DataTypes);

const PlanAssignment = require("./planAssignment/planAssignment")(sequelize, DataTypes);


Owner.hasMany(Gym, { foreignKey: "ownerId" });
Gym.belongsTo(Owner, { foreignKey: "ownerId" });

Gym.hasMany(Member, { foreignKey: "gymId" });
Member.belongsTo(Gym, { foreignKey: "gymId" });

Gym.hasMany(UploadJob, { foreignKey: "gymId" });

Member.hasMany(Payment, { foreignKey: "memberId" });
Payment.belongsTo(Member, { foreignKey: "memberId" });
Member.hasOne(MemberFitnessProfile, {
  foreignKey: "memberId",
  onDelete: "CASCADE",
});
MemberFitnessProfile.belongsTo(Member, {
  foreignKey: "memberId",
});
// Workout template ownership
Owner.hasMany(WorkoutTemplate, { foreignKey: "createdBy" });
WorkoutTemplate.belongsTo(Owner, { foreignKey: "createdBy" });

// Workout template → days
WorkoutTemplate.hasMany(WorkoutTemplateDay, {
  foreignKey: "workoutTemplateId",
  onDelete: "CASCADE",
});
WorkoutTemplateDay.belongsTo(WorkoutTemplate, {
  foreignKey: "workoutTemplateId",
});

// Day → exercises
WorkoutTemplateDay.hasMany(WorkoutDayExercise, {
  foreignKey: "workoutTemplateDayId",
  onDelete: "CASCADE",
});
WorkoutDayExercise.belongsTo(WorkoutTemplateDay, {
  foreignKey: "workoutTemplateDayId",
});
// Diet template ownership
Owner.hasMany(DietTemplate, { foreignKey: "createdBy" });
DietTemplate.belongsTo(Owner, { foreignKey: "createdBy" });

// Diet template → meals
DietTemplate.hasMany(DietTemplateMeal, {
  foreignKey: "dietTemplateId",
  onDelete: "CASCADE",
});
DietTemplateMeal.belongsTo(DietTemplate, {
  foreignKey: "dietTemplateId",
});

Member.hasMany(PlanAssignment, { foreignKey: "memberId" });
PlanAssignment.belongsTo(Member, { foreignKey: "memberId" });

WorkoutTemplate.hasMany(PlanAssignment, { foreignKey: "workoutTemplateId" });
PlanAssignment.belongsTo(WorkoutTemplate, { foreignKey: "workoutTemplateId" });

DietTemplate.hasMany(PlanAssignment, { foreignKey: "dietTemplateId" });
PlanAssignment.belongsTo(DietTemplate, { foreignKey: "dietTemplateId" });

Owner.hasMany(PlanAssignment, { foreignKey: "assignedBy" });
PlanAssignment.belongsTo(Owner, { foreignKey: "assignedBy" });
module.exports = {
  sequelize,

  // Core
  Owner,
  Gym,
  Member,
  UploadJob,
  Payment,

  // Fitness
  MemberFitnessProfile,

  WorkoutTemplate,
  WorkoutTemplateDay,
  WorkoutDayExercise,

  DietTemplate,
  DietTemplateMeal,

  PlanAssignment,
};
