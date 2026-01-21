import {BrowserRouter as Router , Routes,Route} from 'react-router-dom'
import './App.css'
import Landing from "./components/Landing"
import Login from "./components/Login"
import Signup from "./components/Signup"
import CreateCourses from "./components/CreateCourse"
import ShowCourses from "./components/ShowCourses"
import EditCourse from './components/EditCourse'
import React, { useEffect } from 'react'

function App() {

  const [isUser,setUser] = React.useState(false)

  useEffect(()=>{
    const state = localStorage.getItem('isLoggedIn')
    if(state === 'true'){

      setUser(true)
    }
  })

  const loggedIn = (value) => {
    setUser(value)
  }


  return (
   <Router>
    <Routes>
      <Route path = '/' element= {<Landing isUser={isUser} loggedIn={loggedIn}/>} />
      <Route path = '/login' element= {<Login isUser={isUser} loggedIn = {loggedIn}/>} />
      <Route path = '/create' element= {<CreateCourses/>} />
      <Route path = '/courses' element= {<ShowCourses/>} />
      <Route path = '/editCourse/:id' element= {<EditCourse/>} />
      <Route path = '/signup' element= {<Signup isUser={isUser} loggedIn={loggedIn}/>} />
    </Routes>
   </Router>
  )
}

export default App
