const { pool } = require('../db/dbConnection.js');

module.exports.createAuth = async ({ fullname, email, password, role, image }) => {
    if(!fullname || !email || !password || !role) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('INSERT INTO auth_schema.users (fullname, email, password, role, image) VALUES ($1, $2, $3, $4, $5) RETURNING *', [fullname, email, password, role, image])
    return user.rows[0]    
}

module.exports.updateAuth= async({ auth_id, ...column })=> {
    if(!auth_id || Object.keys(column).length === 0) {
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

    const user= await pool.query(`UPDATE auth_schema.users SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`, [...values, auth_id]);
    if (user.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }
    return user.rows[0]    
}

module.exports.removeAuth= async (auth_id) => {
    if(!auth_id) {
        throw new Error('Missing required fields')
    }

    const user= await pool.query('DELETE FROM auth_schema.users WHERE id = $1 RETURNING *', [auth_id])
    if(user.rowCount === 0) {
        throw new Error('User not found');  // User does not exist
    }
    return user.rows[0]
}