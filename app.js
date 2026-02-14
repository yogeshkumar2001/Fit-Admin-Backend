const express = require("express");
const cors = require("cors");
const path = require("path");

const uploadRoutes = require("./src/routes/upload");
const uploadEventsRoutes = require("./src/routes/upload/event");
const dashboardRoutes = require("./src/routes/dashboard");
const memberRoutes = require("./src/routes/members");
const fitnessRoutes = require("./src/routes/fitness")
const app = express();

app.use(cors());
app.use(express.json());

/* Health */
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// /* Routes */
app.use("/members/upload", uploadRoutes);
app.use("/members/upload", uploadEventsRoutes);
app.use("/dashboard", dashboardRoutes)

// members
app.use("/members",memberRoutes)

// memebers fitness
app.use("/fitness", fitnessRoutes)
// router.post("/members/:memberId/fitness-profile", upsertFitnessProfile)
/* Fitness Profile */
// router.post("/members/:memberId/fitness-profile", auth.ownerOrTrainer, upsertFitnessProfile);
// router.get("/members/:memberId/fitness-profile", auth.authenticated, getFitnessProfile);

// /* Workout */
// router.post("/workout-templates", auth.ownerOrTrainer, workoutTemplate.createWorkoutTemplate);
// router.get("/workout-templates", auth.authenticated, workoutTemplate.getWorkoutTemplates);
// router.post("/workout-templates/:templateId/days", auth.ownerOrTrainer, workoutContent.createWorkoutDay);
// router.post("/workout-days/:dayId/exercises", auth.ownerOrTrainer, workoutContent.addExerciseToDay);
// router.get("/workout-templates/:templateId/full", auth.authenticated, workoutContent.getFullWorkoutTemplate);

// /* Diet */
// router.post("/diet-templates", auth.ownerOrTrainer, dietTemplate.createDietTemplate);
// router.get("/diet-templates", auth.authenticated, dietTemplate.getDietTemplates);
// router.post("/diet-templates/:templateId/meals", auth.ownerOrTrainer, dietContent.addMealToDiet);
// router.get("/diet-templates/:templateId/full", auth.authenticated, dietContent.getFullDietTemplate);

// /* Plan */
// router.post("/members/:memberId/assign-plan", auth.owner, plan.assignPlan);
// router.get("/members/:memberId/active-plan", auth.authenticated, plan.getActivePlan);

// router.post("/members/:memberId/fitness-profile", auth.ownerOrTrainer, upsertFitnessProfile);
// router.get("/members/:memberId/fitness-profile", auth.authenticated, getFitnessProfile);

// /* Workout */
// router.post("/workout-templates", auth.ownerOrTrainer, workoutTemplate.createWorkoutTemplate);
// router.get("/workout-templates", auth.authenticated, workoutTemplate.getWorkoutTemplates);
// router.post("/workout-templates/:templateId/days", auth.ownerOrTrainer, workoutContent.createWorkoutDay);
// router.post("/workout-days/:dayId/exercises", auth.ownerOrTrainer, workoutContent.addExerciseToDay);
// router.get("/workout-templates/:templateId/full", auth.authenticated, workoutContent.getFullWorkoutTemplate);

// /* Diet */
// router.post("/diet-templates", auth.ownerOrTrainer, dietTemplate.createDietTemplate);
// router.get("/diet-templates", auth.authenticated, dietTemplate.getDietTemplates);
// router.post("/diet-templates/:templateId/meals", auth.ownerOrTrainer, dietContent.addMealToDiet);
// router.get("/diet-templates/:templateId/full", auth.authenticated, dietContent.getFullDietTemplate);

// /* Plan */
// router.post("/members/:memberId/assign-plan", auth.owner, plan.assignPlan);
// router.get("/members/:memberId/active-plan", auth.authenticated, plan.getActivePlan);


////copy


// router.post("/members/:memberId/fitness-profile", auth.ownerOrTrainer, upsertFitnessProfile);
// router.get("/members/:memberId/fitness-profile", auth.authenticated, getFitnessProfile);

// /* Workout */
// router.post("/workout-templates", auth.ownerOrTrainer, createWorkoutTemplate);
// router.get("/workout-templates", auth.authenticated, getWorkoutTemplates);
// router.post("/workout-templates/:templateId/days", auth.ownerOrTrainer, createWorkoutDay);
// router.post("/workout-days/:dayId/exercises", auth.ownerOrTrainer, addExerciseToDay);
// router.get("/workout-templates/:templateId/full", auth.authenticated, getFullWorkoutTemplate);

// /* Diet */
// router.post("/diet-templates", auth.ownerOrTrainer, createDietTemplate);
// router.get("/diet-templates", auth.authenticated, getDietTemplates);
// router.post("/diet-templates/:templateId/meals", auth.ownerOrTrainer, addMealToDiet);
// router.get("/diet-templates/:templateId/full", auth.authenticated, getFullDietTemplate);

// /* Plan */
// router.post("/members/:memberId/assign-plan", auth.owner, assignPlan);
// router.get("/members/:memberId/active-plan", auth.authenticated, getActivePlan);


// /* Static files (failed Excel download) */
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

/* Error fallback */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
