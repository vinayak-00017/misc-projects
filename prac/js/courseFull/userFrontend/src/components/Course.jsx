import { Button } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Course =() => {

    const {id} = useParams()
    const [course,setCourse] = useState('')
    const [isPurchased,setIsPurchased] = useState(false)

    useEffect(() =>{
        const render = async() => {
            try{
                const response = await axios.get(`http://localhost:3000/users/course/${id}`,{
                    headers : {
                        authentication : localStorage.getItem("userToken")
                    }
                })
                setCourse(response.data.course)
            }catch(err){
                console.error(err)
            }           
        }

        const isPur = async() =>{
            try{
                const response = await axios.get(`http://localhost:3000/users/purchasedCourses`,{
                    headers : {
                        authentication : localStorage.getItem("userToken")
                    }
                })
                for(let i =0; i< response.data.length ; i++){
                    if(response.data[i] == id){
                        setIsPurchased(true)
                    }
                }
            }catch (err){
                console.error(err)
            }
        }

        render();
        isPur()
    },[])

    const handlePurchase = async() =>{
        try{
            const response = await axios.post(`http://localhost:3000/users/courses/${id}`,null,{
                headers : {
                    authentication : localStorage.getItem("userToken")
                }
            })
            console.log(response)
        }catch(err){
            console.error(err)
        }
    }

    return <div >
        <div>
        <h1>{course.title}</h1>
        </div>
        <div>{course.description}</div>
        <div>{course.price}</div>
        <div><img src= {course.imgLink} alt="abdev" /></div>
        {isPurchased?(
           <Button>Purchased</Button>
        ):(
          <Button
            variant="contained"
            onClick={handlePurchase}
            >Purchase</Button>
        )}
       
    </div>
}

export default Course;