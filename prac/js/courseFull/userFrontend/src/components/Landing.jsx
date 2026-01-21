import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from '@mui/material/Button'

const Landing = ({isUser,loggedIn}) => {

    const navigate = useNavigate()

    useEffect(() =>{
        if(!isUser){
            navigate('/login')
        }
    },[isUser])
   

    const handleLogout = () => {
        localStorage.removeItem("userToken")
        localStorage.removeItem('userLoggedIn')
        loggedIn(false)
        navigate('/login')
 
    }

    return (<div>
            <div> logged in
                <Button variant="contained"
                        onClick={handleLogout}
                >Logout</Button>
            </div>
            <br />
            
            <div>
                <Button variant="contained"
                        onClick={()=> navigate("/courses")}
                >Show courses</Button>
          
            </div>
            <br />
        
    </div>
    )
}

export default Landing;