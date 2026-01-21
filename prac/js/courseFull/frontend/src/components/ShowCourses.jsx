import axios from "axios"
import { useEffect, useState } from "react"
import {useNavigate} from 'react-router-dom'
import {Card} from "@mui/material"

const ShowCourses = () => {

    const [courses,setCourses] = useState([]) 
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchData = async() => {
            try{
                const response = await axios.get('http://localhost:3000/admin/courses',{
                    headers : {
                        authentication : localStorage.getItem("token")
                    }
                })             
                setCourses(response.data.courses)
  
            }catch(err){
                console.error(err)
            }
        }
        fetchData()
       
    },[])

    const handleEdit = (id) =>{
        navigate(`/editCourse/${id}`)
    }



    return <div>
        {courses.map((course) =>{
            return <RenderCourses course = {course} handleEdit = {handleEdit}
             ></RenderCourses>
        })}
    </div>
}

function RenderCourses({course, handleEdit}){
    return <Card>
        <div>
        <div>
        {course.title}
        </div>
        <div>
        {course.description}         
        </div>
        <div>
        {course.price}
        </div>
        <div>
        <img src = {course.imgLink}></img>
        </div>
        <div>
        {course.published}
        </div>
        <div>
            <button 
                onClick={() =>handleEdit(course.courseId)}
            >edit</button>
        </div>
        <br /><br />
    </div>
    </Card> 
    
}

export default ShowCourses