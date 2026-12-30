const express=require('express')
const authController=require('../controllers/auth.controller')

const authRouter=express.Router()

authRouter.post('/register',authController.registerUserController)
authRouter.post('/login',authController.loginUser)
authRouter.get('/logout',authController.logoutUser)

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user
 * @access Private
 */

authRouter.get('/get-me',authController.getMeUser)
module.exports=authRouter