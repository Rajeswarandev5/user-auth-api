const express = require('express');
const router = express.Router()
const authenticate = require('../middlewares/authMiddleware');

router.get('/profile', authenticate, async(req,res) => {
res.status(200).json({message:"protected route", userId:req.user.userId});
})

module.exports = router