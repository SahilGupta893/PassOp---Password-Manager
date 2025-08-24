import React from 'react'

const Navbar = () => {
  return (
    <nav className='sticky top-0 z-50 bg-slate-900/90 backdrop-blur text-white border-b border-white/10'>
      <div className="mycontainer flex justify-between items-center px-4 py-4">
        <div className="logo font-bold text-white text-2xl">
          <span className='text-green-500'>&lt;</span>
          <span>Pass</span>
          <span className='text-green-500'>OP/&gt;</span>
        </div>
        <ul>
          <li className='flex gap-6'>
            {/* <a className='hover:text-green-400 transition-colors' href='#'>Home</a> */}
          </li>
        </ul>
        <a 
          href="https://github.com/SahilGupta893" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white bg-green-600 hover:bg-green-500 active:bg-green-700 rounded-full flex items-center gap-2 px-4 py-2 h-10 ring-1 ring-white/20 shadow transition-colors"
        >
          <img className="invert w-6 h-6" src="icons/github.svg" alt="GitHub" />
          <span className="font-bold">GitHub</span>
        </a>
      </div>
    </nav>
  )
}

export default Navbar
