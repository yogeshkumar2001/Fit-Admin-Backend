function calculateBMI(weightKg, heightCm) {
  const h = heightCm / 100;
  const bmi = weightKg / (h * h);

  let category = "NORMAL";
  if (bmi < 18.5) category = "UNDERWEIGHT";
  else if (bmi >= 25 && bmi < 30) category = "OVERWEIGHT";
  else if (bmi >= 30) category = "OBESE";

  return {
    bmi: Number(bmi.toFixed(2)),
    bmiCategory: category,
  };
}

module.exports = { calculateBMI };
