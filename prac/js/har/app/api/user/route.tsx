import { NextRequest } from "next/server";
import client from '@/db'

export function GET(){
    // database logic

    return Response.json({
        email: 'harkirat@gamil.com',
        name: 'Harkirat Singh'
    })
}

export async function POST(req: NextRequest){   
    // extract the body
    const body = await req.json()
    try{
        await client.user.create({
            data: {
                username: body.username,
                password: body.password
            }
        })
        // store the body in the database
        console.log(body)
    
        return Response.json({
            message : 'you are logged in'
        })
    }catch(e){
        console.log(e)
        return Response.json({
            message: "error occured while creating user"
        })
    }

}