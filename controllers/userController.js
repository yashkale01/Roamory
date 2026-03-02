const { pool }= require('../db/dbConnection')
const { validationResult }= require('express-validator')
const jwt= require('jsonwebtoken')
const bcrypt = require('bcrypt')
const userService= require('../services/userService')

exports.getUsers= async (req, res)=> {
    try {
        const user= await pool.query('SELECT * FROM auth_schema.users')
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.registerUser= async (req, res)=> {
    try {
        const errors= validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()})
        }

        const {fullname, email, password, role, image}= req.body;

        const hashedPassword= await bcrypt.hash(password, 10)

        const user= await userService.createUser({
            fullname,
            email,
            password: hashedPassword,
            role,
            image
        })

        const token= jwt.sign({email: user.email, role: user.role}, process.env.JWT_SECRET, {expiresIn: '1h'})
        res.status(201).json({message: "User registered successfully", user, token})
    }
    catch (err) {
        console.error('Error creating user:', err)
        res.status(500).json({message: "Error creating user"})
    }
}

exports.loginUser= async (req, res)=> {
    try {
        const errors= validationResult(req);
        if(!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()})
        }
        const {email, password, role}= req.body

        const user= await pool.query('select id, password from auth_schema.users where email= $1 and role=$2 limit 1', [email, role])

        if(user.rows.length === 0) {
            return res.status(400).json({message: "Invalid email or role"})
        }

        const isPasswordValid= await bcrypt.compare(password, user.rows[0].password)
        if(!isPasswordValid) {
            return res.status(400).json({message: "Invalid password"})
        }

        const token= jwt.sign({email, role}, process.env.JWT_SECRET, {expiresIn: '1h'})
        res.status(200).json({message: "User logged in successfully", token})
    }
    catch (err) {
        console.error('Error logging in user:', err)
        res.status(500).json({message: "Error logging in user"})
    }
}