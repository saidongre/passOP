

import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import ThreeBackdrop from './components/ThreeBackdrop'

function App() {


  return (
    <>
      <div className="relative min-h-screen text-white">
        <ThreeBackdrop />
        <Navbar />
        <main className="min-h-[80vh]">
          <Manager />
        </main>
        <Footer />
      </div>
      
    </>
  )
}

export default App
