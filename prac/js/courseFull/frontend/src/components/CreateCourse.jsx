import axios from "axios";
import { useEffect, useState } from "react";

const CreateCourse = () => {

    const [title,setTitle] = useState('')
    const [description,setDescription] = useState('')
    const [price,setPrice] = useState('')
    const [published,setPublished] = useState('false')
    const [imgLink,setImgLink] = useState('')

    const handleCreate = async() =>{
            try{
                const response = await axios.post("http://localhost:3000/admin/courses",{
                    title : title,
                    description : description,
                    price : price,
                    published : published,
                    imgLink : imgLink
                },{
                    headers : {
                        "authentication" : localStorage.getItem("token") 
                    }
                })
                console.log(response.data)
            }catch(err){
                console.error(err)
            }
    }
  
    return <div>
        <h1>Create Course</h1>
        <div>
            <input type="text"
                    placeholder="title"
                    value={title}
                    onChange={(e)=> setTitle(e.target.value)}
            ></input>
        </div>
        <div>
            <input type="text"
                    placeholder="description"
                    value={description}
                    onChange={(e)=> setDescription(e.target.value)}
            ></input>
        </div>
        <div>
            <input type="number"
                    placeholder="price"
                    value={price}
                    onChange={(e)=> setPrice(e.target.value)}
            ></input>
        </div>
        <div>
            <input type="text"
                    placeholder="imgLink"
                    value={imgLink}
                    onChange={(e)=> setImgLink(e.target.value)}
            ></input>
        </div>
        <br />
        <div>
            <label htmlFor="published">Published: </label>
            <select
            id="published"
            value={published}
            onChange={(e) => setPublished(e.target.value)}
            >
                <option value= "true" >True</option>
                <option value= "false">False</option>
            </select>
        </div>
        <br />
        <div>
            <button onClick={handleCreate}>Create</button>
        </div>
    </div>
}

export default CreateCourse;