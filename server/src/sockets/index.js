const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

// Load socket handlers
require("./sockets/gameSocket")(io);

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});