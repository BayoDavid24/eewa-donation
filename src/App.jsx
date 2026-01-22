import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DonationApp from './pages/DonationApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DonationApp />
    </>
  )
}

export default App
