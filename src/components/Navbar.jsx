import React from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-20 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mycontainer py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center">
            <span className="font-black text-yellow-300">{`P`}</span>
          </div>
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-lg">
              <span className="text-white/90">&lt;</span>
              <span className="text-yellow-300">Pass</span>
              <span className="text-white/90">OP/&gt;</span>
            </div>
            <div className="text-xs text-white/60">Password manager</div>
          </div>
        </motion.div>

        <motion.a
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/15 hover:bg-white/15 transition"
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="invert/90 p-0.5 w-5" src="icons/github.svg" alt="github logo" />
          <span className="font-semibold text-sm">GitHub</span>
        </motion.a>
      </div>
    </nav>
  )
}

export default Navbar
