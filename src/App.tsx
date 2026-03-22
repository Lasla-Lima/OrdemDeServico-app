import{ Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import TestePage from './pages/TestePage/TestePage'

function App() {
 
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/teste" element={<TestePage/>}/>
      </Routes>
    </>
  )
}

export default App
