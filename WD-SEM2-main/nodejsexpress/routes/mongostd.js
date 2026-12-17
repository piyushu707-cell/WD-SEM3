const express=require("express")
const router=express.Router()
const student=require("../db/studentSchema.js")
router.delete("/:id",async(req,res)=>{
    try {
        const dltStd=await student.findByIdAndDelete(
            req.params.id)
        if(!dltStd){
            return res.status(404).json({message:"records not updated"})
        }
        res.status(200).json({message:"record updated",dltStd})
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
})
router.put("/:id",async(req,res)=>{
    try {
        const updateStd=await student.findByIdAndUpdate(
            req.params.id,req.body,{new:true}
        )
        if(!updateStd){
            return res.status(404).json({message:"records not updated"})
        }
        res.status(200).json({message:"record updated",stdData})
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
})

router.post("/",async (req,res)=>{
      try{
          const newStd=await student.create(req.body)
          if(!newStd){
             return res.status(200).json({message:"records not inserted"})
          }
          res.status(201).json({message:"record inserted",newStd})
      }catch(error){
        return res.status(400).json({message:error.message})
      }
})
router.get("/:id",async(req,res)=>{
    try {
        const stdData=await student.findById(res.params.id)
        if(!stdData){
            return res.status(404).json({message:"records not found"})
        }
        res.status(200).json(stdData)
    } catch (error) {
         return res.status(400).json({message:error.message})
    }
})
router.get("/",async (req,res)=>{
    try {
        const studentsData=await student.find()
        if(!studentsData){
            return res.status(404).json({message:"records not found"})
        }
        res.status(200).json(studentsData)
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
})


module.exports = router;