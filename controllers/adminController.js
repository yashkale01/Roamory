const { pool } = require('../db/dbConnection')
const { validationResult } = require('express-validator')
const adminService = require('../services/adminService')

exports.getAdmins= async (req, res)=> {
    try {
        const user= await pool.query('SELECT * FROM auth_schema.users where role=admin')
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.getAdmin= async (req, res)=> {
    try {
        const admin_id= req.params.userId;
        const admin= await pool.query('SELECT * FROM users_schema.users WHERE id = $1', [admin_id]);
        res.status(200).json({message: "User retrieved successfully", admin})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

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

exports.getPlanners= async (req, res)=> {
    try {
        const user= await pool.query('SELECT * FROM planner_schema.planners')
        res.status(200).json({message: "Planner retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.getPlanner= async (req, res)=> {
    try {
        const planner_id= req.params.planner_Id;
        const planner= await pool.query('SELECT * FROM planner_schema.planners WHERE planner_id = $1', [planner_id]);
        res.status(200).json({message: "Planner retrieved successfully", planner})
    }
    catch (err) {
        console.error('Error retrieving planner:', err)
        res.status(500).json({message: "Error retrieving planner"})
    }
}

exports.updatePlanner= async(req, res)=> {
    try {
        const planner_id= req.params.planner_id;
        const column= req.body;

        const planner= await plannerService.updatePlanner({
            planner_id,
            ...column
        })

        res.status(200).json({ message: "Planner updated successfully", planner })
    }
    catch (err) {
        console.error('Error updating planner:', err)
        res.status(500).json({ message: "Error updating planner" })
    }
}
