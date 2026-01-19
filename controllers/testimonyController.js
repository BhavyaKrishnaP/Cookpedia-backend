const testimonials = require("../models/testimonyModel")

// add testimony
exports.addTestimonyController = async(req,res)=>{
    console.log("Inside addTestimonyController");
    const {name,email,message} = req.body
    try{
        const newTestimony = new testimonials({
            name,email,message
        })
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);       
    }
    
}

// get all testimony
exports.getAllTestimonyController = async(req,res)=>{
    console.log("Inside getAllTestimonyController");
    try{
        const alltestimonials = await testimonials.find()
        res.status(200).json(alltestimonials)
    }catch(err){
        res.status(500).json(err)
        console.log(err);       
    }
    
}

// status update testimony
exports.updateStatusTestimonyController = async(req,res)=>{
    console.log("Inside updateStatusTestimonyController");
    const {id} = req.params
    const status = req.query.status
    try{
        const existingTestimony = await testimonials.findById({_id:id})
        existingTestimony.status = status
        await existingTestimony.save()
        res.status(200).json(existingTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);       
    }
    
}

// get approved testimony
exports.getApprovedTestimonyController = async(req,res)=>{
    console.log("Inside getApprovedTestimonyController");
    try{
        const allApprovedtestimonials = await testimonials.find({status:"Approved"})
        res.status(200).json(allApprovedtestimonials)
    }catch(err){
        res.status(500).json(err)
        console.log(err);       
    }
    
}