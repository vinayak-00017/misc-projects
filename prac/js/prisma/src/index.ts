import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

interface UpdateParams {
    firstName: string;
    lastName: string;

}


async function fetchUser(username: string){
    const res = await client.user.findUnique({
        where: {
            username
        }
    })
    console.log(res)
}


async function updateUser(username: string, {
    firstName,
    lastName
}: UpdateParams){
    const res = await client.user.update({
        where: {
            username
        }, 
        data: {
            firstName,
            lastName
        }
    })
    console.log(res)
}


async function insertUser(username: string, password: string, firstName: string, lastName: string) {
    const res = await client.user.create({
        data: {
            username,
            password,
            firstName,
            lastName
        }
    })
    console.log(res)
}

async function createTodo(userId: number, title: string, description: string){
    const res = await client.todos.create({
        data: {
            userId,
            title,
            description,
        }
    })
    console.log(res)
}


async function getTodo(userId: number){
    const res = await client.todos.findMany({
        where: {
            userId
        }
    })
    console.log(res)
}


async function getTodosAndUserDetails(userId: number){
    const res = await client.todos.findMany({
        where: {
            userId
        },
        select: {
            user: true,
            title: true,
            description: true
        }
    })
    console.log(res)
}


// getTodosAndUserDetails(1)
// getTodo(1)
// createTodo(1, "meditate", "6am")
// fetchUser('ea3y')
// insertUser('ea3y', '00017', 'easy', 'peasy')
// updateUser('ea3y', {firstName: 'sid', lastName: 'vin'})