import { useState } from "react";
import "./App.css";



function App() {
  const [count, setCount] = useState(5);

  return (
    <div className="app">
      <div className="counter-card">
        <div className="counter-display">
          <p>{count}</p>
        </div>

        <div className="counter-buttons">
          <button onClick={() => setCount(count + 1)}>+</button>
          <button onClick={() => setCount(count - 1)}>-</button>
        </div>
      </div>
    </div>
  );
}

export default App;
