import Manager from './components/Manager'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {

  return (
    <div className='min-h-screen h-full flex flex-col bg-slate-950 text-white'>
      <Navbar />
      <main className='flex-1 overflow-hidden'>
        <Manager />
      </main>
      <Footer />
    </div>
  )
}

export default App
