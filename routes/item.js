const express= require('express')
const router= express.Router()
const User= require('../models/user.models')
const bcrypt= require('bcryptjs')
const jwt=require('jsonwebtoken')
const dotenv= require('dotenv')
const { body,validationResult } = require('express-validator')
dotenv.config()


router.post(
  "/login",
  [
    body("name").notEmpty().withMessage("Name is empty"),
    body("password").isLength({ min: 3 }).withMessage("Password is too short"),
  ],
  (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({ errors: error.array() });
    }

    res.json({ message: "Login successful ✅" });
  }
);
router.post('/register',async(req,res)=>{
    try {
          const {username,email,password}=req.body
       const existingUser=await User.findOne({$or:[{username},{email}]})
       if(existingUser) return res.status(400).json({message:"email or usename is already use"})
       const hashedPassword = await bcrypt.hash(password, 10);

    const user= new User({username,email,password:hashedPassword})
    const savedUser=await user.save()
    res.json(savedUser)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})



router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // ✅ Step 1: input validate
    if (!username || !password) {
      return res.status(400).json({ message: "Username اور Password لازمی ہیں" });
    }

    // ✅ Step 2: user check
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Username غلط ہے" });
    }

    // ✅ Step 3: password compare
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password غلط ہے" });
    }

    // ✅ Step 4: token create
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SCRIPT,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/logout',async(req,res)=>{
    try {
        
    } catch (error) {
        console.log("JWT Secret:", process.env.JWT_SCRIPT);

        res.json({message:"logout successfuly"})
    }
})
module.exports=router