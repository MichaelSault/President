import { useState } from "react";
import { socket } from "./socket";

function App() {
  const [connected, setConnected] = useState(false);

  const connectToServer = () => {
    socket.connect();
    socket.on("connect", () => {
      setConnected(true);
      console.log("Connected:", socket.id);
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>President Game Client</h1>

      {!connected && (
        <button onClick={connectToServer}>
          Connect to Game Server
        </button>
      )}

      {connected && <p>Connected as {socket.id}</p>}
    </div>
  );
}

export default App;