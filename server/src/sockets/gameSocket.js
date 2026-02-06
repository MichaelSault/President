const { createGame, joinGame, playMove, passTurn } = require("../game/gameManager");

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log("Player connected:", socket.id);

        socket.on("game:join", ({ gameId, name }) => {
            joinGame(io, socket, gameId, name);
        });

        socket.on("turn:play", ({ gameId, cards }) => {
            playMove(io, socket, gameId, cards);
        });

        socket.on("turn:pass", ({ gameId }) => {
            passTurn(io, socket, gameId);
        });

        socket.on("disconnect", () => {
            console.log("Player disconnected:", socket.id);
        });
    });
};
