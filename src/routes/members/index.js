const express = require("express");
const { Member } = require("../../models");
const router = express.Router();

router.get("/memberid/:memberId", async(req,res)=>{
  console.log("hrll")
  const memberId = req?.params?.memberId ?? 1;
  const list  = await Member.findByPk(memberId);
  if(!list){
    return res.status(404).json({error: "No members found."})
  }
  return res.status(200).json({
    members:list
  })
})
router.get("/gymid/:gymId", async (req, res) => {
  const gymId = req.params.gymId ?? 1;
  console.log("hello");

  const list = await Member.findAll({
    where: { gymId: gymId }
  });

  if (!list || list.length === 0) {
    return res.status(404).json({ error: "No members found." });
  }

  return res.status(200).json({
    members: list
  });
});

router.get("/list", async(req,res)=>{
  const gymId = req?.body?.gymId ?? 1;
  const list  = await Member.findAll();
  if(!list){
    return res.status(404).json({error: "No members found."})
  }
  return res.status(200).json({
    members:list
  })
})

module.exports = router;