import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Shorts from './pages/Shorts'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/shorts' element={<Shorts />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
