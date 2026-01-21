import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Landing = ({isUser,loggedIn}) => {

    const navigate = useNavigate()

    useEffect(() =>{
        if(!isUser){
            navigate('/login')
        }
    },[isUser])
   

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem('isLoggedIn')
        loggedIn(false)
        navigate('/login')
 
    }

    return (<div>
            <div> logged in
                <button onClick={handleLogout}>Logout</button>
            </div>
            <br />
            
            <div>
                <button onClick={()=> navigate("/courses")}>Show courses</button>
            </div>
            <br />
            <div>
                <button onClick={() => navigate('/create')}>
                    Create Course
                </button>
            </div>
    </div>
    )
}

export default Landing;