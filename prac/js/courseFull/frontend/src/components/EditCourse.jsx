import { useEffect } from "react"
import { useState } from "react"
import { useParams } from "react-router-dom";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const EditCourse = () => {

    const {id} = useParams()
    const [course,setCourse] = useState('')   
    const [title, setTitle] = useState("")
    const [description,setDescription] = useState('')
    const [price,setPrice] = useState('')
    const [imgLink,setImgLink] = useState('')
    const [published,setPublished] = useState(false)



    useEffect(()=>{
        const fetchData = async() => {
            try{
                const response = await axios.get(`http://localhost:3000/admin/course/${id}`,{
                    headers : {
                        authentication : localStorage.getItem("token")
                    }
                })
                const fetchedData = response.data.course
                setCourse(fetchedData)
                setDescription(fetchedData.description)
                setPrice(fetchedData.price)
                setTitle(fetchedData.title)
                setPublished(fetchedData.published)
                setImgLink(fetchedData.imgLink)
            }catch(err){
                console.error(err)
            }
        }
        fetchData()
        
    },[])

    const handleEdit = async() => {
        try{
            const response = await axios.put(`http://localhost:3000/admin/courses/${id}`,{
                title : title,
                description : description,
                imgLink : imgLink ,
                price : price,
                published : published,
                courseId : id
            },{
                headers : {
                    authentication : localStorage.getItem("token")
                }
            })
            setCourse(response.data)
            console.log(response.data)

        }catch(err){
            console.error(err)
        }
     
    }



    return <div>
         
        <h1>{course.title}</h1>
        <h4>{course.description}</h4>
        <h6>{course.price}</h6>
        <img src={course.imgLink} alt="" />
        <br />
        <br />

        <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
        ></input>
        <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
        ></input>
        <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
        ></input>
        <input
                type="text"
                value={imgLink}
                onChange={(e) => setImgLink(e.target.value)}
        ></input>
         <label htmlFor="published"> Pub: </label>
            <select
            id="published"
            value={published}
            onChange={(e) => setPublished(e.target.value)}
            >
                <option value= "true" >True</option>
                <option value= "false">False</option>
            </select>

          <button onClick={handleEdit}>Save</button>  
    </div>
}

export default EditCourse