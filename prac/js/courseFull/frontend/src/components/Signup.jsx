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
            const response = await axios.post("http://localhost:3000/admin/signup",{
                username : username,
                password : password
            })
            console.log(response.data.message)
            localStorage.setItem("token",`Bearer ${response.data.token}`)
            loggedIn(true)
            localStorage.setItem('isLoggedIn', 'true');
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
            <button onClick={handleSingup}>Singup</button>
        </div>
    </div>
}

export default Signup