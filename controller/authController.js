const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/userModels');

exports.signup = async(req, res) =>{
    try {
    const {username, email, password} = req.body;
     const existingUser =await User.findOne({
        $or:[{username}, {email}]
    })

    if(existingUser){
        return res.status(400).json({message:'username is already exist'});
    }
    const hashPassword = await bcrypt.hash(password,10)
    const user = await User.create({username, email, password:hashPassword})
    res.status(201).json({success:true, message:'user registered successfull', user:{id:user._id, username:user.username,email:user.email}})
} catch (error) {
    res.status(500).json({success:false, message:error.message});
}


}
exports.login = async(req, res) =>{
    try {
    const { email, password} = req.body;
     const user = User.findOne( {email});

    if(!user){
        return res.status(401).json({message:'user is not found'});
    }
    const isMatch = bcrypt.compare(password, user.password)
    if(!isMatch){
        return res.status(401).json({success:false, message:'invalid credentials'})
    }
const token = jwt.sign({userId:user._id},process.env.JWT_SECRET, {expiresIn:'1h'})
 res.status(200).json({success:true, message:'login successfull', token});
} catch (error) {
    res.status(500).json({success:false, message:error.message});
}


}