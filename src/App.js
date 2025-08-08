import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="counter_app">
      
          <button onClick={() => setCount(count + 1)}>
            Count is: {count}
          </button>   
          <button onClick={() => setCount(0)}>
            Reset
          </button>
          <button onClick={() => setCount(count - 1)}>
            Decrease
          </button>
    </div>
  );
}

export default App;
