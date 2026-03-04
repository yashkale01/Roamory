const express = require('express')
const { pool } = require('../db/dbConnection')
const { validationResult } = require('express-validator')
const tripUserService = require('../services/userService')

exports.getUsers= async (req, res)=> {
    try {
        const user= await pool.query('SELECT * FROM users_schema.users')
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.getUser= async (req, res)=> {
    try {
        const user_id= req.params.userId;
        const user= await pool.query('SELECT * FROM users_schema.users WHERE id = $1', [user_id]);
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.addUser= async(req, res)=> {
    try{
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        const {user_id, id, phone, city, state, country}= req.body;

        const user= await userService.createUser({
            user_id,
            id,
            phone,
            city,
            state,
            country
        })

        res.status(201).json({ message: "User added successfully", user })
    }
    catch (err) {
        console.error('Error adding user:', err)
        res.status(500).json({ message: "Error adding user" })
    }
}

exports.updateUser= async(req, res)=> {
    try {
        const user_id= req.params.user_id;
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        const { phone, city, state, country } = req.body;

        const user = await userService.updateUser({
            user_id,
            phone,
            city,
            state,
            country
        })

        res.status(200).json({ message: "User updated successfully", user })
    }
    catch (err) {
        console.error('Error updating user:', err)
        res.status(500).json({ message: "Error updating user" })
    }
}

exports.removeUser= async(req, res)=> {
    try {
        const user_id= req.params.user_id;

        const user = await userService.removeUser(user_id)

        res.status(200).json({ message: "User removed successfully", user })
    }
    catch (err) {
        console.error('Error removing user:', err)
        res.status(500).json({ message: "Error removing user" })
    }
}
