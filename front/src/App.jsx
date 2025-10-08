import { useState, useEffect } from 'react'
import './App.css'
import Primary from './Components/template/Primary'
import { GlobalProvider } from './context/GlobalState'

function App() {

  useEffect(()=>{
    function setVPort(){
      const vh = window.innerHeight * 0.01
      const vw = window.innerWidth * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
      document.documentElement.style.setProperty('--vw', `${vw}px`)
    }

    setVPort()
    window.addEventListener('resize', setVPort)

    return () => {
      window.removeEventListener('resize', setVPort)
    }

  }, [])

  

  return (
    <GlobalProvider>
      <Primary />
    </GlobalProvider>
  )
}

export default App
