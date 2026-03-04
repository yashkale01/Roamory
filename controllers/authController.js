const { pool }= require('../db/dbConnection')
const { validationResult }= require('express-validator')
const jwt= require('jsonwebtoken')
const bcrypt = require('bcrypt')
const userService= require('../services/authService')

exports.getAuthrizers= async (req, res)=> {
    try {
        const user= await pool.query('SELECT * FROM auth_schema.users')
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.getAuthorizer= async (req, res)=> {
    try {
        const auth_id= req.params.auth_id;
        const user= await pool.query('SELECT * FROM auth_schema.users WHERE id = $1', [auth_id]);
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.registerAuth= async (req, res)=> {
    try {
        console.log("In registerAuth: ", req.body);
        const errors= validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()})
        }

        const {fullname, email, password, role, image}= req.body;

        const hashedPassword= await bcrypt.hash(password, 10)

        const user= await userService.createAuth({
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

exports.loginAuth= async (req, res)=> {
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

exports.updateUser= async (req, res)=> {
    try {
        const user_id= req.params.user_id;
        const errors= validationResult(req)
        if(!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()})
        }

        const {fullname, email, password, role, image}= req.body

        const hashedPassword= await bcrypt.hash(password, 10)

        const user= await userService.updateAuth({
            user_id,
            fullname,
            email,
            password: hashedPassword,
            role,
            image
        })

        res.status(200).json({message: "User updated successfully", user})
    }
    catch (err) {
        console.error('Error updating user:', err)
        res.status(500).json({message: "Error updating user"})
    }
}

exports.removeAuth= async (req, res)=> {
    try {
        const auth_id= req.params.auth_id;
        const user= await userService.removeAuth(auth_id)
        res.status(200).json({message: "User removed successfully", user})
    }
    catch (err) {
        console.error('Error removing user:', err)
        res.status(500).json({message: "Error removing user"})
    }
}