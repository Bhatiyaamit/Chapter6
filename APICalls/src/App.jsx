import { useState } from 'react'
import PostsList from './components/PostsList'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PostsList/>
    </>
  )
}

export default App
