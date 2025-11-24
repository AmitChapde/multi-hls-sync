import streams from "./mock/streams";
import PlayerGrid from "./components/PlayerGrid";

import "./App.css";

function App() {
  return (
    <>
      <div className="app-shell">
        <PlayerGrid streams={streams} />
      </div>
    </>
  );
}

export default App;
