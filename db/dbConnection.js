const {Pool} = require('pg')

const {PGHOST, PGDATABASE, PGUSER, PGPASSWORD, PGSSLMODE, PGCHANNELBINDING}= process.env

const pool = new Pool({
    host: PGHOST,
    database: PGDATABASE,
    user: PGUSER,
    password: PGPASSWORD,
    port: 5432,
    ssl: {
        require: true,
    }
})

const dbConnection= async () => {
    try {
        const client= await pool.connect()
        client.release();
    }
    catch (err) {
        console.error('Error connecting to the database:', err)
    }
}

module.exports= {
    pool,
    query: (text, params)=> pool.query(text, params),
    dbConnection,
}