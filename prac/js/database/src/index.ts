const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
    connectionString: process.env.PG_URL
})


async function createUsersTable(){
    await client.connect()
    const result = await client.query(`
        CREATE TABLE lusers(
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );`)
        console.log(result)
}

async function insertData() {
    try{
        await client.connect()
        const insertQuery =`INSERT INTO lusers(username, email, password) VALUES($1, $2, $3);`
        const values = ['eminem', '8@miles.com', 'stan']    
        const res = await client.query(insertQuery, values)
        console.log(res)
    }catch(err){
        console.error(err)
    }finally{
        await client.end()
    }
}

async function fetchUser(){
    try{
        await client.connect()
        const insertQuery = `SELECT * FROM lusers WHERE email = $1`;
        const values = ['8@miles.com']
        const res = await client.query(insertQuery, values)

        if(res.rows.length > 0){
            console.log(res.rows[0])
        }else{
            console.log('No user found')
        }
    }catch(err){
        console.error(err)
    }finally{
        await client.end()
    }
}


async function createUsersAndAddresses(){
    try{
        await client.connect()

        await client.query(`Begin`);

        const insertUserQuery = 
            `INSERT INTO lusers(username, email, password) 
            VALUES($1, $2, $3) 
            RETURNING id;`
        
        const userValues = ['ea3y', 'easy@peasy.com', '00017']
        const userRes = await client.query(insertUserQuery, userValues)
        const userId = userRes.rows[0].id

        const createAddress = `
        CREATE TABLE IF NOT EXISTS laddresses(
            id SERIAL PRIMARY KEY,
            user_id INTEGER REFERENCES lusers(id) on DELETE CASCADE,
            city VARCHAR(50) ,
            country VARCHAR(50),
            street VARCHAR(50),
            pincode VARCHAR(10)
        );`

        await client.query(createAddress)
        
        const insertAddressQuery = 
        `INSERT INTO laddresses(user_id, city, country, street, pincode)
        VALUES($1, $2, $3, $4, $5)`
        const addressValues = [userId, 'New York', 'USA', '5th Avenue', '10001']
        await client.query(insertAddressQuery, addressValues)

        await client.query(`COMMIT`)

        console.log('Transaction completed')
        
    }catch(err){
        console.error(err)
        await client.query(`ROLLBACK`)
    }finally{
        await client.end()
    
    }
}


async function fetchUserWithAddress(){
    try{
        await client.connect()
        const insertQuery = 
        `SELECT * 
        FROM lusers 
        Join laddresses ON lusers.id = laddresses.user_id
        WHERE lusers.id = $1`;

        const values = [9]
        const res = await client.query(insertQuery, values)
        console.log(res.rows)
    }catch(err){
        console.error(err)
    }finally{
        await client.end()
    }
}



// createUsersTable()
// fetchUser()
// insertData()
// createUsersAndAddresses()
fetchUserWithAddress()


