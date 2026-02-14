const router = require("express").Router();
// const auth = require("../middlewares/auth");

const { upsertFitnessProfile  , getFitnessProfile} = require("../../fitness/controllers/fitnessProfile.controller");
const {createWorkoutTemplate ,getWorkoutTemplates} = require("../../fitness/controllers/workoutTemplate.controller")

const {createWorkoutDay, addExerciseToDay , getFullWorkoutTemplate} = require("../../fitness/controllers/workoutContent.controller")

const {createDietTemplate,getDietTemplates} = require("../../fitness/controllers/dietTemplate.controller")

const {addMealToDiet, getFullDietTemplate} = require("../../fitness/controllers/dietContent.controller")

const {assignPlan, getActivePlan} = require("../../fitness/controllers/planAssignment.controller")

/* Fitness Profile */
// router.post("/members/:memberId/fitness-profile", auth.ownerOrTrainer, fitnessProfile.upsertFitnessProfile);
// router.get("/members/:memberId/fitness-profile", auth.authenticated, fitnessProfile.getFitnessProfile);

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

router.post("/members/:memberId/fitness-profile", upsertFitnessProfile);
router.get("/members/:memberId/fitness-profile", getFitnessProfile);

/* Workout */
router.post("/workout-templates", createWorkoutTemplate);
router.get("/workout-templates", getWorkoutTemplates);
router.post("/workout-templates/:templateId/days", createWorkoutDay);
router.post("/workout-days/:dayId/exercises", addExerciseToDay);
router.get("/workout-templates/:templateId/full", getFullWorkoutTemplate);

/* Diet */
router.post("/diet-templates", createDietTemplate);
router.get("/diet-templates", getDietTemplates);
router.post("/diet-templates/:templateId/meals", addMealToDiet);
router.get("/diet-templates/:templateId/full", getFullDietTemplate);

/* Plan */
router.post("/members/:memberId/assign-plan", assignPlan);
router.get("/members/:memberId/active-plan", getActivePlan);

module.exports = router;
