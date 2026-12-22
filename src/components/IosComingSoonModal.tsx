'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type IosComingSoonModalProps = {
  open: boolean
  onClose: () => void
  playStoreUrl: string
}

const IosComingSoonModal = ({ open, onClose, playStoreUrl }: IosComingSoonModalProps) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 bg-black/50 bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4'
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className='bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative overflow-hidden'
            >
              {/* Decorative Elements */}
              <div className='absolute top-0 right-0 w-32 h-32 bg-[#84B357] opacity-10 rounded-full -mr-16 -mt-16' />
              <div className='absolute bottom-0 left-0 w-24 h-24 bg-[#84B357] opacity-10 rounded-full -ml-12 -mb-12' />
              
              {/* Close Button */}
              <button
                onClick={onClose}
                className='absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10 cursor-pointer'
                aria-label='Close modal'
              >
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              </button>

              {/* Content */}
              <div className='relative z-10 text-center'>
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className='mb-6 flex justify-center'
                >
                  <div className='w-20 h-20 bg-[#84B357] rounded-full flex items-center justify-center'>
                    <svg className='w-10 h-10 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                    </svg>
                  </div>
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className='text-3xl font-bold font-mon text-[#2C5F5D] mb-4'
                >
                  Coming Soon to iOS! 🍎
                </motion.h3>

                {/* Message */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className='text-gray-600 text-lg font-mon mb-6 leading-relaxed'
                >
                  The <span className='text-[#84B357] font-semibold'>Mind&apos;s AI</span> iOS app is coming soon. 
                  In the meantime, we&apos;re already available on Google Play!
                </motion.p>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className='text-sm text-gray-500 font-mon mb-6'
                >
                  Android users can download the app today.
                </motion.p>

                {/* Button */}
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={playStoreUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={onClose}
                  className='inline-block bg-[#84B357] text-white px-8 py-3 rounded-lg font-medium font-mon text-lg shadow-lg hover:shadow-xl transition-all duration-300'
                >
                  Get it on Google Play
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default IosComingSoonModal
