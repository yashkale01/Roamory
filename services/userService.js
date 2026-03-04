const { pool } = require('../db/dbConnection.js');

module.exports.createUser = async ({ user_id, phone, city, state, country }) => {
    if(!user_id || !phone || !city || !state || !country) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('INSERT INTO users_schema.users (user_id, phone, city, state, country) VALUES ($1, $2, $3, $4, $5) RETURNING *', [user_id, phone, city, state, country])
    return user.rows[0]    
}

module.exports.updateTripUser = async ({ user_id, ...column }) => {
    if(!user_id || Object.keys(column).length === 0) {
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

    const user= await pool.query(`UPDATE users_schema.users SET ${fields.join(', ')} WHERE user_id = $${index} RETURNING *`, [...values, user_id]);
    if (user.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }

    return user.rows[0];
}

module.exports.removeTripUser = async (user_id) => {
    if (!user_id) {
        throw new Error('Missing required fields');
    }

    const result = await pool.query('DELETE FROM users_schema.users WHERE user_id = $1 RETURNING *', [user_id]);
    
    if (result.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }

    return result.rows[0]; // Return deleted user information
}
