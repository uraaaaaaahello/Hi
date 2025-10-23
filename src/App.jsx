import { Routes, Route } from 'react-router-dom'
import Home from './page/Home'
import Menu from './page/Menu'
import About from './page/About'
import Contact from './page/Contect'

import Navbar from './components/Navbar'
import Footer from './components/Footer';
import CardContext from './page/CardContext'
const App = () => {
 return (
    <div className="flex flex-col min-h-screen">
      <Navbar/>
      <main className="flex-grow">
        <Routes>
          <Route path="/home" element={<Home/>} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/card" element={<CardContext/>} />
          
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App