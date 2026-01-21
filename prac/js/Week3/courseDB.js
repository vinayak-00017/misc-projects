const express = require('express');
const app = express();
const mongoose =  require('mongoose')
const jwt = require('jsonwebtoken')

app.use(express.json());

const uSECRET = 'ea3yyy'
const aSECRET = 'pea3yyy'

const userSchema = new mongoose.Schema({
    username : {type : String},
    password : String,
    purchasedCourses : [{type : mongoose.Schema.Types.ObjectId, ref : 'Course'}]
})

const adminSchema = new mongoose.Schema({
    username : String,
    password : String,
})

const courseSchema = new mongoose.Schema({
    title : String,
    description : String,
    price : Number,
    imgLink : String,
    published : Boolean
})

const Admin = mongoose.model('Admin',adminSchema) ;
const Course = mongoose.model('Course',courseSchema) ;
const User = mongoose.model('User',userSchema) ;


const userAuthentication = (req,res,next) => {
    const authHeader = req.headers.authentication;
    if(authHeader){
        const token = authHeader.split(" ")[1];
        jwt.verify(token,uSECRET,(err,user) => {
            if(err){
                return res.status(403)
            }
            req.user = user;
            next();
        })
    }
    else{
        res.sendStatus(401);
    }
}


const adminAuthentication = (req,res,next) => {
    const authHeader = req.headers.authentication;
    if(authHeader){
        const token = authHeader.split(' ')[1]
        jwt.verify(token,aSECRET,(err,admin) => {
            if(err){
                return res.sendStatus(403)
            }else{
                req.admin = admin;
                next();
            }
        })
    }else{
        res.sendStatus(401)
    }
}


mongoose.connect(`${process.env.MONGO_URL}`)


// Admin routes
app.post('/admin/signup', async(req, res) => {
  // logic to sign up admin
  const {username,password} = req.body;
  const admin = await Admin.findOne({username})
  if(admin){
    res.status(403).json({message : 'Admin already exists'})
  }else{
    const obj = {username,password}
    const newAdmin = new Admin(obj);
    await newAdmin.save();
    const token = jwt.sign({username, role : 'admin'},aSECRET,{expiresIn : '1h'});
    res.json({message : 'Admin created successfully',token})
  }

});


app.post('/admin/login', async(req, res) => {
  // logic to log in admin
    const {username, password} = req.body;    
    const admin = await Admin.findOne({username,password})
    if(admin){
        const token = jwt.sign({username,role : 'admin' },aSECRET,{expiresIn : '1h'})
        res.json({message : 'Admin logged in', token})
    }else{
        res.status(403).json({message : 'invalid credentials'})
    }

});

app.post('/admin/courses',adminAuthentication, async(req, res) => {
  // logic to create a course
  const newCourse = new Course(req.body);
  await newCourse.save();
  res.json({message : 'course created successfully',courseId : newCourse.id})
});


app.put('/admin/courses/:courseId',async(req, res) => {
  // logic to edit a course
  const course = await Course.findByIdAndUpdate(req.params.courseId,req.body,{new: true})
  if(course){
    res.json({message : 'course updated successfully'})
  }else{
    res.status(404).json({message : 'course not found'})
  }
});

app.get('/admin/courses',adminAuthentication, async(req, res) => {
  // logic to get all courses
  const courses = await Course.find({});
  res.json({courses});
});

// User routes
app.post('/users/signup', async(req, res) => {
  // logic to sign up user
  const {username,password} = req.body;
  const user = await User.findOne({username})
  if(user){
    res.status(403).json({message : "username already exist"})
  } else{
    const newUser = new User({username,password})
    await newUser.save();
    const token = jwt.sign({username, role: 'user'},uSECRET,{expiresIn : '1h'})
    res.json({message: 'user created', token})
  }
});

app.post('/users/login', async(req, res) => {
  // logic to log in user
  const {username,password} = req.body
  const user = await User.findOne({username,password})
  if(user){
    const token = jwt.sign({username, role : 'user'},aSECRET,{expiresIn : '1h'})
    res.json({message : 'user logged in successfully ', token})    
  }else{
    res.status(401).json({message: 'invalid credentials'})
  }
});

app.get('/users/courses',userAuthentication, async(req, res) => {
  // logic to list all courses
  const courses = await Course.find({published : true})
  res.json({courses})
});

app.post('/users/courses/:courseId',userAuthentication, async(req, res) => {
  // logic to purchase a course
  const course = await Course.findById(req.params.courseId)
  if(course){
    const user = await User.findOne({username : req.user.username})
    if(user){
      user.purchasedCourses.push(course)
      await user.save();
      res.json({message : 'course purchased successfully'})
    }else{
      res.status(403).json({message : 'user not found'})
    }
  }else{
    res.status(404).json({message : 'course not found'})
  }
});

app.get('/users/purchasedCourses',userAuthentication ,async(req, res) => {
  // logic to view purchased courses
  const user = await User.findOne({username : req.user.username}).populate('purchasedCourses')
  if(user){
    res.json({purchasedCourses : user.purchasedCourses || []})
  }else{
    res.status(403).json({message : 'user not found'})
  }
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});