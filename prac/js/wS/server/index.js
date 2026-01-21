const http  = require('http');
const {WebSocketServer} = require('ws');
const url = require('url');
const uuidv4 = require('uuid').v4;

const server = http.createServer();
const wss = new WebSocketServer({server});
const port = 8080;

const connections = {}
const users = {}


const broadcast = () => {
    Object.keys(connections).forEach(id => {
        const connection = connections[id]
        const message = JSON.stringify(users)
        connection.send(message)
    })
}

const handleMessage = (bytes,id)=>{
    const message = JSON.parse(bytes.toString());
    const user = users[id];
    user.state = message;

    broadcast();

    console.log(`${user.username} upadated their state : ${JSON.stringify(user.state)}`)
}

const handleClose = id => {
    console.log(`${users[id].username} disconnected`)
    delete connections[id];
    delete users[id];
    broadcast();
}


wss.on('connection', (connection,require) => {
    const {username} = url.parse(require.url,true).query;
    const id = uuidv4();

    connections[id] = connection;
    users[id] = {
        username,
        state : {}
    };
    console.log(`${username} connected`)

    connection.on('message', message => handleMessage(message,id))
    connection.on('close', () => handleClose(id))

})
server.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
