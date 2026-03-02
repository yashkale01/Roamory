const { pool } = require('../db/dbConnection.js');

module.exports.createUser = async ({ fullname, email, password, role, image }) => {
    if(!fullname || !email || !password || !role) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('INSERT INTO auth_schema.users (fullname, email, password, role, image) VALUES ($1, $2, $3, $4, $5) RETURNING *', [fullname, email, password, role, image])
    return user.rows[0]    
}