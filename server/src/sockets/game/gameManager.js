const games = {}; // in-memory store

function createGame(gameId) {
    games[gameId] = {
        id: gameId,
        players: [],
        started: false,
        deck: [],
        currentTrick: null,
        turnIndex: 0,
        ended: false
    };
}

function joinGame(io, socket, gameId, name) {
    if (!games[gameId]) createGame(gameId);

    const game = games[gameId];

    game.players.push({
        id: socket.id,
        name,
        hand: [],
        finished: false,
        position: null
    });

    socket.join(gameId);

    if (game.players.length === 4) {
        startGame(io, gameId);
    }
}

function startGame(io, gameId) {
    const game = games[gameId];

    // TODO: shuffle + deal cards
    // TODO: determine starting player

    game.started = true;

    io.to(gameId).emit("game:start", {
        gameId,
        players: game.players.map(p => ({ id: p.id, name: p.name })),
        currentTrick: null,
        turnPlayerId: game.players[game.turnIndex].id
    });
}

function playMove(io, socket, gameId, cards) {
    const game = games[gameId];

    // TODO: validate turn
    // TODO: validate cards
    // TODO: update trick
    // TODO: update hand
    // TODO: check for finish
    // TODO: advance turn

    io.to(gameId).emit("game:update", {
        gameId,
        players: game.players.map(p => ({
            id: p.id,
            name: p.name,
            finished: p.finished
        })),
        currentTrick: game.currentTrick,
        turnPlayerId: game.players[game.turnIndex].id
    });
}

function passTurn(io, socket, gameId) {
    const game = games[gameId];

    // TODO: mark pass
    // TODO: check if trick clears
    // TODO: advance turn

    io.to(gameId).emit("game:update", {
        gameId,
        players: game.players.map(p => ({
            id: p.id,
            name: p.name,
            finished: p.finished
        })),
        currentTrick: game.currentTrick,
        turnPlayerId: game.players[game.turnIndex].id
    });
}

module.exports = {
    createGame,
    joinGame,
    playMove,
    passTurn
};
