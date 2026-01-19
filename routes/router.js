const express = require("express")
const recipeController = require("../controllers/recipeController")
const testimonyController = require("../controllers/testimonyController")
const userController = require("../controllers/userController")
const downloadRecipeController = require("../controllers/downloadRecipeController")
const saveRecipeController = require("../controllers/saveRecipeController")
const jwtMiddleware = require("../middlewares/jwtMiddleware")

const router = new express.Router()

// all-recipes
router.get("/all-recipes",recipeController.getAllRecipesController)

// all-recipes
router.post("/add-testimony",testimonyController.addTestimonyController)

// add user
router.post("/register",userController.addUserController)

// login
router.post("/login",userController.loginController) 

// get a recipe
router.get("/recipe/:id/view",jwtMiddleware,recipeController.getARecipeController)

// get related recipes
router.get("/related-recipes",jwtMiddleware,recipeController.getRelatedRecipesController)

// download recipe
router.post("/recipe/:id/download",jwtMiddleware,downloadRecipeController.addToDownloadRecipeController)

// save recipe
router.post("/recipe/:id/save",jwtMiddleware,saveRecipeController.addToSaveRecipeController)

// get user recipe
router.get("/get-user-recipe",jwtMiddleware,saveRecipeController.getUserSavedRecipeController)

// delete user recipe
router.delete("/recipe/:id/remove",jwtMiddleware,saveRecipeController.deleteUserSavedRecipeController)

// get user download recipe
router.get("/user-downloads",jwtMiddleware,downloadRecipeController.getUserDownloadRecipeController)

// edit user
router.post("/user/edit",jwtMiddleware,userController.editUserController)

// get all user
router.get("/all-users",jwtMiddleware,userController.getAllUserController)

// get all downloads
router.get("/all-downloads",jwtMiddleware,downloadRecipeController.getAllDownloadRecipeController)

// get all testimony
router.get("/all-testimony",jwtMiddleware,testimonyController.getAllTestimonyController)

// update testimony
router.get("/testimony/:id/update",jwtMiddleware,testimonyController.updateStatusTestimonyController)

// get-approved-testimony
router.get("/approved-testimony",testimonyController.getApprovedTestimonyController)

// add recipe
router.post("/add-recipe",jwtMiddleware,recipeController.addRecipeController)

// edit recipe
router.put("/recipe/:id/edit",jwtMiddleware,recipeController.editRecipeController)

// delete recipe
router.delete("/recipe/:id/delete",jwtMiddleware,recipeController.deleteRecipeController)

module.exports = router 