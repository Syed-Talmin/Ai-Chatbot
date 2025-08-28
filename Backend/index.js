require("dotenv").config();
const app = require("./src/app");
const http = require("http");
const { Server } = require("socket.io");
const { aiResponse } = require("./src/service/ai-service");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  }
});

io.on("connection", (socket) => {
  console.log("A user connected");
  const messageHistory = [];


  socket.on("user-message", async (msg) => {
    console.log(`User message: ${msg}`);
    messageHistory.push({ role: "user", content: msg });
    const response = await aiResponse(messageHistory);
    messageHistory.push({ role: "assistant", content: response });
    socket.emit("ai-response", response);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

server.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
