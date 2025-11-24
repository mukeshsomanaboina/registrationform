import { useState } from 'react'
import './App.css'
import Registration from './registration'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Registration/>
        </div>
    </>
  )
}

export default App;
