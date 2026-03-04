const { pool }= require('../db/dbConnection')
const { validationResult }= require('express-validator')
const plannerService= require('../services/plannerService')

exports.getPlanner= async (req, res)=> {
    try {
        const user_id= req.params.planner_Id;
        const user= await pool.query('SELECT * FROM planner_schema.planners WHERE id = $1', [user_id]);
        res.status(200).json({message: "User retrieved successfully", user})
    }
    catch (err) {
        console.error('Error retrieving user:', err)
        res.status(500).json({message: "Error retrieving user"})
    }
}

exports.addPlanner= async(req, res)=> {
    try{
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        const {planner_id, experience, rating, bio, phone, city, state, country, document, document_id}= req.body;

        const planner= await plannerService.createPlanner({
            planner_id,
            experience,
            rating,
            bio,
            phone,
            city,
            state,
            country,
            document,
            document_id
        })

        res.status(201).json({ message: "Planner added successfully", planner })
    }
    catch (err) {
        console.error('Error adding planner:', err)
        res.status(500).json({ message: "Error adding planner" })
    }
}

exports.updatePlanner= async(req, res)=> {
    try {
        const planner_id= req.params.planner_id;
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        const column= req.body;

        const planner= await plannerService.updatePlanner({
            planner_id,
            ...column
        })

        res.status(200).json({ message: "Planner updated successfully", planner })
    }
    catch (err) {
        console.error('Error updating planner:', err)
        res.status(500).json({ message: "Error updating trip user" })
    }
}

exports.removePlanner= async(req, res)=> {
    try {
        const planner_id= req.params.planner_id;

        const planner = await plannerService.removePlanner(planner_id)

        res.status(200).json({ message: "Planner removed successfully", planner })
    }
    catch (err) {
        console.error('Error removing planner:', err)
        res.status(500).json({ message: "Error removing planner" })
    }
}
