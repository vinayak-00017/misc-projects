const express = require('express')
const {User , Admin , Item } = require('../db/index');
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')

const router = express.Router();

router.post('/signup',async(req,res) => {
    const {username , password} = req.body;
    const admin = await Admin.findOne({username,password})
    if(admin){
        res.status(403).json({message : 'Admin already exists'})       
    }else{
        const obj = {username: username,password: password};
        const newAdmin = new Admin(obj)
        newAdmin.save();
        const token = jwt.sign({username,role: 'admin'},SECRET,{expiresIn : '1h'})
        res.json({message : "Admin created successfully",token});
    }
})

module.exports = router;