import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <h1>Demo Vite + React</h1>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Contador: {count}
      </button>
      <p>Demo desplegada con AWS Amplify</p>
    </div>
  )
}

export default App
