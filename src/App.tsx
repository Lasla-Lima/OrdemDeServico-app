import{ Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import TestePage from './pages/TestePage/TestePage'
import HeaderComponent from './Components/HeaderComponent/HeaderComponent'

function App() {
 
  return (
    <>
      <HeaderComponent/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/teste" element={<TestePage/>}/>
      </Routes>
    </>
  )
}

export default App
