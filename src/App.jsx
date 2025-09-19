
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import SpeedCalculator from './pages/SpeedCalculator'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
     <Header/>
     <Routes>
      <Route path='/' element={<SpeedCalculator/>}/>
     </Routes>
     <Footer/>
    </>
  )
}
export default App
