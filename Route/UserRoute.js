const express = require('express')
const router = express.Router()
const { User } = require('../Model/UserModel')
const jwt = require('jsonwebtoken')

router.post('/signup',async (req,res)=> {  
    let check = await User.findOne({email:req.body.email})  
    if(check){
        return res.json({message:"this email exist"})
    } 
      const user = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password      
    })  
    const result = await user.save();   
    res.json({success:1,message:"you can log now",result})
})
//////////////////////////////////
router.post('/login',async (req,res)=> {  
    let user = await User.findOne({email:req.body.email})  
    if(!user){
        return res.json({message:"this email not exist"})
    }
    const passwordCheck = req.body.password == user.password
      if(!passwordCheck)
    {
        return res.json({message: "Invalid email or password"})
    }
      const token = jwt.sign({id:user._id,username:user.name,
        email:user.email},process.env.SECERETKEY,{expiresIn:"10m"})
    const {password,...other} = user._doc;
    res.json({success:true,message:"wecome back",...other,token})
})
module.exports = router