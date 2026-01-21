import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [socket, setSocket] = useState<null|WebSocket>(null)
  const [message, setMessage] = useState<string[]>([])
  const[sendMessage, setSendMessage] = useState<string>('')


  useEffect(() => {
    const socket = new WebSocket('ws://localhost:8080')
    socket.onopen = () => {
      console.log('Connected')
      setSocket(socket)
    }
    socket.onmessage = (message) => {
      console.log('Received message:', message.data)
      setMessage(m => [...m, message.data])     
    }

    return () => {
      socket.close()
    }

  },[])

  if(!socket){
    return <div>
      connecting to a ws server...
    </div>
  }
  return (
    <>
    <input value={sendMessage} onChange={(e) => setSendMessage(e.target.value)}></input>
    <button onClick={() => {socket.send(sendMessage)}}>send</button>
     {message}
    </>
  )
}

export default App
