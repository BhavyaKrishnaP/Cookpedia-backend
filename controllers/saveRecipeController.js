const saveRecipes = require("../models/saveRecipeModel")

// add to save recipes
exports.addToSaveRecipeController = async(req,res)=>{
    console.log("inside addToSaveRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image} = req.body
    console.log(id,userId,name,image);
    try{
        // check recipe already in save recipe list
        const existingRecipe = await saveRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
            res.status(406).json("Recipe Already Saved...!")
        }else{
            const newRecipe = new saveRecipes({
                recipeId:id,name,image,userId 
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
}

// get user recipe collection - authorized users
exports.getUserSavedRecipeController = async(req,res)=>{
    console.log("inside getUserSavedRecipeController");
    const userId = req.userId
    try{
        // check recipe already in save recipe list
        const userRecipes = await saveRecipes.find({userId})
        res.status(200).json(userRecipes)
    }catch(err){
        res.status(500).json(err)
    }
}

//delete user recipe collection - authorized users
exports.deleteUserSavedRecipeController = async(req,res)=>{
    console.log("inside deleteUserSavedRecipeController");
    const {id} = req.params
    try{
        const removeuserRecipes = await saveRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeuserRecipes)
    }catch(err){
        res.status(500).json(err)
    }
}