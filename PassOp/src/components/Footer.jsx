import React from 'react'

const Footer = () => {
  return (
   <div className="bg-slate-900/90 backdrop-blur text-white border-t border-white/10">
      <div className="mycontainer flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center px-4 py-5">
        <div className="text-sm text-slate-300">
          &copy; {new Date().getFullYear()} PassOp. All rights reserved.
        </div>
        <div className="text-sm text-slate-300">
          Made with ❤️ by Sahil
        </div>
      </div>
   </div>
  )
}

export default Footer
