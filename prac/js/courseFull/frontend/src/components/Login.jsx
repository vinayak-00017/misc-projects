import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({isUser,loggedIn}) => {

    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')
    const navigate = useNavigate();

    useEffect(() => {
        if(isUser){
            navigate('/')
        }
    
    },[isUser])
    
    const handleLogin = async() => {
        try {
            const response = await axios.post("http://localhost:3000/admin/login",{
                username : username,
                password : password
            })
            console.log(response.data.message)
            localStorage.setItem("token",`Bearer ${response.data.token}`)
            loggedIn(true)
            localStorage.setItem('isLoggedIn', 'true');
            navigate('/')
        }catch(err){
            console.error(err)
        }
    }



    return <div>
        <div>
            <span>Username :</span>
            <input type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
            ></input>
        </div>
        <br />
        <div>
            <span>Password :</span>
            <input type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
            ></input>
        </div>
        <br />
        <div>
            <button onClick={handleLogin}>
                login
            </button>
        </div>
    </div>
}

export default Login;