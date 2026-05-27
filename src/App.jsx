import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'
import BankAccount from './components/BankAccount'
import IncreDecre from './components/IncreDecre'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <BankAccount/>
    </div>
    <hr></hr>
    <div>
      <IncreDecre/>
    </div>
     </>
  )
}

export default App
