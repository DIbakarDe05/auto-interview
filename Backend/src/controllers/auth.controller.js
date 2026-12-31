const userModel=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const tokenBlacklistModel = require('../models/blacklist.model')

async function registerUserController(req,res) {
    const {username,email,password}=req.body
    if(!username||!email||!password){
        return res.status(400).json({
            message:"plz provide all info"
        })
    }

    const isUserAlreadyExits=await userModel.findOne({
        $or:[
            {username:username},
            {email:email}
        ]
    })

    if(isUserAlreadyExits){
        return res.status(400).json({
            message:"account already exists"
        })
    }

    const hash=await bcrypt.hash(password,10)

    const user=await userModel.create({
        username,
        email,
        password:hash
    })
    
    const token=jwt.sign({
        id:user._id,
        username:user.username
    },
    process.env.JWT_SECRET,
    {
        expiresIn:'1d'
    })

    res.cookie('token',token)

    res.status(201).json({
        message:'user registered successfully',
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })

}

async function loginUser(req,res){
    const{email,password}=req.body
    const user=await userModel.findOne({email})
    if(!user){
        return res.status(401).json({
            message:'user not found'
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(401).json({
            message:'invalid password'
        })
    }

    const token=jwt.sign({
        id:user._id,
        username:user.username
    },
    process.env.JWT_SECRET,
    {
        expiresIn:'1d'
    })

    res.cookie('token',token)
    res.status(200).json({
        message:'user logged in successfully',
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

async function logoutUser(req,res){
    const token=req.cookies.token
    if(token){
        await tokenBlacklistModel.create({token})
    }
    res.clearCookie('token')

    res.status(200).json({
        message:'user logged out successfully'
    })
}

async function getMeUser(req,res){
    const user =await userModel.findById(req.user.id)

    res.status(200).json({
        message:'user detail fetched successfully',
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

module.exports={
    registerUserController,
    loginUser,
    logoutUser,
    getMeUser
}
