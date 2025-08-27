import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", 
  },
});


const PORT = 3000 || process.env.PORT;

app.get("/health", function (req, res) {
  res.send("ok");
});

io.on("connection", (socket) => {
  console.log("a user connected");
  socket.on("disconnect", () => {
    console.log("a user disconnected");
  });
});

server.listen(3000, () => {
  console.log(`server listening on port ${PORT}`);
});
