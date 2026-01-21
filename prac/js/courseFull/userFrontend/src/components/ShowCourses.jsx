import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const ShowCourses = () => {

    const [courses,setCourses] = useState([]) 
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchData = async() => {
            try{
                const response = await axios.get('http://localhost:3000/users/courses',{
                    headers : {
                        authentication : localStorage.getItem("userToken")
                    }
                })             
                setCourses(response.data.courses)
  
            }catch(err){
                console.error(err)
            }
        }
        fetchData()
       
    },[])

    const handleCourse = (id) =>{
        navigate(`/courses/${id}`)
    }



    return <div>
        {courses.map((course) =>{
            return <RenderCourses course = {course} handleCourse={handleCourse}
             ></RenderCourses>
        })}
    </div>
}

function RenderCourses({course,handleCourse}){
    return <div style={{display: "flex" }}>
            <div onClick={() => handleCourse(course.courseId)}
                style={{cursor : "pointer"}}
            >
                <div >
                {course.title}
                </div>
                <div>
                {course.description}         
                </div>
                <div>
                {course.price}
                </div>
                <div>
                <img src={course.imgLink}></img>
                </div>
    
            </div> 
            
        </div>     
}

export default ShowCourses