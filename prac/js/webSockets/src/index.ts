import WebSocket, { WebSocketServer } from "ws";
import http from 'http'

const server = http.createServer(function(request: any, response: any){
    console.log((new Date()) + 'Recived request for ' + request.url);
    response.end("hi there");
})

const wss = new WebSocketServer({ server })

let users = 0;

wss.on('connection', function connection(socket){
    socket.on('error', (err) => console.error(err));

    socket.on('message', (data, isBinary) => {
        wss.clients.forEach(function each(client){
            if (client.readyState === WebSocket.OPEN){
                client.send(data, { binary: isBinary });
            }
        })
    })
    console.log('user connected',++users)
    socket.send('Hello man :) !!!')
})

server.listen(8080, () => {
    console.log(new Date() + `server is listening on port 8080`)
})