const { log } = require('console')
const express = require('express')
const http = require('http')
const { register } = require('module')
const {Server} = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server , {cors:{ origin: '*' }})
const port = 3000;

let users = [];


app.get('/', (req, res) => {
  res.send('Hello World!')
})

//escutar quem se conecta 
io.on("connection", (socket) => {
    console.log("novo usuario conectado", socket.id)

    socket.on("registerUser" , (username) => {
        users.push({id: socket.id, username})

        io.emit("userConnected", username)
        socket.emit("systemMessage", "Bem-vindo ao chat, " + username )
    })

    socket.on("sendMessage", (data) => {
        io.emit("newMessage", {username: data.username, message: data.message})
        
    })
 

    //desconecta o socket
    socket.on("disconnect", () => {
        console.log("um usuario foi desconectado");
        
    }) 
});


server.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
