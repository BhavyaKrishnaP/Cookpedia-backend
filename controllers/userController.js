const users = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// add user
exports.addUserController = async (req, res) => {
    console.log("inside addUserController");
    const { username, email, password } = req.body
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User Already Exist...")
        } else {
            const encryptedPassword = await bcrypt.hash(password, 10)
            const newUser = new users({
                username, email, password: encryptedPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (err) {
        res.status(500).json(err)
        console.log(err);

    }
}


// login
exports.loginController = async (req, res) => {
    console.log("inside loginController");
    const { email, password } = req.body
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            let isMatch = await bcrypt.compare(password, existingUser.password)
            if (isMatch || password == existingUser.password) {
                const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
                res.status(200).json({existingUser,token})
            } else {
                res.status(404).json("Invalid Password...!!!")
            }

        } else {
            res.status(404).json("No Such user Exist..!!!")
        }
    } catch (err) {
        res.status(500).json(err)
        console.log(err);

    }
}

// edit User
exports.editUserController = async(req, res) => {
    console.log("inside editUserController");
    const { profilePic } = req.body
    const userId = req.userId
    try {
        const existingUser = await users.findById({_id:userId})
        existingUser.profilePic = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)
    } catch (err) {
        res.status(500).json(err)
        console.log(err);

    }
}

// get all users
exports.getAllUserController = async(req, res) => {
    console.log("inside getAllUserController");
    try {
        const allUsers = await users.find({"role":"User"})
        res.status(200).json(allUsers)
    } catch (err) {
        res.status(500).json(err)
        console.log(err);
    }
}