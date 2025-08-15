const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
app.use(express.static('public'));
const server = http.createServer(app);
const io = socketIo(server);


io.on('connection',(client)=>{
    console.log('user connected');

  client.on('chat message', (msg) => {
  client.broadcast.emit('recieve message', msg); // send to others, not sender
});

    client.on("disconnect",()=>{
        console.log('User disconnected');
        
    })
    
})

server.listen(5000,()=>{
    console.log('server listening');
    
})