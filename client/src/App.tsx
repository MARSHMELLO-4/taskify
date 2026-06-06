import './App.css'
import { Routes, Route } from 'react-router-dom'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import { Toaster } from 'react-hot-toast'
function App() {

  return (
    <>
    <Toaster position='top-right' />
      <Routes>
        <Route path='/signin' element={<Signin />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/' element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App
