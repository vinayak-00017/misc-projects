const bodyParser = require('body-parser');
const express = require('express');
const app = express();
const jwt = require('jsonwebtoken')
const fs = require('fs')
const cors = require('cors')

app.use(express.json());
app.use(cors())


const aSECRET = "ea3yyy"
const uSECRET = "pea3yyy"
let ADMINS = [];
let USERS = [];
let COURSES = [];

try{
  ADMINS = JSON.parse(fs.readFileSync("admins.json",'utf-8'))
  USERS = JSON.parse(fs.readFileSync("users.json",'utf-8'))
  COURSES = JSON.parse(fs.readFileSync("courses.json",'utf-8'))
}catch{
  ADMINS = [];
  USERS = [];
  COURSES = [];
}


const aAuthentication = (req,res,next) =>{
    const authHeader = req.headers.authentication;
    if(authHeader){
        const token = authHeader.split(" ")[1];
        jwt.verify(token,aSECRET,(err,admin) => {
            if(err){
                return res.sendStatus(403);
            }
            req.admin = admin;
            next() 
        })
    }else{
        res.sendStatus(401);
    }
}
const uAuthentication = (req,res,next) =>{
    const authHeader = req.headers.authentication;
    if(authHeader){
        const token = authHeader.split(" ")[1];
        jwt.verify(token,uSECRET,(err,user) => {
            if(err){
                return res.sendStatus(403);
            }
            req.user = user;
            next() 
        })
    }else{
        res.sendStatus(401);
    }
}

const idGen = () => {
    const date = new Date();
    return date.getTime();
}

// Admin routes
app.post('/admin/signup', (req, res) => {
    const {username,password} = req.body;
    for(admin of ADMINS){
        if(admin.username == username){
            return res.status(400).json({"message" : "user already exists"})
        }
    }
    ADMINS.push({
        username : username,
        password : password

    })
    fs.writeFile("admins.json",JSON.stringify(ADMINS),(err)=>{
      if(err){
        throw err
      }
      console.log("saved")
    })
    const token = jwt.sign({username, role : 'admin'},aSECRET,{expiresIn : '1h'})
    res.status(200).json({message : 'Admin created successfuly',token})
    
});

app.post('/admin/login', (req, res) => {
  // logic to log in admin
  const {username,password} = req.body;
  for(admin of ADMINS){
    if(admin.username== username && admin.password == password){
        const token = jwt.sign({username,role:"admin"},aSECRET,{expiresIn: '1h'})
        return res.status(200).json({message: "Logged in successfully",token})
    }
  }
  res.status(401).json({message : "invalid credentials"})
  
});

app.post('/admin/courses',aAuthentication, (req, res) => {
  // logic to create a course
  const {title, description,price,imgLink,published} = req.body;
  const course = {
    title : title,
    description : description,
    courseId : idGen(),
    price : price,
    imgLink : imgLink,
    published : published
  }
  COURSES.push(course)  
  fs.writeFile("courses.json",JSON.stringify(COURSES),(err)=>{
    if(err) {
      throw err  
    }
    console.log("course saved")
  })
  res.status(200).json(course)
});

app.put('/admin/courses/:courseId',aAuthentication, (req, res) => {
  // logic to edit a course
  const id = parseInt(req.params.courseId);
  const c = req.body;
  const {title,description,price,imgLink,published} = req.body;
  for(let i = 0; i < COURSES.length ; i++){
    if(COURSES[i].courseId == id){
      COURSES[i]= {
        title : title,
        description : description,
        imgLink : imgLink,
        price : price,
        published : published,
        courseId : COURSES[i].courseId        
      }     
    }
  }
  fs.writeFile("courses.json",JSON.stringify(COURSES),(err)=>{
    if(err) {
      throw err  
    }
    console.log("course saved")
  })
  return res.status(200).json(c)
});

app.get('/admin/courses',aAuthentication, (req, res) => {
  // logic to get all courses
  res.json({courses: COURSES})

});


app.get('/admin/course/:id',aAuthentication,(req,res)=>{
  // logic to view a single course
  const id = req.params.id;
  for(course of COURSES){
    if(id == course.courseId){
      return res.status(200).json({course : course})
    }
  }
  res.status(404).json({message : "course not found"})
})



// User routes
app.post('/users/signup', (req, res) => {
  // logic to sign up user
  const {username,password} = req.body;
  for(user of USERS){
    if(user.username == username){
      return res.status(400).json({message : "username already exists"})
    }
  }
  USERS.push({
    username : username,
    password : password,
    purchasedCourses : []
  })
  fs.writeFileSync("users.json",JSON.stringify(USERS))
  const token = jwt.sign({username, role : 'user'},uSECRET,{expiresIn : '1h'})
  return res.status(200).json({message : "user created" , token})
});

app.post('/users/login', (req, res) => {
  // logic to log in user
  const {username,password} = req.body;
  for(user of USERS){
    if(user.username == username && user.password == password){
      const token = jwt.sign({username,role : 'user'},uSECRET,{expiresIn : '1h'})
      return res.status(200).json({message : "user logged in",token})
    }
  }
  res.status(404).json({message : "invalid credentials"})
});

app.get('/users/courses',uAuthentication, (req, res) => {
  // logic to list all courses
  const avlCourses = COURSES.filter((course) => course.published == "true")
  return res.status(200).json({courses : avlCourses})
});

app.post('/users/courses/:courseId',uAuthentication, (req, res) => {
  // logic to purchase a course
  const id = req.params.courseId
  for(let i =0; i< COURSES.length;i++ ){
    if(COURSES[i].courseId == id && COURSES[i].published == "true"){
      const user = USERS.find(u => u.username === req.user.username)
      if(user){
        user.purchasedCourses.push(COURSES[i].courseId)
        fs.writeFileSync("users.json",JSON.stringify(USERS))
        return res.status(200).json({message : "Course purchased successfully"})
      }else{
        return res.status(404).json({message : "user not found"})
      }
    }
  }
  res.status(404).json({message : "course does not exist"})

});

app.get('/users/purchasedCourses',uAuthentication, (req, res) => {
  // logic to view purchased courses

  const user = USERS.find(u => u.username === req.user.username)
  if(user){
    const purchased = []
    for(course of COURSES){
      for(id of user.purchasedCourses){
        if(id == course.courseId){
          purchased.push(id)
        }
      }
    }
    return res.status(200).json(purchased)
  }
  res.status(404).json({message : "user not found"})
});


app.get('/users/course/:id',uAuthentication,(req,res)=>{
  // logic to view a single course
  const id = req.params.id;
  for(course of COURSES){
    if(id == course.courseId){
      return res.status(200).json({course : course})
    }
  }
  res.status(404).json({message : "course not found"})
})


app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});