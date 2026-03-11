import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <>
   
      <div className="mt-16 border-t border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mycontainer py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-extrabold tracking-tight">
            <span className="text-white/90">&lt;</span>
            <span className="text-yellow-300">Pass</span>
            <span className="text-white/90">OP/&gt;</span>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center text-sm text-white/70"
          >
            Created with <img className="w-5 mx-2" src="icons/heart.png" alt="" /> by
            <span className="ml-1 font-semibold text-yellow-300">Sairam</span>
          </motion.div>
        </div>
      </div>
     </>
  )
}

export default Footer
