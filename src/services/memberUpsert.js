const { Member } = require("../models");

module.exports.upsertMemberSafe = async (row, gymId) => {
  const existing = await Member.findOne({ where: { gymId, phone: row.phone } });

  if (existing) {
    await existing.update({ ...row });
    return "updated";
  }

  await Member.create({ ...row, gymId });
  return "inserted";
};