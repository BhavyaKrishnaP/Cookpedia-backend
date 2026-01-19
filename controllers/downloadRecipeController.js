const downloadRecipes = require("../models/downloadModel")

// add to downloadRecipes
exports.addToDownloadRecipeController = async(req,res)=>{
    console.log("inside addToDownloadRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image,cuisine} = req.body
    console.log(id,userId,name,image,cuisine);
    try{
        // check recipe already downloaded
        const existingRecipe = await downloadRecipes.findOne({recipeId:id})
        if(existingRecipe){
            // increment count
            existingRecipe.count += 1
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }else{
            const newRecipe = new downloadRecipes({
                recipeId:id,recipeName:name,recipeCuisine:cuisine,count:1,userId,recipeImage:image 
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
}

// get downloadRecipes
exports.getUserDownloadRecipeController = async(req,res)=>{
    console.log("inside getUserDownloadRecipeController");
    const userId = req.userId
    try{
        
        const allUserDownloads = await downloadRecipes.find({userId})  
        res.status(200).json(allUserDownloads)       
    }catch(err){
        res.status(500).json(err)
    }
}

// get All downloadRecipes
exports.getAllDownloadRecipeController = async(req,res)=>{
    console.log("inside getAllDownloadRecipeController");
    try{   
        const allDownloads = await downloadRecipes.find()  
        res.status(200).json(allDownloads)       
    }catch(err){
        res.status(500).json(err)
    }
}