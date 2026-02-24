import { useState } from 'react'

import './App.css'
// import Header from './component/Header'
import Book from './component/Book'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       {/* <Header/>  */}
       <Book/>
    </>
  )
}

export default App