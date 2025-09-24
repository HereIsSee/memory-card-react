import { useState } from 'react'
import './styles.css'
import Header from './components/Header'
import MemoryGame from './components/MemoryGame'

function App() {

  return (
    <div className="container">
      <Header />
      <MemoryGame />
    </div>
  )
}

export default App
