import React from 'react'

const Navbar = ({ user, onLogout, onLogin }) => {
  return (
    <nav className='sticky top-0 z-50 bg-slate-900/90 backdrop-blur text-white border-b border-white/10'>
      <div className="mycontainer flex justify-between items-center px-4 py-4">
        <div className="logo font-bold text-white text-2xl">
          <span className='text-green-500'>&lt;</span>
          <span>Pass</span>
          <span className='text-green-500'>OP/&gt;</span>
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            // User is logged in - show profile and logout
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium">{user.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-white transition-colors text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            // User is not logged in - show login button
            <button
              onClick={onLogin}
              className="text-white bg-green-600 hover:bg-green-500 active:bg-green-700 rounded-full flex items-center gap-2 px-4 py-2 h-10 ring-1 ring-white/20 shadow transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              <span className="font-bold">Login</span>
            </button>
          )}
          
          <a 
            href="https://github.com/SahilGupta893" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white bg-slate-700 hover:bg-slate-600 active:bg-slate-800 rounded-full flex items-center gap-2 px-4 py-2 h-10 ring-1 ring-white/20 shadow transition-colors"
          >
            <img className="invert w-6 h-6" src="icons/github.svg" alt="GitHub" />
            <span className="font-bold">GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
