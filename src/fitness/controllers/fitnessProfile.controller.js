const { MemberFitnessProfile } = require("../../models");
const { calculateBMI } = require("../../utils/bmi");

exports.upsertFitnessProfile = async (req, res) => {
  const { memberId } = req.params;
  const {
    heightCm,
    currentWeight,
    targetWeight,
    goal,
    activityLevel,
  } = req.body;

  if (!heightCm || !currentWeight) {
    return res.status(400).json({ message: "heightCm & currentWeight required" });
  }

  const { bmi, bmiCategory } = calculateBMI(currentWeight, heightCm);

  const [profile] = await MemberFitnessProfile.upsert(
    {
      memberId,
      heightCm,
      currentWeight,
      targetWeight,
      goal,
      activityLevel,
      bmi,
      bmiCategory,
    },
    { returning: true }
  );

  res.json(profile);
};

exports.getFitnessProfile = async (req, res) => {
  const { memberId } = req.params;

  const profile = await MemberFitnessProfile.findOne({ where: { memberId } });

  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }

  res.json(profile);
};
