const { pool } = require('../db/dbConnection.js');

module.exports.createPlanner = async ({ planner_id, experience, rating, bio, phone, city, state, country, document, document_id }) => {
    if(!planner_id || !experience || !phone || !city || !state || !country || !document || !document_id) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('INSERT INTO planner_schema.planners (planner_id, experience, rating, bio, phone, city, state, country, document, document_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *', [planner_id, experience, rating, bio, phone, city, state, country, document, document_id])
    return user.rows[0]    
}

module.exports.updatePlanner = async ({ planner_id, ...column }) => {
    if(!planner_id || Object.keys(column).length === 0) {
        throw new Error('Missing required fields')
    }

    const fields= [];
    const values= [];
    let index= 1;

    for(const [key, value] of Object.entries(column)) {
        if(value !== undefined) {
            fields.push(`${key} = $${index}`);
            values.push(value);
            index++;
        }
    }

    if(fields.length === 0) {
        throw new Error('No fields to update')
    }

    const user= await pool.query(`UPDATE planner_schema.planners SET ${fields.join(', ')} WHERE planner_id = $${index} RETURNING *`, [...values, planner_id]);
    if (user.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }
    return user.rows[0]    
}

module.exports.removeTripUser = async (planner_id) => {
    if(!planner_id) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('DELETE FROM planner_schema.planners WHERE planner_id = $1 RETURNING *', [planner_id])
    if (user.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }
    return user.rows[0]    
}
