import { useState } from 'react';
import './App.css';
import Quiz from './components/Quiz';


function App() {
  const [ready,setReady] = useState(false)
  return (
    <div className="App">
      <Quiz/>
      
    </div>
  );
}

export default App;
