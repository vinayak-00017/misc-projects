import { Button } from '@mui/material'
import axios from 'axios'
import React from 'react'
import {useNavigate} from 'react-router-dom'

const Signup = ({isUser,loggedIn}) => {

    const [username,setUsername] = React.useState('')
    const [password, setPassword] = React.useState('')
    const navigate = useNavigate()


    if (isUser == true){
        navigate('/')
    }
    const handleSingup = async() => {
        try{
            const response = await axios.post("http://localhost:3000/users/signup",{
                username : username,
                password : password
            })
            console.log(response.data.message)
            localStorage.setItem("userToken",`Bearer ${response.data.token}`)
            loggedIn(true)
            localStorage.setItem('userLoggedIn', 'true');
            navigate("/")

        }catch(err){
            console.error(err)
        }
    }


    return <div>
        <div>
            <span>Username: </span>
            <input type="text"
                    value={username}
                    onChange={(e) => {setUsername(e.target.value)}}
            ></input>
        </div>
        <br />
        <div>
            <span>Password: </span>
            <input type="password"
                   value={password}
                   onChange={(e) => {setPassword(e.target.value)}}
            ></input>
        </div>
        <br />
        <div>
            <Button onClick={handleSingup}>
                Signup
            </Button>
        </div>
    </div>
}

export default Signup