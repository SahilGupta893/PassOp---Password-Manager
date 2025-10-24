import React, { useState } from 'react'
import Manager from './components/Manager'
import Login from './components/Login'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)

  const handleLogin = (userData) => {
    setUser(userData)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setUser(null)
  }

  const handleShowLogin = () => {
    setShowLogin(true)
  }

  const handleCloseLogin = () => {
    setShowLogin(false)
  }

  return (
    <div className='min-h-screen h-full flex flex-col bg-slate-950 text-white'>
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onLogin={handleShowLogin}
      />
      <main className='flex-1 overflow-hidden'>
        {showLogin ? (
          <Login onLogin={handleLogin} />
        ) : user ? (
          <Manager />
        ) : (
          <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
              <div className="logo font-bold text-white text-6xl mb-6">
                <span className='text-green-500'>&lt;</span>
                <span>Pass</span>
                <span className='text-green-500'>OP/&gt;</span>
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">Secure Password Manager</h1>
              <p className="text-slate-400 text-xl mb-8">Store and manage your passwords safely</p>
              <button
                onClick={handleShowLogin}
                className="text-white bg-green-600 hover:bg-green-500 active:bg-green-700 rounded-full flex items-center gap-2 px-6 py-3 text-lg font-semibold mx-auto transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Get Started
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
