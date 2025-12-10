import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListaProductos from './ListaProductos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Listas</h1>
    <ListaProductos/>
    </>
  )
}

export default App
