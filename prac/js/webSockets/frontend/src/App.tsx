import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null)
  const [message, setMessage] = useState<string[]>([])
  const [sendMessage, setSendMessage] = useState('')

  useEffect(() => {
    const soc = new WebSocket('ws://localhost:8080')
    soc.onopen = () => {
      console.log('Connected')
      setSocket(soc)
    }
    soc.onmessage = (mess) => {
      console.log('message: ',mess.data)
      setMessage(m=> [...m, mess.data])
    }
    return () => {
      soc.close()
    }

  },[])

  if(!socket){
    return <div>
        Loading.....
    </div> 
  }
  return (
    <>
    {message}
    <input
      value={sendMessage}
      onChange={(e)=> setSendMessage(e.target.value)}
    ></input>
    <button
      onClick={() => socket.send(sendMessage)}
    >Send</button>
     {message.map((m)=>{
      return <div>
        {m}
      </div>
     })}
    </>
  )
}

export default App
