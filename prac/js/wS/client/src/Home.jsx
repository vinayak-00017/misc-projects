import useWebSockets from 'react-use-websocket';
import throttle from 'lodash.throttle';
import { useEffect ,useRef} from 'react';
import  {Cursor}  from './components/Cursor';


const renderCursors = (users) => {
    return Object.keys(users).map(id =>{
        const user = users[id]
        return (
            <Cursor key={id} point={[user.state.x , user.state.y]}></Cursor>
        )
    })
}

const renderUsersList = (users) => {
    return (
        <ul>
            {Object.keys(users).map(id => {
                return(
                    <li key={id}>
                        {JSON.stringify(users[id])}
                    </li>
                )
            })}
        </ul>    
    )
}

export const Home = ({username}) => {

    const WS_URL = 'ws://localhost:8080'
    const {sendJsonMessage,lastJsonMessage} = useWebSockets(WS_URL,{
        queryParams : {
            username
        }
    })

    const THROTTLE =50
    const sendJsonMessageThrottled = useRef(throttle(sendJsonMessage,THROTTLE))

    useEffect(() => {
        // sendJsonMessage({
        //     x : 0,
        //     y : 0
        // })
        window.addEventListener('mousemove',e => {
            sendJsonMessageThrottled.current({
                x : e.clientX,
                y : e.clientY
            })
        })
    })

    if (lastJsonMessage){
        return<>
            {renderCursors(lastJsonMessage)}
            {renderUsersList(lastJsonMessage)}
        </>
    }

    return(
        <h1>
            hi {username}
        </h1>
    )
}