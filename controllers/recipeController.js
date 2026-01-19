const recipes = require("../models/recipeModel")

// get all recipes
exports.getAllRecipesController = async(req,res)=>{
    console.log("inside getAllRecipesController");
    try{
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)
    }catch(err){
        res.status(500).json(err)
    }
}

// get A recipe - authorized user can access
exports.getARecipeController = async(req,res)=>{
    console.log("inside getARecipeController");
    const {id} = req.params
    try{      
        const recipeDetails = await recipes.findById({_id:id})
        res.status(200).json(recipeDetails)
    }catch(err){
        res.status(500).json(err)
    }
}

// get Related recipes - authorized
exports.getRelatedRecipesController = async(req,res)=>{
    console.log("inside getRelatedRecipesController");
    const cuisine = req.query.cuisine
    try{      
       const allrelatedRecipes = await recipes.find({cuisine})
        res.status(200).json(allrelatedRecipes)
    }catch(err){
        res.status(500).json(err)
    }
}

// add new recipes
exports.addRecipeController = async(req,res)=>{
    console.log("inside addRecipeController");
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType } = req.body
    try{
        const existingRecipe = await recipes.findOne({name})
        if(existingRecipe){
            res.status(406).json("Recipe Already Exists...")
        }else{
            const newRecipe = new recipes({
                name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }    
    }catch(err){
        res.status(500).json(err)
    }
}

// edit recipes
exports.editRecipeController = async(req,res)=>{
    console.log("inside editRecipeController");
    const {id} = req.params
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType } = req.body
    try{
        const updateRecipe = await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
        res.status(200).json(updateRecipe)
    }catch(err){
        res.status(500).json(err)
    }
}

// delete recipes
exports.deleteRecipeController = async(req,res)=>{
    console.log("inside deleteRecipeController");
    const {id} = req.params 
    try{
        const deleteRecipe = await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(deleteRecipe)
    }catch(err){
        res.status(500).json(err)
    }
}